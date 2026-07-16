/*
  # Database trigger to notify on new lead

  Creates a PostgreSQL trigger using pg_net that fires an HTTP POST
  to the notify-new-lead Edge Function whenever a new lead is inserted.
*/

-- Enable pg_net extension (handles async HTTP from within Postgres)
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Trigger function
CREATE OR REPLACE FUNCTION notify_new_lead()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url     := 'https://juebjhlmmwxzhykfaevw.supabase.co/functions/v1/notify-new-lead',
    headers := jsonb_build_object(
      'Content-Type', 'application/json'
    ),
    body    := jsonb_build_object(
      'type',   'INSERT',
      'table',  'leads',
      'record', row_to_json(NEW)
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach trigger to leads table
DROP TRIGGER IF EXISTS on_new_lead ON leads;
CREATE TRIGGER on_new_lead
  AFTER INSERT ON leads
  FOR EACH ROW EXECUTE FUNCTION notify_new_lead();
