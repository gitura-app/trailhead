export interface Point {
  lat: number
  lon: number
}

const R = 6371

/** Great-circle distance in kilometres. */
export function distance(a: Point, b: Point): number {
  const dLat = rad(b.lat - a.lat)
  const dLon = rad(b.lon - a.lon)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function rad(deg: number): number {
  return (deg * Math.PI) / 180
}

export type Unit = 'km' | 'mi'

const KM_PER_MI = 1.609

export function formatDistance(km: number, unit: Unit = 'km', digits = 1): string {
  const value = unit === 'mi' ? km / KM_PER_MI : km
  return `${value.toFixed(digits)} ${unit}`
}

/** @deprecated use formatDistance */
export const formatKm = (km: number) => formatDistance(km)
