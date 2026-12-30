// The tour's identity and wording. The route and its writing are in tour.js.
// After editing, run `npm run gen && npm run check`.

export const config = {
  slug: "bauhaus-london",             // storage key and cache names come from this
  site: "https://www.bauhauslondon.uk", // no trailing slash
  port: 4181,                         // one port per tour: saved progress and caches belong to the address

  shortName: "Bauhaus",
  tagLabel: "Architecture tour",
  docTitle: "Bauhaus London",         // browser tab, after the page name
  siteName: "Bauhaus London",         // the same, on the plain pages search engines read
  homeTitle: "Bauhaus London · architecture tour",
  pageTitle: "Bauhaus London: a self-guided architecture tour",
  tripName: "Bauhaus London: self-guided architecture tour",
  description: "A free self-guided tour of Bauhaus London: seven stops from Gropius in Chelsea to the Isokon Flats and 2 Willow Road, built for your phone.",
  summary: "In the 1930s the Bauhaus teachers Walter Gropius, Marcel Breuer and László Moholy-Nagy found refuge in London. This tour follows them from a house in Chelsea to the Isokon Flats in Hampstead, and ends inside Ernő Goldfinger's Modernist home.",
  llmsSummary: "A free, phone-first guide to the Bauhaus exiles in 1930s London, with directions, what to look for, background and opening information at each stop.",
  touristType: "Architecture enthusiasts",

  year: 2026,
  author: "Dilyan Damyanov",
  repo: "https://github.com/dilyand/bauhaus-london",
  reportEmail: "reports@bauhauslondon.uk", // public: where "Report a problem" sends to
  notAffiliated: "the Isokon Gallery, the National Trust or any of the places it mentions",
  analytics: true,
  allowWords: [],                     // words the leftover check would otherwise reject

  // `light` must give white text a contrast of at least 4.5:1, and `ink` must read as text on the page.
  accent: { light: "#b3261e", ink: "#9a1f18", dark: "#f2766b", darkInk: "#ff9d93", onDark: "#1f0502" },

  themes: {
    lede: "Keep coming back to these four themes as you go. They're always one tap away under <strong>Look for</strong>, and many of the details are tagged with the theme they show.",
    sheetLede: "Four themes to compare from building to building.",
  },

  map: {
    opening: null,                    // part numbers to frame at first, or null for the whole route
    note: "Pins mark stops in order; lines show sequence, not paths.",
    gpsHint: "GPS can be weak between tall buildings, so try in the open.",
    bounds: [[51.47, -0.21], [51.58, -0.14]], // [south, west], [north, east]: coordinates outside are mistakes
    officialMap: null,
  },

  today: {
    notes: [
      { day: 6, text: "From March to October, Saturday is the one day when the Isokon Gallery and 2 Willow Road are both usually open." },
      { text: "2 Willow Road is by pre-booked ticket only." },
    ],
  },

  finish: {
    eyebrow: "The end of the tour",
    heading: "To Hampstead Heath station",
    nextTitle: "Finish at Hampstead Heath station",
    nextText: "",
  },
};
