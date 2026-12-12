/**
 * Editable site copy and product config.
 *
 * Store buttons read STORE_URLS. An empty string stays on "Coming soon".
 */
export const SITE = {
  name: 'LucrumWeb',
  url: 'https://lucrumweb.com',
  email: 'drew@lucrumweb.com',
  alertsEmail: 'alerts@lucrumweb.com',
  phoneDisplay: '+1 909-358-5018',
  phoneTel: '+19093585018',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61558051480602' },
    { label: 'Instagram', href: 'https://www.instagram.com/lucrumweb/' },
    { label: 'Twitter', href: 'https://twitter.com/LucrumWeb' },
  ],
} as const;

export const STORE_URLS = {
  pokemonDealFinder: {
    chrome: 'https://chromewebstore.google.com/detail/efpgagbihlklfjdapcnomcnnmgcdjjbd',
    firefox: 'https://addons.mozilla.org/en-US/firefox/addon/pokemon-deal-finder-ebay/',
  },
  dcDealFinder: {
    chrome: 'https://chromewebstore.google.com/detail/dc-deal-finder/idddfdepflinbjemngidpblolnnpopnk',
  },
} as const;

export interface CatalogStoreLink {
  href: string;
  name: string;
}

export interface CatalogCard {
  id: string;
  name: string;
  summary: string;
  status: 'ready' | 'soon';
  href?: string;
  kicker: string;
  privacyHref?: string;
  stores?: readonly CatalogStoreLink[];
}

export const catalog: CatalogCard[] = [
  {
    id: 'pokemon-deal-finder',
    name: 'Pokémon Deal Finder',
    summary:
      'On eBay Pokémon TCG listings, see estimated value, profit after fees and shipping, and a deal score.',
    status: 'ready',
    href: '/pokemon-deal-finder',
    kicker: 'Chrome and Firefox',
    privacyHref: '/pokemon-deal-finder/privacy',
    stores: [
      { href: STORE_URLS.pokemonDealFinder.chrome, name: 'Chrome Web Store' },
      { href: STORE_URLS.pokemonDealFinder.firefox, name: 'Firefox Add-ons' },
    ],
  },
  {
    id: 'dc-deal-finder',
    name: 'DC Deal Finder',
    summary:
      'Used car deal finder for Facebook Marketplace and OfferUp. Profit meter, dealer blocking, and seller risk. Also phones, computers, and electronics.',
    status: 'ready',
    href: '/dc-deal-finder',
    kicker: 'Chrome',
    stores: [
      { href: STORE_URLS.dcDealFinder.chrome, name: 'Chrome Web Store' },
    ],
  },
  {
    id: 'lab',
    name: 'More tools in the lab',
    summary: 'Coming soon.',
    status: 'soon',
    kicker: 'In the lab',
  },
];

export const services = [
  {
    title: 'Web Development',
    description:
      'Sites shaped around one job: explain what you offer, load quickly, and give a visitor a clear next step.',
  },
  {
    title: 'AI Integration',
    description:
      'AI used where it removes busywork: drafts, sorting, and routine replies. Practical, and easy to turn off.',
  },
  {
    title: 'Video Production & Marketing',
    description:
      'Video planned and cut for the feeds and pages where your customers already spend time.',
  },
  {
    title: 'Enhanced Online Presence',
    description:
      'Search, social, and the site telling the same story, so people can find you and tell what you do.',
  },
  {
    title: 'Exceptional Customer Support',
    description:
      'You talk to the people doing the work. Updates say what changed and what happens next.',
  },
  {
    title: 'Budget-Friendly Solutions',
    description:
      'Smaller scopes and plain quotes, so a modest budget can still buy work that looks finished.',
  },
] as const;

export interface PackageTier {
  id: 'Premium' | 'Deluxe';
  summary: string;
  includes: string[];
}

export const packages: PackageTier[] = [
  {
    id: 'Premium',
    summary: 'A first presence: the site, the video, social, and print.',
    includes: [
      'Website landing page',
      'Full website with SEO',
      'Video shorts, reels, and a longer commercial',
      'Social media management',
      'Flyers and posters',
    ],
  },
  {
    id: 'Deluxe',
    summary: 'Premium, plus AI, payments, analytics, and a wider marketing scope.',
    includes: [
      'Everything in Premium',
      'AI integration',
      'Extended social media management',
      'Stripe integration for payments',
      'Advanced analytics',
      'Custom marketing solutions',
      'Local marketing solutions',
    ],
  },
];

export const comparison: { feature: string; premium: boolean; deluxe: boolean }[] = [
  { feature: 'Website landing page', premium: true, deluxe: true },
  { feature: 'Video shorts and reels', premium: true, deluxe: true },
  { feature: 'Flyers and posters', premium: true, deluxe: true },
  { feature: 'Social media management', premium: true, deluxe: true },
  { feature: 'Full website with SEO', premium: true, deluxe: true },
  { feature: 'Commercials and longer video', premium: true, deluxe: true },
  { feature: 'AI integration', premium: false, deluxe: true },
  { feature: 'Extended social media management', premium: false, deluxe: true },
  { feature: 'Stripe integration for payments', premium: false, deluxe: true },
  { feature: 'Advanced analytics', premium: false, deluxe: true },
  { feature: 'Custom marketing solutions', premium: false, deluxe: true },
  { feature: 'Local marketing solutions', premium: false, deluxe: true },
];

export interface Plan {
  name: string;
  price: string;
  amount: string;
  note: string;
  features: string[];
  featured?: boolean;
}

export const pokemonPlans: Plan[] = [
  {
    name: 'Free',
    price: '$0',
    amount: '0',
    note: 'Checks when you open a listing.',
    features: [
      '5 card checks a day',
      'Estimate, profit, and deal score on click',
      'No automatic badges while scrolling',
    ],
  },
  {
    name: 'Basic',
    price: '$6.99/mo',
    amount: '6.99',
    note: 'Unlimited checks and scrolling badges.',
    features: [
      'Unlimited card checks',
      'Automatic badges while you scroll',
      'Search results and carousels',
    ],
  },
  {
    name: 'Premium',
    price: '$12.99/mo',
    amount: '12.99',
    note: 'Basic, plus deal alerts.',
    featured: true,
    features: [
      'Everything in Basic',
      'Deal alerts by notification and email',
      'Email from alerts@lucrumweb.com',
    ],
  },
];

export const pokemonFaqs = [
  {
    q: 'How are prices estimated?',
    a: 'The extension compares a listing with market prices for that card, then adjusts for grade and condition: PSA, BGS, and CGC slabs, or a raw card in LP, MP, or HP. Profit subtracts the eBay fee and the shipping cost you set. The deal score uses those figures. It is an estimate to help you decide faster, not a promise of what the card will sell for.',
  },
  {
    q: 'Which browsers are supported?',
    a: 'Chrome and Firefox. The buttons on this page open the Chrome Web Store and Firefox Add-ons listings.',
  },
  {
    q: 'What does each plan include?',
    a: 'Free is 5 card checks a day, run when you open a listing, with no automatic badges while you scroll. Basic is $6.99 a month: unlimited checks and badges that appear as you scroll. Premium is $12.99 a month: everything in Basic, plus deal alerts. A new install includes 7 days of Premium.',
  },
  {
    q: 'How do alerts work?',
    a: 'Premium can send deal alerts by browser notification and by email from alerts@lucrumweb.com. Alerts are sent only if you opt in. They stop when you turn alerts off or Premium ends. New installs start with 7 days of Premium.',
  },
  {
    q: 'How do I cancel?',
    a: 'Email drew@lucrumweb.com from the address on the plan and ask to cancel. Alert emails stop once alerts are off or the Premium plan ends. You can also cancel a store subscription from the Chrome Web Store or Firefox Add-ons subscription page.',
  },
] as const;

export const productImages = {
  panel: { src: '/products/listing-panel.webp', width: 1280, height: 800 },
  badges: { src: '/products/search-badges.webp', width: 1280, height: 800 },
  settings: { src: '/products/settings.webp', width: 840, height: 954 },
  plans: { src: '/products/plans.webp', width: 1280, height: 800 },
  promo: { src: '/products/promo.webp', width: 440, height: 280 },
  dcPromo: { src: '/products/dc-deal-finder.png', width: 880, height: 560 },
} as const;
