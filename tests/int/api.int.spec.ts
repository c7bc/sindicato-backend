import { getPayload, Payload } from 'payload'
import config from '@/payload.config'

import { describe, it, beforeAll, expect } from 'vitest'
import { randomUUID } from 'node:crypto'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
    })
    expect(users).toBeDefined()
  })

  it('keeps webhook settings available internally without returning the secret publicly', async () => {
    const slug = `integration-site-${randomUUID()}`
    const site = await payload.create({
      collection: 'sites',
      data: {
        name: slug,
        slug,
        url: 'https://example.test',
        webhookSecret: 'local-fixture-only',
      },
    })

    try {
      const publicSite = await payload.findByID({
        collection: 'sites',
        id: site.id,
        overrideAccess: false,
      })
      expect(publicSite.name).toBe(slug)
      expect(publicSite).not.toHaveProperty('webhookSecret')

      const internalSite = await payload.findByID({ collection: 'sites', id: site.id })
      expect(internalSite.webhookSecret).toBe('local-fixture-only')
    } finally {
      await payload.delete({ collection: 'sites', id: site.id })
    }
  })
})
