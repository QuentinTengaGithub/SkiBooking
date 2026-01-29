import { SEJOURS } from '../../data/sejours'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const sejour = SEJOURS.find((s) => s.slug === slug)
  if (!sejour) {
    throw createError({ statusCode: 404, statusMessage: 'Séjour introuvable' })
  }
  return sejour
})
