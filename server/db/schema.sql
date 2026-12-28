CREATE TABLE IF NOT EXISTS schemes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_kn TEXT,
  description_en TEXT NOT NULL,
  description_kn TEXT,
  government_level TEXT NOT NULL CHECK (government_level IN ('Central', 'Karnataka State')),
  department_en TEXT NOT NULL,
  department_kn TEXT,
  category TEXT NOT NULL CHECK (category IN (
    'Agriculture',
    'Education',
    'Healthcare',
    'Women & Child Welfare',
    'Employment',
    'Financial Assistance',
    'Housing',
    'Social Welfare'
  )),
  eligibility_summary_en TEXT NOT NULL,
  eligibility_summary_kn TEXT,
  min_age INTEGER,
  max_age INTEGER,
  income_limit INTEGER,
  income_note_en TEXT,
  income_note_kn TEXT,
  eligible_states TEXT NOT NULL DEFAULT '["Karnataka"]',
  occupations TEXT NOT NULL DEFAULT '["any"]',
  target_groups TEXT NOT NULL DEFAULT '["general"]',
  gender_restriction TEXT NOT NULL DEFAULT 'any' CHECK (gender_restriction IN ('any', 'female', 'male')),
  required_documents_en TEXT NOT NULL DEFAULT '[]',
  required_documents_kn TEXT NOT NULL DEFAULT '[]',
  benefits_en TEXT NOT NULL,
  benefits_kn TEXT,
  application_steps_en TEXT NOT NULL DEFAULT '[]',
  application_steps_kn TEXT NOT NULL DEFAULT '[]',
  warnings_en TEXT,
  warnings_kn TEXT,
  official_application_url TEXT NOT NULL,
  official_source_url TEXT NOT NULL,
  last_verified_date TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'verified' CHECK (verification_status IN ('verified', 'partial', 'needs_review')),
  missing_fields_note TEXT,
  keywords TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_schemes_category ON schemes(category);
CREATE INDEX IF NOT EXISTS idx_schemes_level ON schemes(government_level);
CREATE INDEX IF NOT EXISTS idx_schemes_name_en ON schemes(name_en);

CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS scheme_monitor_sources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_url TEXT NOT NULL UNIQUE,
  source_name TEXT NOT NULL,
  content_hash TEXT,
  last_checked_at TEXT,
  last_changed_at TEXT,
  last_status TEXT NOT NULL DEFAULT 'never_checked',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS scheme_update_candidates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source_id INTEGER NOT NULL,
  source_title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  content_hash TEXT NOT NULL,
  summary TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK(status IN ('pending', 'reviewed', 'dismissed')),
  detected_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY(source_id) REFERENCES scheme_monitor_sources(id)
);
