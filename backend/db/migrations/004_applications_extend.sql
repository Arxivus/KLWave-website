-- Расширение contact_submissions для единых заявок сайта и Mini App.

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users (id) ON DELETE SET NULL;

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS email TEXT;

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS comment TEXT;

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'NEW';

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS source TEXT NOT NULL DEFAULT 'miniapp';

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS calculated_cost INTEGER;

ALTER TABLE contact_submissions
  ALTER COLUMN company_name DROP NOT NULL;

ALTER TABLE contact_submissions
  ALTER COLUMN company_name SET DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_contact_submissions_user_id
  ON contact_submissions (user_id);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
  ON contact_submissions (status);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON contact_submissions (created_at DESC);

COMMENT ON COLUMN contact_submissions.status IS 'NEW | IN_REVIEW | IN_PROGRESS | COMPLETED | CANCELLED';
COMMENT ON COLUMN contact_submissions.source IS 'miniapp | website_feedback | website_application';
