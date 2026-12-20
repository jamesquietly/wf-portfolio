import { geoDistance } from 'd3-geo'
import {
  animate,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion'
import { useCallback, useRef, useState } from 'react'

export type GlobeCamera = {
  lng: MotionValue<number>
  lat: MotionValue<number>
  zoom: MotionValue<number>
  /** True while the camera is moving (flying or idle-spinning). Use it to pick coarse vs fine detail. */
  moving: boolean
  flyTo: (center: [number, number], zoom: number) => void
  /** Zoom back out to the whole globe and spin slowly. */
  idle: () => void
}

const EASE = [0.65, 0, 0.35, 1] as const
const IDLE_LAT = 18
const IDLE_SPEED = 0.005 // degrees per ms

/** Longitude equivalent to `target` that lies within ±180° of `from`, so the globe takes the short way round. */
function nearestLng(from: number, target: number) {
  const delta = ((((target - from) % 360) + 540) % 360) - 180
  return from + delta
}

export function useGlobeCamera(): GlobeCamera {
  const lng = useMotionValue(-20)
  const lat = useMotionValue(IDLE_LAT)
  const zoom = useMotionValue(1)
  const reduceMotion = useReducedMotion()

  const [flying, setFlying] = useState(false)
  const [spinning, setSpinning] = useState(false)
  const controls = useRef<AnimationPlaybackControls[]>([])
  const flightId = useRef(0)
  const spinRef = useRef(false)

  const stopAll = () => {
    controls.current.forEach((c) => c.stop())
    controls.current = []
  }

  const run = useCallback(
    (center: [number, number], targetZoom: number, then?: () => void) => {
      stopAll()
      const id = ++flightId.current
      const fromLng = lng.get()
      const fromLat = lat.get()
      const toLng = nearestLng(fromLng, center[0])

      if (reduceMotion) {
        lng.set(toLng)
        lat.set(center[1])
        zoom.set(targetZoom)
        setFlying(false)
        then?.()
        return
      }

      const dist = geoDistance([fromLng, fromLat], center) // radians, 0..π
      const duration = 1.1 + dist * 0.85
      const fromZoom = zoom.get()
      // For longer hops, pull back mid-flight so the viewer sees where they're travelling.
      const pullBack = Math.max(0.95, 2.4 - dist * 1.2)
      const zoomFrames =
        dist > 0.35 && pullBack < Math.min(fromZoom, targetZoom)
          ? [fromZoom, pullBack, targetZoom]
          : [fromZoom, targetZoom]

      setFlying(true)
      const done = () => {
        if (id !== flightId.current) return
        setFlying(false)
        then?.()
      }
      controls.current = [
        animate(lng, toLng, { duration, ease: EASE, onComplete: done }),
        animate(lat, center[1], { duration, ease: EASE }),
        animate(zoom, zoomFrames, { duration, ease: 'easeInOut' }),
      ]
    },
    [lng, lat, zoom, reduceMotion],
  )

  const flyTo = useCallback(
    (center: [number, number], targetZoom: number) => {
      spinRef.current = false
      setSpinning(false)
      run(center, targetZoom)
    },
    [run],
  )

  const idle = useCallback(() => {
    spinRef.current = false
    setSpinning(false)
    run([lng.get(), IDLE_LAT], 1, () => {
      if (reduceMotion) return
      spinRef.current = true
      setSpinning(true)
    })
  }, [run, lng, reduceMotion])

  useAnimationFrame((_, delta) => {
    if (spinRef.current) lng.set(lng.get() + delta * IDLE_SPEED)
  })

  return { lng, lat, zoom, moving: flying || spinning, flyTo, idle }
}
