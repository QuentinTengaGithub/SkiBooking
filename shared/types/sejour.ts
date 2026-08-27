export type Region = 'Alpes' | 'Pyrénées' | 'Jura' | 'Vosges'

// Définition de séjour partagée entre le serveur, les pages et le store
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
    coords: {
        lat: number
        lng: number
    }
    imageQuery: string
}

export type SejourListItem = Sejour & {
    coverUrl: string
}

export type SejoursResponse = {
    items: SejourListItem[]
    total: number
    page: number
    pageSize: number
}