import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  encryptProfileValue,
  decryptProfileValue,
  readUserDataValue
} from "../src/worker/index.js";

const workerSource = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");

test("profile encryption uses AES-GCM, a purpose-specific key and field-bound AAD", () => {
  assert.match(workerSource, /IDCHOICE_PROFILE_DATA_V1:/);
  assert.match(workerSource, /name:\s*["']AES-GCM["']/);
  assert.match(workerSource, /idchoice\.profile\.v1\|["\s+]*userId/);
  assert.match(workerSource, /key_version/);
  assert.match(workerSource, /ciphertext/);
});

test("profile values are encrypted before normal profile-data writes", () => {
  assert.match(workerSource, /const encryptedValue = await encryptProfileValue\(env, session\.user_id, category, field, value\)/);
  assert.match(workerSource, /\[uid\(\),session\.user_id,category,field,encryptedValue,risk,now\]/);
});

test("document attachments do not write profile JSON in plaintext", () => {
  assert.match(workerSource, /const encryptedValue = await encryptProfileValue\(env, session\.user_id, category, field, value\)/);
  assert.match(workerSource, /\[uid\(\),session\.user_id,category,field,encryptedValue,definition\.risk_level\|\|"L2",now\]/);
  assert.doesNotMatch(workerSource, /\[uid\(\),session\.user_id,category,field,JSON\.stringify\(value\),definition\.risk_level/);
});

test("legacy profile values are lazily encrypted using a compare-and-set update", () => {
  assert.match(workerSource, /async function readUserDataValue/);
  assert.match(workerSource, /UPDATE user_data SET value_json=\?,updated_at=\? WHERE user_id=\? AND category_key=\? AND field_key=\? AND value_json=\?/);
  assert.match(workerSource, /async function readProfileColumn/);
  assert.match(workerSource, /UPDATE user_profiles SET ["'] \+ column \+ ["']=\? WHERE user_id=\? AND ["'] \+ column \+ ["']=\?/);
});

test("identity profile values are encrypted on registration and updated through profile encryption", () => {
  for (const name of ["protectedPrefix","protectedCustomPrefix","protectedFirstName","protectedLastName","protectedPhone"]) {
    assert.ok(workerSource.includes(name), `Missing protected registration value: ${name}`);
  }
  assert.match(workerSource, /encryptProfileColumn\(env, session\.user_id, col, value\)/);
  assert.match(workerSource, /encryptProfileColumn\(env, session\.user_id, ["']phone_e164["'], value\)/);
});

test("user, admin and OIDC profile reads pass through decryption helpers", () => {
  assert.match(workerSource, /readProfileRecord\(env, session\.user_id, profileRaw\)/);
  assert.match(workerSource, /readProfileRecord\(env, id, profileRaw\)/);
  assert.match(workerSource, /readProfileColumn\(env, user\.id, ["']first_name["']/);
  assert.match(workerSource, /await readUserDataValue\(env, session\.user_id, row\.category_key, row\.field_key, row\)/);
});

test("AES-GCM profile values round-trip and use a fresh random IV", async () => {
  const env = { MFA_ENCRYPTION_KEY: "test-only-profile-master-key" };
  const value = { diagnosis: "private", nested: [1, 2, 3] };
  const a = await encryptProfileValue(env, "user-a", "health", "medical_history", value);
  const b = await encryptProfileValue(env, "user-a", "health", "medical_history", value);
  assert.notEqual(a, b);
  assert.deepEqual(await decryptProfileValue(env, "user-a", "health", "medical_history", JSON.parse(a)), value);
  assert.deepEqual(await decryptProfileValue(env, "user-a", "health", "medical_history", JSON.parse(b)), value);
});

test("AES-GCM profile ciphertext cannot be copied to another user or field", async () => {
  const env = { MFA_ENCRYPTION_KEY: "test-only-profile-master-key" };
  const encrypted = JSON.parse(await encryptProfileValue(env, "user-a", "health", "blood_type", "O"));
  await assert.rejects(
    decryptProfileValue(env, "user-b", "health", "blood_type", encrypted)
  );
  await assert.rejects(
    decryptProfileValue(env, "user-a", "financial", "blood_type", encrypted)
  );
});

test("legacy plaintext values are returned and upgraded with a compare-and-set update", async () => {
  const updates = [];
  const env = {
    MFA_ENCRYPTION_KEY: "test-only-profile-master-key",
    DB: {
      prepare(sql) {
        return {
          bind(...params) {
            this.params = params;
            return this;
          },
          async run() {
            updates.push({ sql, params: this.params });
            return { success: true };
          }
        };
      }
    }
  };
  const legacy = JSON.stringify({ nickname: "private-value" });
  const value = await readUserDataValue(env, "user-a", "personal", "nickname", { value_json: legacy });
  assert.deepEqual(value, { nickname: "private-value" });
  assert.equal(updates.length, 1);
  assert.match(updates[0].sql, /AND value_json=\?/);
  assert.notEqual(updates[0].params[0], legacy);
  assert.equal(JSON.parse(updates[0].params[0]).__idchoice, "profile-v1");
});
