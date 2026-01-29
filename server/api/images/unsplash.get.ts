type UnsplashSearchResponse = {
  results: Array<{ urls: { regular: string } }>
}

const cache = new Map<string, { expiresAt: number; urls: string[] }>()
const TTL_MS = 1000 * 60 * 60

function fallbackUrls(query: string, count: number) {
  return Array.from({ length: count }, (_, i) =>
    `https://picsum.photos/seed/${encodeURIComponent(`${query}-${i}`)}/1200/700`
  )
}

export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const query = typeof q.q === 'string' ? q.q.trim() : ''
  const count = q.count ? Math.min(8, Math.max(1, Number(q.count))) : 4

  if (!query) return { urls: [] }

  const key = `${query}::${count}`
  const cached = cache.get(key)
  if (cached && cached.expiresAt > Date.now()) return { urls: cached.urls }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY
  if (!accessKey) {
    const urls = fallbackUrls(query, count)
    cache.set(key, { expiresAt: Date.now() + TTL_MS, urls })
    return { urls }
  }

  const url =
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}` +
    `&per_page=${count}&orientation=landscape`

  try {
    const res = await $fetch<UnsplashSearchResponse>(url, {
      headers: { Authorization: `Client-ID ${accessKey}` }
    })

    const urls = (res.results || []).map((r) => r.urls.regular).filter(Boolean)
    const finalUrls = urls.length ? urls : fallbackUrls(query, count)

    cache.set(key, { expiresAt: Date.now() + TTL_MS, urls: finalUrls })
    return { urls: finalUrls }
  } catch {
    const urls = fallbackUrls(query, count)
    cache.set(key, { expiresAt: Date.now() + TTL_MS, urls })
    return { urls }
  }
})
