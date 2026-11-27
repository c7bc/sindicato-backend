export function getPreviewDocumentPath(collection: string | null, slug: string | null | undefined) {
  if (collection !== 'posts' || !slug?.trim()) return null
  if (slug === '.' || slug === '..' || slug.includes('/') || slug.includes('\\')) {
    return null
  }

  return `/posts/${encodeURIComponent(slug)}`
}

export function generatePreviewPath({ collection, slug }: { collection: 'posts'; slug: unknown }) {
  if (typeof slug !== 'string') return null

  const secret = process.env.PREVIEW_SECRET
  const path = getPreviewDocumentPath(collection, slug)
  if (!secret?.trim() || !slug || !path) return null

  const params = new URLSearchParams({
    slug,
    collection,
    path,
    previewSecret: secret,
  })

  return `/next/preview?${params.toString()}`
}
