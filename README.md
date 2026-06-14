# 香港保衛戰 1941 · Battle of Hong Kong — Cinematic Narrated History Map

A self-contained, auto-playing, narrated, camera-flying map tour over real
terrain, built to the spec **"Build a Cinematic Narrated History Map."**
Cinematic `flyTo` camera (tilt + rotation), Esri satellite basemap, colour-coded
sides, front lines, movement arrows, a bilingual (中／EN) UI, an audio intro
gate, and a Sources panel.

No build step, no framework, no API key. Just static files.

## Run it
```bash
cd hongkonghistorymap
python3 -m http.server 8000      # then open http://localhost:8000
```
(Opening `index.html` directly via `file://` also works — all data is inline,
so there are no fetch/CORS issues.)

## The one idea (content ⟂ engine)
- **`scenes.js` — the content.** The `SCENES` array (one row per scene:
  camera, duration, bilingual caption, which layers to show), the `OVERLAYS`
  GeoJSON (front lines, units, arrows, zones), and the `SOURCES` list.
  **Rewrite the whole narrative here without touching the engine.**
- **`engine.js` — the machinery.** Generic playback: flies the camera, swaps
  captions, toggles layers, pauses on drag, handles the language toggle and the
  intro/audio gate. Knows nothing about Hong Kong.
- `index.html` / `style.css` — the shell and look.

## Edit the story
1. **Script** each scene as a row in `SCENES` (date, camera, `caption.{zh,en}`,
   `show: [...]`).
2. **Georeference** in [geojson.io](https://geojson.io) — drop points, draw
   front lines/arrows — and paste the GeoJSON into `OVERLAYS`. Give each feature
   a `layer` (matching a `show` id) and, for units/arrows, a `side` of
   `red`/`blue`. (Google Maps right-click → "What's here?" also gives lat/lng.)
3. Reload. The dots, timeline, and captions update automatically.

## Music (optional, Phase 7)
Drop an `mp3` named `music.mp3` in this folder (a CC track, Suno, or skip).
Browsers block autoplay, so the **Begin** button is the gate that starts both
the tour and the music. With no file present, the tour runs silently.

## Honesty (Phase 8)
- Imagery is **present-day**; the 1941 coastline differed (reclamation). Shown
  in the intro disclaimer.
- Unit positions/dates are **approximate**, drawn from published histories
  listed in the in-app **Sources** panel — not invented by a model.

## Publish (Phase 9)
Static files, so any of: **Netlify Drop** (drag the folder),
**GitHub Pages**, or **Vercel**.

## Optional later
- Real 3D terrain relief via a free **MapTiler** key + `map.setTerrain(...)`.
- Gunfire/weather VFX — eye-candy; the legible version ships first.
