-- Сырой бриф с фронта (массив FormContext или OpenAPI-объект) для аудита и отладки.
ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS brief_payload JSONB;

COMMENT ON COLUMN contact_submissions.brief_payload IS 'JSON с брифом как пришёл с клиента (source + raw)';
