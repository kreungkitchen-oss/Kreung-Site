/**
 * Kreung LA — single source of truth for business facts.
 * Every page pulls from here. Mirrors the "Business facts" section of CLAUDE.md.
 * Never add facts that aren't in CLAUDE.md. Unknowns are marked TODO(Sam).
 */

export const SITE_URL = 'https://www.kreungla.com';
export const BUSINESS_ID = `${SITE_URL}/#business`;

export const business = {
  name: 'Kreung LA',
  alternateName: 'Kreung Kitchen',
  formerly: 'formerly Kreung Kitchen',
  foundingDate: '2024-01-01',
  founders: ['Sam Oum', 'Christina'],
  city: 'Culver City',
  region: 'Los Angeles, CA',
  locality: 'Culver City',
  state: 'CA',
  areaServed: 'Los Angeles County',
  // TODO(Sam): street address for Google and schema (leave blank to show city only,
  // which is normal for a caterer with no storefront).
  streetAddress: '',
  postalCode: '', // TODO(Sam): ZIP code, if you add a street address
  email: 'kreungkitchen@gmail.com',
  // Phone from the current kreungla.com; Sam approved keeping the floating "Text us" button (2026-11-24).
  phone: { display: '(562) 726-5072', e164: '+15627265072' },
  instagram: { handle: '@kreung_la', url: 'https://www.instagram.com/kreung_la' },
  yelp: { url: 'https://www.yelp.com/biz/kreung-la-culver-city' },
  taglines: {
    main: 'Cambodian Street BBQ',
    mission: 'Rooted in culture. Built for community.',
    footer: 'Made for Mak.',
  },
  description:
    'Cambodian street BBQ from Culver City. Fire-grilled meats marinated in kreung, the Cambodian herb paste of lemongrass, galangal, turmeric, makrut lime leaves, garlic and shallots. Served with rice, coconut corn, pickled vegetables and house sauces.',
} as const;

/** External links. TODO(Sam): Square ordering and gift card links. */
/**
 * Search engine verification codes (meta tag method). Leave blank if you
 * verify Google Search Console with a DNS TXT record instead (recommended).
 * Paste only the code from inside content="...", not the whole tag.
 * See docs/DEPLOY.md, Step 7.
 */
export const siteVerification = {
  google: 'HeURCANsCOOaHrmIJgFUst9C6VOb0eVyChwtapcbums', // Same tag as the old Square site, so Search Console stays verified after the domain switch (2026-12-01)
  bing: '', // optional: only if you verify Bing yourself instead of importing from Google
};

export const links = {
  order: '', // TODO(Sam): Square online ordering URL
  giftCards: '', // Not set up yet in Square (Sam, 2026-11-24). Gift card links stay hidden until this is filled in.
  instagram: business.instagram.url,
  yelp: business.yelp.url,
  rewardsInfo: 'https://squareup.com/loyalty/3PMJRQ6KW741N', // "How rewards work" (Square Loyalty, from Sam 2026-11-24)
};

/**
 * Videos on Kreung LA's Cloudflare Stream account (IDs from Sam, 2026-11-24).
 * The CBS segment loads only when someone clicks play. The hero background
 * video loads after the page and is skipped for reduced motion.
 */
const STREAM = 'https://customer-ugajlzvkncemhxjh.cloudflarestream.com';
export const videos = {
  stream: STREAM,
  cbs: {
    id: 'f7f58326bcbddb0d8599ac0a488bd043',
    title: 'CBS News Los Angeles segment on Kreung LA',
    outlet: 'CBS News Los Angeles',
    caption: 'Sharing Cambodian cuisine',
    description: 'A CBS News Los Angeles segment on Kreung LA, the Cambodian street BBQ caterer in Culver City, sharing Cambodian cuisine.',
    player: `${STREAM}/f7f58326bcbddb0d8599ac0a488bd043/iframe?preload=metadata`,
    poster: `${STREAM}/f7f58326bcbddb0d8599ac0a488bd043/thumbnails/thumbnail.jpg?width=1000`,
    uploadDate: '2026-05', // aired May 2026 (Sam, 2026-11-24); exact day unknown
  },
  heroBg: {
    desktop: 'bab5381544b22a2f7ae1a76cb9c7db48',
    mobile: 'd528c1394beca3f29f256d42e5f91db3',
  },
} as const;

export const kreungIngredients = [
  { en: 'Lemongrass', km: 'ស្លឹកគ្រៃ' },
  { en: 'Galangal', km: 'រំដេង' },
  { en: 'Turmeric', km: 'រមៀត' },
  { en: 'Makrut lime leaves', km: 'ស្លឹកក្រូចសើច' },
  { en: 'Garlic', km: 'ខ្ទឹមស' },
  { en: 'Shallots', km: 'ខ្ទឹមក្រហម' },
] as const;

export const khmer = { kreung: 'ក្រឿង', mak: 'ម៉ាក់' } as const;

export type Market = {
  day: string;
  dayOfWeek: string;
  name: string;
  address: string;
  hours: string;
  opens: string;
  closes: string;
};

export const markets: Market[] = [
  {
    day: 'Thursday',
    dayOfWeek: 'Thursday',
    name: 'Westwood Village Farmers Market',
    address: '1036 Broxton Ave, Los Angeles',
    hours: '12–5 PM',
    opens: '12:00',
    closes: '17:00',
  },
  {
    day: 'Saturday',
    dayOfWeek: 'Saturday',
    name: 'Playa Vista Farmers Market',
    address: '12775 Millennium Dr, Playa Vista',
    hours: '9 AM–2 PM',
    opens: '09:00',
    closes: '14:00',
  },
  {
    day: 'Sunday',
    dayOfWeek: 'Sunday',
    name: 'Main Street Farmers Market, Santa Monica',
    address: '2640 Main St, Santa Monica',
    hours: '8:30 AM–1:30 PM',
    opens: '08:30',
    closes: '13:30',
  },
  {
    day: 'Sunday',
    dayOfWeek: 'Sunday',
    name: 'Smorgasburg LA at ROW DTLA',
    address: '777 S Alameda St, Los Angeles',
    hours: '10 AM–4 PM',
    opens: '10:00',
    closes: '16:00',
  },
];

export const marketNote =
  'Schedules can change, so check @kreung_la on Instagram before you head out. We also do evening pop-ups at LA Aleworks in Hawthorne, plus events.';

/** Extra markets not in `markets` above. Santa Monica (Main Street, Sundays) joined `markets` on 2026-12-10. */
export const otherMarkets: string[] = [];

export const mapsUrl = (m: Market) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${m.name}, ${m.address}`)}`;

/** Market menu and prices, from Sam's market menu board (sent 2026-11-24). */
export type MenuItem = { name: string; detail?: string; price: number; deal?: string; badge?: string };
export const marketMenu: MenuItem[] = [
  { name: 'The Sampler', detail: 'Chicken, pork belly and a beef skewer. Our three most popular meats on one plate.', price: 25, badge: 'New here? Start here' },
  { name: 'Lemongrass Chicken Plate', detail: 'Grilled kreung chicken thigh.', price: 16.5, badge: 'Best seller' },
  { name: 'Lemongrass Beef Skewer Plate', detail: 'Two beef skewers, marinated in kreung.', price: 19 },
  { name: 'Pork Belly Plate', detail: 'Slow roasted and finished on the grill.', price: 16.5 },
];
export const marketMenuNote = 'Every plate comes with white rice, coconut corn and pickled veggies.';
export const marketAddOns: MenuItem[] = [
  { name: 'Add a short rib to any plate', price: 7 },
  { name: 'Upgrade to coco-lime leaf rice', price: 2 },
];
export const marketSmallBites: MenuItem[] = [
  { name: 'Pork belly', price: 6.5 },
  { name: 'Chicken thigh', price: 6.5 },
  { name: 'Beef skewer', price: 7, deal: '3 for $18' },
  { name: 'Short rib', price: 8, deal: '2 for $15' },
  { name: 'Pickled veggies', price: 4.5 },
  { name: 'Coconut corn', price: 4.5 },
  { name: 'Coco-lime leaf rice', price: 4.5 },
  { name: 'White rice', price: 3.5 },
  { name: 'Extra sauce', price: 0.75 },
];
export const marketDrinks: MenuItem[] = [
  { name: 'Lemonade', price: 7 },
  { name: 'Soda', price: 2.5 },
  { name: 'Bottled water', price: 3.5 },
];
/** Formats menu prices: $25, $16.50 */
export const menuPrice = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

export type PackageId = 'bowl' | 'classic' | 'signature' | 'full';
export const packages: {
  id: PackageId;
  name: string;
  price: number;
  proteins: string;
  sides: string;
  bestFor: string;
  popular?: boolean;
  /** false = not offered for our grill on-site (drop-off and pickup only). */
  onsite?: boolean;
}[] = [
  {
    // Sam (2026-11-27): $16 entry option, served build-your-own in trays (no individual bowls).
    id: 'bowl',
    name: 'Bowl Bar',
    price: 16,
    proteins: 'Stir-fried lemongrass chicken (cha kreung)',
    sides: 'White rice and one side, served build-your-own in trays',
    bestFor: 'Budget-friendly team lunches',
    // Sam (2026-12-04): on-site grill events start at $20, so the Bowl Bar is drop-off and pickup only.
    onsite: false,
  },
  {
    id: 'classic',
    name: 'Classic',
    price: 20,
    proteins: '1 protein',
    sides: 'Rice, coconut corn, pickled veggies',
    bestFor: 'Simple team lunches',
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 25,
    proteins: '2 proteins',
    sides: 'Rice, coconut corn, pickled veggies',
    bestFor: 'Office lunches and team events',
    popular: true,
  },
  {
    id: 'full',
    name: 'The Full Experience',
    price: 35,
    proteins: 'All 4 meats, including short rib',
    sides: 'Coconut lime leaf rice',
    bestFor: 'Weddings and celebrations',
  },
];
export const packagesNote = 'Every package includes house sauces.';

export const cateringMenu = {
  proteins: [
    { name: 'Grilled lemongrass chicken', vegan: false },
    { name: 'Beef skewers', vegan: false },
    { name: 'Tofu skewers', vegan: true },
    { name: 'Short rib', vegan: false },
  ],
  sides: [
    { name: 'Coconut chive corn salad' },
    { name: 'Pickled vegetables' },
  ],
  rices: [{ name: 'Rice' }, { name: 'Coconut lime leaf rice' }],
  sauces: [{ name: 'House sauces' }],
  drinks: ['Bottled water', 'Sodas', 'Sparkling water'],
  drinksNote: 'Drinks are available separately.',
} as const;

export const policies = {
  // Sam (2026-11-27): lowered from a flat $1,000. Weekdays (Mon–Fri) $500, weekends (Sat–Sun) $1,000.
  minimumDropoff: 500, // weekday pickup and drop-off (the lowest minimum)
  minimumWeekend: 1000, // weekend pickup and drop-off
  minimumOnsite: 2000, // our grill on-site, any day
  deliveryFrom: 75,
  deliveryArea: 'most of LA County',
  deliveryIncludes: 'setup',
  productionFeeDropoffPct: 10, // drop-off orders, 100+ guests
  productionFeeDropoffThreshold: 100,
  productionFeeOnsitePct: 20,
  productionFeeOnsiteMin: 400,
  productionFeeNote: 'One-time charge, not a gratuity. Sales tax applies.',
  estimatedTaxPct: 11.25, // used only for the estimator; final tax confirmed in the quote
  guestsMin: 30,
  guestsLabel: '30 to 300+',
  leadTimeDays: 14,
  responseTime: 'We reply within 24 hours, aiming for same day.',
  // From Sam (2026-11-25): on-site events are self-sufficient.
  onsiteSetup: 'We bring our own generators and a handwashing station.',
  // Pricing summary from Sam (2026-11-25).
  typicalRange: '$20–25',
  premiumTop: 35,
  startingPrice: 16,
  estimateTime: 'Estimates in 24–48 hours.',
  weekendMinimumReason:
    'On weekends, our crew is out grilling at farmers markets across the Westside and at Smorgasburg, so catering takes us off the market schedule. Weekday events get our full team, which is why the weekday drop-off minimum is just $500.',
  // Sam (2026-11-27): payment and cancellation policy.
  paymentPolicy:
    'Corporate orders are invoiced in full at booking. For private events, a 50% deposit holds your date, and the rest is due 7 days before your event.',
  cancellationPolicy:
    'If you cancel more than 7 days before your event, we refund everything except 30% of the order total, which covers ingredients we have already bought. Within 7 days, 50% of the order total is non-refundable, since staffing and prep are locked in.',
  allergyNote:
    'Some dishes contain fish sauce, oyster sauce (shellfish, gluten), tamari (soy) and sesame oil. Our food contains no dairy or peanuts.',
} as const;

/**
 * Clients, in display order. Sam approved showing these names and logos
 * (2026-11-24; they're on the current kreungla.com). To swap a text tile for a
 * logo, add an SVG (or a transparent PNG) to public/images/clients/ and fill in
 * `logo`, `w` and `h` (the file's width and height, or the SVG's viewBox size).
 * Rare Beauty, Altruist, Causeway and Layla Bagels logos were taken from each
 * company's own website (2026-12-10) and saved as transparent PNGs.
 */
export type Client = { name: string; logo?: string; w?: number; h?: number };
export const clientTiles: Client[] = [
  { name: 'SpaceX', logo: '/images/clients/client-spacex.svg', w: 400, h: 50 },
  { name: 'Adobe', logo: '/images/clients/client-adobe.svg', w: 265, h: 67 },
  { name: 'Live Nation', logo: '/images/clients/client-live-nation.svg', w: 200, h: 45 },
  { name: 'Amazon', logo: '/images/clients/client-amazon.svg', w: 603, h: 182 },
  { name: 'Sony Pictures', logo: '/images/clients/client-sony-pictures.svg', w: 644, h: 1000 },
  { name: 'DreamWorks', logo: '/images/clients/client-dreamworks.svg', w: 300, h: 39 },
  { name: 'Caltech', logo: '/images/clients/client-caltech.svg', w: 208, h: 50 },
  { name: 'Cedars-Sinai', logo: '/images/clients/client-cedars-sinai.svg', w: 99, h: 32 },
  { name: 'Shamrock Capital', logo: '/images/clients/client-shamrock-capital.svg', w: 225, h: 62 },
  { name: 'Truist', logo: '/images/clients/client-truist.svg', w: 250, h: 58 },
  { name: 'Rare Beauty', logo: '/images/clients/client-rare-beauty.png', w: 600, h: 125 },
  { name: 'Altruist', logo: '/images/clients/client-altruist.png', w: 600, h: 181 },
  { name: 'Causeway Capital Management', logo: '/images/clients/client-causeway-capital.png', w: 600, h: 266 },
  { name: 'Karney Properties' }, // TODO(Sam): no logo yet; karneyproperties.com is a parked domain,
  { name: 'Layla Bagels', logo: '/images/clients/client-layla-bagels.png', w: 600, h: 346 },
];
export const clients = clientTiles.map((c) => c.name);
export const clientNote = 'Live Nation has booked us 4 times in 12 months.';

/**
 * Short case studies (facts from Sam, 2026-11-25). Only these facts are known.
 * `todo` lists what we still need from Sam; it shows only on deploy previews.
 */
export const caseStudies = [
  {
    client: 'Live Nation',
    headline: 'Repeat client: 4 events in 12 months',
    text: 'Live Nation has booked Kreung LA 4 times in 12 months, ordering for 100+ employees. "Sam makes it easy!" says Audrey B. from their team.',
    todo: 'Event types and which package',
  },
  {
    client: 'Sony Pictures',
    headline: 'Beef and tofu skewer drop-off for about 50',
    text: 'We dropped off beef skewers and vegan tofu skewers for a Sony Pictures team of about 50.',
    todo: 'Team or occasion, date, and a quote from the Sony Pictures contact',
  },
] as const;

/**
 * Placeholder slots ("[REAL QUOTE NEEDED]", "[LOGO NEEDED]" and so on) show only
 * on deploy previews and local builds, never on the live site. Netlify sets
 * CONTEXT=production for the live build.
 */
export const showPlaceholders = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.CONTEXT !== 'production';

export const ratings = {
  google: { value: 4.8, count: 47 },
  yelp: { value: 4.9, count: 64 },
  asOf: 'Dec 10, 2026',
} as const;

/** Press links confirmed by Sam (2026-11-24). Cards with a `logo` show in the 2x2 grid next to the CBS video. */
export const press: { name: string; title?: string; url?: string }[] = [
  { name: 'Los Angeles Times', title: 'The best pop-ups in LA', url: 'https://www.latimes.com/food/list/best-pop-up-chefs-restaurants-los-angeles' },
  { name: 'CBS News Los Angeles', title: 'Sharing Cambodian cuisine' }, // shown as the video card (see `videos.cbs`)
  { name: 'Time Out Los Angeles', title: 'Kreung LA & Friends', url: 'https://www.timeout.com/los-angeles/things-to-do/kreung-la-friends' },
  { name: 'L.A. TACO', title: 'Cambodian food in LA', url: 'https://lataco.com/cambodian-food-la-pop-up' },
  { name: 'Eater LA' }, // TODO(Sam): link to the Eater LA article
  { name: 'Follow My Gut', title: "A pop-up you shouldn't miss", url: 'https://www.followmygut.com/why-kreung-kitchen-is-a-pop-up-you-shouldnt-miss-in-la/' },
];

export const rewards = {
  name: 'Kreung Rewards',
  joinOffer: '$5 off when you join',
  earn: 'Earn a point every visit with a $15 minimum.',
} as const;

export type Review = { quote: string; author: string; source: string; short?: boolean };
export const reviews: Record<string, Review> = {
  // Approved by Sam 2026-12-09 (Google + Yelp review, Dec 9 2026). Gluten-free line left out on purpose:
  // oyster sauce contains gluten, and nothing is labeled gluten-free until Sam confirms (TODO(Sam)).
  liveNation: {
    quote:
      "Kreung is my all time favorite catering in LA! Working at Live Nation, it can be challenging to order for 100+ employees, but Sam makes it easy! It's great that I can always count on Kreung to provide a wonderfully delicious meal.",
    author: 'Audrey B.',
    source: 'Live Nation (Google and Yelp)',
  },
  repeatClient: {
    quote:
      "The food was an absolute hit. People have been raving that it's some of the best food we've ever had at an event. It was so many people's first time trying Cambodian food, and you definitely have many new fans!",
    author: 'Events Coordinator',
    source: 'event for 150 guests (repeat client)',
  },
  rareBeauty: {
    quote:
      'Ordered catering from Kreung Kitchen for our company, and the entire Rare Beauty team absolutely loved it… Sam was fantastic to work with. He was responsive, reliable, and made sure everything was delivered on time and beautifully presented.',
    author: 'Pauline F.',
    source: 'Yelp',
  },
  janeT: {
    quote:
      'I hired Kreung Kitchen for an event for my office. Sam and team served the food and cleaned up and everyone raved about the incredible food! We will be using them again!',
    author: 'Jane T.',
    source: 'Yelp',
  },
  randall: {
    quote: "If you have a chance to enjoy the Cambodian beef skewers don't pass it up.",
    author: 'Randall Hunt',
    source: 'Google',
    short: true,
  },
  pasqual: {
    quote: "Best Cambodian Barbecue in Los Angeles. And it's not even close.",
    author: 'Pasqual Allen',
    source: 'Google',
    short: true,
  },
};

export const story = {
  timeline: [
    { year: 'Born', place: 'Khao-I-Dang', text: 'A refugee camp on the Thai-Cambodian border.' },
    { year: 'Childhood', place: 'North Carolina', text: 'Resettled far from any Cambodian community.' },
    { year: '2011', place: 'Long Beach', text: 'Moved to the heart of Cambodian LA.' },
    { year: '2017', place: 'Culver City', text: "Met Christina and started cooking his mother's dishes." },
    { year: '2024', place: 'Kreung LA', text: 'First catering order on January 1, Mak’s birthday.' },
  ],
};

/** Approximate ZeroCater figure used on the pricing guide, with source. */
export const marketContext = {
  text: 'Typical LA office lunch catering programs run roughly $20–36 per person.',
  sourceUrl: 'https://zerocater.com/blog/office-catering-cost-los-angeles/',
  sourceName: 'ZeroCater',
};

export const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

/** Holiday Catering Special: dates, spots and copy live in src/data/holidaySpecial.ts. */

/** Office Lunch Club. TODO(Sam): pricing, frequency options and terms. */
export const lunchClub = {
  name: 'Office Lunch Club',
  pitch: 'A standing Cambodian BBQ lunch for your team, monthly or every other week.',
};

/** Minimums in one sentence, used on every page (Sam, 2026-11-27). */
export const minimumsText = `${money(policies.minimumDropoff)} for weekday pickup and drop-off (Mon–Fri), ${money(policies.minimumWeekend)} on weekends, and ${money(policies.minimumOnsite)} for our grill on-site`;
/** All package prices as a phrase: "$16, $20, $25 and $35". */
export const packagePricesText = (() => { const p = packages.map((x) => `$${x.price}`); return `${p.slice(0, -1).join(', ')} and ${p[p.length - 1]}`; })();
/** Package prices with names: "$16 (Bowl Bar), $20 (Classic), $25 (Signature) and $35 (The Full Experience)". */
export const packageListText = (() => { const p = packages.map((x) => `$${x.price} (${x.name})`); return `${p.slice(0, -1).join(', ')} and ${p[p.length - 1]}`; })();
