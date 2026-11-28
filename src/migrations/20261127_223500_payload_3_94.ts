import { sql } from '@payloadcms/db-vercel-postgres/drizzle'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;

    CREATE TABLE IF NOT EXISTS "payload_kv" (
      "id" serial PRIMARY KEY,
      "key" varchar NOT NULL,
      "data" jsonb NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS "payload_kv_key_idx" ON "payload_kv" ("key");

    -- Older jobs stored the scheduler as a scalar. Users was the only auth collection.
    UPDATE "payload_jobs" AS job
    SET "input" = jsonb_set(job."input", '{user}', jsonb_build_object('relationTo', 'users', 'value', editor."id"))
    FROM "users" AS editor
    WHERE job."task_slug" = 'schedulePublish'
      AND job."completed_at" IS NULL
      AND jsonb_typeof(job."input"->'user') IN ('number', 'string')
      AND job."input"->>'user' = editor."id"::text;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "payload_jobs"
    SET "input" = jsonb_set("input", '{user}', "input"->'user'->'value')
    WHERE "task_slug" = 'schedulePublish'
      AND "completed_at" IS NULL
      AND "input"->'user'->>'relationTo' = 'users'
      AND "input"->'user'->'value' IS NOT NULL;

    DROP TABLE IF EXISTS "payload_kv";
    ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_requested_at";
  `)
}
