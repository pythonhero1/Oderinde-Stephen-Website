// Service hubs: a parent service page (e.g. /platforms/wordpress/) with grouped child pages
// (e.g. /platforms/wordpress/elementor/). Each child is rendered by HubService.astro; the hub's
// catalogue by HubCatalog.astro inside PlatformServicePage.astro.
import type { ServiceProject } from '../service-pages';

export type Detail = readonly [heading: string, description: string];

/** A how-to section on a hub child page. Each kind has its own layout in HubSections.astro. */
type SectionHead = {
  eyebrow: string;
  /** Heading text; `accent` is shown in the gradient after it. */
  title: string;
  accent: string;
  intro: readonly string[];
  link?: readonly [label: string, href: string];
};
export type HubSection = SectionHead &
  (
    | { kind: 'steps'; steps: readonly Detail[] }
    | { kind: 'tiles'; tiles: readonly (readonly [icon: string, label: string, text: string])[] }
    | {
        kind: 'transfer';
        from: readonly [label: string, items: readonly string[]];
        to: readonly [label: string, items: readonly string[]];
      }
    | { kind: 'fixes'; fixes: readonly Detail[] }
    | {
        kind: 'compare';
        columns: readonly [string, string];
        rows: readonly (readonly [label: string, first: string, second: string])[];
      }
    | { kind: 'routes'; routes: readonly (readonly [from: string, to: string, text: string])[] }
    | {
        kind: 'choice';
        options: readonly { tag: string; title: string; points: readonly string[] }[];
        checklist: readonly [title: string, items: readonly string[]];
      }
  );

export type HubChild = {
  slug: string;
  title: string;
  /** Short name for cards, links and headings. */
  name: string;
  group: string;
  /** Small tag on hub cards. */
  badge: string;
  /** HubIcon key. */
  icon: string;
  /** Hero scene (ServiceScene.astro), its caption and four labels. */
  scene: string;
  sceneLabel: string;
  nodes: readonly string[];
  highlights: readonly string[];
  /** Used in "What is …?" headings. */
  noun: string;
  /** Answer-first definition: the passage search engines and AI tools quote. */
  answer: string;
  tools: string;
  intro: string;
  scope: readonly string[];
  decision: string;
  handover: string;
  enquiry: string;
  faqs: readonly (readonly [string, string])[];
  deliverables: readonly Detail[];
  example: Detail;
  check: string;
  costs: string;
  /** Official documentation for the main claim of the page. */
  source: readonly [label: string, url: string];
  /** Slugs of sibling children shown as "Works best with". */
  pairs: readonly string[];
  /** Broader, platform-independent service. */
  related?: readonly [label: string, href: string];
  capabilities?: { can: readonly string[]; limits: readonly string[] };
  project?: ServiceProject;
  /** Platform guide (platforms.ts) to show as an explainer section. */
  guide?: string;
  /** Extra link under the guide's key features. */
  guideLink?: readonly [label: string, href: string];
  /** How-to sections for the searches people make about this service (HubSections.astro). */
  sections?: readonly HubSection[];
  /** Pricing key for the "Starting from" line. */
  priceKey?: string;
  /** A child that is a full page elsewhere (e.g. WooCommerce): listed on the hub only. */
  href?: string;
};

export type HubGroup = { key: string; eyebrow: string; title: string; intro: string };

export type Hub = {
  key: string;
  /** Display name, e.g. "WordPress". */
  name: string;
  /** Upper-case label for eyebrows, e.g. "WIX" (hero: "WIX · EDITORS"). */
  eyebrow: string;
  /** Accent of the hub's "Where should I start with a …" heading, e.g. "a Wix project?". */
  startAccent: string;
  /** Link text back to the hub, e.g. "All Wix services". */
  allLabel: string;
  /** Buttons under the hub page hero. */
  heroLinks: readonly (readonly [label: string, href: string])[];
  /** Hub page path without slashes, e.g. "platforms/wordpress". */
  path: string;
  /** Breadcrumb parents of the hub page. */
  parents: readonly (readonly [string, string])[];
  /** Author role line, e.g. "WordPress designer & developer". */
  role: string;
  /** Label for the documentation link, e.g. "Wix documentation". */
  docsLabel: string;
  groups: readonly HubGroup[];
  children: readonly HubChild[];
  routes: readonly { icon: string; question: string; label: string; href: string }[];
  startIntro: string;
  guides: readonly { title: string; href: string; note: string }[];
  /** Comparison or guide links shown at the foot of every child page. */
  childGuides: readonly { title: string; href: string; note: string }[];
  about: { eyebrow: string; title: string; accent: string; paragraphs: readonly string[] };
  capsIntro: string;
  /** "Based on {capsSource}, reviewed {month}." */
  capsSource: string;
  capsNote: string;
  compare?: {
    title: string;
    intro: string;
    group: string;
    note: string;
    /** Link text on child pages, e.g. "Compare all Wix editors". */
    link: string;
    /** Accessible name of the table. */
    label: string;
    columns: readonly (readonly [slug: string, label: string])[];
    rows: readonly (readonly string[])[];
  };
};
