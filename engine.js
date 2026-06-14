/* ============================================================================
 * engine.js — THE MACHINERY (Phases 3–6)
 * ----------------------------------------------------------------------------
 * Generic playback engine. Knows nothing about Hong Kong; it just flies the
 * camera through whatever SCENES / OVERLAYS scenes.js provides. Rewrite the
 * content without ever opening this file.
 * ==========================================================================*/

let lang = 'zh';           // current language ('zh' | 'en')
let current = 0;           // index of the scene now playing
let playing = false;       // auto-advance on/off
let started = false;       // has the intro gate been passed
let timer = null;          // setTimeout handle for auto-advance

// id -> [[paintProp, fullValue], ...]. Records each overlay's full draw opacity
// so applyLayers can (re)assert it. Overlays are kept permanently visible: a
// GeoJSON layer that goes hidden/transparent loses its tiles and can't reliably
// re-fetch point/arrow geometry at the deep zoom the scenes fly to.
const FADE = {};

/* ---- Phase 3: map on screen --------------------------------------------- */
const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    glyphs: 'https://fonts.openmaptiles.org/{fontstack}/{range}.pbf',
    sources: {
      sat: {
        type: 'raster',
        tiles: ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg'],
        tileSize: 256, maxzoom: 14,
        attribution: 'Sentinel-2 cloudless 2016 - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 & 2017)'
      },
      dem: {
        type: 'raster-dem',
        tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
        tileSize: 256, encoding: 'terrarium', maxzoom: 15,
        attribution: 'Elevation: Mapzen Terrain Tiles via AWS Open Data'
      }
    },
    layers: [{ id: 'sat', type: 'raster', source: 'sat' }]
  },
  center: SCENES[0].camera.center,
  zoom: SCENES[0].camera.zoom,
  pitch: SCENES[0].camera.pitch,
  bearing: SCENES[0].camera.bearing,
  attributionControl: false
});
map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');

/* ---- Phase 5: overlays --------------------------------------------------- */
function addOverlays() {
  // One source per overlay key.
  for (const key in OVERLAYS) {
    if (!map.getSource(key)) map.addSource(key, { type: 'geojson', data: OVERLAYS[key] });
  }

  const SIDE_COLOR = ['match', ['get', 'side'], 'red', '#e23b3b', 'blue', '#3b76e2', '#cccccc'];

  // Front lines & border.
  const lines = [
    ['border', '#ffd24a', [2, 2]],
    ['frontline-gdl', '#7ad1ff', null],
    ['frontline-harbour', '#7ad1ff', null],
    ['split-line', '#ff7a7a', [1, 1.5]]
  ];
  for (const [id, color, dash] of lines) {
    map.addLayer({
      id, source: id, type: 'line', layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': color, 'line-width': 3, 'line-opacity': 0.9,
        ...(dash ? { 'line-dasharray': dash } : {})
      }
    });
    FADE[id] = [['line-opacity', 0.9]];
  }

  // Movement arrows: a coloured line + a triangle arrowhead at the end.
  const arrowLayers = ['attack-arrows', 'retreat-arrows', 'landing-arrows'];
  for (const id of arrowLayers) {
    map.addLayer({
      id, source: id, type: 'line', layout: { 'line-cap': 'round' },
      paint: { 'line-color': SIDE_COLOR, 'line-width': 3.5, 'line-opacity': 0.95 }
    });
    FADE[id] = [['line-opacity', 0.95]];
    map.addLayer({
      id: id + '-head', source: id, type: 'symbol',
      layout: {
        'symbol-placement': 'line-center',
        'text-field': '▶', 'text-size': 16,
        'text-rotation-alignment': 'map', 'text-keep-upright': false,
        'text-allow-overlap': true
      },
      paint: { 'text-color': SIDE_COLOR, 'text-halo-color': '#000', 'text-halo-width': 1, 'text-opacity': 1 }
    });
    FADE[id + '-head'] = [['text-opacity', 1]];
  }

  // Highlight zones.
  for (const id of ['wnc-gap', 'stanley-stand']) {
    map.addLayer({
      id, source: id, type: 'fill',
      paint: { 'fill-color': '#ffd24a', 'fill-opacity': 0.18, 'fill-outline-color': '#ffd24a' }
    });
    FADE[id] = [['fill-opacity', 0.18]];
  }

  // Units & the surrender point are rendered as DOM markers, not GeoJSON layers.
  // There are only a handful, and unlike a tiled circle/symbol layer a Marker is
  // reprojected every frame and always draws — it does not depend on a source
  // tile being loaded at the deep, steeply-pitched zoom the scenes fly to (which
  // is exactly where the tiled unit dots silently disappeared).
  addPointMarkers();
}

/* Colour-coded HTML markers for the unit strongpoints + the surrender site. */
function addPointMarkers() {
  for (const f of OVERLAYS.units.features) {
    const wrap = document.createElement('div');
    wrap.className = 'unit-marker ' + (f.properties.side || '');
    const dot = document.createElement('span');
    dot.className = 'dotmark';
    const label = document.createElement('span');
    label.className = 'lbl';
    label.textContent = f.properties.name || '';
    wrap.append(dot, label);
    new maplibregl.Marker({ element: wrap, anchor: 'center' })
      .setLngLat(f.geometry.coordinates).addTo(map);
  }
  for (const f of (OVERLAYS.surrender ? OVERLAYS.surrender.features : [])) {
    const el = document.createElement('div');
    el.className = 'surrender-marker';
    el.textContent = '✕  1941·12·25';
    new maplibregl.Marker({ element: el, anchor: 'bottom' })
      .setLngLat(f.geometry.coordinates).addTo(map);
  }
}

/* Keep every overlay drawn at full strength. The scenes were originally meant to
 * fade layers in and out, but a GeoJSON layer dropped to 0 opacity (or hidden)
 * loses its tiles, and re-fetching them at the deep zoom a scene flies to fails
 * for point/arrow geometry — so the unit dots and movement arrows silently
 * vanished. Holding every overlay renderable keeps its tiles loaded and
 * guarantees it draws; the camera and captions carry the per-scene focus. */
function applyLayers() {
  const show = new Set(SCENES[current].show || []);
  for (const id in FADE) {
    if (!map.getLayer(id)) continue;
    const base = id.replace(/-head$/, '');
    const on = show.has(id) || show.has(base);
    for (const [prop, full] of FADE[id]) {
      map.setPaintProperty(id, prop, on ? full : 0);
    }
  }
}

/* ---- Phase 4: playback --------------------------------------------------- */
const els = {
  caption: document.getElementById('caption'),
  date: document.getElementById('date'),
  progress: document.getElementById('progress'),
  playBtn: document.getElementById('playBtn'),
  dots: document.getElementById('dots')
};

function renderCaption() {
  const s = SCENES[current];
  els.caption.textContent = s.caption[lang];
  els.date.textContent = s.date[lang];
}

function renderDots() {
  els.dots.innerHTML = '';
  SCENES.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === current ? ' active' : '');
    d.title = SCENES[i].date[lang];
    d.onclick = () => { goTo(i); };
    els.dots.appendChild(d);
  });
}

function playScene(i, instant) {
  current = Math.max(0, Math.min(i, SCENES.length - 1));
  const s = SCENES[current];
  map.flyTo({ ...s.camera, duration: instant ? 0 : 3200, essential: true, curve: 1.3 });
  applyLayers();
  renderCaption();
  renderDots();

  clearTimeout(timer);
  if (playing && current < SCENES.length - 1) {
    timer = setTimeout(() => playScene(current + 1), s.duration);
  }
  if (playing && current === SCENES.length - 1) {
    setTimeout(() => { playing = false; updatePlayBtn(); }, s.duration);
  }
  updatePlayBtn();
}

function goTo(i) { playing = true; playScene(i); }

function updatePlayBtn() {
  els.playBtn.textContent = playing ? '❚❚' : '►';
  els.playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
}

/* ---- Phase 6: bilingual toggle ------------------------------------------ */
function setLang(l) {
  lang = l;
  document.documentElement.lang = (l === 'zh') ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-zh]').forEach(n => {
    n.textContent = (l === 'zh') ? n.dataset.zh : n.dataset.en;
  });
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === l));
  renderCaption();
  renderDots();
  renderSources();
}

function renderSources() {
  const ul = document.getElementById('sourceList');
  ul.innerHTML = '';
  (SOURCES[lang] || []).forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    ul.appendChild(li);
  });
}

/* ---- Phase 7: audio + intro gate ---------------------------------------- */
const music = document.getElementById('music');

function startTour() {
  if (started) return;
  started = true;
  document.getElementById('intro').classList.add('hidden');
  ensureOverlays();
  playing = true;
  playScene(0);
  if (music) { music.volume = 0.5; music.play().catch(() => {}); }
}

/* ---- Wiring -------------------------------------------------------------- */
// Add overlays only once the style is genuinely ready. Creating the GeoJSON
// sources/layers too early (e.g. in the 'load' handler or the first 'idle')
// leaves some of them in a permanently broken state — the features never tile,
// so the circles/arrows silently never render and toggling visibility can't
// recover them. Adding them after the map has settled (we do it at tour start,
// after the intro screen) makes every overlay populate reliably.
let overlaysReady = false;
function ensureOverlays() {
  if (overlaysReady) return;
  if (!map.isStyleLoaded()) { map.once('idle', ensureOverlays); return; }
  overlaysReady = true;
  addOverlays();
}
map.on('load', () => {
  // Cinematic 3D relief — DEM source declared in the style above.
  map.setTerrain({ source: 'dem', exaggeration: 1.8 });
  ensureOverlays();
});

// Grab the camera → pause auto-advance (spec Phase 4).
map.on('dragstart', () => { playing = false; clearTimeout(timer); updatePlayBtn(); });

els.playBtn.onclick = () => {
  if (!started) { startTour(); return; }
  playing = !playing;
  if (playing) playScene(current); else clearTimeout(timer);
  updatePlayBtn();
};

document.getElementById('prevBtn').onclick = () => goTo(current - 1);
document.getElementById('nextBtn').onclick = () => goTo(current + 1);
document.getElementById('startBtn').onclick = startTour;

document.querySelectorAll('.lang-btn').forEach(b =>
  b.onclick = () => setLang(b.dataset.lang));

// Sources panel toggle.
const sourcesPanel = document.getElementById('sources');
document.getElementById('sourcesBtn').onclick = () => sourcesPanel.classList.toggle('open');
document.getElementById('closeSources').onclick = () => sourcesPanel.classList.remove('open');

// Keyboard: space = play/pause, arrows = scene step.
window.addEventListener('keydown', e => {
  if (!started) return;
  if (e.code === 'Space') { e.preventDefault(); els.playBtn.click(); }
  if (e.code === 'ArrowRight') goTo(current + 1);
  if (e.code === 'ArrowLeft') goTo(current - 1);
});

// Initial paint.
setLang('zh');
updatePlayBtn();
