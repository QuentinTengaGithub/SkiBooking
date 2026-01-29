type UnsplashSearchResponse = {
  results: Array<{ urls: { regular: string; small: string } }>
}

const cache = new Map<string, { expiresAt: number; url: string }>()
const TTL_MS = 1000 * 60 * 60

function fallbackUrl(seed: string) {
  // Image aléatoire stable (pas besoin de clé)
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/1200/700`
}

export async function getCoverUrl(query: string) {
  const key = query.trim().toLowerCase()
  if (!key) return fallbackUrl('default')

  const cached = cache.get(key)
  if (cached && cached.expiresAt > Date.now()) return cached.url

  const accessKey = process.env.UNSPLASH_ACCESS_KEY
  if (!accessKey) {
    const url = fallbackUrl(key)
    cache.set(key, { expiresAt: Date.now() + TTL_MS, url })
    return url
  }

  const url =
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}` +
    `&per_page=1&orientation=landscape`

  try {
    const res = await $fetch<UnsplashSearchResponse>(url, {
      headers: { Authorization: `Client-ID ${accessKey}` }
    })

    const cover = res.results?.[0]?.urls?.regular || fallbackUrl(key)
    cache.set(key, { expiresAt: Date.now() + TTL_MS, url: cover })
    return cover
  } catch {
    const cover = fallbackUrl(key)
    cache.set(key, { expiresAt: Date.now() + TTL_MS, url: cover })
    return cover
  }
}
