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

test("high-risk health, financial and identity-document fields are restricted or sensitive", () => {
  const requiredClassifications = [
    ["health", "blood_type"],
    ["health", "exercise_frequency"],
    ["health", "mental_health_notes"],
    ["financial", "monthly_income"],
    ["financial", "liabilities"],
    ["financial", "installment_obligations"],
    ["legal", "national_id_document"],
    ["legal", "passport_document"],
    ["legal", "house_registration"]
  ];

  for (const [categoryId, fieldId] of requiredClassifications) {
    const field = PROFILE_CATEGORIES
      .find((entry) => entry.id === categoryId)
      ?.fields.find((entry) => entry.id === fieldId);

    assert.ok(field, `Missing field: ${categoryId}.${fieldId}`);
    assert.ok(
      ["sensitive", "restricted", "special_category"].includes(field.classification),
      `Field must be protected: ${categoryId}.${fieldId}`
    );
  }
});

test("password is a write-only account action and never a shareable profile value", () => {
  const password = getProfileField("password");
  assert.ok(password);
  assert.equal(password.inputType, "password");
  assert.equal(password.classification, "account_internal");
  assert.equal(password.storagePolicy, "write_only_action");
  assert.equal(password.partnerShareable, false);
  assert.equal(getProfileField("password_hash"), null);
});

test("profile progress excludes account-internal settings", () => {
  const progress = getProfileProgress({ first_name: "Test", login_email: "private@example.com" });
  assert.ok(progress.total > 0);
  assert.equal(progress.completed, 1);
  assert.equal(progress.remaining, progress.total - 1);
});
