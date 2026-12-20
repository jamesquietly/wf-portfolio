# Wilson Fong — Portfolio

A scroll-driven portfolio. While you scroll through the project cards, a 3D globe rotates and zooms to each country.

**Stack:** Vite · React · TypeScript · Framer Motion · d3-geo · topojson-client · world-atlas (Natural Earth) · Tailwind CSS v4

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Editing content
- **Countries & projects:** `src/data/countries.ts`. Each stop has a camera `center` `[lng, lat]`, a `zoom` (1 = whole globe), the ISO numeric ids to highlight, and its `projects`. Project text is placeholder for now.
- **Skills:** `src/components/Skills.tsx`
- **Hero copy:** `src/components/Hero.tsx`
- **Contact links:** `src/components/Contact.tsx` (still `#` placeholders)

## How the globe works
`src/components/Globe.tsx` projects Natural Earth shapes with `geoOrthographic` and writes SVG path data straight to the DOM on every Framer Motion value change, so React doesn't re-render each frame. While the camera moves it draws coarse 110m shapes. Once the camera settles it redraws with the detailed 50m shapes. The camera logic (shortest-path rotation, pull-back on long hops, idle spin) lives in `src/hooks/useGlobeCamera.ts`.
