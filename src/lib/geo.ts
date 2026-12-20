import type { Feature, FeatureCollection, MultiLineString } from 'geojson'
import { feature, mesh } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import countries50 from 'world-atlas/countries-50m.json'
import countries110 from 'world-atlas/countries-110m.json'
import land110 from 'world-atlas/land-110m.json'
import land50 from 'world-atlas/land-50m.json'

type CountriesTopo = Topology<{ countries: GeometryCollection<{ name: string }> }>
type LandTopo = Topology<{ land: GeometryCollection }>

const c50 = countries50 as unknown as CountriesTopo
const c110 = countries110 as unknown as CountriesTopo
const l50 = land50 as unknown as LandTopo
const l110 = land110 as unknown as LandTopo

/**
 * Two levels of detail. The coarse (110m) shapes are cheap enough to reproject
 * on every animation frame. The fine (50m) shapes are drawn once the camera stops.
 */
export const land = {
  coarse: feature(l110, l110.objects.land) as FeatureCollection,
  fine: feature(l50, l50.objects.land) as FeatureCollection,
}

const interior = (a: unknown, b: unknown) => a !== b
export const borders = {
  coarse: mesh(c110, c110.objects.countries, interior) as MultiLineString,
  fine: mesh(c50, c50.objects.countries, interior) as MultiLineString,
}

/** Features grouped by ISO id. Some ids are shared (e.g. 036 = Australia + Ashmore and Cartier Is.). */
const byId = (topo: CountriesTopo) => {
  const map = new Map<string, Feature[]>()
  for (const f of (feature(topo, topo.objects.countries) as FeatureCollection).features) {
    if (f.id == null) continue
    const id = String(f.id)
    map.set(id, [...(map.get(id) ?? []), f])
  }
  return map
}
const fineById = byId(c50)
const coarseById = byId(c110)

export type Shape = { coarse: FeatureCollection; fine: FeatureCollection }

/**
 * Highlight shape for a set of countries at both levels of detail. Small territories
 * (Hong Kong, Malta…) are missing from the 110m data, so they fall back to 50m.
 */
export function shapeFor(isoIds: readonly string[]): Shape {
  const pick = (primary: Map<string, Feature[]>) =>
    isoIds.flatMap((id) => primary.get(id) ?? fineById.get(id) ?? [])
  return {
    coarse: { type: 'FeatureCollection', features: pick(coarseById) },
    fine: { type: 'FeatureCollection', features: pick(fineById) },
  }
}
