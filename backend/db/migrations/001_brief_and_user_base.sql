-- Brief + UserBase (OpenAPI components/schemas/Brief, UserBase)
-- product_type maps API field "type" (reserved word in SQL).

CREATE TABLE IF NOT EXISTS briefs (
  id SERIAL PRIMARY KEY,
  product_type TEXT NOT NULL,
  audience TEXT[] NOT NULL,
  functions TEXT[] NOT NULL,
  deadlines TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  additionally TEXT,
  brief_id INTEGER REFERENCES briefs (id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_brief_id
  ON contact_submissions (brief_id);
