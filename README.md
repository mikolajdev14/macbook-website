# MacBook Pro product page

A single-page product site built around the assets in `public/`: the Draco
compressed MacBook GLB, the Apple SF font family, the app screenshots, and the
feature footage.

A personal front-end study. Not affiliated with Apple.

```bash
npm run dev     # http://localhost:3000
npm run build
```

## What is on the page

| Section       | Layout                   | Assets                                                                          |
| ------------- | ------------------------ | ------------------------------------------------------------------------------- |
| Hero          | Pinned WebGL scene       | `models/macbook-14-transformed.glb`, `videos/feature-5.mp4`                      |
| Display       | Full bleed zoom parallax | `screen.png`                                                                    |
| Pro apps      | Horizontal scroll pan    | `performance1-4.png`, `performance7.png`                                         |
| Intelligence  | Z-axis card cascade      | `title.png`, `highlight-bg.png`, `videos/feature-1.mp4`, `videos/feature-3.mp4` |
| What else     | Asymmetric bento         | `videos/game.mp4`, `videos/feature-2.mp4`, `battery.png`, `sun.png`, `ai.png`   |
| Configure     | Comparison cards         | `videos/hero.mp4`                                                               |

## The 3D scene

`components/three/` renders the GLB through react-three-fiber. Three details
are worth knowing before editing it:

- **Draco.** The models are Draco compressed, so the decoder is vendored into
  `public/draco/` (copied from `three/examples/jsm/libs/draco/gltf/`) rather
  than fetched from a CDN. `useGLTF(url, "/draco/")` points at it.
- **The live screen.** The GLB has hashed material names. `sfCQkHOWyrsLmor` is
  the display panel, and it gets swapped for an unlit material carrying a
  `VideoTexture`. That panel's UV island runs bottom-up, hence `flipY = true`
  where glTF would normally want `false`.
- **Framing.** The fit is recomputed per frame against the silhouette that is
  actually on screen. A turned laptop is half again as wide as a square-on
  one, and anything dollied towards the camera projects larger than it
  measures at the pivot plane, so fitting to the model's width alone runs the
  three-quarter and face-on poses off the edge of the canvas. `MAX_BREATH`
  caps how far the model may grow as it turns square. See `MacbookModel.tsx`.

Scroll drives the choreography through a mutable ref rather than React state,
so turning the model never re-renders the tree. The render loop is gated on
`useInView`, so it stops once the hero leaves the screen.

## Motion and preferences

Everything animates on `transform` and `opacity` only. `prefers-reduced-motion`
is a real second build, not a switch that leaves dead scroll behind: the hero
becomes a static product shot with the supporting copy in a plain band, the
horizontal pan becomes a scroll-snap row, and the parallax section collapses to
a single screen. The preference is read through `useSyncExternalStore`
(`components/ui/useReducedMotionSafe.ts`) so the server and the client agree
during hydration.

Section videos carry a poster frame (`public/videos/posters/`, generated with
ffmpeg) and only fetch their source once they are on screen.

## Design system

Dark only, by design. Tokens live in `app/globals.css`.

- One radius scale: pills for anything interactive, `2rem` outer card shells
  with `1.625rem` inner cores for the concentric double bezel.
- One accent (`--accent`, Apple's dark mode system blue) used only for focus
  and selection. Primary buttons are white on near black.
- Two easing curves, `--ease-out-expo` and `--ease-glide`. No `linear`, no
  `ease-in-out`.
- Type is the SF family from `public/fonts`, loaded through `next/font/local`
  across nine weights.
