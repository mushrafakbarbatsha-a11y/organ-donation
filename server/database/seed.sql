USE organconnect_dev;

INSERT INTO roles (name, description)
VALUES
  ('visitor', 'Public visitor with read-only access'),
  ('registered_user', 'Registered community member'),
  ('volunteer', 'Approved volunteer participant'),
  ('organization_admin', 'Administrator for an approved organization'),
  ('platform_admin', 'Platform-level administrator')
ON DUPLICATE KEY UPDATE description = VALUES(description);

SET @platform_admin_role_id = (
  SELECT id FROM roles WHERE name = 'platform_admin'
);

INSERT INTO users (
  role_id,
  email,
  password_hash,
  email_verified_at,
  status
)
VALUES (
  @platform_admin_role_id,
  'admin@organconnect.local',
  '$2b$12$KbRiNYk.lgpAP0xlPSfIdO79SgVgNGIMiy/vP12Ghd5PfhmpaQzgy',
  UTC_TIMESTAMP(),
  'active'
)
ON DUPLICATE KEY UPDATE
  role_id = VALUES(role_id),
  status = VALUES(status);

SET @admin_user_id = (
  SELECT id FROM users WHERE email = 'admin@organconnect.local'
);

INSERT INTO user_profiles (user_id, full_name, city, state, language)
VALUES (
  @admin_user_id,
  'Development Administrator',
  'Development',
  'Development',
  'en'
)
ON DUPLICATE KEY UPDATE
  full_name = VALUES(full_name),
  city = VALUES(city),
  state = VALUES(state);

INSERT INTO organizations (
  created_by,
  name,
  organization_type,
  city,
  state,
  website_url,
  verification_status
)
VALUES (
  @admin_user_id,
  'Development Community Awareness Group',
  'Community awareness group',
  'Development',
  'Development',
  'https://example.org',
  'pending'
)
ON DUPLICATE KEY UPDATE
  organization_type = VALUES(organization_type),
  verification_status = VALUES(verification_status);

INSERT INTO campaigns (
  created_by,
  title,
  slug,
  description,
  event_date,
  location,
  city,
  state,
  status,
  capacity
)
VALUES (
  @admin_user_id,
  'Community Organ Donation Awareness Session',
  'community-organ-donation-awareness-session',
  'Development sample campaign for testing community awareness workflows.',
  '2027-02-15 10:00:00',
  'Development test venue',
  'Development',
  'Development',
  'published',
  100
)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  status = VALUES(status);

INSERT INTO articles (
  author_id,
  title,
  slug,
  summary,
  content,
  status,
  last_reviewed_at
)
VALUES (
  @admin_user_id,
  'Understanding Organ Donation Awareness',
  'understanding-organ-donation-awareness',
  'A development sample article for the OrganConnect knowledge centre.',
  'This development content is a placeholder for reviewed awareness articles. Use official sources for current legal and medical guidance.',
  'published',
  UTC_TIMESTAMP()
)
ON DUPLICATE KEY UPDATE
  summary = VALUES(summary),
  content = VALUES(content),
  status = VALUES(status);

INSERT INTO faqs (question, answer, category, sort_order, is_published)
VALUES
  (
    'Is an OrganConnect pledge official registration?',
    'No. It is an internal voluntary awareness record and is not official donor registration.',
    'registration',
    1,
    TRUE
  ),
  (
    'Can OrganConnect determine donor eligibility?',
    'No. Qualified healthcare professionals must assess individual medical circumstances.',
    'medical',
    2,
    TRUE
  )
ON DUPLICATE KEY UPDATE
  answer = VALUES(answer),
  is_published = VALUES(is_published);
