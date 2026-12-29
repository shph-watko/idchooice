import test from "node:test";
import assert from "node:assert/strict";
import {
  PROFILE_CATEGORIES,
  PROFILE_FIELD_COUNT,
  getProfileField,
  getProfileProgress
} from "../src/domain/profile-catalog.js";

test("catalog contains exactly 20 categories", () => {
  assert.equal(PROFILE_CATEGORIES.length, 20);
});

test("every profile field has a unique stable identifier", () => {
  const ids = PROFILE_CATEGORIES.flatMap((category) => category.fields.map((field) => field.id));
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(ids.length, PROFILE_FIELD_COUNT);
});

test("all fields require explicit consent and are non-shareable by default", () => {
  for (const category of PROFILE_CATEGORIES) {
    for (const field of category.fields) {
      assert.equal(field.partnerShareable, false, field.id);
      assert.equal(field.explicitConsentRequired, true, field.id);
    }
  }
});

test("health, financial and document data are classified as restricted or sensitive", () => {
  for (const categoryId of ["health", "financial", "legal"]) {
    const category = PROFILE_CATEGORIES.find((entry) => entry.id === categoryId);
    assert.ok(category);
    assert.ok(category.fields.every((field) => ["sensitive", "restricted"].includes(field.classification)));
  }
});

test("passwords are not profile data fields", () => {
  assert.equal(getProfileField("password"), null);
  assert.equal(getProfileField("password_hash"), null);
});

test("profile progress excludes account-internal settings", () => {
  const progress = getProfileProgress({ first_name: "Test", login_email: "private@example.com" });
  assert.ok(progress.total > 0);
  assert.equal(progress.completed, 1);
  assert.equal(progress.remaining, progress.total - 1);
});
