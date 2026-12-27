// The route and its writing. Field-by-field notes are in README.md.

const HE = "https://historicengland.org.uk/listing/the-list/list-entry/";
const NT = "https://www.nationaltrust.org.uk/visit/london/2-willow-road";
const ISOKON = "https://isokongallery.org";
const PLAQUES = "https://www.english-heritage.org.uk/visit/blue-plaques/";

export const meta = {
  title: "Bauhaus London",
  subtitle: "A self-guided architecture tour",
  intro: [
    "In the mid-1930s three leading figures of the Bauhaus, Germany's radical school of design, found refuge in a new block of flats in Hampstead. This tour follows them.",
    "The Bauhaus had made enemies among the Nazis. Walter Gropius, its founder, came to London in 1934. Marcel Breuer and László Moholy-Nagy came in 1935. By the end of 1937 Gropius and Breuer had moved on to America.",
    "You start at a house Gropius helped design in Chelsea, cross London to the flats that sheltered all three, and finish inside the home of another émigré Modernist, Ernő Goldfinger.",
  ],
  facts: [
    { label: "Duration", value: "About 5 hours 25 minutes, including the walk from the station and lunch" },
    { label: "Walking", value: "About 5 km, plus one Tube journey" },
    { label: "Start", value: "South Kensington station" },
    { label: "Finish", value: "Hampstead Heath station" },
    { label: "Best day", value: "Saturday, March to October" },
    { label: "Cost", value: "2 Willow Road is paid, and free for National Trust members. The other stops are free" },
  ],
  plannedStart: "10:00",
  finishWalk: "About 10 minutes' walk",
  start: { name: "South Kensington station", short: "South Kensington", coords: [51.49409, -0.17414] },
  finish: { name: "Hampstead Heath station", short: "Hampstead Heath", coords: [51.55521, -0.16571] },
};

export const beforeYouGo = [
  { id: "book", title: "Book 2 Willow Road first", text: "Every visit is pre-booked. Tickets usually come out on Thursdays, two weeks ahead. The tour is timed around the 14:00 guided visit. If you book another time, change it in the app.", link: { label: "Book with the National Trust", url: `${NT}/booking-your-visit-to-2-willow-road` } },
  { id: "day", title: "Choose a Saturday", text: "The Isokon Gallery usually opens Friday to Sunday, March to November. 2 Willow Road usually opens Thursday and Saturday, March to October. Saturday is the only day they share.", link: { label: "Isokon Gallery opening times", url: `${ISOKON}/pages/contact-us` } },
  { id: "tube", title: "Check the Tube", text: "You cross London by the Piccadilly and Northern lines. Look for weekend closures before you set off.", link: { label: "TfL status", url: "https://tfl.gov.uk/tube-dlr-overground/status/" } },
];

export const themes = [
  { id: "light", name: "Light", short: "Light", icon: "separation", text: "Long bands of window run across these buildings. Compare how each one lets in daylight, and how much it lets you see from the street." },
  { id: "small", name: "Small spaces", short: "Small spaces", icon: "home", text: "What does a person need at home, and how little room can it take? Look for furniture that is part of the building." },
  { id: "movement", name: "Movement", short: "Movement", icon: "repetition", text: "Stairs and walkways take up room. See where each architect put them, and whether they were hidden or shown off." },
  { id: "exile", name: "Exile", short: "Exile", icon: "people", text: "Many people on this route had left home because of politics. Look for the traces of who came, who helped and who moved on." },
];
export const themesOutro = "Each building answers these questions differently. The last stop, a family house, is a good place to compare them.";

export const shortOnTime = [
  "<strong>About four hours:</strong> skip both Chelsea houses. Start at Belsize Park station at about 11:00 and walk to the Isokon Flats.",
  "<strong>Heavy rain:</strong> skip Parkhill Road and go straight from the gallery to lunch.",
  "<strong>Booked for 15:00 or later:</strong> change the time at 2 Willow Road in the app. Have a longer lunch, or walk by the Hampstead Heath ponds.",
  "<strong>No ticket for the house:</strong> end at Willow Road from the street. Hampstead Heath station is under 10 minutes away.",
];

export const parts = [
  { n: 1, title: "Gropius in Chelsea", blurb: "Two Modernist houses, side by side, by two pairs of architects." },
  { n: 2, title: "The Isokon and its neighbours", blurb: "The flats that took in the Bauhaus exiles, and the artists around the corner." },
  { n: 3, title: "A Modernist home", blurb: "A terrace that caused a row, and the family house inside it." },
];

export const stops = [
  {
    id: "levy-house", part: 1, title: "Levy House", tagline: "66–68 Old Church Street, by Gropius and Fry",
    duration: "12 min", stay: 12, coords: [51.48794, -0.1745], access: "exterior",
    getThere: [
      "Allow 15 minutes. From South Kensington station, cross Old Brompton Road to the street called Onslow Square. Follow it south-east, with the garden square on your right, to Fulham Road.",
      "Turn right along Fulham Road. Soon after the Royal Brompton Hospital, turn left into Old Church Street.",
      "Nos. 66–68 are about three minutes down on the left.",
    ],
    onArrival: ["Cross to the opposite pavement, where you can see the house as a whole."],
    lookFor: { label: "Look for", items: [
      { id: "levy-corner", text: "The rounded corner on the right of the tallest block, with a strip of window running round it.", themes: ["light"] },
      { id: "levy-terrace", text: "The low wing to the right. Its flat roof is a terrace, with an iron balustrade." },
      { id: "levy-slate", text: "The slates hung on the walls. They were added later. In 1936 this was a plainer building." },
    ] },
    context: [
      "Gropius founded the Bauhaus in Weimar in 1919 and left it in 1928. By 1934 his links with the school had made him unpopular with the Nazis, and he accepted an invitation to London.",
      "Here he worked with a British partner, Maxwell Fry. Their clients were the playwright Benn Levy, later a Labour MP, and the actor Constance Cummings. The house was finished in 1936.",
      "Commissions were scarce, though, and Harvard wanted him. Gropius left for the United States in early 1937.",
    ],
    practical: ["This is a private home. Please stay on the public pavement.", "The historic photographs show the house before the slates, the porch and the new windows."],
    sources: [
      { label: "Historic England: 66 and 68 Old Church Street", url: `${HE}1266195` },
      { label: "RIBA: photographs and drawings", url: "https://artsandculture.google.com/story/sQVBB7_jKk2yDQ" },
      { label: "English Heritage: Gropius in London", url: `${PLAQUES}gropius-breuer-moholy-nagy/` },
      { label: "Country Life: Levy, Cummings and the house", url: "https://www.countrylife.co.uk/news/flat-by-the-founder-of-the-bauhaus-26685" },
    ],
  },
  {
    id: "cohen-house", part: 1, title: "Cohen House", tagline: "64 Old Church Street, by Mendelsohn and Chermayeff",
    duration: "8 min", stay: 8, travel: 0, coords: [51.48755, -0.17425], access: "exterior",
    getThere: ["Walk a few steps further down Old Church Street. No. 64 is next door, on the same side as the Levy House."],
    lookFor: { label: "Look for", items: [
      { id: "cohen-strip", text: "The low front wing, with one unbroken strip of window.", themes: ["light"] },
      { id: "cohen-blind", text: "The block that juts forward beside it, with only two thin strips of window." },
      { id: "cohen-long", text: "How long and level the house is. Compare it with the taller block next door." },
    ] },
    context: [
      "This house was built in the same year, 1936, for the publisher Denis Cohen. Erich Mendelsohn had escaped Germany for London, where he worked with Serge Chermayeff. They weren't among the Bauhaus teachers at the Isokon, but they belong to the same story of exile and new architecture.",
      "The pair also designed the De La Warr Pavilion at Bexhill, on the Sussex coast.",
    ],
    practical: ["This is a private home too, and part of the view may be screened. The street is the only public viewpoint."],
    sources: [
      { label: "Historic England: 64 Old Church Street", url: `${HE}1225772` },
      { label: "Twentieth Century Society: the two houses", url: "https://c20society.org.uk/40-buildings-saved/25-64-old-church-street-chelsea-london" },
      { label: "Twentieth Century Society: De La Warr Pavilion", url: "https://c20society.org.uk/100-buildings/1935-de-la-warr-pavilion-bexhill-on-sea" },
    ],
  },
  {
    id: "isokon-flats", part: 2, title: "Isokon Flats", tagline: "A refuge on Lawn Road",
    duration: "15 min", stay: 15, coords: [51.5518, -0.16165], access: "exterior",
    leg: {
      mode: "tube", minutes: 55,
      steps: [
        "Walk back to <strong>South Kensington</strong>: up Old Church Street, right along Fulham Road, then left up Onslow Square. Allow 15 minutes.",
        "Take the Piccadilly line eastbound to <strong>Leicester Square</strong>.",
        "Change to the Northern line northbound. Take an <strong>Edgware</strong> train to <strong>Belsize Park</strong>.",
      ],
      ifDisrupted: ["Take the Circle or District line to <strong>Victoria</strong>, the Victoria line to <strong>Euston</strong>, then the Northern line to <strong>Belsize Park</strong>. It takes about as long, with one more change."],
      link: { label: "TfL status", url: "https://tfl.gov.uk/tube-dlr-overground/status/" },
    },
    getThere: [
      "From Belsize Park station, turn left down Haverstock Hill. Take Downside Crescent on the left and follow it to the end.",
      "Turn left into Lawn Road. The long pale building on the left is the Isokon. The walk takes about 5 minutes.",
    ],
    onArrival: ["Look from across Lawn Road first. Then cross over for the details."],
    lookFor: { label: "Look for", items: [
      { id: "iso-galleries", text: "The long concrete balconies. They are the building's corridors, moved outside.", themes: ["movement"] },
      { id: "iso-stairs", text: "The stairs climbing diagonally at the left-hand end, in full view of the street.", themes: ["movement"] },
      { id: "iso-plaque", text: "The blue plaque to Gropius, Breuer and Moholy-Nagy.", themes: ["exile"] },
    ] },
    context: [
      "Jack and Molly Pritchard commissioned the flats from the architect Wells Coates, and lived in the penthouse. The building opened in 1934. Historic England calls it the first block in Britain in the fully modern style.",
      "Single professionals got a tiny, fully fitted flat, and shared a kitchen and staff downstairs. Breuer and F. R. S. Yorke later turned that kitchen into a club and restaurant, the Isobar.",
      "Pritchard helped refugee architects to reach Britain, and the three Bauhaus teachers lived here rent-free. Other tenants included Arnold Deutsch, the Soviet agent who recruited the Cambridge spies, and, in the 1940s, Agatha Christie.",
    ],
    practical: ["The flats and walkways are private. The best views are from the street."],
    sources: [
      { label: "Historic England: Isokon Flats", url: `${HE}1379280` },
      { label: "Isokon Gallery: the Isokon story", url: `${ISOKON}/pages/the-isokon-story` },
      { label: "English Heritage: the blue plaque", url: `${PLAQUES}gropius-breuer-moholy-nagy/` },
      { label: "RIBA: Bauhaus émigrés in Britain", url: "https://artsandculture.google.com/story/sQVBB7_jKk2yDQ" },
    ],
  },
  {
    id: "isokon-gallery", part: 2, title: "Isokon Gallery", tagline: "Inside the old garage",
    duration: "40 min", stay: 40, travel: 0, coords: [51.55194, -0.16204], access: "free",
    getThere: ["The gallery is in the building's former garage, at the right-hand end as you face the flats."],
    hours: { "fri-sun": "11:00-16:00" },
    season: { from: "03-01", to: "11-30" },
    closures: [{ from: "2026-12-01", to: "2027-03-04", reason: "Closed for the winter. Reopens Friday 5 March 2027." }],
    hoursNote: `Usually open Friday to Sunday, 11:00–16:00, from the start of March to the end of November. No booking needed. <a href="${ISOKON}/pages/contact-us">Check opening times</a>.`,
    lookFor: { label: "Look for", items: [
      { id: "gal-kitchen", text: "The recreated kitchen. See how much is fitted into how little floor.", themes: ["small"] },
      { id: "gal-dressing", text: "The recreated dressing room. Work out what each fitting saved the tenant from having to buy.", themes: ["small"] },
      { id: "gal-residents", text: "The story of the residents. Notice how many had come from somewhere else.", themes: ["exile"] },
    ] },
    context: [
      "Each “minimum flat” covered about 25 square metres. Tenants could arrive with very little, because the furniture was built in.",
      "Pritchard also made furniture. Breuer was known for chairs in steel tube. In Britain he turned to bent plywood, and designed the Long Chair for Pritchard's Isokon company.",
      "Volunteers created the gallery, and still run it.",
    ],
    sources: [
      { label: "Isokon Gallery: the Isokon story", url: `${ISOKON}/pages/the-isokon-story` },
      { label: "Isokon Gallery: Marcel Breuer", url: `${ISOKON}/blogs/exhibitions/2015-exhibition-marcel-breuer` },
    ],
  },
  {
    id: "parkhill-road", part: 2, title: "Parkhill Road", tagline: "A nest of gentle artists",
    duration: "15 min", stay: 15, travel: 8, coords: [51.5509, -0.159], access: "exterior",
    getThere: [
      "Turn left out of the gallery along Lawn Road, then right into Garnett Road. Cross Upper Park Road and carry on to Parkhill Road.",
      "Turn right. No. 60 is a short way down on the left. No. 11A is about 4 minutes further, on the right.",
    ],
    lookFor: { label: "Look for", items: [
      { id: "park-mondrian", text: "Piet Mondrian's plaque at No. 60, to the left of the porch. He rented one room, at the back.", themes: ["exile"] },
      { id: "park-moore", text: "Henry Moore's plaque at No. 11A, where he lived and worked from 1929 to 1940." },
    ] },
    context: [
      "Hidden behind this street are the Mall Studios, a row built for artists in 1872. Barbara Hepworth and Ben Nicholson worked there in the 1930s. Their neighbour, the critic Herbert Read, called the circle “a nest of gentle artists”.",
      "The Bauhaus exiles were five minutes away and came to Read's parties. There were hopes of founding a British Bauhaus, but it never happened.",
      "Mondrian arrived in 1938, after Gropius had gone. He painted his walls white and added patches of bright colour. As war came the circle broke up, and many of the refugees went on to America.",
    ],
    practical: ["The houses are private homes, and the Mall Studios aren't open to visitors. Please stay on Parkhill Road."],
    sources: [
      { label: "Isokon Gallery: Modernism at the Mall", url: `${ISOKON}/blogs/exhibitions/2023-modernism-at-the-mall` },
      { label: "Belsize Society: A nest of gentle artists", url: "https://belsize.org.uk/news/2022/a-nest-of-gentle-artists" },
      { label: "English Heritage: Henry Moore", url: `${PLAQUES}henry-moore/` },
      { label: "London Remembers: Piet Mondrian", url: "https://londonremembers.com/memorials/piet-mondrian" },
    ],
  },
  {
    id: "lunch", part: 2, kind: "break", title: "Lunch at South End Green", tagline: "Cafés by the Heath",
    duration: "45 min", stay: 45, travel: 12, coords: [51.5544, -0.1651], access: "outdoor",
    getThere: [
      "Walk back up Parkhill Road and turn left into Garnett Road. Turn right into Upper Park Road and follow it to Fleet Road.",
      "Turn left along Fleet Road to South End Green. Look for somewhere to eat around the green, on Pond Street and on South End Road.",
    ],
    practical: ["Use a toilet here: there are none at 2 Willow Road.", "Leave by 13:30 for a 14:00 visit."],
  },
  {
    id: "willow-road", part: 3, title: "Willow Road from the street", tagline: "The terrace that caused a row",
    duration: "13 min", stay: 13, travel: 12, coords: [51.55735, -0.169], access: "exterior",
    getThere: [
      "Walk up South End Road, past Hampstead Heath station, and turn left into Keats Grove. You pass Keats House, where the poet lived.",
      "At the end, turn sharp right into Downshire Hill and walk down towards the Heath. Turn left into Willow Road. Nos. 1–3 are on the left.",
    ],
    onArrival: ["Stand across the road. This looks like one building, but it is three houses. Goldfinger's is the one in the middle."],
    lookFor: { label: "Look for", items: [
      { id: "wil-window", text: "The wide band of window on the first floor, framed in concrete. It marks the main living floor.", themes: ["light"] },
      { id: "wil-brick", text: "The red brick. It is only a skin: concrete columns inside hold the house up." },
      { id: "wil-garages", text: "The garages of the two outer houses. They push forward to carry the balconies above." },
    ] },
    context: [
      "Goldfinger first proposed a block of flats here. The London County Council refused it in 1936, so he designed three houses instead.",
      "Henry Brooke, a local campaigner and later the area's MP, attacked them in the press as “disastrously out of keeping”. Goldfinger's supporters replied that they were a modern version of an 18th-century terrace. Look round the corner at Downshire Hill and judge for yourself.",
      "The houses were finished in the summer of 1939. In 1993 No. 2 was handed to the National Trust by the Heritage Secretary, Peter Brooke, who was Henry Brooke's son.",
    ],
    sources: [
      { label: "National Trust: the construction of 2 Willow Road", url: `${NT}/the-construction-of-2-willow-road` },
      { label: "Historic England: 1, 2 and 3 Willow Road", url: `${HE}1379196` },
    ],
  },
  {
    id: "2-willow-road", part: 3, title: "2 Willow Road", tagline: "Inside Goldfinger's home",
    duration: "1 hour", stay: 60, travel: 0, coords: [51.5572, -0.16914], access: "ticketed",
    booking: { time: "14:00", arriveEarly: 5, required: true, url: `${NT}/booking-your-visit-to-2-willow-road` },
    getThere: ["Go to the forecourt of the middle house, where a volunteer checks tickets. Be there 5 minutes early: latecomers aren't let in."],
    hours: { thu: "11:00-16:30", sat: "11:00-16:30" },
    season: { from: "03-01", to: "10-31" },
    hoursNote: `Usually open Thursday and Saturday, March to October, by pre-booked ticket only. Opening dates change each year. Guided visits are usually in the late morning and early afternoon, and visits at your own pace from 15:00. <a href="${NT}">Check dates and prices</a>.`,
    lookFor: { label: "Look for", items: [
      { id: "house-stair", text: "The spiral stair in the middle of the house, lit from above. Putting it here leaves the outer walls free for rooms and windows.", themes: ["movement"] },
      { id: "house-desk", text: "Goldfinger's black-topped desk, with drawers that swing out on pivots.", themes: ["small"] },
      { id: "house-art", text: "The art on the walls. The collection includes Henry Moore, Max Ernst and Bridget Riley." },
    ] },
    context: [
      "Goldfinger was born in Budapest to a Jewish family and trained in Paris, not at the Bauhaus. He is here for comparison: this is a rare Modernist home of the 1930s that you can walk through with its furniture still in place.",
      "He and the artist Ursula Goldfinger raised their children here. In 1942 they held an exhibition in the house to raise money for Russia, with works by Moore, Hepworth and Nicholson, the artists of Parkhill Road.",
      "After the war he designed tower blocks, including Trellick Tower. Another neighbour, Ian Fleming, borrowed his name for a Bond villain. Goldfinger threatened to sue.",
    ],
    practical: ["The upper floors are reached only by the spiral stair. The room showing a film about the house has level access.", "There are no toilets."],
    sources: [
      { label: "National Trust: explore the house", url: `${NT}/explore-2-willow-road` },
      { label: "National Trust: who was Ernő Goldfinger?", url: `${NT}/who-was-erno-goldfinger` },
      { label: "National Trust: Hampstead's creative community", url: `${NT}/history-of-hampstead-and-2-willow-road` },
      { label: "Historic England: 1, 2 and 3 Willow Road", url: `${HE}1379196` },
    ],
  },
];

export const finish = {
  getThere: [
    "Turn right out of the house and walk to the end of Willow Road. Turn right and go down the main road, with the Heath on your left. Hampstead Heath station (Mildmay line) is on the left, before South End Green.",
    "For the Northern line, turn left out of the house instead. Hampstead station is about 11 minutes away, uphill: follow Willow Road, then Flask Walk to the High Street, and turn right.",
  ],
  travel: 10,
  extensions: null,
};
