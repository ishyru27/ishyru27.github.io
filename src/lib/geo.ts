export type Point = { x: number; y: number }

// El plano mide 10 × 8 km: 100 unidades equivalen a 1 km.
export const WIDTH = 1000
export const HEIGHT = 800
// Las zonas se dibujan más allá del plano para cubrir pantallas anchas.
const BLEED = 2000
const ORIGIN = { lat: -34.56, lon: -58.48 }
const KM_PER_DEG = 111.195
const rad = (deg: number) => (deg * Math.PI) / 180

export function toLatLon({ x, y }: Point) {
  return {
    lat: ORIGIN.lat - y / 100 / KM_PER_DEG,
    lon: ORIGIN.lon + x / 100 / (KM_PER_DEG * Math.cos(rad(ORIGIN.lat))),
  }
}

/** Distancia en km entre dos puntos del plano (fórmula de haversine). */
export function distanceKm(a: Point, b: Point) {
  const p = toLatLon(a)
  const q = toLatLon(b)
  const h =
    Math.sin(rad(q.lat - p.lat) / 2) ** 2 +
    Math.cos(rad(p.lat)) * Math.cos(rad(q.lat)) * Math.sin(rad(q.lon - p.lon) / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

export function nearestIndex(from: Point, points: Point[]) {
  let best = 0
  points.forEach((p, i) => {
    if (distanceKm(from, p) < distanceKm(from, points[best])) best = i
  })
  return best
}

/** Zona del plano más próxima a `points[index]` que a cualquier otro punto. */
export function cell(index: number, points: Point[]): Point[] {
  const site = points[index]
  let poly: Point[] = [
    { x: -BLEED, y: -BLEED },
    { x: WIDTH + BLEED, y: -BLEED },
    { x: WIDTH + BLEED, y: HEIGHT + BLEED },
    { x: -BLEED, y: HEIGHT + BLEED },
  ]
  points.forEach((other, i) => {
    if (i === index) return
    const nx = other.x - site.x
    const ny = other.y - site.y
    const limit = (other.x ** 2 + other.y ** 2 - site.x ** 2 - site.y ** 2) / 2
    const side = (p: Point) => p.x * nx + p.y * ny - limit
    const next: Point[] = []
    poly.forEach((a, j) => {
      const b = poly[(j + 1) % poly.length]
      const da = side(a)
      const db = side(b)
      if (da <= 0) next.push(a)
      if (da < 0 !== db < 0 && da !== db) {
        const t = da / (da - db)
        next.push({ x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) })
      }
    })
    poly = next
  })
  return poly
}
