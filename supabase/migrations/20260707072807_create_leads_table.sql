/*
# Create leads table for quote requests

1. New Tables
- `leads`
  - `id` (uuid, primary key)
  - `name` (text, not null) — full name of the contact
  - `company` (text, nullable) — company name
  - `email` (text, not null) — contact email
  - `phone` (text, nullable) — contact phone
  - `service_type` (text, nullable) — type of logistics service requested
  - `message` (text, nullable) — additional details about delivery needs
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `leads`.
- Allow anon + authenticated INSERT only (public quote form, no sign-in).
- No SELECT/UPDATE/DELETE for anon — leads are private to the business owner.

3. Notes
- This is a single-tenant, no-auth app (public quote request form).
- Only INSERT is granted to anon so visitors can submit quote requests.
- SELECT/UPDATE/DELETE are restricted to authenticated (admin) users.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  email text NOT NULL,
  phone text,
  service_type text,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon + authenticated) to insert new leads
DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Allow only authenticated users to read leads (admin access)
DROP POLICY IF EXISTS "auth_select_leads" ON leads;
CREATE POLICY "auth_select_leads" ON leads FOR SELECT
  TO authenticated USING (true);

-- Allow only authenticated users to update leads
DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads" ON leads FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Allow only authenticated users to delete leads
DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads" ON leads FOR DELETE
  TO authenticated USING (true);
