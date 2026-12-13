// Wix hub, assembled from wix-services.ts and wix-project-planning.ts.
import type { Hub, HubChild } from './types';
import { servicePages } from '../service-pages';
import { platformGuides } from '../platforms';
import { wixProjectPlans } from '../wix-project-planning';
import {
  wixCapabilities,
  wixComparisons,
  wixEditorCompare,
  wixGroups,
  wixHub,
  wixPageDetails,
  wixPairs,
  wixRelatedServices,
  wixServiceHref,
  wixServices,
} from '../wix-services';

const children: HubChild[] = wixServices.map((service) => {
  const details = wixPageDetails[service.slug];
  const plan = wixProjectPlans[service.slug];
  return {
    ...service,
    icon: service.slug,
    handover: details.handover,
    enquiry: details.enquiry,
    faqs: details.faqs,
    deliverables: plan.deliverables,
    example: plan.example,
    check: plan.check,
    costs: plan.costs,
    source: plan.source,
    pairs: wixPairs[service.slug],
    related: wixRelatedServices[service.slug],
    capabilities: wixCapabilities[service.slug],
    project: details.project
      ? servicePages['platforms/wix'].projects.find(({ title }) => title === details.project)
      : undefined,
    guide: service.slug === 'wix-studio' ? 'wix-studio' : undefined,
    guideLink:
      service.slug === 'wix-studio'
        ? (['Campaign and landing pages', '/landing-page-design/'] as const)
        : undefined,
  };
});

export const wix: Hub = {
  key: 'wix',
  name: 'Wix',
  eyebrow: 'WIX',
  startAccent: 'a Wix project?',
  allLabel: 'All Wix services',
  heroLinks: [
    ['Compare Wix editors', '#wix-editors'],
    ['Explore all Wix services', '#wix-services'],
  ],
  path: 'platforms/wix',
  parents: [['Platforms', '/platforms/']],
  role: 'Wix website designer & developer',
  docsLabel: 'Wix documentation',
  groups: Object.entries(wixGroups).map(([key, group]) => ({ key, ...group })),
  children,
  routes: [
    {
      icon: 'website-redesign',
      question: 'Existing Wix site needs a refresh?',
      label: 'Start with Wix website redesign',
      href: wixServiceHref('website-redesign'),
    },
    {
      icon: 'wix-studio',
      question: 'Starting with a new layout or CMS?',
      label: 'Compare Classic Editor and Wix Studio',
      href: '/wix-classic-editor-vs-wix-studio/',
    },
    {
      icon: 'headless',
      question: 'Need a separate frontend?',
      label: 'Compare Wix Studio and Wix Headless',
      href: '/wix-studio-vs-wix-headless/',
    },
    {
      icon: 'booking-website',
      question: 'Know what customers need to do?',
      label: 'Browse bookings, events, online stores and memberships',
      href: '#wix-features',
    },
  ],
  startIntro:
    'If you already have a Wix site, identify what needs to improve before choosing a new editor. For a new site, start with the main action visitors need to take, such as booking an appointment, registering for an event or buying a product.',
  guides: [
    ...wixComparisons.map(([title, href]) => ({ title, href, note: 'Comparison guide' })),
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'Wix to WordPress migration',
      href: '/wix-to-wordpress-migration/',
      note: 'When a site has outgrown Wix',
    },
    {
      title: 'Moving from WordPress to Wix',
      href: '/wordpress-to-wix-migration/',
      note: 'What transfers and what is rebuilt',
    },
    {
      title: 'Wix website maintenance checklist',
      href: '/wix-website-maintenance-checklist/',
      note: 'Monthly, quarterly and yearly checks',
    },
  ],
  childGuides: [
    ...wixComparisons.map(([title, href]) => ({ title, href, note: 'Comparison guide' })),
    { title: 'All Wix services', href: wixHub, note: 'Editors, projects and features' },
  ],
  about: {
    eyebrow: 'WIX GUIDES',
    title: 'About the',
    accent: 'Wix platform.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'wix')?.what ?? [],
  },
  capsIntro:
    'Every Wix editor makes different trade-offs. Knowing the limits before you start avoids a rebuild later.',
  capsSource: 'Wix’s own documentation',
  capsNote:
    'Wix updates its editors often, so I confirm what your account can do before scoping the work.',
  compare: {
    title: 'Compare the Wix editors at a glance',
    intro:
      'What each one can do and where it is limited. Velo adds custom code to Classic Editor and Wix Studio sites.',
    group: 'editors',
    note: 'Based on Wix’s own documentation, reviewed December 2026. Harmony and Studio Two are still rolling out, so I confirm what your account can do before scoping the work.',
    link: 'Compare all Wix editors',
    label: 'Wix editor comparison table',
    columns: wixEditorCompare.columns,
    rows: wixEditorCompare.rows,
  },
};
