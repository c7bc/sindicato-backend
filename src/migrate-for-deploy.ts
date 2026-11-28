import { sql } from '@payloadcms/db-vercel-postgres/drizzle'
import { createLocalReq, getPayload } from 'payload'

import { migrations } from './migrations'
import config from './payload.config'

const firstMigrationAfterSchemaPush = '20261127_200000_site_webhooks'

const payload = await getPayload({ config })
try {
  const req = await createLocalReq({}, payload)
  const legacySchema = await payload.db.drizzle.transaction(async (db) => {
    await db.execute(sql`SELECT pg_advisory_xact_lock(hashtext('sindicato-payload-deploy-migrations'))`)
    const { rows: [migrationTable] } = await db.execute<{ present: boolean }>(
      sql`SELECT to_regclass('payload_migrations') IS NOT NULL AS present`,
    )
    if (!migrationTable.present) return false

    const { rows: history } = await db.execute<{ name: string; batch: string }>(
      sql`SELECT name, batch FROM payload_migrations`,
    )
    if (!history.some(({ batch }) => Number(batch) === -1)) return false

    // Legacy deployments already have the schema from before the site-webhook migration.
    // Preserve the dev marker and apply only migrations added after that baseline.
    const applied = new Set(history.map(({ name }) => name))
    const batch = Math.max(0, ...history.map(({ batch }) => Number(batch))) + 1
    for (const migration of migrations) {
      if (migration.name < firstMigrationAfterSchemaPush || applied.has(migration.name)) continue

      await migration.up({ db, payload, req })
      await db.execute(sql`
        INSERT INTO payload_migrations (name, batch, created_at, updated_at)
        VALUES (${migration.name}, ${batch}, now(), now())
      `)
      payload.logger.info(`Migrated legacy schema: ${migration.name}`)
    }
    return true
  })

  if (!legacySchema) await payload.db.migrate()
} finally {
  await payload.destroy()
}
