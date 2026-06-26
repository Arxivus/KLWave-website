-- Новый калькулятор (costJson): task_index + selected_options + quantity.

CREATE TABLE IF NOT EXISTS calculator_briefs (
  id SERIAL PRIMARY KEY,
  task_index INTEGER NOT NULL CHECK (task_index >= 0),
  selected_options JSONB NOT NULL DEFAULT '[]'::jsonb,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity >= 1),
  calculated_cost INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE calculator_briefs IS 'Выборы калькулятора стоимости (costForm / costJson)';
COMMENT ON COLUMN calculator_briefs.selected_options IS 'Массив массивов selectedText по шагам задачи';

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS calculator_brief_id INTEGER REFERENCES calculator_briefs (id) ON DELETE SET NULL;

-- Перенос заявок калькулятора сайта из brief_payload.
DO $$
DECLARE
  r RECORD;
  new_id INTEGER;
BEGIN
  FOR r IN
    SELECT id, brief_payload, calculated_cost
    FROM contact_submissions
    WHERE brief_payload->>'source' = 'website_cost_json'
      AND calculator_brief_id IS NULL
      AND brief_payload->'raw'->>'taskIndex' IS NOT NULL
  LOOP
    INSERT INTO calculator_briefs (task_index, selected_options, quantity, calculated_cost)
    VALUES (
      (r.brief_payload->'raw'->>'taskIndex')::INTEGER,
      COALESCE(r.brief_payload->'raw'->'selectedOptions', '[]'::JSONB),
      GREATEST(COALESCE((r.brief_payload->'raw'->>'quantity')::INTEGER, 1), 1),
      r.calculated_cost
    )
    RETURNING id INTO new_id;

    UPDATE contact_submissions
    SET calculator_brief_id = new_id
    WHERE id = r.id;
  END LOOP;
END
$$;

-- Сохраняем старые briefs в brief_payload перед удалением таблицы.
UPDATE contact_submissions cs
SET brief_payload = COALESCE(
  cs.brief_payload,
  jsonb_build_object(
    'source', 'legacy_brief',
    'raw', jsonb_build_object(
      'type', b.product_type,
      'audience', to_jsonb(b.audience),
      'functions', to_jsonb(b.functions),
      'deadlines', b.deadlines
    )
  )
)
FROM briefs b
WHERE cs.brief_id = b.id;

ALTER TABLE contact_submissions DROP CONSTRAINT IF EXISTS contact_submissions_brief_id_fkey;
DROP INDEX IF EXISTS idx_contact_submissions_brief_id;
ALTER TABLE contact_submissions DROP COLUMN IF EXISTS brief_id;
DROP TABLE IF EXISTS briefs;

CREATE INDEX IF NOT EXISTS idx_contact_submissions_calculator_brief_id
  ON contact_submissions (calculator_brief_id);

COMMENT ON COLUMN contact_submissions.source IS
  'miniapp | website_feedback | website_calculator | website_application';
