import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  PROFILE_CATEGORIES,
  PROFILE_FIELD_COUNT,
  getProfileField,
  getProfileProgress
} from "../src/domain/profile-catalog.js";

test("production catalog contains exactly 20 categories and 261 fields", () => {
  assert.equal(PROFILE_CATEGORIES.length, 20);
  assert.equal(PROFILE_FIELD_COUNT, 261);
});

test("every profile field has a unique stable category-qualified identifier", () => {
  const ids = PROFILE_CATEGORIES.flatMap((category) => category.fields.map((field) => field.id));
  assert.equal(ids.length, 261);
  assert.equal(ids.length, new Set(ids).size);
  assert.ok(ids.every((id) => id.includes(".")));
});

test("all fields require explicit consent and are non-shareable by default", () => {
  for (const category of PROFILE_CATEGORIES) {
    for (const field of category.fields) {
      assert.equal(field.partnerShareable, false, field.id);
      assert.equal(field.explicitConsentRequired, true, field.id);
    }
  }
});

test("health, finance, legal and accessibility fields preserve risk classifications", () => {
  const required = [
    ["health", "blood_type", "restricted"],
    ["health", "chronic_conditions", "restricted"],
    ["health", "mental_health_notes", "restricted"],
    ["financial", "monthly_income", "restricted"],
    ["financial", "debts", "restricted"],
    ["legal", "national_id_document", "restricted"],
    ["legal", "passport_document", "restricted"],
    ["accessibility", "visual_impairment", "restricted"]
  ];
  for (const [categoryId, fieldKey, expected] of required) {
    const field = getProfileField(fieldKey, categoryId);
    assert.ok(field, `Missing field: ${categoryId}.${fieldKey}`);
    assert.equal(field.classification, expected, field.id);
  }
});

test("password is a write-only account action, never profile data or partner data", () => {
  const password = getProfileField("password", "account");
  assert.ok(password);
  assert.equal(password.inputType, "password");
  assert.equal(password.storagePolicy, "write_only_action");
  assert.equal(password.partnerShareable, false);
  assert.equal(getProfileField("password_hash"), null);
});

test("profile progress excludes credential and account-control fields", () => {
  const progress = getProfileProgress({
    "personal.first_name": "Test",
    "account.login_email": "private@example.com",
    "account.password": "must-not-count"
  });
  assert.ok(progress.total > 0);
  assert.equal(progress.completed, 1);
  assert.equal(progress.remaining, progress.total - 1);
});

test("domain catalog matches the catalog embedded in the deployed Worker source", async () => {
  const source = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");
  const marker = "const FIELD_CATALOG = ";
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, "Worker FIELD_CATALOG must exist");
  const jsonStart = start + marker.length;
  const jsonEnd = source.indexOf(";\nfunction getFieldDefinition", jsonStart);
  assert.ok(jsonEnd > jsonStart, "Worker FIELD_CATALOG must be parseable");
  const embedded = JSON.parse(source.slice(jsonStart, jsonEnd));
  const embeddedCount = embedded.reduce((sum, category) => sum + category.fields.length, 0);
  assert.equal(embedded.length, PROFILE_CATEGORIES.length);
  assert.equal(embeddedCount, PROFILE_FIELD_COUNT);
  for (const category of PROFILE_CATEGORIES) {
    const original = embedded.find((entry) => entry.key === category.id);
    assert.ok(original, category.id);
    assert.deepEqual(category.fields.map((field) => field.key), original.fields.map((field) => field.key));
  }
});
