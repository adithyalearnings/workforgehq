BEGIN;
CREATE TABLE IF NOT EXISTS inquiries (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
 email text NOT NULL CHECK (length(email) BETWEEN 3 AND 254),
 company text NOT NULL CHECK (length(company)<=160),
 requirements text NOT NULL CHECK (length(requirements) BETWEEN 20 AND 3000),
 status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewing','closed')),
 consent_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS site_content (
 slug text PRIMARY KEY CHECK (length(slug)<=80),
 title text NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
 body text NOT NULL CHECK (length(body) BETWEEN 1 AND 6000),
 published boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
COMMIT;