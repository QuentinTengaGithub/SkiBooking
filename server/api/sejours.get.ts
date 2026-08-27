import { SEJOURS } from '../data/sejours'
import { getCoverUrl } from '../utils/unsplash'
import type { SejoursResponse } from '../../shared/types/sejour'

export default defineEventHandler(async (event) => {
  const q = getQuery(event)

  const region = typeof q.region === 'string' ? q.region : ''
  const qText = typeof q.q === 'string' ? q.q.toLowerCase() : ''
  const prixMax = q.prixMax ? Number(q.prixMax) : null
  const page = q.page ? Math.max(1, Number(q.page)) : 1
  const pageSize = q.pageSize ? Math.min(50, Math.max(1, Number(q.pageSize))) : 12

  // 1) init
  let items = SEJOURS

  // 2) filtres
  if (region) items = items.filter((s) => s.region === region)
  if (prixMax !== null && !Number.isNaN(prixMax)) items = items.filter((s) => s.prixParNuit <= prixMax)
  if (qText) {
    items = items.filter((s) => {
      const hay = `${s.titre} ${s.station} ${s.region} ${s.descriptionCourte}`.toLowerCase()
      return hay.includes(qText)
    })
  }

  // 3) pagination (après filtres)
  const total = items.length
  const start = (page - 1) * pageSize
  const paged = items.slice(start, start + pageSize)

  // 4) enrichissement images
  const enriched = await Promise.all(
    paged.map(async (s) => ({
      ...s,
      coverUrl: await getCoverUrl(s.imageQuery),
    }))
  )

  const response: SejoursResponse = {
    items: enriched,
    total,
    page,
    pageSize
  }

  return response
})
