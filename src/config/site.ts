/**
 * Central site configuration.
 *
 * Secrets and deploy-specific values come from environment variables so nothing
 * sensitive (Amazon keys, affiliate tag) is ever committed to the repo.
 * See `.env.example` for the full list.
 */

/**
 * Resolve a config value. `importVal` must be a STATIC `import.meta.env.KEY`
 * reference (Vite/Astro replaces these at build and forbids dynamic access).
 * `process.env` takes precedence so real environment variables (e.g. those set
 * by Coolify / the Dockerfile) always win; `import.meta.env` covers a local
 * `.env` file during `astro dev`.
 */
function pick(importVal: string | undefined, key: string, fallback = ''): string {
  const fromProcess = typeof process !== 'undefined' ? process.env?.[key] : undefined;
  // Use ||, not ??, so an empty string (e.g. an unset Docker ARG that becomes
  // ENV KEY="") falls through to the next source rather than sticking as "".
  return (fromProcess || importVal || fallback) as string;
}

/** Year in list-page titles, e.g. "Best X (2027)". Set at build time, so a rebuild on 1 January updates every title. */
export const TITLE_YEAR = new Date().getFullYear();

export const SITE = {
  /** Canonical production URL (no trailing slash). */
  url: pick(import.meta.env.SITE_URL, 'SITE_URL', 'https://solderingpracticekit.com').replace(
    /\/$/,
    '',
  ),
  domain: 'solderingpracticekit.com',
  name: 'Soldering Practice Kit',
  /** Used in <title> templates and the brand mark. */
  shortName: 'SolderingPracticeKit',
  tagline: 'Soldering kits and tools, researched and ranked',
  description:
    'Independent reviews and buying guides for the best soldering practice kits. Learn to solder with confidence — compare beginner kits, tools, and projects, then buy on Amazon.',
  /** Default social-share image (1200x630), lives in /public. */
  ogImage: '/og-default.png',
  locale: 'en_US',
  language: 'en',
  themeColor: '#b45309',
  contactEmail: pick(import.meta.env.CONTACT_EMAIL, 'CONTACT_EMAIL', 'hello@solderingpracticekit.com'),
  /** GA4 measurement id (G-XXXX). Empty = no analytics script is loaded. */
  ga4Id: pick(import.meta.env.PUBLIC_GA4_ID, 'PUBLIC_GA4_ID', 'G-6FGL160JX4'),
  social: {
    pinterest: pick(import.meta.env.SOCIAL_PINTEREST, 'SOCIAL_PINTEREST', ''),
    youtube: pick(import.meta.env.SOCIAL_YOUTUBE, 'SOCIAL_YOUTUBE', ''),
    x: pick(import.meta.env.SOCIAL_X, 'SOCIAL_X', ''),
  },
} as const;

export const AMAZON = {
  /** Associates tracking id (public — appears in every affiliate link).
   *  Override per-deploy with AMAZON_PARTNER_TAG if needed. */
  partnerTag: pick(import.meta.env.AMAZON_PARTNER_TAG, 'AMAZON_PARTNER_TAG', 'revoba-20'),
  /** PA-API credentials — leave empty to use the curated fallback dataset. */
  accessKey: pick(import.meta.env.AMAZON_ACCESS_KEY, 'AMAZON_ACCESS_KEY', ''),
  secretKey: pick(import.meta.env.AMAZON_SECRET_KEY, 'AMAZON_SECRET_KEY', ''),
  /** US marketplace defaults. */
  host: pick(import.meta.env.AMAZON_HOST, 'AMAZON_HOST', 'webservices.amazon.com'),
  region: pick(import.meta.env.AMAZON_REGION, 'AMAZON_REGION', 'us-east-1'),
  marketplace: pick(import.meta.env.AMAZON_MARKETPLACE, 'AMAZON_MARKETPLACE', 'www.amazon.com'),
  /** Storefront domain used to build affiliate links. */
  storefront: pick(import.meta.env.AMAZON_STOREFRONT, 'AMAZON_STOREFRONT', 'amazon.com'),
} as const;

/** True when live PA-API calls are possible. Otherwise the site uses curated data. */
export const PAAPI_ENABLED = Boolean(AMAZON.accessKey && AMAZON.secretKey && AMAZON.partnerTag);

export const NAV: { label: string; href: string }[] = [
  { label: 'Best Kits', href: '/best-soldering-practice-kits' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Guides', href: '/guides' },
  { label: 'Shopping Sets', href: '/sets' },
  { label: 'About', href: '/about' },
];

export const FOOTER_LINKS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Soldering Kits',
    links: [
      { label: 'Best Practice Kits', href: '/best-soldering-practice-kits' },
      { label: 'Best Project Kits', href: '/best-soldering-project-kits' },
      { label: 'Best Kits for Kids', href: '/best-soldering-kits-for-kids' },
      { label: 'Soldering Gift Guide', href: '/soldering-gift-guide' },
      { label: 'Complete Kits (Iron Included)', href: '/best-complete-soldering-kits' },
      { label: 'Shopping Sets by Job', href: '/sets' },
      { label: 'All Reviews', href: '/reviews' },
    ],
  },
  {
    heading: 'Tools & Guides',
    links: [
      { label: 'Best Soldering Irons', href: '/best-soldering-irons' },
      { label: 'Best Soldering Stations', href: '/best-soldering-stations' },
      { label: 'Best Cordless Irons', href: '/best-cordless-soldering-irons' },
      { label: 'Best Accessories', href: '/best-soldering-accessories' },
      { label: 'Best Solder Wire', href: '/best-solder-wire-for-electronics' },
      { label: 'Best Soldering Flux', href: '/best-flux-for-soldering' },
      { label: 'Best Desoldering Tools', href: '/best-desoldering-tools' },
      { label: 'Best Fume Extractors', href: '/best-solder-fume-extractors' },
      { label: 'Best Helping Hands', href: '/best-helping-hands-for-soldering' },
      { label: 'Best Tips & Tip Cleaners', href: '/best-soldering-iron-tips-and-tip-cleaners' },
      { label: 'Best Wire Strippers', href: '/best-wire-strippers-for-electronics' },
      { label: 'Best Flush Cutters & Tweezers', href: '/best-flush-cutters-and-tweezers' },
      { label: 'Best Microscopes & Magnifiers', href: '/best-soldering-microscopes-and-magnifiers' },
      { label: 'Best Soldering Mats & ESD', href: '/best-soldering-mats-and-esd-protection' },
      { label: 'Best Hot Air Stations', href: '/best-hot-air-rework-stations' },
      { label: 'Best Solder Paste & Hot Plates', href: '/best-solder-paste-and-hot-plates' },
      { label: 'Component Kits & Perfboards', href: '/best-electronic-component-kits' },
      { label: 'Best Multimeters', href: '/best-multimeters-for-electronics' },
      { label: 'Bench Power Supplies', href: '/best-bench-power-supplies' },
      { label: 'Best Component Testers', href: '/best-component-testers' },
      { label: 'Best Logic Analyzers', href: '/best-logic-analyzers' },
      { label: 'Best Arduino Starter Kits', href: '/best-arduino-starter-kits' },
      { label: 'Oscilloscopes', href: '/best-oscilloscopes-for-beginners' },
      { label: 'Guides & How-Tos', href: '/guides' },
      { label: 'Calculators & Charts', href: '/tools' },
      { label: 'About Us', href: '/about' },
      { label: 'How We Rank', href: '/how-we-rank' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];
