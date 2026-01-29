export type Region = 'Alpes' | 'Pyrénées' | 'Jura' | 'Vosges'

export type Sejour = {
  id: number
  slug: string
  titre: string
  station: string
  region: Region
  pays: 'FR'
  descriptionCourte: string
  descriptionLongue: string
  prixParNuit: number
  devise: 'EUR'
  rating: number
  reviewsCount: number
  capacite: number
  surfaceM2: number
  amenities: string[]
  coords: { lat: number; lng: number }
  imageQuery: string
}

const STATIONS: Array<{ station: string; region: Region; coords: { lat: number; lng: number }; q: string }> = [
  { station: 'Val Thorens', region: 'Alpes', coords: { lat: 45.297, lng: 6.580 }, q: 'val thorens ski resort' },
  { station: 'Les Arcs', region: 'Alpes', coords: { lat: 45.572, lng: 6.828 }, q: 'les arcs france chalet snow' },
  { station: 'Tignes', region: 'Alpes', coords: { lat: 45.469, lng: 6.909 }, q: 'tignes ski resort' },
  { station: 'Méribel', region: 'Alpes', coords: { lat: 45.396, lng: 6.565 }, q: 'meribel chalet snow' },
  { station: 'Courchevel', region: 'Alpes', coords: { lat: 45.415, lng: 6.635 }, q: 'courchevel ski chalet' },
  { station: 'Chamonix', region: 'Alpes', coords: { lat: 45.923, lng: 6.869 }, q: 'chamonix mont blanc winter' },
  { station: 'La Plagne', region: 'Alpes', coords: { lat: 45.508, lng: 6.676 }, q: 'la plagne ski resort' },
  { station: 'Les Menuires', region: 'Alpes', coords: { lat: 45.323, lng: 6.538 }, q: 'les menuires ski resort' },
  { station: 'Avoriaz', region: 'Alpes', coords: { lat: 46.188, lng: 6.775 }, q: 'avoriaz ski resort' },
  { station: 'Morzine', region: 'Alpes', coords: { lat: 46.179, lng: 6.707 }, q: 'morzine winter chalet' },

  { station: 'Gourette', region: 'Pyrénées', coords: { lat: 42.960, lng: -0.337 }, q: 'gourette ski pyrenees' },
  { station: 'Cauterets', region: 'Pyrénées', coords: { lat: 42.890, lng: -0.114 }, q: 'cauterets ski resort' },
  { station: 'Saint-Lary', region: 'Pyrénées', coords: { lat: 42.814, lng: 0.322 }, q: 'saint lary ski' },
  { station: 'Font-Romeu', region: 'Pyrénées', coords: { lat: 42.505, lng: 2.033 }, q: 'font romeu winter' },
  { station: 'Peyragudes', region: 'Pyrénées', coords: { lat: 42.793, lng: 0.402 }, q: 'peyragudes ski resort' },

  { station: 'Les Rousses', region: 'Jura', coords: { lat: 46.485, lng: 6.063 }, q: 'les rousses jura snow' },
  { station: 'Métabief', region: 'Jura', coords: { lat: 46.772, lng: 6.350 }, q: 'metabief ski resort' },

  { station: 'Gérardmer', region: 'Vosges', coords: { lat: 48.073, lng: 6.877 }, q: 'gerardmer winter' },
  { station: 'La Bresse', region: 'Vosges', coords: { lat: 48.048, lng: 6.974 }, q: 'la bresse hohneck snow' },
]

const TITLES = ['Résidence Premium', 'Chalet Family', 'Studio Confort', 'Appart Vue Pistes', 'Hôtel & Spa', 'Chalet Cosy']
const AMENITIES_POOL = ['Wifi', 'Spa', 'Piscine', 'Parking', 'Local à ski', 'Balcon', 'Cuisine équipée', 'Sauna', 'Navette', 'Vue montagne']

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function pickAmenities(seed: number) {
  const count = 4 + (seed % 4) // 4..7
  const out: string[] = []
  for (let i = 0; i < AMENITIES_POOL.length && out.length < count; i++) {
    const idx = (seed + i * 3) % AMENITIES_POOL.length
    const a = AMENITIES_POOL[idx]
    if (!out.includes(a)) out.push(a)
  }
  return out
}

export const SEJOURS: Sejour[] = Array.from({ length: 40 }).map((_, i) => {
  const st = STATIONS[i % STATIONS.length]
  const title = TITLES[i % TITLES.length]
  const titre = `${st.station} – ${title}`
  const slug = slugify(`${st.station}-${title}-${i + 1}`)
  const prixParNuit = 70 + (i % 10) * 12 + (st.region === 'Alpes' ? 20 : 0)
  const rating = Math.round((4.0 + ((i % 7) * 0.1)) * 10) / 10 // 4.0..4.6
  const reviewsCount = 30 + (i * 11) % 260

  const capacite = 2 + (i % 5) * 2 // 2,4,6,8,10
  const surfaceM2 = 18 + (i % 8) * 6 // 18..60

  return {
    id: i + 1,
    slug,
    titre,
    station: st.station,
    region: st.region,
    pays: 'FR',
    descriptionCourte: `Séjour au ski à ${st.station}, idéal pour ${capacite <= 4 ? 'couples & petites familles' : 'familles & groupes'}.`,
    descriptionLongue: `Hébergement "${title}" à ${st.station}. Accès rapide aux pistes, services pratiques et équipements sélectionnés. Parfait pour un séjour de 3 à 7 nuits.`,
    prixParNuit,
    devise: 'EUR',
    rating,
    reviewsCount,
    capacite,
    surfaceM2,
    amenities: pickAmenities(i + 7),
    coords: st.coords,
    imageQuery: st.q,
  }
})
