import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef } from 'react'
import { STOPS, type Stop } from '../data/countries'
import type { GlobeCamera } from '../hooks/useGlobeCamera'
import { borders, land, shapeFor } from '../lib/geo'

type Props = {
  camera: GlobeCamera
  active: Stop | null
  onSelect: (id: string) => void
}

const graticule = geoGraticule10()

export function Globe({ camera, active, onSelect }: Props) {
  const { lng, lat, zoom, moving } = camera
  const reduceMotion = useReducedMotion()
  const shapes = useMemo(() => STOPS.map((s) => ({ stop: s, shape: shapeFor(s.isoIds) })), [])

  const wrapRef = useRef<HTMLDivElement>(null)
  const size = useRef({ w: 0, h: 0 })
  const detailed = useRef(false)
  const activeRef = useRef<Stop | null>(active)

  const svgRef = useRef<SVGSVGElement>(null)
  const sphereRefs = useRef<SVGCircleElement[]>([])
  const gratRef = useRef<SVGPathElement>(null)
  const landRef = useRef<SVGPathElement>(null)
  const borderRef = useRef<SVGPathElement>(null)
  const stopRefs = useRef<Record<string, SVGPathElement | null>>({})
  const markerRef = useRef<SVGGElement>(null)

  const frame = useRef(0)

  const draw = () => {
    frame.current = 0
    const { w, h } = size.current
    if (!w || !h) return
    const fine = detailed.current
    const radius = Math.min(w, h) * 0.4 * zoom.get()
    const cx = w / 2
    const cy = h / 2
    const center: [number, number] = [lng.get(), lat.get()]
    const projection = geoOrthographic()
      .rotate([-center[0], -center[1]])
      .scale(radius)
      .translate([cx, cy])
      .clipAngle(90)
      .precision(fine ? 0.3 : 0.7)
    const path = geoPath(projection)

    svgRef.current?.setAttribute('viewBox', `0 0 ${w} ${h}`)
    sphereRefs.current.forEach((c) => {
      const scale = Number(c.dataset.scale ?? 1)
      c.setAttribute('cx', String(cx))
      c.setAttribute('cy', String(cy))
      c.setAttribute('r', String(radius * scale))
    })
    gratRef.current?.setAttribute('d', path(graticule) ?? '')
    landRef.current?.setAttribute('d', path(fine ? land.fine : land.coarse) ?? '')
    borderRef.current?.setAttribute('d', path(fine ? borders.fine : borders.coarse) ?? '')
    for (const { stop, shape } of shapes) {
      stopRefs.current[stop.id]?.setAttribute('d', path(fine ? shape.fine : shape.coarse) ?? '')
    }

    const marker = markerRef.current
    const a = activeRef.current
    if (marker) {
      const visible = a && geoDistance(a.center, center) < Math.PI / 2 - 0.05
      const p = a && visible ? projection(a.center) : null
      if (p) {
        marker.setAttribute('transform', `translate(${p[0]} ${p[1]})`)
        marker.style.display = ''
      } else {
        marker.style.display = 'none'
      }
    }
  }

  const schedule = () => {
    if (!frame.current) frame.current = requestAnimationFrame(draw)
  }

  // Redraw whenever a camera value changes. Paths are written straight to the DOM, so React doesn't re-render per frame.
  useEffect(() => {
    const unsubs = [lng, lat, zoom].map((mv) => mv.on('change', schedule))
    return () => {
      unsubs.forEach((u) => u())
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lng, lat, zoom])

  // Coarse shapes while moving, fine shapes once the camera settles.
  useEffect(() => {
    detailed.current = !moving
    schedule()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moving])

  useEffect(() => {
    activeRef.current = active
    schedule()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      size.current = { w: entry.contentRect.width, h: entry.contentRect.height }
      schedule()
    })
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const setSphere = (i: number) => (el: SVGCircleElement | null) => {
    if (el) sphereRefs.current[i] = el
  }

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <svg
        ref={svgRef}
        className="h-full w-full"
        role="img"
        aria-label={active ? `Globe focused on ${active.name}` : 'Rotating globe of project locations'}
      >
        <defs>
          <radialGradient id="atmosphere">
            <stop offset="0.84" stopColor="#4ade80" stopOpacity="0.22" />
            <stop offset="1" stopColor="#4ade80" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ocean" cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="#123247" />
            <stop offset="1" stopColor="#07121c" />
          </radialGradient>
          <radialGradient id="shade" cx="0.4" cy="0.35" r="0.7">
            <stop offset="0.55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.5" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle ref={setSphere(0)} data-scale="1.14" fill="url(#atmosphere)" />
        <circle ref={setSphere(1)} fill="url(#ocean)" />
        <path ref={gratRef} fill="none" stroke="#9fd6ff" strokeOpacity="0.07" strokeWidth="0.6" />
        <path ref={landRef} fill="var(--color-land)" />
        <path ref={borderRef} fill="none" stroke="#0b1620" strokeWidth="0.6" strokeOpacity="0.9" />

        {shapes.map(({ stop }) => {
          const isActive = active?.id === stop.id
          return (
            <path
              key={stop.id}
              ref={(el) => {
                stopRefs.current[stop.id] = el
              }}
              onClick={() => onSelect(stop.id)}
              className="cursor-pointer transition-[fill,fill-opacity] duration-700"
              fill="var(--color-accent)"
              fillOpacity={isActive ? 0.9 : 0.22}
              stroke="var(--color-accent)"
              strokeOpacity={isActive ? 1 : 0.35}
              strokeWidth={isActive ? 1 : 0.5}
              filter={isActive ? 'url(#glow)' : undefined}
            >
              <title>{stop.name}</title>
            </path>
          )
        })}

        <circle ref={setSphere(2)} fill="url(#shade)" pointerEvents="none" />

        <g ref={markerRef} pointerEvents="none" style={{ display: 'none' }}>
          {!reduceMotion && (
            <motion.circle
              r={6}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={1.5}
              initial={{ r: 6, opacity: 0.9 }}
              animate={{ r: 26, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
          <circle r={4.5} fill="var(--color-accent)" stroke="#07121c" strokeWidth={2} />
        </g>
      </svg>
    </div>
  )
}
