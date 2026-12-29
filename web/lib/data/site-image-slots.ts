// Pictures on the public site that can be swapped from Admin > Page images.
// `fallback` is the picture used until someone uploads a replacement.
export type ImageSlot = { key: string; page: string; label: string; hint: string; fallback: string };

const p = (f: string) => `/images/pack1/${f}.jpg`;

export const IMAGE_SLOTS: ImageSlot[] = [
  { key: "home.hero", page: "home", label: "Hero background", hint: "Wide photo behind the main heading", fallback: p("p073") },
  { key: "home.mosaic.crowd", page: "home", label: "Photo mosaic: large photo", hint: "Biggest tile, top left", fallback: p("p190") },
  { key: "home.mosaic.building", page: "home", label: "Photo mosaic: tile 2", hint: "Small tile", fallback: p("p217") },
  { key: "home.mosaic.study", page: "home", label: "Photo mosaic: tile 3", hint: "Small tile", fallback: p("p196") },
  { key: "home.mosaic.stage", page: "home", label: "Photo mosaic: tall tile", hint: "Tall tile on the right", fallback: p("p130") },
  { key: "home.mosaic.branch", page: "home", label: "Photo mosaic: tile 5", hint: "Small tile", fallback: p("p118") },
  { key: "home.mosaic.tour", page: "home", label: "Photo mosaic: wide tile", hint: "Wide tile", fallback: p("p126") },
  { key: "home.mosaic.room", page: "home", label: "Photo mosaic: tile 7", hint: "Small tile", fallback: p("p101") },
  { key: "home.tour", page: "home", label: "Study tour banner", hint: "Photo beside the study tour teaser", fallback: p("p126") },
  { key: "home.idea", page: "home", label: "The idea section photo", hint: "Tall photo in the idea section", fallback: p("p196") },
  { key: "home.cta", page: "home", label: "Start a branch banner", hint: "Background of the blue call-to-action card", fallback: p("p217") },
  { key: "home.slider.0", page: "home", label: "Voices slider background 1", hint: "Behind the first slide", fallback: p("p196") },
  { key: "home.slider.1", page: "home", label: "Voices slider background 2", hint: "Behind the second slide", fallback: p("p101") },
  { key: "home.slider.2", page: "home", label: "Voices slider background 3", hint: "Behind the third slide", fallback: p("p130") },
  { key: "home.slider.3", page: "home", label: "Voices slider background 4", hint: "Behind the fourth slide", fallback: p("p217") },
  { key: "home.slider.4", page: "home", label: "Voices slider background 5", hint: "Behind the fifth slide", fallback: p("p126") },
  { key: "home.slider.5", page: "home", label: "Voices slider background 6", hint: "Behind the sixth slide", fallback: p("p190") },
  { key: "about.phule", page: "about", label: "Mahatma Phule portrait", hint: "Portrait in the inspiration section", fallback: "/images/phule.jpg" },
];

export const slotFallback = (key: string) => IMAGE_SLOTS.find((s) => s.key === key)?.fallback ?? "";
