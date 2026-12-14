-- Better Auth core schema (sqlite, camelCase columns) + app progress table.
-- Apply: npx wrangler d1 execute comptia-trainer --remote --file=worker/schema.sql
--   (drop --remote to apply to the local dev database)

CREATE TABLE IF NOT EXISTS "user" (
  "id" text NOT NULL PRIMARY KEY,
  "name" text NOT NULL,
  "email" text NOT NULL UNIQUE,
  "emailVerified" integer NOT NULL DEFAULT 0,
  "image" text,
  "createdAt" date NOT NULL,
  "updatedAt" date NOT NULL
);

CREATE TABLE IF NOT EXISTS "session" (
  "id" text NOT NULL PRIMARY KEY,
  "expiresAt" date NOT NULL,
  "token" text NOT NULL UNIQUE,
  "createdAt" date NOT NULL,
  "updatedAt" date NOT NULL,
  "ipAddress" text,
  "userAgent" text,
  "userId" text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "session_userId_idx" ON "session" ("userId");

CREATE TABLE IF NOT EXISTS "account" (
  "id" text NOT NULL PRIMARY KEY,
  "accountId" text NOT NULL,
  "providerId" text NOT NULL,
  "userId" text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" date,
  "refreshTokenExpiresAt" date,
  "scope" text,
  "password" text,
  "createdAt" date NOT NULL,
  "updatedAt" date NOT NULL
);
CREATE INDEX IF NOT EXISTS "account_userId_idx" ON "account" ("userId");

CREATE TABLE IF NOT EXISTS "verification" (
  "id" text NOT NULL PRIMARY KEY,
  "identifier" text NOT NULL,
  "value" text NOT NULL,
  "expiresAt" date NOT NULL,
  "createdAt" date,
  "updatedAt" date
);
CREATE INDEX IF NOT EXISTS "verification_identifier_idx" ON "verification" ("identifier");

-- App data: one row per user per exam; blob is the ExamProgress JSON.
CREATE TABLE IF NOT EXISTS "progress" (
  "user_id" text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
  "exam_id" text NOT NULL,
  "data" text NOT NULL,
  "updated_at" integer NOT NULL,
  PRIMARY KEY ("user_id", "exam_id")
);

-- Question reports from the "Report this question" button (no auth required).
-- ip_hash is a one-way SHA-256 of the client IP, kept only for rate limiting.
--
-- Also carries the credential-endpoint throttle counters, written with the
-- sentinel exam_id '__auth' (see worker/index.ts authThrottled). Reusing this
-- table avoids a migration that would have to land before the worker deploy or
-- auth would 500. ALWAYS exclude the sentinel when reading reports.
--
-- Triage now lives at /admin (owner-only) rather than in the shell, but the
-- equivalent query is:
--   npx wrangler d1 execute comptia-trainer --remote \
--     --command "SELECT exam_id, ref, COUNT(*) n FROM reports WHERE exam_id != '__auth' GROUP BY 1,2 ORDER BY n DESC"
--
-- resolved_at: set when the owner marks a question handled. Nullable, and set
-- on every row for that (exam_id, ref) -- a later report for the same question
-- arrives unresolved, so something that is still broken resurfaces on its own.
CREATE TABLE IF NOT EXISTS "reports" (
  "id" integer PRIMARY KEY AUTOINCREMENT,
  "exam_id" text NOT NULL,
  "ref" text NOT NULL,
  "ip_hash" text NOT NULL,
  "created_at" integer NOT NULL,
  "resolved_at" integer
);
CREATE INDEX IF NOT EXISTS "reports_created_idx" ON "reports" ("created_at");

-- MIGRATION for databases created before resolved_at existed. CREATE TABLE IF
-- NOT EXISTS above is a no-op on a live table, so this file alone does NOT
-- migrate production. Run once, by hand, BEFORE deploying the worker that reads
-- the column (pushing to main IS the deploy):
--   npx wrangler d1 execute comptia-trainer --remote \
--     --command "ALTER TABLE reports ADD COLUMN resolved_at INTEGER"

-- Question-of-the-day email list.
--
-- Double opt-in is not optional: confirmed_at stays NULL until the address
-- clicks the link, and the daily send only ever reads confirmed, non-
-- unsubscribed rows. One random token per row serves as BOTH the confirm link
-- and the unsubscribe link, which is what makes one-click unsubscribe possible
-- without a session -- knowing it only lets you manage that one address.
--
-- ip_hash is the signup rate-limit key (same one-way hash as reports) and is
-- never selected back out.
--
-- MIGRATION: this file is CREATE TABLE IF NOT EXISTS, so run it (or just this
-- statement) against remote D1 BEFORE the worker that reads it deploys.
CREATE TABLE IF NOT EXISTS "subscribers" (
  "email" text NOT NULL PRIMARY KEY,
  "token" text NOT NULL,
  "created_at" integer NOT NULL,
  "confirmed_at" integer,
  "unsubscribed_at" integer,
  "ip_hash" text NOT NULL
);
CREATE INDEX IF NOT EXISTS "subscribers_token_idx" ON "subscribers" ("token");
CREATE INDEX IF NOT EXISTS "subscribers_confirmed_idx" ON "subscribers" ("confirmed_at");

-- Weekly study plan reminders (worker/reminders.ts). Opt-in from the plan
-- screen, signed-in accounts with a verified email only. A row exists only
-- while reminders are on: turning them off, from the app or from the link in
-- any reminder, deletes it, and deleting the account cascades. The token is
-- the turn-off link, so the link works without a session. Nothing else is
-- stored: the address comes from "user" and the plan from "progress" at send
-- time.
--
-- MIGRATION: run this statement against remote D1 BEFORE the worker that
-- reads it deploys:
--   npx wrangler d1 execute comptia-trainer --remote --command "CREATE TABLE IF NOT EXISTS plan_reminders (user_id text NOT NULL PRIMARY KEY REFERENCES user (id) ON DELETE CASCADE, token text NOT NULL UNIQUE, enabled_at integer NOT NULL, last_sent_at integer)"
CREATE TABLE IF NOT EXISTS "plan_reminders" (
  "user_id" text NOT NULL PRIMARY KEY REFERENCES "user" ("id") ON DELETE CASCADE,
  "token" text NOT NULL UNIQUE,
  "enabled_at" integer NOT NULL,
  "last_sent_at" integer
);

-- Weekly Reddit scanner output: threads asking about practice tests/PBQs.
-- Read: npx wrangler d1 execute comptia-trainer --remote \
--   --command "SELECT subreddit, title, url FROM leads ORDER BY created_at DESC LIMIT 20"
CREATE TABLE IF NOT EXISTS "leads" (
  "id" text PRIMARY KEY,
  "subreddit" text NOT NULL,
  "title" text NOT NULL,
  "url" text NOT NULL,
  "created_at" integer NOT NULL,
  "found_at" integer NOT NULL
);

-- Cookie-free daily totals (worker/counts.ts, src/lib/counts.ts): practice
-- sessions started and finished, study assistant opens, partner link clicks.
-- One row per UTC day, event and key; the key is from a fixed list (exam and
-- mode, where the assistant opened, partner and page type). Nothing about a
-- visitor is stored here, which is what the privacy policy promises.
--
-- MIGRATION: run this statement against remote D1 BEFORE the worker that
-- writes it deploys (until then /api/count answers 204 and drops the count):
--   npx wrangler d1 execute comptia-trainer --remote --command "CREATE TABLE IF NOT EXISTS daily_counts (day text NOT NULL, event text NOT NULL, key text NOT NULL, count integer NOT NULL, PRIMARY KEY (day, event, key))"
-- Read (the owner also sees the last 14 days at /admin):
--   npx wrangler d1 execute comptia-trainer --remote \
--     --command "SELECT day, event, SUM(count) n FROM daily_counts GROUP BY 1,2 ORDER BY 1 DESC, 2"
CREATE TABLE IF NOT EXISTS "daily_counts" (
  "day" text NOT NULL,
  "event" text NOT NULL,
  "key" text NOT NULL,
  "count" integer NOT NULL,
  PRIMARY KEY ("day", "event", "key")
);
