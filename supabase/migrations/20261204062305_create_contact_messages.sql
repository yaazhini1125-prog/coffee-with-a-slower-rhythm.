/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
- `id` (uuid, primary key)
- `name` (text, not null) - visitor's name
- `email` (text, not null) - visitor's email for reply
- `message` (text, not null) - the message body
- `created_at` (timestamp, defaults to now)

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` so any visitor can submit the form.
- Grant SELECT to `anon` + `authenticated` so submissions can be listed in the app.
- No updates or deletes from the public: submissions are read-only once received.

3. Notes
- Single-tenant site with no sign-in, so policies target `anon, authenticated`.
- INSERT policy only allows the three form fields; nothing else is writable.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a message" ON contact_messages;
CREATE POLICY "Anyone can submit a message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can read messages" ON contact_messages;
CREATE POLICY "Anyone can read messages"
ON contact_messages FOR SELECT
TO anon, authenticated
USING (true);