import { getPayload } from 'payload'

import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'

import configPromise from '@payload-config'
import { getPreviewDocumentPath } from '@/utilities/generatePreviewPath'

export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = new URL(req.url)
  const secret = process.env.PREVIEW_SECRET

  if (!secret?.trim() || searchParams.get('previewSecret') !== secret) {
    return new Response('Você não tem permissão para visualizar esta página', { status: 403 })
  }

  const path = getPreviewDocumentPath(searchParams.get('collection'), searchParams.get('slug'))
  if (!path) {
    return new Response('Parâmetros de busca insuficientes', { status: 404 })
  }

  const payload = await getPayload({ config: configPromise })
  let user

  try {
    const session = await payload.auth({ headers: req.headers })
    user = session.user
  } catch (error) {
    payload.logger.error({ err: error }, 'Error verifying token for live preview')
    return new Response('Você não tem permissão para visualizar esta página', { status: 403 })
  }

  const draft = await draftMode()

  if (!user) {
    draft.disable()
    return new Response('Você não tem permissão para visualizar esta página', { status: 403 })
  }

  draft.enable()

  redirect(path)
}
