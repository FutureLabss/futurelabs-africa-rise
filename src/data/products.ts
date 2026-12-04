import aiSeoRelease from '../../public/downloads/futurelabs-ai-seo.json';
import newsDeskRelease from '../../public/downloads/futurelabs-newsdesk.json';
import { MOJU } from './moju';
import { PRECUT } from './precut';

// Products from FutureLabs Studio, shown on /studio.
// Release files live in public/downloads/. To ship a new version: copy the zip
// there, remove the old one, and update `version`, `size` and `download` below.

export type ProductLink = { label: string; href: string };

export type BillingInterval = 'month' | 'year';
export type Currency = 'USD' | 'NGN';

/** A Pro tier. Prices are whole units (dollars / naira) and must match the
 *  `product_prices` table, which is what checkout actually charges. */
export type PriceTier = {
  id: 'personal' | 'business' | 'agency';
  name: string;
  /** null = unlimited sites. */
  sites: number | null;
  prices: Record<BillingInterval, Record<Currency, number>>;
};

export const formatPrice = (amount: number, currency: Currency) =>
  `${currency === 'USD' ? '$' : '₦'}${amount.toLocaleString('en-US')}`;

/** The product's pricing page; /studio links here for products with Pro plans. */
export const pricingPath = (id: string) => `/studio/pricing/${id}`;

export const sitesLabel = (sites: number | null) =>
  sites === null ? 'Unlimited sites' : `${sites} site${sites > 1 ? 's' : ''}`;

export type Pricing = {
  /** false: tiers show "Join the waitlist" instead of checkout (no Pro build yet). */
  available: boolean;
  /** What every Pro tier adds on top of the free version. */
  features: string[];
  tiers: PriceTier[];
};

export type Product = {
  id: string;
  kind: string;
  /** Free to download and use (shown as a "Free" tag). */
  free: boolean;
  name: string;
  summary: string;
  features: string[];
  /** Short facts shown in mono type under the features. */
  facts: string[];
  /** Release zip for downloadable products. */
  download?: { href: string; version: string; size: string };
  /** Main action for hosted products, or a live preview for downloads. */
  primary?: ProductLink;
  secondary?: ProductLink;
  // `focus` is the part of the image kept when the card crops it (Tailwind object-position class).
  image: { src: string; alt: string; width: number; height: number; focus?: string };
  /** Collapsible steps under the actions. */
  steps?: { title: string; items: string[] };
  /** Paid Pro tiers, sold as monthly or yearly subscriptions. */
  pricing?: Pricing;
};

const tier = (id: PriceTier['id'], sites: number | null, month: [number, number], year: [number, number]): PriceTier => ({
  id,
  name: { personal: 'Personal', business: 'Business', agency: 'Agency' }[id],
  sites,
  prices: { month: { USD: month[0], NGN: month[1] }, year: { USD: year[0], NGN: year[1] } },
});

// About half the price of comparable products (AIOSEO, Yoast Premium, Rank Math PRO;
// Newspaper, JNews, GeneratePress Premium). Naira at roughly ₦1,375 to $1, rounded.
const SUPPORT = ['Updates while subscribed', 'Priority email support'];

export const PRODUCTS: Product[] = [
  {
    id: 'newstheme',
    kind: 'WordPress theme',
    free: true,
    name: 'FutureLabs NewsDesk',
    summary:
      'A fast news and magazine theme for publishers. Build the homepage, header and footer by dragging sections, and show opportunity deadlines on every post.',
    features: [
      'Drag-and-drop header and footer',
      'Homepage sections and blocks',
      'Deadline badges: "Closes in 3 days"',
      '"Closing soon" homepage list',
      'Dark mode',
      'Opportunity tags: region and funding',
      'Automatic updates with FutureLabs AI SEO',
      'Accessible and lightweight',
    ],
    // Version, size and download come from the release manifest that the theme's
    // release script publishes (tools/publish-site.sh); FutureLabs AI SEO reads it for updates.
    facts: [
      `Version ${newsDeskRelease.version}`,
      newsDeskRelease.size,
      `WordPress ${newsDeskRelease.requires}+ · PHP ${newsDeskRelease.requires_php}+`,
      'GPL licence',
    ],
    download: {
      href: new URL(newsDeskRelease.download_url).pathname,
      version: newsDeskRelease.version,
      size: newsDeskRelease.size,
    },
    primary: { label: 'Try it live', href: '/studio/preview/newstheme' },
    secondary: { label: 'See it on OpportunityLab', href: 'https://opportunitylab.net' },
    image: {
      src: '/images/studio/newstheme.jpg',
      alt: 'FutureLabs NewsDesk homepage with a featured story grid, trending posts and popular posts',
      width: 1200,
      height: 900,
    },
    steps: {
      title: 'How to install',
      items: [
        'In WordPress, go to Appearance → Themes → Add New Theme → Upload Theme and choose the zip.',
        'Optional: install FutureLabs AI SEO too. It fills in deadlines, "Closing soon" lists and opportunity tags, and with Settings → General → "Install updates automatically" on it keeps both the plugin and the theme up to date.',
        'Coming from NewsTheme 1.x? NewsDesk installs as a new theme (folder futurelabs-newsdesk). Activate it, then check your menus, widgets and Customizer settings.'
      ],
    },
    pricing: {
      available: false,
      features: ['Everything in Free', 'NewsDesk Pro add-on', ...SUPPORT],
      tiers: [
        tier('personal', 1, [3, 4_000], [29, 40_000]),
        tier('business', 5, [6, 8_000], [59, 81_000]),
        tier('agency', null, [10, 14_000], [99, 135_000]),
      ],
    },
  },
  {
    id: 'futurelabs-ai-seo',
    kind: 'WordPress plugin',
    free: true,
    name: 'FutureLabs AI SEO',
    summary:
      'An SEO plugin that starts with indexing: it finds what keeps your pages out of Google, tells you what to fix first, and helps you fix it inside WordPress.',
    features: [
      'Titles, descriptions and social cards',
      'XML sitemap with validation',
      'Redirects and 404 log',
      'Search Console indexing reports',
      'Internal link suggestions',
      'Thin and duplicate content checks',
      'Opportunity deadlines and expiry',
      'Schema and breadcrumbs',
      'Bulk changes with undo',
      'AI suggestions with Claude, OpenAI, Gemini or any OpenAI-compatible model',
    ],
    // Version, size and download come from the release manifest that the plugin's
    // release script publishes (bin/publish-site.sh); WordPress sites read it for updates.
    facts: [`Version ${aiSeoRelease.version}`, aiSeoRelease.size, 'WordPress 6.4+ · PHP 8.0+', 'GPL licence'],
    download: {
      href: new URL(aiSeoRelease.download_url).pathname,
      version: aiSeoRelease.version,
      size: aiSeoRelease.size,
    },
    image: {
      src: '/images/studio/futurelabs-ai-seo.jpg',
      alt: 'FutureLabs AI SEO dashboard showing known URLs, pages with content findings, orphan pages and a "Fix this first" list',
      width: 1440,
      height: 857,
      focus: 'object-left-top',
    },
    steps: {
      title: 'How to install',
      items: [
        'In WordPress, go to Plugins → Add New Plugin → Upload Plugin, choose the zip and activate it.',
        'The setup wizard checks for other SEO plugins and can import your existing titles and descriptions from Yoast, Rank Math or All in One SEO.',
        'AI suggestions are off until you turn them on and add your own API key. Nothing is published until an editor approves it.',
      ],
    },
    pricing: {
      available: true,
      features: [
        'Everything in Free',
        'Weekly or monthly email reports',
        'Query ideas and pages losing traffic',
        'Pages competing for the same search',
        'Core Web Vitals checks',
        ...SUPPORT,
      ],
      tiers: [
        tier('personal', 1, [5, 7_000], [49, 67_500]),
        tier('business', 5, [13, 18_000], [129, 177_500]),
        tier('agency', null, [30, 41_000], [299, 410_000]),
      ],
    },
  },
  {
    id: 'futurelabs-lms',
    kind: 'Learning management system',
    free: false,
    name: 'FutureLabs LMS',
    summary:
      'Run a coding academy from one place: enrollment, invoicing, curriculum, cohorts, schedules, attendance and payroll, across one hub or many. Built for African tech education.',
    features: [
      'Student enrollment',
      'Invoices and payments in naira',
      'Curriculum and lessons',
      'Cohorts and schedules',
      'Attendance',
      'Payroll and expenses',
      'Finance dashboard',
      'Multi-hub management',
    ],
    facts: ['Hosted web app', 'Live demo with sample data'],
    primary: { label: 'Try the demo', href: 'https://admin.futurelabs.ng/demo' },
    secondary: { label: 'Talk to us', href: '/contact' },
    image: {
      src: '/images/studio/futurelabs-lms.jpg',
      alt: 'FutureLabs LMS dashboard showing active students, programs, monthly revenue, recent lessons and a finance snapshot',
      width: 1440,
      height: 900,
      focus: 'object-left-top',
    },
  },
  {
    id: 'precut',
    kind: 'Android app',
    free: true,
    name: 'PreCut',
    summary:
      'A video editor for Android with a full timeline, effects, text, music and 4K export. Every tool that edits on your phone is free, with no watermark and no ads.',
    features: [
      'Timeline editing',
      'AI Edit: describe the edit',
      'AutoCut and templates',
      'Filters, effects and transitions',
      'Text and stickers',
      'Captions from your voice',
      'Cut by the words',
      'Export up to 4K, no watermark',
    ],
    // Version and size live in src/data/precut.ts, shared with the /precut page.
    facts: [`Version ${PRECUT.version}`, PRECUT.size, `Android ${PRECUT.minAndroid}+`, 'Free, no watermark'],
    primary: { label: 'Download for Android', href: PRECUT.apk },
    secondary: { label: 'See it work', href: '/precut#how' },
    image: {
      src: '/images/studio/precut.jpg',
      alt: 'PreCut website: "Pro-level video editing on your phone. No watermark." beside a phone showing the editor timeline',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'moju',
    kind: 'Android app · Beta',
    free: true,
    name: 'Moju',
    summary:
      'Turn any Android phone into a live camera for OBS, vMix and YouTube. Moju finds your streaming PC by itself, with no cables, no IP addresses and no watermark. Moju is in beta, so test it before a live event.',
    features: [
      'Automatic OBS setup',
      'SRT into vMix',
      'Go live on YouTube',
      'Adapts to weak Wi-Fi',
      'Reconnects by itself',
      'Lens switch and one-tap lock',
      'ISO, shutter and white balance',
      'Colour looks',
    ],
    // Version and size live in src/data/moju.ts, shared with the /moju page.
    facts: [`Beta ${MOJU.version}`, MOJU.size, `Android ${MOJU.minAndroid}+`, 'No account needed'],
    primary: { label: 'Download for Android', href: '/moju#download' },
    secondary: { label: 'See how it works', href: '/moju#how' },
    image: {
      src: '/images/studio/moju.jpg',
      alt: 'The Moju logo, an eye with a marigold pupil, above "Your phone is a live camera." and a Beta tag',
      width: 1440,
      height: 900,
      focus: 'object-center',
    },
  },
];
