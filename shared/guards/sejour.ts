import type { Sejour } from '../types/sejour'

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null
}

export function isSejour(value: unknown): value is Sejour {
    // tout le contenu actuel de ta fonction
    if (!isRecord(value)) {
        return false
    }

    const obj = value

    return (
        typeof obj.id === 'number' &&
        typeof obj.slug === 'string' &&
        typeof obj.titre === 'string' &&
        typeof obj.station === 'string' &&
        (
            obj.region === 'Alpes' ||
            obj.region === 'Pyrénées' ||
            obj.region === 'Jura' ||
            obj.region === 'Vosges'
        ) &&
        obj.pays === 'FR' &&
        typeof obj.descriptionCourte === 'string' &&
        typeof obj.descriptionLongue === 'string' &&
        typeof obj.prixParNuit === 'number' &&
        obj.devise === 'EUR' &&
        typeof obj.rating === 'number' &&
        typeof obj.reviewsCount === 'number' &&
        typeof obj.capacite === 'number' &&
        typeof obj.surfaceM2 === 'number' &&
        Array.isArray(obj.amenities) &&
        obj.amenities.every(item => typeof item === 'string') &&
        isRecord(obj.coords) &&
        typeof obj.coords.lat === 'number' &&
        typeof obj.coords.lng === 'number' &&
        typeof obj.imageQuery === 'string'
    )
}