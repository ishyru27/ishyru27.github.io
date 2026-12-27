import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { cell, distanceKm, HEIGHT, nearestIndex, toLatLon, WIDTH, type Point } from '../lib/geo'

const pharmacies: Point[] = [
  { x: 150, y: 150 },
  { x: 430, y: 110 },
  { x: 790, y: 170 },
  { x: 270, y: 390 },
  { x: 590, y: 350 },
  { x: 880, y: 460 },
  { x: 130, y: 650 },
  { x: 450, y: 660 },
  { x: 740, y: 680 },
]
const cells = pharmacies.map((_, i) =>
  cell(i, pharmacies).map((p) => `${p.x},${p.y}`).join(' '),
)
const clamp = (n: number, max: number) => Math.min(max - 25, Math.max(25, n))
const format = (n: number, digits: number) =>
  n.toLocaleString('es-AR', { minimumFractionDigits: digits, maximumFractionDigits: digits })

export function NearestPharmacy() {
  const [patient, setPatient] = useState<Point>({ x: 655, y: 515 })
  const nearest = nearestIndex(patient, pharmacies)
  const target = pharmacies[nearest]
  const { lat, lon } = toLatLon(patient)

  const moveTo = (x: number, y: number) =>
    setPatient({ x: clamp(x, WIDTH), y: clamp(y, HEIGHT) })

  function onClick(e: MouseEvent<HTMLButtonElement>) {
    if (e.detail === 0) return // activado con teclado: no hay coordenadas
    const matrix = e.currentTarget.querySelector('svg')?.getScreenCTM()
    if (!matrix) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
    moveTo(p.x, p.y)
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowLeft: [-25, 0], ArrowRight: [25, 0], ArrowUp: [0, -25], ArrowDown: [0, 25] }[e.key]
    if (!step) return
    e.preventDefault()
    moveTo(patient.x + step[0], patient.y + step[1])
  }

  return (
    <figure className="finder">
      <button
        type="button"
        className="plane"
        onClick={onClick}
        onKeyDown={onKeyDown}
        aria-label="Plano de ejemplo. Toca un punto o usa las flechas para mover al paciente."
      >
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          {cells.map((points, i) => (
            <polygon key={i} points={points} className={i === nearest ? 'cell on' : `cell tone${i % 3}`} />
          ))}
          <circle className="reach" cx={patient.x} cy={patient.y} r={Math.hypot(target.x - patient.x, target.y - patient.y)} />
          <line className="route" x1={patient.x} y1={patient.y} x2={target.x} y2={target.y} />
          {pharmacies.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y})`} className={i === nearest ? 'cross on' : 'cross'}>
              <path d="M-12-36h24v24h24v24h-24v24h-24v-24h-24v-24h24z" />
            </g>
          ))}
          <circle className="patient" cx={patient.x} cy={patient.y} r="20" />
        </svg>
      </button>
      <figcaption>
        <p className="result" aria-live="polite">
          La farmacia más cercana está a <strong>{format(distanceKm(patient, target), 2)} km</strong>
        </p>
        <p>
          Toca el plano para mover al paciente ({format(lat, 4)}; {format(lon, 4)}). Es la idea de
          api-pharmacy, recreada aquí con farmacias de ejemplo.
        </p>
      </figcaption>
    </figure>
  )
}
