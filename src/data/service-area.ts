// Where Easy Does IT works: The Villages only (all three counties it spans).
// Used by the service-area map, the area chips and the footer.
//
// Facts (checked Dec 2026): The Villages spans Sumter, Lake and Marion counties;
// most of it is in Sumter. Its ZIP codes are 32159, 32162, 32163 and 34762.
// Town squares / town centres: Spanish Springs (Lady Lake, Lake County), Lake Sumter
// Landing, Brownwood, Sawgrass Grove and Eastport (all Sumter County).

export type CountyKey = 'sumter' | 'lake' | 'marion';
export type AreaKey = 'villages' | CountyKey;

/** Chips under "Serving every corner of The Villages". Plain place names, no links. */
export const areaChips = [
  'Spanish Springs',
  'Historic Side',
  'Lake Sumter Landing',
  'Brownwood',
  'Sawgrass Grove',
  'Eastport',
  'Fenney',
  'Southern Oaks'
] as const;

export const villagesZips = ['32159', '32162', '32163', '34762'] as const;

/** Footer "Service area" column. */
export const footerAreas = ['Spanish Springs', 'Lake Sumter Landing', 'Brownwood', 'Sawgrass Grove', 'Eastport'] as const;

/** Info panel under the map, one per legend button. */
export const areaInfo: Record<AreaKey, { title: string; text: string; places: string[]; zips: string[]; color: string }> = {
  villages: {
    title: 'All of The Villages',
    text: 'In-home visits with no trip charge anywhere in The Villages, in all three counties. Phone & internet help is available too, with no visit needed.',
    places: ['Every village and neighborhood'],
    zips: [...villagesZips],
    color: 'var(--ink)'
  },
  sumter: {
    title: 'Sumter County',
    text: 'Most of The Villages is in Sumter County, including the neighborhoods around Lake Sumter Landing, Brownwood, Sawgrass Grove and Eastport.',
    places: ['Lake Sumter Landing', 'Brownwood', 'Sawgrass Grove', 'Eastport'],
    zips: ['32162', '32163'],
    color: 'var(--yellow)'
  },
  lake: {
    title: 'Lake County',
    text: 'The original Historic Side and the neighborhoods around Spanish Springs Town Square, in Lady Lake.',
    places: ['Spanish Springs', 'Historic Side'],
    zips: ['32159'],
    color: 'var(--coral)'
  },
  marion: {
    title: 'Marion County',
    text: 'The northernmost villages of the community, up toward County Road 42.',
    places: ['Northern villages'],
    zips: ['32162'],
    color: 'var(--sage)'
  }
};

// ---------------------------------------------------------------------------
// Simplified map geometry: [longitude, latitude] points. Hand-drawn outlines,
// close to real county lines but not survey-accurate (the map says so).

type Pt = readonly [number, number];

export const mapView = { lonMin: -82.42, lonMax: -81.3, latMin: 28.5, latMax: 29.18 };

export const counties: Record<CountyKey, { label: string; labelAt: Pt; outline: Pt[] }> = {
  marion: {
    label: 'Marion',
    labelAt: [-82.13, 29.1],
    outline: [
      [-82.31, 28.96], [-82.4, 28.99], [-82.47, 29.05], [-82.6, 29.12], [-82.6, 29.4],
      [-81.6, 29.4], [-81.62, 29.27], [-81.66, 29.27], [-81.66, 28.96], [-81.958, 28.96]
    ]
  },
  sumter: {
    label: 'Sumter',
    labelAt: [-82.11, 28.66],
    outline: [
      [-82.31, 28.96], [-81.958, 28.96], [-81.958, 28.4], [-82.1, 28.4], [-82.15, 28.5],
      [-82.21, 28.57], [-82.26, 28.65], [-82.23, 28.72], [-82.2, 28.8], [-82.24, 28.88]
    ]
  },
  lake: {
    label: 'Lake',
    labelAt: [-81.73, 28.95],
    outline: [
      [-81.958, 28.96], [-81.66, 28.96], [-81.66, 29.27], [-81.6, 29.27], [-81.52, 29.15],
      [-81.45, 29.02], [-81.38, 28.86], [-81.42, 28.79], [-81.66, 28.79], [-81.66, 28.4], [-81.958, 28.4]
    ]
  }
};

/** Neighbouring counties: labels only, plus a few faint boundary lines. */
export const neighbours: { label: string; at: Pt }[] = [
  { label: 'Citrus', at: [-82.36, 28.86] },
  { label: 'Hernando', at: [-82.34, 28.58] },
  { label: 'Orange', at: [-81.52, 28.58] },
  { label: 'Seminole', at: [-81.37, 28.71] },
  { label: 'Volusia', at: [-81.36, 29.07] }
];

export const neighbourLines: Pt[][] = [
  [[-82.5, 28.69], [-82.23, 28.7]], // Citrus / Hernando
  [[-81.46, 28.79], [-81.46, 28.64], [-81.2, 28.64]], // Orange / Seminole
  [[-81.38, 28.86], [-81.2, 28.8]] // Seminole / Volusia
];

/** Lakes as ellipses: centre, x-radius (deg lon), y-radius (deg lat), rotation. */
export const lakes: { name: string; at: Pt; rx: number; ry: number; rot: number }[] = [
  { name: 'Lake Griffin', at: [-81.865, 28.87], rx: 0.022, ry: 0.05, rot: 12 },
  { name: 'Lake Harris', at: [-81.79, 28.77], rx: 0.06, ry: 0.025, rot: -10 },
  { name: 'Lake Eustis', at: [-81.72, 28.845], rx: 0.03, ry: 0.025, rot: 0 },
  { name: 'Lake Weir', at: [-81.94, 29.02], rx: 0.03, ry: 0.025, rot: 0 },
  { name: 'Lake Panasoffkee', at: [-82.12, 28.8], rx: 0.018, ry: 0.04, rot: -8 },
  { name: 'Lake Apopka', at: [-81.62, 28.62], rx: 0.05, ry: 0.04, rot: 0 }
];

/** Rough footprint of The Villages (all three counties). */
export const villagesOutline: Pt[] = [
  [-82.06, 29.0], [-81.99, 29.01], [-81.95, 28.985], [-81.93, 28.95], [-81.94, 28.9],
  [-81.96, 28.87], [-81.95, 28.82], [-81.97, 28.78], [-82.02, 28.75], [-82.06, 28.78],
  [-82.075, 28.84], [-82.05, 28.9], [-82.075, 28.95]
];

/** Town squares / town centres. */
export const squares: { name: string; at: Pt; county: CountyKey }[] = [
  { name: 'Spanish Springs', at: [-81.952, 28.948], county: 'lake' },
  { name: 'Lake Sumter Landing', at: [-81.975, 28.909], county: 'sumter' },
  { name: 'Brownwood', at: [-82.035, 28.856], county: 'sumter' },
  { name: 'Sawgrass Grove', at: [-81.99, 28.83], county: 'sumter' },
  { name: 'Eastport', at: [-82.012, 28.8], county: 'sumter' }
];

/** Simple equirectangular projection into a viewBox, `scale` units per degree of latitude. */
export function makeProjection(scale = 1000) {
  const { lonMin, lonMax, latMin, latMax } = mapView;
  const k = Math.cos((((latMin + latMax) / 2) * Math.PI) / 180);
  const project = ([lon, lat]: Pt): [number, number] => [
    +((lon - lonMin) * k * scale).toFixed(1),
    +((latMax - lat) * scale).toFixed(1)
  ];
  return {
    width: Math.round((lonMax - lonMin) * k * scale),
    height: Math.round((latMax - latMin) * scale),
    project,
    path: (pts: readonly Pt[], close = true) =>
      pts.map((p, i) => `${i ? 'L' : 'M'}${project(p).join(' ')}`).join('') + (close ? 'Z' : ''),
    rx: (deg: number) => +(deg * k * scale).toFixed(1),
    ry: (deg: number) => +(deg * scale).toFixed(1)
  };
}
