import { sql } from '@payloadcms/db-vercel-postgres/drizzle'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-vercel-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "sites"
      ADD COLUMN IF NOT EXISTS "webhook_url" varchar,
      ADD COLUMN IF NOT EXISTS "webhook_secret" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "sites"
      DROP COLUMN IF EXISTS "webhook_url",
      DROP COLUMN IF EXISTS "webhook_secret";
  `)
}
