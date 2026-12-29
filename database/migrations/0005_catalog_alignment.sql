-- Align the seed catalog with the exact user-supplied field list.
DELETE FROM profile_fields
WHERE field_key IN ('education_notes','daily_routine','active_sessions');

INSERT OR IGNORE INTO profile_fields
  (id, category_id, field_key, label_th, label_en, input_type, classification,
   partner_shareable, explicit_consent_required, sort_order, validation_json)
VALUES
  ('password','account_privacy','password','รหัสผ่าน','password','password','account_internal',
   0,1,3,'{"writeOnly":true,"persistProfileValue":false,"shareable":false}');

UPDATE profile_fields
SET sort_order = sort_order + 1
WHERE category_id = 'account_privacy'
  AND field_key IN ('authentication_settings','notification_settings','site_language',
   'site_theme','profile_visibility','data_sharing_preferences','marketing_consent',
   'download_personal_data','delete_account','device_management','active_sessions');

INSERT OR IGNORE INTO schema_migrations (version)
VALUES ('0005_catalog_alignment.sql');
