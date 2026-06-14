/* ============================================================================
 * scenes.js — THE CONTENT (Phase 1: the scene script)
 * ----------------------------------------------------------------------------
 * This file is pure data. You can rewrite the entire narrative here without
 * touching engine.js. One object per scene:
 *   camera   : MapLibre flyTo target (center [lng,lat], zoom, pitch, bearing)
 *   duration : ms the scene holds before auto-advancing
 *   caption  : { zh, en } narration, 1–2 sentences per language
 *   show     : layer ids to make visible when this scene plays
 *   date     : short label shown in the timeline / HUD
 *
 * Subject: The Battle of Hong Kong, 8–25 December 1941 (18 days).
 * Sides:   red  = Imperial Japanese Army (38th Division, 23rd Army)
 *          blue = Allied garrison (British, Canadian, Indian, HK volunteers)
 * Positions are approximate, drawn from published histories — see SOURCES.
 * Imagery is present-day; the 1941 coastline (esp. reclamation) differed.
 * ==========================================================================*/

const SCENES = [
  {
    date: { zh: '1941·12·08', en: 'Dec 8, 1941' },
    camera: { center: [114.12, 22.40], zoom: 10.2, pitch: 50, bearing: -18 },
    duration: 9000,
    show: ['border', 'frontline-gdl'],
    caption: {
      zh: '1941年12月8日清晨，日軍第三十八師團越過深圳河南下，同時空襲啟德機場。香港保衛戰爆發。',
      en: 'At dawn on 8 December 1941, the Japanese 38th Division crossed the Sham Chun River as bombers struck Kai Tak. The Battle of Hong Kong had begun.'
    }
  },
  {
    date: { zh: '1941·12·08', en: 'Dec 8, 1941' },
    camera: { center: [114.13, 22.37], zoom: 11.6, pitch: 58, bearing: 8 },
    duration: 9000,
    show: ['frontline-gdl', 'labels-gdl'],
    caption: {
      zh: '守軍據守橫貫新界的「醉酒灣防線」，從葵涌經城門水塘伸延至西貢，企圖拖延敵軍。',
      en: 'The defenders held the Gin Drinkers Line, a chain of pillboxes running from Gin Drinkers Bay through the Shing Mun Redoubt to Sai Kung.'
    }
  },
  {
    date: { zh: '1941·12·09', en: 'Dec 9–10' },
    camera: { center: [114.148, 22.385], zoom: 13.4, pitch: 62, bearing: 22 },
    duration: 9000,
    show: ['frontline-gdl', 'units', 'attack-arrows'],
    caption: {
      zh: '12月9日夜，日軍突襲城門碉堡。這座防線的樞紐不足數小時便告失守，遠超守軍預期。',
      en: 'On the night of 9 December the Shing Mun Redoubt — the keystone of the line — fell in hours, far faster than the garrison had planned for.'
    }
  },
  {
    date: { zh: '1941·12·11', en: 'Dec 11–13' },
    camera: { center: [114.17, 22.32], zoom: 11.8, pitch: 60, bearing: 5 },
    duration: 9000,
    show: ['units', 'attack-arrows', 'retreat-arrows'],
    caption: {
      zh: '防線崩潰，守軍奉命撤離九龍半島，退守香港島。日軍進佔市區，兵臨維多利亞港北岸。',
      en: 'With the line broken, the garrison abandoned the Kowloon peninsula and withdrew to Hong Kong Island as Japanese forces reached the north shore of the harbour.'
    }
  },
  {
    date: { zh: '1941·12·13', en: 'Dec 13 & 17' },
    camera: { center: [114.18, 22.30], zoom: 12.4, pitch: 64, bearing: -8 },
    duration: 8500,
    show: ['units', 'frontline-harbour'],
    caption: {
      zh: '日軍兩度遣使勸降，皆被港督楊慕琦拒絕。隔著海港，雙方炮火相向。',
      en: 'Twice the Japanese demanded surrender; twice Governor Mark Young refused. Across the harbour, the two sides traded artillery fire.'
    }
  },
  {
    date: { zh: '1941·12·18', en: 'Dec 18' },
    camera: { center: [114.205, 22.293], zoom: 13.2, pitch: 66, bearing: 18 },
    duration: 9000,
    show: ['units', 'landing-arrows'],
    caption: {
      zh: '12月18日夜，日軍三個聯隊強渡海港，在北角至筲箕灣一帶登陸，戰火燒上港島。',
      en: 'On the night of 18 December three Japanese regiments crossed the harbour and landed between North Point and Shau Kei Wan. The fighting reached the island.'
    }
  },
  {
    date: { zh: '1941·12·19', en: 'Dec 19' },
    camera: { center: [114.187, 22.268], zoom: 14.2, pitch: 68, bearing: 30 },
    duration: 9500,
    show: ['units', 'landing-arrows', 'wnc-gap'],
    caption: {
      zh: '黃泥涌峽爆發全役最慘烈的戰鬥。加拿大旅指揮官羅遜准將陣亡，是役英軍最高階殉職者。',
      en: 'The bloodiest fighting of the battle erupted at Wong Nai Chung Gap. Brigadier Lawson, the Canadian commander, was killed — the highest-ranking British officer to die in the campaign.'
    }
  },
  {
    date: { zh: '1941·12·20', en: 'Dec 20–22' },
    camera: { center: [114.185, 22.265], zoom: 12.6, pitch: 64, bearing: 12 },
    duration: 9000,
    show: ['units', 'split-line'],
    caption: {
      zh: '日軍直插港島心臟，將守軍一分為二，東西兩翼互相隔絕，再難協同作戰。',
      en: 'Driving into the centre of the island, the Japanese split the garrison in two, severing the eastern and western brigades from one another.'
    }
  },
  {
    date: { zh: '1941·12·23', en: 'Dec 23–24' },
    camera: { center: [114.213, 22.218], zoom: 13.6, pitch: 66, bearing: -14 },
    duration: 9000,
    show: ['units', 'stanley-stand'],
    caption: {
      zh: '守軍退守赤柱半島作最後抵抗，但供水水塘相繼失陷，全島陷入斷水絕境。',
      en: 'The defenders made a last stand on the Stanley peninsula, but with the reservoirs captured the island was running out of water.'
    }
  },
  {
    date: { zh: '1941·12·25', en: 'Dec 25' },
    camera: { center: [114.172, 22.293], zoom: 14.0, pitch: 60, bearing: 0 },
    duration: 11000,
    show: ['units', 'surrender'],
    caption: {
      zh: '12月25日「黑色聖誕」，楊慕琦於半島酒店簽署降書。香港淪陷，「三年零八個月」的日佔時期就此開始。',
      en: 'On "Black Christmas", 25 December 1941, Governor Young surrendered at the Peninsula Hotel. Hong Kong fell, beginning three years and eight months of occupation.'
    }
  }
];

/* GeoJSON overlays. Kept inline so the whole piece runs from one folder with
 * no fetch / CORS / server needed. Edit geometry in geojson.io and paste here.
 * Each Feature's `layer` property maps to a `show` id used by the scenes above. */
const OVERLAYS = {
  // Sham Chun (Shenzhen) River — the 1941 border the invasion crossed.
  border: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'border' },
      geometry: { type: 'LineString', coordinates: [
        [113.93, 22.50], [114.00, 22.50], [114.07, 22.51], [114.14, 22.53],
        [114.22, 22.54], [114.30, 22.55], [114.38, 22.56]
      ]}
    }]
  },

  // Gin Drinkers Line — the mainland defensive line.
  'frontline-gdl': {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'frontline-gdl' },
      geometry: { type: 'LineString', coordinates: [
        [114.10, 22.355], [114.125, 22.375], [114.148, 22.385],
        [114.20, 22.40], [114.255, 22.405], [114.31, 22.38]
      ]}
    }]
  },

  // Harbour front line once Kowloon was abandoned.
  'frontline-harbour': {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'frontline-harbour' },
      geometry: { type: 'LineString', coordinates: [
        [114.13, 22.305], [114.17, 22.30], [114.21, 22.295], [114.25, 22.285]
      ]}
    }]
  },

  // Line splitting the island in two (≈20 Dec).
  'split-line': {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'split-line' },
      geometry: { type: 'LineString', coordinates: [
        [114.185, 22.285], [114.186, 22.265], [114.19, 22.245], [114.20, 22.225]
      ]}
    }]
  },

  // Unit / strongpoint markers, colour-coded by side.
  units: {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { layer: 'units', side: 'blue', name: 'Shing Mun Redoubt' }, geometry: { type: 'Point', coordinates: [114.148, 22.385] } },
      { type: 'Feature', properties: { layer: 'units', side: 'blue', name: 'Kowloon garrison' }, geometry: { type: 'Point', coordinates: [114.17, 22.32] } },
      { type: 'Feature', properties: { layer: 'units', side: 'blue', name: 'Wong Nai Chung Gap' }, geometry: { type: 'Point', coordinates: [114.187, 22.268] } },
      { type: 'Feature', properties: { layer: 'units', side: 'blue', name: 'Stanley' }, geometry: { type: 'Point', coordinates: [114.213, 22.218] } },
      { type: 'Feature', properties: { layer: 'units', side: 'blue', name: 'Mount Cameron' }, geometry: { type: 'Point', coordinates: [114.178, 22.262] } },
      { type: 'Feature', properties: { layer: 'units', side: 'red', name: '38th Division' }, geometry: { type: 'Point', coordinates: [114.13, 22.45] } },
      { type: 'Feature', properties: { layer: 'units', side: 'red', name: 'North Point landing' }, geometry: { type: 'Point', coordinates: [114.205, 22.293] } },
      { type: 'Feature', properties: { layer: 'units', side: 'red', name: 'Shau Kei Wan landing' }, geometry: { type: 'Point', coordinates: [114.228, 22.281] } }
    ]
  },

  // Movement arrows (rendered as lines with arrowhead symbols by the engine).
  'attack-arrows': {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { layer: 'attack-arrows', side: 'red' }, geometry: { type: 'LineString', coordinates: [[114.13, 22.45], [114.148, 22.40], [114.15, 22.387]] } },
      { type: 'Feature', properties: { layer: 'attack-arrows', side: 'red' }, geometry: { type: 'LineString', coordinates: [[114.25, 22.46], [114.24, 22.42], [114.26, 22.40]] } }
    ]
  },
  'retreat-arrows': {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { layer: 'retreat-arrows', side: 'blue' }, geometry: { type: 'LineString', coordinates: [[114.17, 22.34], [114.175, 22.31], [114.18, 22.295]] } }
    ]
  },
  'landing-arrows': {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { layer: 'landing-arrows', side: 'red' }, geometry: { type: 'LineString', coordinates: [[114.20, 22.315], [114.203, 22.302], [114.205, 22.293]] } },
      { type: 'Feature', properties: { layer: 'landing-arrows', side: 'red' }, geometry: { type: 'LineString', coordinates: [[114.225, 22.30], [114.227, 22.29], [114.228, 22.281]] } },
      { type: 'Feature', properties: { layer: 'landing-arrows', side: 'red' }, geometry: { type: 'LineString', coordinates: [[114.21, 22.295], [114.20, 22.282], [114.19, 22.272]] } }
    ]
  },

  // Highlight zones for key episodes.
  'wnc-gap': {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'wnc-gap' },
      geometry: { type: 'Polygon', coordinates: [[
        [114.181, 22.274], [114.193, 22.274], [114.194, 22.262], [114.182, 22.261], [114.181, 22.274]
      ]]}
    }]
  },
  'stanley-stand': {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'stanley-stand' },
      geometry: { type: 'Polygon', coordinates: [[
        [114.205, 22.225], [114.222, 22.225], [114.224, 22.205], [114.207, 22.205], [114.205, 22.225]
      ]]}
    }]
  },
  surrender: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature', properties: { layer: 'surrender', name: 'Peninsula Hotel' },
      geometry: { type: 'Point', coordinates: [114.172, 22.295] }
    }]
  }
};

/* Sources panel content (Phase 8) — what separates credible history from
 * slick-but-dubious. Bilingual list of references. */
const SOURCES = {
  zh: [
    'Tony Banham,《Not the Slightest Chance: The Defence of Hong Kong, 1941》(香港大學出版社, 2003)',
    'Oliver Lindsay,《The Lasting Honour: The Fall of Hong Kong, 1941》',
    '香港政府新聞處 / 香港歷史博物館「香港保衛戰」資料',
    '加拿大退伍軍人事務部：香港戰役 (Battle of Hong Kong) 紀錄',
    '衛星影像：Esri World Imagery（Maxar、Earthstar Geographics 等）— 現今影像，1941年海岸線因填海而異。'
  ],
  en: [
    'Tony Banham, “Not the Slightest Chance: The Defence of Hong Kong, 1941” (HKU Press, 2003)',
    'Oliver Lindsay, “The Lasting Honour: The Fall of Hong Kong, 1941”',
    'Hong Kong Museum of History — Battle of Hong Kong materials',
    'Veterans Affairs Canada — Battle of Hong Kong record',
    'Imagery: Esri World Imagery (Maxar, Earthstar Geographics). Present-day; the 1941 coastline differed due to reclamation.'
  ]
};
