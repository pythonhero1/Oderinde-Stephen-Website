// WordPress hub (/platforms/wordpress/): page builders, website projects and website types.
// Facts reviewed against official documentation in December 2026. No prices or usage figures
// beyond the site's own pricing data.
import type { Hub, HubChild } from './types';
import { workLibrary } from '../more-services';
import { platformGuides } from '../platforms';

const hubPath = 'platforms/wordpress';
const href = (slug: string) => `/${hubPath}/${slug}/`;

const children: HubChild[] = [
  // ── Builders & editors ────────────────────────────────────────────────
  {
    slug: 'block-editor',
    title: 'WordPress Block Editor Development',
    name: 'WordPress Block Editor',
    group: 'builders',
    badge: 'Built into WordPress',
    icon: 'blocks',
    scene: 'editor',
    sceneLabel: 'Blocks your team can edit',
    nodes: ['Patterns', 'Templates', 'Styles', 'Publish'],
    highlights: [
      'No page builder licence',
      'Block themes and the Site Editor',
      'Reusable patterns for editors',
      'Lean, standards-based output',
    ],
    noun: 'the WordPress Block Editor',
    answer:
      'The Block Editor, also called Gutenberg, is the editor built into WordPress. Pages are made of blocks, and with a block theme the Site Editor also controls headers, footers and templates, while global styles keep fonts and colours consistent. It needs no page builder plugin, which keeps sites lean and close to WordPress’s own direction.',
    tools: 'WordPress core, block themes, Site Editor, patterns, theme.json',
    intro:
      'Build a WordPress site with the Block Editor and a block theme: reusable patterns, consistent global styles and templates your team can edit without a page builder plugin.',
    scope: [
      'Choose or build a block theme and set global styles for type, colour and spacing.',
      'Create reusable patterns and templates for the sections your team will repeat.',
      'Lock what should not change and show editors how to build pages from patterns.',
    ],
    decision:
      'Choose the Block Editor when you want a lean site that follows WordPress itself, with no builder licence to renew. If your team relies on a specific builder’s workflow, keep that builder.',
    handover:
      'Build a new page from the agreed patterns with your editor and check it on a phone. Confirm which parts are locked and how to change the global styles.',
    enquiry:
      'Share your current site or design, the page types you need and who will edit the content.',
    faqs: [
      [
        'Is the Block Editor good enough without a page builder?',
        'For most business sites, yes. With a block theme, patterns and global styles, editors can build well-designed pages. Very complex layouts or animations may still suit a builder.',
      ],
      [
        'What is the difference between Gutenberg and the Site Editor?',
        'Gutenberg is the block editor for posts and pages. The Site Editor uses the same blocks to edit templates, headers, footers and styles, and works with block themes.',
      ],
      [
        'Can you convert a page builder site to blocks?',
        'Yes, by rebuilding the pages with blocks and patterns. There is no automatic conversion for most builders, so plan it like a redesign with the URLs kept.',
      ],
    ],
    deliverables: [
      [
        'Block theme and global styles',
        'A block theme with typography, colours and spacing set in global styles, so every page stays consistent.',
      ],
      [
        'Patterns and templates',
        'Reusable patterns for your common sections and templates for pages, posts and archives, with locked areas where needed.',
      ],
      [
        'Editor training',
        'A walkthrough of building a page from patterns, editing navigation and updating styles safely.',
      ],
    ],
    example: [
      'A service business moving off a heavy theme',
      'A consultancy’s site runs on an old multipurpose theme with several plugins for layout. Rebuild the key pages as patterns in a block theme, keep the URLs, and test that editors can add a new service page in a few minutes.',
    ],
    check:
      'Confirm your hosting runs a current WordPress and PHP version, and list any plugin that adds its own blocks or shortcodes to existing content.',
    costs:
      'The quote depends on the number of templates and patterns, whether a custom block theme is needed and how much existing content must be rebuilt.',
    source: [
      'WordPress.org: using the Site Editor',
      'https://wordpress.org/documentation/article/site-editor/',
    ],
    priceKey: 'platforms/wordpress',
    pairs: ['custom-theme-development', 'speed-optimisation', 'website-design'],
    capabilities: {
      can: [
        'Built into WordPress, with no builder licence to renew',
        'Block themes, the Site Editor and global styles',
        'Reusable, lockable patterns for consistent pages',
        'Lean markup that helps page speed',
      ],
      limits: [
        'Fewer ready-made design effects than commercial builders',
        'Older classic themes do not support the Site Editor',
        'Custom blocks need React development',
        'Page builder content does not convert automatically',
      ],
    },
  },
  {
    slug: 'elementor',
    title: 'Elementor Website Development',
    name: 'Elementor',
    group: 'builders',
    badge: 'Most popular builder',
    icon: 'elementor',
    scene: 'widgets',
    sceneLabel: 'Edit visually with Elementor',
    nodes: ['Kit', 'Templates', 'Widgets', 'Handover'],
    highlights: [
      'Global kit for fonts and colours',
      'Theme Builder templates',
      'Responsive controls per device',
      'Editable by your team',
    ],
    noun: 'Elementor development',
    answer:
      'Elementor is a visual page builder plugin for WordPress with a free version and a Pro version that adds the Theme Builder, forms and more widgets. With Elementor 4.0 its new Atomic Editor, built around classes and variables, became the default for new sites, while existing sites keep their current setup until they opt in.',
    tools: 'Elementor, Elementor Pro, Theme Builder, Hello theme',
    intro:
      'Build or improve a WordPress site with Elementor: a clean global kit, Theme Builder templates and pages that stay fast and easy for your team to edit.',
    scope: [
      'Set up the global kit, fonts, colours and reusable templates before building pages.',
      'Build headers, footers and page templates in the Theme Builder, keeping add-ons to a minimum.',
      'Check every layout on desktop, tablet and mobile and train your editors.',
    ],
    decision:
      'Choose Elementor when your team wants visual editing with a large choice of widgets. If speed and lean code matter most, compare Bricks or the Block Editor.',
    handover:
      'Edit a real page with your team using the global kit and templates, then check it on a phone. Agree which add-ons are allowed so the site stays fast.',
    enquiry:
      'Share your current site and the pages you want to build or improve. If you need Elementor Pro and do not have a licence, ask and I will install and activate it through my agency plan.',
    faqs: [
      [
        'Should I use the new Elementor V4 editor?',
        'For a new site, the Atomic Editor is now the default. For an existing site, test it on staging first: Elementor says updating to 4.0 does not change existing setups, and V4 elements can be enabled when you are ready.',
      ],
      [
        'Why are some Elementor sites slow?',
        'Usually because of heavy add-on packs, large images and too many nested sections. A clean kit, fewer plugins and optimised media keep Elementor pages fast.',
      ],
      [
        'Do I need Elementor Pro?',
        'You need Pro for the Theme Builder, built-in forms and some widgets. A small brochure site can work with the free version and a lightweight theme. If your site needs Pro, you do not have to buy it yourself: I can install and activate genuine Elementor Pro through my Elementor agency plan.',
      ],
      [
        'Can you provide the Elementor Pro licence?',
        'Yes. I hold an Elementor Pro agency plan for client projects, so on request I install and activate Elementor Pro on your site, with official updates. If you prefer a licence in your own name, buy one from Elementor and I will activate that instead.',
      ],
    ],
    deliverables: [
      [
        'Global kit and templates',
        'Site-wide fonts, colours and spacing in the kit, with Theme Builder templates for headers, footers and page types.',
      ],
      [
        'Responsive, lean pages',
        'Pages built with as few add-ons as possible and checked on desktop, tablet and mobile.',
      ],
      [
        'Editing walkthrough',
        'A session showing your team how to update content without breaking the design.',
      ],
    ],
    example: [
      'A renovation company’s three-page redesign',
      'Bauhelden GmbH ordered a redesign with no WordPress access at first. A short pre-design step set the direction, then the three-page site was rebuilt in WordPress and Elementor with mobile layouts in mind. It became the style the client asked for on their next, larger website.',
    ],
    check:
      'Check which add-ons are installed and whether the site uses V3 or V4 elements. No Elementor Pro licence? I can provide and activate one through my agency plan.',
    costs:
      'The quote depends on the number of templates, whether Pro is needed, how many add-ons must be replaced and how much content is moved.',
    source: [
      'Elementor: updating to version 4',
      'https://elementor.com/products/website-builder/v4-faq/',
    ],
    pairs: ['speed-optimisation', 'website-redesign', 'divi'],
    related: ['Website redesign', '/website-redesign/'],
    project: workLibrary.bauhelden,
    guide: 'elementor',
    guideLink: ['Elementor Pro guide: what it adds and how to update safely', '/elementor-pro/'],
    priceKey: 'wordpress-page-builders',
    capabilities: {
      can: [
        'Large choice of widgets and templates',
        'Theme Builder for headers, footers and archives (Pro)',
        'Responsive controls for each device',
        'Classes and variables in the V4 Atomic Editor',
      ],
      limits: [
        'Heavy add-on packs can slow pages down',
        'Key features such as the Theme Builder need Pro',
        'Content is tied to Elementor: switching builders means rebuilding pages',
        'V3 and V4 elements work differently, so plan upgrades',
      ],
    },
  },
  {
    slug: 'divi',
    title: 'Divi Website Development',
    name: 'Divi',
    group: 'builders',
    badge: 'Theme + builder',
    icon: 'divi',
    scene: 'canvas',
    sceneLabel: 'Designed in the Divi Builder',
    nodes: ['Presets', 'Theme Builder', 'Modules', 'Handover'],
    highlights: [
      'Divi 5 builds and upgrades',
      'Theme Builder templates',
      'Global presets for consistency',
      'Visual editing for your team',
    ],
    noun: 'Divi development',
    answer:
      'Divi is a WordPress theme from Elegant Themes with a built-in visual builder, also available as a plugin for other themes. Divi 5, officially released in February 2026, rebuilt the builder on a new framework. It includes a Theme Builder for site-wide templates and global presets for consistent design.',
    tools: 'Divi theme, Divi Builder, Theme Builder, global presets',
    intro:
      'Build, redesign or upgrade a Divi website: consistent global presets, Theme Builder templates and a planned move to Divi 5 that protects your existing pages.',
    scope: [
      'Audit the current Divi version, child theme, presets and third-party modules.',
      'Build or update layouts with global presets and Theme Builder templates.',
      'Test the site on staging, including any Divi 5 upgrade, before going live.',
    ],
    decision:
      'Choose Divi if you already use it or want an all-in-one theme and builder. Plan any Divi 4 to Divi 5 upgrade on a staging copy first.',
    handover:
      'Walk through editing a page with the presets, then compare the staging and live versions after any upgrade before you approve it.',
    enquiry:
      'Share your site, your Divi version and any third-party Divi modules or child theme it uses.',
    faqs: [
      [
        'What does a Divi developer do?',
        'Builds and maintains Divi websites: global presets and Theme Builder templates for consistent design, custom CSS or code where the builder stops, Divi 5 upgrades tested on staging, and speed and accessibility fixes for existing Divi sites.',
      ],
      [
        'Should I upgrade my site to Divi 5?',
        'Upgrade on a staging copy first. Check third-party modules and custom code, then compare pages before switching the live site. Elegant Themes said Divi 4 would stay supported for at least six months after Divi 5’s release.',
      ],
      [
        'Can I leave Divi later?',
        'Yes, but pages built in Divi need rebuilding in the new theme or builder. Keep URLs and content so the move does not hurt search visibility.',
      ],
    ],
    deliverables: [
      [
        'Divi audit and upgrade plan',
        'A list of modules, presets, child-theme code and plugins, with what changes in Divi 5.',
      ],
      [
        'Updated layouts and templates',
        'Pages and Theme Builder templates built on global presets so the design stays consistent.',
      ],
      [
        'Staging test and launch',
        'Changes tested on a staging copy, compared with the live site and published with a rollback point.',
      ],
    ],
    example: [
      'Upgrading a busy Divi 4 site',
      'A practice’s Divi 4 site uses two third-party modules. Copy it to staging, run the Divi 5 upgrade, replace a module that is not compatible and compare every key page before switching the live site.',
    ],
    check:
      'Note your Divi version, licence status, child theme and third-party modules. Back up before any upgrade.',
    costs:
      'The quote depends on the number of pages and templates, third-party modules to replace and whether a Divi 5 upgrade is part of the work.',
    source: [
      'Elegant Themes: Divi 5 official release',
      'https://www.elegantthemes.com/blog/general-news/divi-5-official-release-date',
    ],
    pairs: ['elementor', 'maintenance', 'website-redesign'],
    related: ['Website redesign', '/website-redesign/'],
    guide: 'divi',
    guideLink: [
      'Divi 5 new features for WordPress designers',
      '/top-1-divi-5-new-features-for-wordpress-designer-2025/',
    ],
    priceKey: 'wordpress-page-builders',
    capabilities: {
      can: [
        'Theme and visual builder in one licence',
        'Theme Builder for site-wide templates',
        'Global presets keep modules consistent',
        'Divi 5 rebuilt on a new, faster framework',
      ],
      limits: [
        'Paid licence, with no free version',
        'Content is tied to Divi: leaving means rebuilding pages',
        'Third-party modules may need replacing for Divi 5',
        'Upgrades should always be tested on staging',
      ],
    },
  },
  {
    slug: 'bricks',
    title: 'Bricks Builder Development',
    name: 'Bricks Builder',
    group: 'builders',
    badge: 'Performance-first',
    icon: 'bricks',
    scene: 'speed',
    sceneLabel: 'Built lean with Bricks',
    nodes: ['Components', 'Queries', 'Templates', 'Launch'],
    highlights: [
      'Lean, fast front-end output',
      'Query loops and dynamic data',
      'Templates with conditions',
      'Developer-level control',
    ],
    noun: 'Bricks Builder',
    answer:
      'Bricks is a visual site builder for WordPress that installs as a theme. It is known for lean front-end output, a built-in template system with conditions, query loops for dynamic content and reusable components. It suits developers and teams who want visual building without giving up control of structure and performance.',
    tools: 'Bricks theme, templates, query loops, components, dynamic data',
    intro:
      'Build a fast WordPress site with Bricks: clean structure, reusable components, dynamic data from custom fields and templates that are easy for your team to keep editing.',
    scope: [
      'Plan the class system, components and templates before building pages.',
      'Connect dynamic data and query loops for posts, services or custom post types.',
      'Lock structure where needed and show editors what they can safely change.',
    ],
    decision:
      'Choose Bricks when performance and clean structure matter and someone on the team is comfortable with a more technical builder. For non-technical editors, add clear templates or consider Elementor.',
    handover:
      'Show editors how to add content through templates or custom fields rather than the builder, and test the site speed on key pages.',
    enquiry: 'Share the pages, content types and any custom fields your site needs.',
    faqs: [
      [
        'Is Bricks faster than Elementor?',
        'Bricks is built to output lean code, which helps speed. Real-world speed still depends on images, hosting, plugins and how the pages are built.',
      ],
      [
        'Can non-technical editors use Bricks?',
        'Yes, if the site is set up for them. Templates and custom fields let editors change content without touching the layout.',
      ],
    ],
    deliverables: [
      [
        'Class system and components',
        'A consistent naming system for styles and reusable components for repeated sections.',
      ],
      [
        'Dynamic templates',
        'Templates with conditions and query loops that pull posts, services or listings automatically.',
      ],
      [
        'Editor-friendly handover',
        'Content managed through fields and templates, with a guide to what each role can edit.',
      ],
    ],
    example: [
      'A service directory with dynamic pages',
      'A clinic group lists treatments and locations. Store each as a custom post type, build one Bricks template for each and use query loops so new entries appear across the site without new layouts.',
    ],
    check:
      'Confirm who will edit the site and how technical they are, and list the content types and custom fields you need.',
    costs:
      'The quote depends on the number of templates, components and dynamic content types, and whether existing content is migrated.',
    source: ['Bricks Academy documentation', 'https://academy.bricksbuilder.io/'],
    priceKey: 'wordpress-page-builders',
    pairs: ['speed-optimisation', 'directory-website', 'custom-theme-development'],
    related: ['Website performance', '/website-performance/'],
    capabilities: {
      can: [
        'Lean front-end output for fast pages',
        'Templates with display conditions built in',
        'Query loops and dynamic data from custom fields',
        'Reusable components and a class-based workflow',
      ],
      limits: [
        'More technical than Elementor or Divi for content editors',
        'Paid licence, with no free version',
        'Installs as a theme, so it replaces your current theme',
        'Smaller add-on ecosystem than older builders',
      ],
    },
  },
  {
    slug: 'beaver-builder',
    title: 'Beaver Builder Development',
    name: 'Beaver Builder',
    group: 'builders',
    badge: 'Stable & simple',
    icon: 'beaver',
    scene: 'template',
    sceneLabel: 'Stable layouts, simple editing',
    nodes: ['Layouts', 'Themer', 'Modules', 'Handover'],
    highlights: [
      'Stable, predictable editing',
      'Beaver Themer templates',
      'Saved rows and modules',
      'Easy for clients to use',
    ],
    noun: 'Beaver Builder',
    answer:
      'Beaver Builder is a WordPress page builder plugin known for stability and a simple editing experience. A free Lite version is available on WordPress.org, the paid version adds more modules, and the separate Beaver Themer add-on builds headers, footers and archive templates. Agencies often choose it for client sites that must stay easy to edit.',
    tools: 'Beaver Builder, Beaver Themer, Beaver Builder theme',
    intro:
      'Build or maintain a Beaver Builder website: simple, stable editing for your team, reusable rows and Beaver Themer templates for the whole site.',
    scope: [
      'Set up global styles, saved rows and modules for repeated sections.',
      'Build headers, footers and archive layouts with Beaver Themer where needed.',
      'Limit editing options where useful and train the people who will update the site.',
    ],
    decision:
      'Choose Beaver Builder when stability and simple client editing matter more than the newest design effects.',
    handover:
      'Edit a page together using saved rows, check it on a phone and confirm which settings editors can change.',
    enquiry:
      'Share your site, your Beaver Builder and Themer licences and the pages you want built or improved.',
    faqs: [
      [
        'Is Beaver Builder still a good choice?',
        'Yes, for sites that value a stable, simple editor. It has fewer flashy effects than some builders, which many teams see as an advantage.',
      ],
      [
        'Do I need Beaver Themer?',
        'Only if you want to design headers, footers, archives or single-post templates with Beaver Builder. Page layouts work without it.',
      ],
    ],
    deliverables: [
      [
        'Global styles and saved rows',
        'Consistent styling and reusable rows and modules for your repeated sections.',
      ],
      [
        'Site templates',
        'Headers, footers and archive templates with Beaver Themer where they are needed.',
      ],
      ['Client-ready editing', 'Editing limits where useful and a short walkthrough for editors.'],
    ],
    example: [
      'An agency client who edits weekly',
      'A charity updates news and events every week. Saved rows for each section type and a locked header let volunteers add content without changing the design.',
    ],
    check:
      'Confirm your licences, the Beaver Builder theme or other theme used and who edits the site.',
    costs:
      'The quote depends on the number of pages and templates, whether Beaver Themer is needed and how much content is moved.',
    source: ['Beaver Builder documentation', 'https://docs.wpbeaverbuilder.com/'],
    priceKey: 'wordpress-page-builders',
    pairs: ['maintenance', 'block-editor', 'website-design'],
    capabilities: {
      can: [
        'Stable, predictable editing experience',
        'Free Lite version on WordPress.org',
        'Saved rows, modules and global settings',
        'Beaver Themer for site-wide templates',
      ],
      limits: [
        'Fewer design effects than larger builders',
        'Theme templates need the separate Themer add-on',
        'Content is tied to the builder if you switch later',
        'Smaller choice of third-party modules',
      ],
    },
  },
  {
    slug: 'oxygen',
    title: 'Oxygen Builder Development',
    name: 'Oxygen Builder',
    group: 'builders',
    badge: 'Developer builder',
    icon: 'oxygen',
    scene: 'figma',
    sceneLabel: 'Design control without a theme',
    nodes: ['Structure', 'Classes', 'Templates', 'Launch'],
    highlights: [
      'Full design control',
      'No theme overhead',
      'Oxygen 6 upgrades planned',
      'Developer-friendly structure',
    ],
    noun: 'Oxygen Builder',
    answer:
      'Oxygen is a WordPress visual site builder from Soflyy aimed at developers and designers who want full control of structure and styling. It designs the whole site, including headers, footers and templates, without relying on a theme. Oxygen 6 was rewritten from the ground up and now shares its core engine with Breakdance, Soflyy’s other builder.',
    tools: 'Oxygen Builder, templates, classes, dynamic data',
    intro:
      'Build or maintain an Oxygen Builder site: clean structure, reusable classes and templates, and a careful plan for sites moving to Oxygen 6.',
    scope: [
      'Audit the current Oxygen version, templates, classes and any custom code.',
      'Build or update templates and pages with a consistent class system.',
      'Plan and test any move to Oxygen 6 on staging before going live.',
    ],
    decision:
      'Choose Oxygen if you already run it or want developer-level control. For an older Oxygen site, plan whether to move to Oxygen 6, Breakdance or another builder.',
    handover:
      'Document the class system and templates, show editors where content lives and test key pages after any upgrade.',
    enquiry: 'Share your site, Oxygen version and any custom code or add-ons it uses.',
    faqs: [
      [
        'Can I upgrade an older Oxygen site to Oxygen 6?',
        'Oxygen 6 is a rewrite, so treat it as a planned migration rather than a routine update. Test on staging and rebuild templates where needed.',
      ],
      [
        'What is the difference between Oxygen and Breakdance?',
        'Both come from Soflyy and now share a core engine. Oxygen targets developers who want fine control; Breakdance is more visual and approachable.',
      ],
    ],
    deliverables: [
      [
        'Site audit',
        'Templates, classes, custom code and plugins listed, with upgrade risks noted.',
      ],
      ['Templates and pages', 'Consistent templates and pages built on a documented class system.'],
      [
        'Upgrade or rebuild plan',
        'A tested path to Oxygen 6 or another builder, with URLs and content kept.',
      ],
    ],
    example: [
      'An older Oxygen site that needs new pages',
      'A software company’s Oxygen 4 site needs new product pages. Audit the templates first, decide whether to build in the current version or move to Oxygen 6, and test both options on staging.',
    ],
    check:
      'Note your Oxygen version, licence and any custom PHP or JavaScript. Back up before changing versions.',
    costs:
      'The quote depends on the size of the site, how many templates need rebuilding and whether an Oxygen 6 migration is included.',
    source: ['Oxygen: two builders, one core', 'https://oxygenbuilder.com/two-builders-one-core/'],
    priceKey: 'wordpress-page-builders',
    pairs: ['breakdance', 'bricks', 'custom-theme-development'],
    capabilities: {
      can: [
        'Designs the whole site without a theme',
        'Fine control of structure and classes',
        'Dynamic data and templates for content types',
        'Oxygen 6 shares an engine with Breakdance',
      ],
      limits: [
        'Aimed at developers, with a steeper learning curve',
        'Oxygen 6 is a rewrite, so older sites need a planned move',
        'Paid licence, with no free version',
        'Editors need clear templates to update content safely',
      ],
    },
  },
  {
    slug: 'breakdance',
    title: 'Breakdance Builder Development',
    name: 'Breakdance',
    group: 'builders',
    badge: 'Visual + WooCommerce',
    icon: 'breakdance',
    scene: 'motion',
    sceneLabel: 'Visual design, WooCommerce included',
    nodes: ['Header', 'Templates', 'Store', 'Launch'],
    highlights: [
      'Visual building with global settings',
      'Full WooCommerce design',
      'Header and template builder',
      'Free version to start',
    ],
    noun: 'Breakdance',
    answer:
      'Breakdance is a visual WordPress site builder from Soflyy, the makers of Oxygen. It builds headers, footers, templates and pages without a separate theme, includes design control for WooCommerce stores and offers a free version alongside paid plans. Since Oxygen 6 the two builders share a core engine.',
    tools: 'Breakdance, global settings, templates, WooCommerce elements',
    intro:
      'Build a WordPress site or WooCommerce store with Breakdance: visual editing, site-wide templates and store pages designed to match the rest of the brand.',
    scope: [
      'Set global settings, header and footer, then build templates for each content type.',
      'Design WooCommerce pages, from product and cart to checkout, where a store is in scope.',
      'Check every page on mobile and show your team how to edit it.',
    ],
    decision:
      'Choose Breakdance for a visual builder with strong WooCommerce design and a smaller plugin footprint. If your team already knows Elementor, the switch may not be worth it.',
    handover:
      'Edit a page and a product with your team, place a test order if a store is included and check both on a phone.',
    enquiry: 'Share your pages, whether you sell online and any existing theme or builder you use.',
    faqs: [
      [
        'Is Breakdance better than Elementor?',
        'Neither is better for every site. Breakdance produces lean markup and handles the whole site, including headers, footers and WooCommerce templates, without a separate theme. Elementor has a far larger ecosystem of add-ons, templates and developers. Choose Breakdance for performance-focused builds, Elementor when the team or plugins you rely on are built around it.',
      ],
      [
        'Is Breakdance good for WooCommerce?',
        'Yes. It includes elements for designing product, cart, checkout and account pages, so the store matches the rest of the site.',
      ],
      [
        'Can I move from Elementor to Breakdance?',
        'Pages need rebuilding, as there is no automatic conversion. Plan it like a redesign and keep URLs and content.',
      ],
    ],
    deliverables: [
      [
        'Global design and templates',
        'Global settings, header, footer and templates for each content type.',
      ],
      [
        'Store design (if needed)',
        'Product, cart, checkout and account pages designed to match the brand.',
      ],
      ['Launch and walkthrough', 'Mobile checks, a test order where relevant and editor training.'],
    ],
    example: [
      'A small store that looks like the brand',
      'A homeware brand’s WooCommerce pages looked generic. Rebuild product and checkout templates in Breakdance so they match the rest of the site, then test an order on a phone.',
    ],
    check:
      'List the pages, whether a store is in scope and any plugins that add their own page layouts.',
    costs:
      'The quote depends on the number of templates, store pages and products, and whether content moves from another builder.',
    source: ['Breakdance documentation', 'https://breakdance.com/documentation/'],
    priceKey: 'wordpress-page-builders',
    pairs: ['oxygen', 'speed-optimisation', 'business-website'],
    capabilities: {
      can: [
        'Visual building with global settings',
        'Designs WooCommerce product, cart and checkout pages',
        'Header, footer and template builder without a theme',
        'Free version available',
      ],
      limits: [
        'Smaller community and add-on ecosystem than Elementor',
        'Content is tied to the builder if you switch later',
        'Some advanced features need a paid plan',
        'Pages from other builders must be rebuilt',
      ],
    },
  },

  // ── Website projects ──────────────────────────────────────────────────
  {
    slug: 'website-design',
    title: 'WordPress Website Design',
    name: 'WordPress website design',
    group: 'projects',
    badge: 'New build',
    icon: 'design',
    scene: 'enquiry',
    sceneLabel: 'From visitor to enquiry',
    nodes: ['Pages', 'Design', 'Build', 'Launch'],
    highlights: [
      'Page plan around enquiries',
      'Designed with your content',
      'Builder chosen to fit your team',
      'SEO and speed basics included',
    ],
    noun: 'WordPress website design',
    answer:
      'WordPress website design is planning, designing and building a site on WordPress around what visitors need to decide: what you offer, why to trust you and how to get in touch. The theme and builder are chosen after the page plan, so the site suits the people who will edit it.',
    tools: 'WordPress, block theme or page builder, SEO plugin, forms',
    intro:
      'Design a WordPress website around the decisions your visitors make, with a page plan, a design using your real content and a build your team can keep editing.',
    scope: [
      'Plan pages, navigation and the main enquiry route.',
      'Design key pages with real copy and images, then build them in the agreed editor.',
      'Set up SEO basics, forms and analytics, and test on desktop and mobile before launch.',
    ],
    decision:
      'Start with your services, audience and the action you want visitors to take. Choose the theme and builder once the pages are clear.',
    handover:
      'Edit a real page together, test the enquiry form from a phone and confirm where submissions arrive.',
    enquiry:
      'Send your services, audience, examples you like and the action you want visitors to take.',
    faqs: [
      [
        'Which builder will you use?',
        'The one that suits your team and site. The Block Editor for lean sites, Elementor or Divi for familiar visual editing, Bricks for performance-focused builds.',
      ],
      [
        'How long does a WordPress website take?',
        'A focused business site usually takes a few weeks once content is ready. The proposal sets out the timeline for your scope.',
      ],
    ],
    deliverables: [
      ['Page plan', 'Pages, navigation and the enquiry route agreed before design.'],
      [
        'Designed and built pages',
        'Key pages designed with real content and built in the agreed editor.',
      ],
      ['Launch setup', 'SEO basics, forms, analytics, speed checks and an editing walkthrough.'],
    ],
    example: [
      'An author website ready before the first book',
      'The Samuel Edmond Stone book project needed an online home before publication. Domain, hosting and WordPress were set up, then a focused landing page introduced the author and the book, with room for the books to come. The client later came back to add a trilogy page.',
    ],
    check: 'Decide who supplies copy and images, and who will edit the site after launch.',
    costs:
      'The quote depends on the page count, design complexity, content support and features such as bookings or a shop.',
    source: [
      'WordPress.org: first steps with WordPress',
      'https://wordpress.org/documentation/article/first-steps-with-wordpress/',
    ],
    pairs: ['seo', 'block-editor', 'maintenance'],
    related: ['Business website development', '/business-website-development/'],
    project: workLibrary.samuel,
    priceKey: 'platforms/wordpress',
  },
  {
    slug: 'website-redesign',
    title: 'WordPress Website Redesign',
    name: 'WordPress website redesign',
    group: 'projects',
    badge: 'Existing site',
    icon: 'redesign',
    scene: 'before-after',
    sceneLabel: 'Your WordPress site, before and after',
    nodes: ['Audit', 'Design', 'Rebuild', 'Launch'],
    highlights: [
      'URL and content inventory',
      'Staging build, not live edits',
      'Redirects planned',
      'Forms and analytics rechecked',
    ],
    noun: 'a WordPress website redesign',
    answer:
      'A WordPress website redesign improves an existing site’s structure, design, speed and mobile experience without losing what already works. The redesign is built on a staging copy, important URLs and content are kept or redirected, and the live site is switched only after testing.',
    tools: 'WordPress, staging site, redirect plugin, SEO plugin',
    intro:
      'Redesign an existing WordPress site on a staging copy: clearer pages, better mobile layouts and faster loading, with URLs, content and search visibility protected.',
    scope: [
      'Audit pages, URLs, plugins, forms and analytics before changing anything.',
      'Design and rebuild on staging, approving one representative page first.',
      'Launch with redirects, then recheck forms, analytics and search indexing.',
    ],
    decision:
      'Redesign when the site works but looks dated, is hard to edit or loses visitors on mobile. If the platform itself is the problem, consider a migration.',
    handover:
      'Compare staging and live before switching, then check redirects, forms and Search Console after launch.',
    enquiry: 'Send your site, the pages that matter most and what you want the redesign to fix.',
    faqs: [
      [
        'Will a redesign hurt my Google rankings?',
        'Not if URLs, content and metadata are kept or properly redirected. Rankings drop when pages disappear without redirects.',
      ],
      [
        'Can you redesign without changing my builder?',
        'Yes. A redesign can stay in Elementor, Divi or the Block Editor, or move to a different builder if that solves a real problem.',
      ],
    ],
    deliverables: [
      [
        'Audit and URL map',
        'Pages, plugins and URLs recorded, with what stays, changes or redirects.',
      ],
      ['Redesigned site on staging', 'New design built and approved on a private copy.'],
      ['Launch and checks', 'Redirects, forms, analytics and indexing checked after going live.'],
    ],
    example: [
      'An outdated agency site the owner could not edit',
      'Agentur Ostwest, a German voice-over agency, had a custom theme that was hard to browse and harder to edit. It was redesigned as a compact German and English one-page portfolio with nine portfolio areas the owner now edits himself.',
    ],
    check:
      'Share analytics or Search Console access if available, and list the plugins the site depends on.',
    costs:
      'A visual refresh costs less than a restructure, builder change or content rewrite. The quote separates these.',
    source: [
      'WordPress.org: moving and migrating WordPress',
      'https://developer.wordpress.org/advanced-administration/upgrade/migrating/',
    ],
    priceKey: 'website-redesign',
    pairs: ['seo', 'speed-optimisation', 'elementor'],
    related: ['Website redesign', '/website-redesign/'],
    project: workLibrary.agentur,
  },
  {
    slug: 'custom-theme-development',
    title: 'Custom WordPress Theme Development',
    name: 'Custom WordPress theme',
    group: 'projects',
    badge: 'Bespoke code',
    icon: 'theme',
    scene: 'portal',
    sceneLabel: 'A theme built for your site only',
    nodes: ['Design', 'Templates', 'Blocks', 'Handover'],
    highlights: [
      'No unused theme features',
      'Block theme or classic theme',
      'Custom blocks and patterns',
      'Documented, version-controlled code',
    ],
    noun: 'custom WordPress theme development',
    answer:
      'Custom WordPress theme development is writing a theme for one site instead of using a multipurpose theme or page builder. It contains only the templates, styles and blocks the site needs, which keeps it lean, fast and easier to maintain. Modern custom themes are usually block themes configured with theme.json.',
    tools: 'Block theme, theme.json, custom blocks, Git',
    intro:
      'Turn your design into a custom WordPress theme: only the templates and blocks your site needs, clean code under version control and editing that stays simple.',
    scope: [
      'Plan templates, patterns and any custom blocks from the approved design.',
      'Build the theme with theme.json styles and documented, version-controlled code.',
      'Test across browsers and devices and hand over editing guidance and code notes.',
    ],
    decision:
      'Choose a custom theme when performance, a distinctive design or long-term maintainability matter more than editing everything visually.',
    handover:
      'Walk through editing with patterns and blocks, and hand over the repository with setup and deployment notes.',
    enquiry: 'Share the design files, page types and any custom content or functionality needed.',
    faqs: [
      [
        'Is a custom theme better than a page builder?',
        'It is leaner and gives full control, but needs a developer for layout changes. Page builders give editors more freedom.',
      ],
      [
        'Can my team still edit the site?',
        'Yes. Patterns and custom blocks let editors build pages within the design system.',
      ],
    ],
    deliverables: [
      ['Template and block plan', 'Templates, patterns and custom blocks mapped from the design.'],
      ['Custom theme', 'A documented theme with global styles in theme.json, in a Git repository.'],
      ['Handover notes', 'Editor guidance and developer notes for setup and deployment.'],
    ],
    example: [
      'Replacing a heavy multipurpose theme',
      'A consultancy’s theme loads dozens of features it never uses. A custom block theme with five templates and a handful of patterns keeps the look while cutting what the site loads.',
    ],
    check: 'Confirm the design is approved and who will maintain the code after launch.',
    costs:
      'The quote depends on the number of templates and custom blocks, and how much content is migrated.',
    source: ['WordPress Theme Handbook', 'https://developer.wordpress.org/themes/'],
    pairs: ['block-editor', 'speed-optimisation', 'custom-plugin-development'],
  },
  {
    slug: 'custom-plugin-development',
    title: 'Custom WordPress Plugin Development',
    name: 'Custom WordPress plugin',
    group: 'projects',
    badge: 'Custom features',
    icon: 'plugin',
    scene: 'automation',
    sceneLabel: 'A feature built for your workflow',
    nodes: ['Requirement', 'Build', 'Test', 'Support'],
    highlights: [
      'Features no plugin covers',
      'Integrations with your tools',
      'WordPress coding standards',
      'Documented and tested',
    ],
    noun: 'custom WordPress plugin development',
    answer:
      'Custom WordPress plugin development is building a plugin for a feature or integration no existing plugin covers, such as connecting WordPress to a CRM or adding a custom booking rule. Keeping the feature in its own plugin means it survives theme changes and can be updated, tested and switched off separately.',
    tools: 'WordPress Plugin API, REST API, custom post types, Git',
    intro:
      'Add a feature your WordPress site needs, or connect it to another system, with a custom plugin that is secure, documented and independent of your theme.',
    scope: [
      'Write down the requirement and check whether an existing plugin already does it.',
      'Build the plugin following WordPress coding and security practices.',
      'Test edge cases and failures, and document how to update or disable it.',
    ],
    decision:
      'Build custom when no well-maintained plugin fits, or when combining several plugins would be heavier and riskier than one focused feature.',
    handover:
      'Test the feature with real data on staging, then hand over the code, settings and a short guide.',
    enquiry: 'Describe the feature, the data involved and any system it must connect to.',
    faqs: [
      [
        'Why not just use an existing plugin?',
        'Usually you should, if a well-maintained one fits. Custom code makes sense when nothing fits or when several plugins would be needed for one job.',
      ],
      [
        'Will a custom plugin break when WordPress updates?',
        'Code that uses WordPress APIs properly rarely breaks. It should still be tested after major updates as part of maintenance.',
      ],
    ],
    deliverables: [
      ['Written specification', 'What the plugin does, its data and how it fails safely.'],
      ['Tested plugin', 'Code following WordPress standards, tested on staging with real data.'],
      ['Documentation', 'Setup, settings and maintenance notes, with the code in Git.'],
    ],
    example: [
      'Sending enquiries to a CRM with the right tags',
      'A training company wants form enquiries sent to its CRM with the course name and source. A small plugin maps each form to the CRM fields and logs failures for retry.',
    ],
    check: 'Share access details or API documentation for any system the plugin connects to.',
    costs:
      'The quote depends on the feature’s complexity, the integrations involved and testing needs.',
    source: ['WordPress Plugin Handbook', 'https://developer.wordpress.org/plugins/'],
    pairs: ['custom-theme-development', 'maintenance', 'directory-website'],
    related: ['CRM & email integrations', '/crm-email-integrations/'],
  },
  {
    slug: 'speed-optimisation',
    title: 'WordPress Speed Optimisation',
    name: 'WordPress speed optimisation',
    group: 'projects',
    badge: 'Core Web Vitals',
    icon: 'speed',
    scene: 'speed',
    sceneLabel: 'Faster WordPress pages',
    nodes: ['Measure', 'Fix', 'Cache', 'Verify'],
    highlights: [
      'Measured before and after',
      'Images, scripts and plugins',
      'Caching and hosting checks',
      'Core Web Vitals focus',
    ],
    noun: 'WordPress speed optimisation',
    answer:
      'WordPress speed optimisation is finding and fixing what slows a WordPress site down: large images, heavy plugins and builders, render-blocking scripts, missing caching and slow hosting. It is measured before and after with real page speed data, focusing on Google’s Core Web Vitals.',
    tools: 'PageSpeed Insights, caching, image optimisation, CDN',
    intro:
      'Make a slow WordPress site fast: measure what is wrong, fix images, scripts, plugins and caching, then prove the improvement with before-and-after results.',
    scope: [
      'Measure key pages and find the biggest causes of slow loading.',
      'Optimise images, scripts, fonts, plugins and caching on staging.',
      'Verify improvements on the live site and note what to keep an eye on.',
    ],
    decision:
      'Start here when pages feel slow on mobile or Core Web Vitals fail in Search Console. If the builder or theme is the cause, a redesign may be the lasting fix.',
    handover:
      'Compare before-and-after results for each key page and list any remaining hosting or plugin limits.',
    enquiry: 'Share your site, hosting provider and the pages that matter most.',
    faqs: [
      [
        'What does a WordPress speed optimisation service include?',
        'A measured audit of real-user and lab data, then fixes in order of impact: images resized and served in modern formats, caching configured, unused plugins and scripts removed or delayed, fonts and CSS trimmed, and hosting reviewed. The same pages are measured again afterwards so the improvement is documented.',
      ],
      [
        'How do I choose a WordPress speed optimisation expert?',
        'Ask how they measure before and after, which pages they will test, whether they fix causes or only add a caching plugin, and how they make sure forms, checkout and tracking still work after changes. Avoid anyone who promises a fixed score, because scores depend on content, hosting and third-party scripts.',
      ],
      [
        'Can you make my Elementor or Divi site faster?',
        'Usually, yes, by reducing add-ons, optimising images, loading scripts only where needed and caching. Very heavy builds may need partial rebuilding.',
      ],
      [
        'Is hosting the problem?',
        'Sometimes. Slow server response shows up in the measurements. If hosting is the limit, I will say so before you spend on other fixes.',
      ],
    ],
    deliverables: [
      ['Speed audit', 'Measurements of key pages with the main causes of slowness ranked.'],
      [
        'Fixes on staging',
        'Image, script, font, plugin and caching changes tested before going live.',
      ],
      ['Before-and-after report', 'Results compared on the same pages and devices.'],
    ],
    example: [
      'A builder site that was slow on phones',
      'A shop’s homepage loads several sliders and add-on packs. Removing unused add-ons, compressing images and caching cuts what a phone must download before the page is usable.',
    ],
    check:
      'Confirm access to hosting and a staging site, and whether any plugin must not be changed.',
    costs:
      'The quote depends on the number of key pages, the builder used and whether hosting changes are needed.',
    source: [
      'WordPress.org: optimisation guide',
      'https://developer.wordpress.org/advanced-administration/performance/optimization/',
    ],
    priceKey: 'website-performance',
    pairs: ['maintenance', 'seo', 'bricks'],
    related: ['Website performance', '/website-performance/'],
  },
  {
    slug: 'seo',
    title: 'WordPress SEO Services',
    name: 'WordPress SEO',
    group: 'projects',
    badge: 'Search & AI visibility',
    icon: 'seo',
    scene: 'serp',
    sceneLabel: 'A WordPress site search engines understand',
    nodes: ['Audit', 'Structure', 'Schema', 'Monitor'],
    highlights: [
      'Technical SEO audit',
      'Titles, headings and URLs',
      'Structured data',
      'Content AI tools can cite',
    ],
    noun: 'WordPress SEO',
    answer:
      'WordPress SEO is setting up and improving a WordPress site so search engines and AI assistants can find, understand and cite it. It covers technical foundations such as indexing, sitemaps, speed and redirects, on-page work such as titles, headings and internal links, structured data, and clear answer-first content.',
    tools: 'SEO plugin, Google Search Console, structured data, redirects',
    intro:
      'Help your WordPress site get found in search and cited by AI tools: a technical audit, fixed on-page basics, structured data and content that answers what customers ask.',
    scope: [
      'Audit indexing, sitemaps, speed, redirects, titles, headings and internal links.',
      'Fix priority pages and add structured data that matches the visible content.',
      'Connect Search Console and agree what to monitor.',
    ],
    decision:
      'Start here when the site is built but hard to find. If pages are thin or structured badly, combine SEO with a redesign or new content.',
    handover:
      'Review the fixed pages and Search Console together and list what to watch over the coming weeks.',
    enquiry:
      'Share your site, the services or areas you want to be found for and Search Console access if available.',
    faqs: [
      [
        'Which SEO plugin do you use?',
        'Whichever the site already uses if it is set up well. The plugin matters less than the structure, content and technical setup.',
      ],
      [
        'What is GEO, or AI search optimisation?',
        'Making pages easy for AI assistants to quote: clear definitions, direct answers, named authors, cited sources and structured data. It builds on good SEO.',
      ],
      [
        'Can you guarantee rankings?',
        'No one honestly can. I fix what holds the site back and show what changed.',
      ],
    ],
    deliverables: [
      ['SEO audit', 'Technical and on-page issues ranked by likely impact.'],
      ['Fixes and structured data', 'Priority pages fixed, with schema that matches the content.'],
      ['Monitoring plan', 'Search Console connected and a short list of what to track.'],
    ],
    example: [
      'A security company’s redesign with on-page SEO',
      'An 11-page German security company website on a heavy legacy theme was redesigned on a staging copy, given on-page SEO and Google reviews, and moved live safely while keeping the red brand customers recognise.',
    ],
    check: 'List recent changes such as a redesign, migration or new domain.',
    costs:
      'The quote depends on the number of pages, redirects needed and how much content needs rewriting.',
    source: [
      'WordPress.org: search engine optimisation',
      'https://wordpress.org/documentation/article/search-engine-optimization/',
    ],
    pairs: ['speed-optimisation', 'blog-website', 'multilingual-website'],
    related: ['SEO-ready websites', '/seo-ready-websites/'],
    project: workLibrary.baumgaertner,
  },
  {
    slug: 'maintenance',
    title: 'WordPress Maintenance & Support',
    name: 'WordPress maintenance',
    group: 'projects',
    badge: 'Ongoing care',
    icon: 'care',
    scene: 'care',
    sceneLabel: 'Monthly care for your WordPress site',
    nodes: ['Backup', 'Update', 'Check', 'Report'],
    highlights: [
      'Tested backups',
      'Core, theme and plugin updates',
      'Security and uptime checks',
      'Monthly report',
    ],
    noun: 'WordPress maintenance',
    answer:
      'WordPress maintenance is keeping a WordPress site secure, working and up to date after launch. It covers backups that are tested, updates to WordPress, themes and plugins, security and uptime monitoring, fixing broken forms or links and checking search errors. Because you control the hosting, these jobs are your responsibility rather than the platform’s.',
    tools: 'Backups, staging, security monitoring, uptime checks',
    intro:
      'Keep your WordPress site safe and working: tested backups, careful updates, security and uptime checks, and quick fixes when something breaks.',
    scope: [
      'Set up backups, uptime monitoring and security checks.',
      'Apply updates carefully, testing important features afterwards.',
      'Fix issues found and report what was done each month.',
    ],
    decision:
      'Choose ongoing care if nobody on your team has time to update and check the site, or if it takes bookings, orders or leads you cannot afford to lose.',
    handover:
      'Agree the monthly checklist, how requests are sent and how urgent problems are handled.',
    enquiry: 'Share your site, hosting and the plugins or features it depends on.',
    faqs: [
      [
        'Why do WordPress updates break sites?',
        'Usually a plugin or theme conflict. Updating carefully, with backups and checks afterwards, catches problems before visitors do.',
      ],
      [
        'Is my WordPress site secure?',
        'Security depends on updates, strong logins, reputable plugins and good hosting. Maintenance keeps these in place.',
      ],
      [
        'Do you maintain WooCommerce stores?',
        'Yes. WooCommerce care includes everything above, plus testing the checkout, payments and order emails after each update, because a store loses sales the moment checkout breaks.',
      ],
    ],
    deliverables: [
      ['Backups and monitoring', 'Regular backups, restore tests, uptime and security monitoring.'],
      [
        'Careful updates',
        'WordPress, theme and plugin updates with key features checked afterwards.',
      ],
      [
        'Monthly report',
        'What was updated, checked and fixed, and anything that needs a decision.',
      ],
    ],
    example: [
      'A site that broke after an automatic update',
      'An events site lost its booking form after a plugin updated itself. With staged updates and post-update checks, conflicts are caught and rolled back before visitors notice.',
    ],
    check:
      'Confirm hosting access, who can approve changes and which features are business-critical.',
    costs:
      'Priced monthly, depending on the site’s size, number of plugins and response times needed.',
    source: [
      'WordPress.org: hardening WordPress',
      'https://developer.wordpress.org/advanced-administration/security/hardening/',
    ],
    priceKey: 'website-maintenance',
    pairs: ['speed-optimisation', 'seo', 'woocommerce'],
    related: ['Website maintenance', '/website-maintenance/'],
  },
  {
    slug: 'migration',
    title: 'Migrate Your Website to WordPress',
    name: 'Migration to WordPress',
    group: 'projects',
    badge: 'Move platforms',
    icon: 'migration',
    scene: 'move',
    sceneLabel: 'Moving your site to WordPress',
    nodes: ['Inventory', 'Rebuild', 'Redirects', 'Switch'],
    highlights: [
      'Content and URLs inventoried',
      'Rebuilt, not just copied',
      '301 redirects planned',
      'Safe domain switch',
    ],
    noun: 'a migration to WordPress',
    answer:
      'A migration to WordPress moves a website from another platform, such as Wix, Squarespace or a custom CMS, or from another host, onto WordPress. Pages are rebuilt, content and images carried over, old URLs redirected with 301 redirects, and the domain switched only after the new site has been tested.',
    tools: 'WordPress importers, redirects, staging, DNS',
    intro:
      'Move your website to WordPress, from another platform or another host, with content carried over, URLs redirected and the domain switched only when the new site is ready.',
    scope: [
      'Inventory pages, content, URLs, forms and integrations on the current site.',
      'Rebuild the site in WordPress and import content where possible.',
      'Set redirects, test everything and switch the domain with a rollback plan.',
    ],
    decision:
      'Move to WordPress when you need more control, features or ownership than your current platform allows.',
    handover:
      'Check old URLs redirect correctly, forms reach the right inbox and Search Console shows no new errors.',
    enquiry: 'Share your current site, platform and the features you depend on.',
    faqs: [
      [
        'Can I export my Wix or Squarespace site to WordPress?',
        'Content such as blog posts can often be imported, but page designs cannot. Pages are rebuilt in WordPress.',
      ],
      [
        'Will I lose my rankings?',
        'Not if every important URL is redirected to its new address and content is kept. Lost rankings usually come from missing redirects.',
      ],
    ],
    deliverables: [
      ['Migration inventory', 'Every page, URL, form and integration recorded and mapped.'],
      ['Rebuilt WordPress site', 'The new site built and tested on staging.'],
      ['Redirects and switch', 'Redirects in place, domain switched and post-launch checks done.'],
    ],
    example: [
      'A Squarespace site that outgrew its platform',
      'A growing consultancy needs custom forms and a resource library its builder cannot provide. Inventory every page and URL, rebuild in WordPress on staging, import the blog posts, then redirect each old address before switching the domain.',
    ],
    check: 'Make sure you have access to the domain, DNS and current platform before the switch.',
    costs:
      'The quote depends on page count, content volume, integrations and how many URLs need redirects.',
    source: [
      'WordPress.org: importing content',
      'https://wordpress.org/documentation/article/importing-content/',
    ],
    priceKey: 'website-migration',
    pairs: ['seo', 'website-redesign', 'maintenance'],
    related: ['Wix to WordPress migration', '/wix-to-wordpress-migration/'],
  },
  {
    slug: 'multilingual-website',
    title: 'WordPress Multilingual Website Development',
    name: 'WordPress multilingual website',
    group: 'projects',
    badge: 'More languages',
    icon: 'languages',
    scene: 'transfer',
    sceneLabel: 'One site, several languages',
    nodes: ['Languages', 'Translate', 'SEO', 'Switcher'],
    highlights: [
      'WPML or Polylang set up',
      'Reviewed translations',
      'hreflang and localised SEO',
      'Clear language switcher',
    ],
    noun: 'a WordPress multilingual website',
    answer:
      'A WordPress multilingual website publishes the same site in several languages, usually with a plugin such as WPML or Polylang. Each language gets its own URLs, translated content, localised SEO titles and descriptions, and hreflang tags so search engines show visitors the right version.',
    tools: 'WPML or Polylang, hreflang, localised SEO',
    intro:
      'Publish your WordPress site in more than one language: a multilingual plugin set up properly, reviewed translations, localised SEO and a language switcher visitors can find.',
    scope: [
      'Choose the plugin, languages and URL structure.',
      'Translate pages, menus, forms and emails, with fluent review of key text.',
      'Set localised SEO and hreflang, and test the switcher on mobile.',
    ],
    decision:
      'Add languages when you serve customers who search or buy in another language. Decide who reviews and updates each language.',
    handover: 'Switch languages on every key page and send a test enquiry in each language.',
    enquiry:
      'Tell me the languages you need, who reviews translations and the most important pages.',
    faqs: [
      [
        'WPML or Polylang?',
        'Both are proven. WPML suits larger sites and WooCommerce; Polylang is lighter for smaller sites. The choice depends on your content and plugins.',
      ],
      [
        'Is machine translation enough?',
        'It is a starting point. Service descriptions, calls to action and legal text should be reviewed by a fluent speaker.',
      ],
    ],
    deliverables: [
      ['Language setup', 'Plugin, languages and URL structure configured.'],
      ['Translated content', 'Pages, menus, forms and emails translated and reviewed.'],
      ['Localised SEO', 'Titles, descriptions, slugs and hreflang for each language.'],
    ],
    example: [
      'A German and English accelerator platform',
      'BORN Accelerators launched a bilingual WordPress platform for the ISPO campaign that routes startups and investors to the right action in either language.',
    ],
    check: 'List the plugins in use, as each must work with the multilingual plugin.',
    costs:
      'The quote depends on languages, pages, plugins to translate and whether professional translation is needed.',
    source: ['WPML documentation', 'https://wpml.org/documentation/'],
    pairs: ['seo', 'woocommerce', 'website-design'],
    project: workLibrary.born,
  },

  // ── Website types ─────────────────────────────────────────────────────
  {
    slug: 'business-website',
    title: 'WordPress Business Website Development',
    name: 'WordPress business website',
    group: 'types',
    badge: 'Lead generation',
    icon: 'business',
    scene: 'leads',
    sceneLabel: 'Visitors into enquiries',
    nodes: ['Services', 'Proof', 'Enquiry', 'Follow-up'],
    highlights: [
      'Service pages that convert',
      'Proof near every action',
      'Fast and mobile-first',
      'Easy for your team to edit',
    ],
    noun: 'a WordPress business website',
    answer:
      'A WordPress business website presents a company’s services, proof and contact routes on WordPress, built to turn visitors into enquiries. It typically includes service pages, case studies or reviews, an about page, a contact form connected to the team’s inbox or CRM, and the SEO foundations to be found.',
    tools: 'WordPress, block theme or builder, forms, SEO plugin',
    intro:
      'Build a WordPress business website that explains what you do, shows proof and makes it easy to get in touch, with pages your team can update.',
    scope: [
      'Plan service pages, proof and the enquiry route around your customers’ questions.',
      'Design and build the site in the editor that suits your team.',
      'Connect forms, analytics and SEO basics, and test on mobile.',
    ],
    decision:
      'A business website suits service companies that win work through enquiries. If you sell products online, look at WooCommerce.',
    handover: 'Send a test enquiry from each form and confirm it reaches the right person.',
    enquiry: 'Send your services, the customers you want and examples of your work.',
    faqs: [
      [
        'What pages does a business website need?',
        'Usually a homepage, a page per main service, proof such as case studies or reviews, an about page and a contact page.',
      ],
      [
        'Can enquiries go straight into my CRM?',
        'Yes. Forms can send to a CRM or email tool, or to both.',
      ],
    ],
    deliverables: [
      ['Page and enquiry plan', 'Service pages, proof and enquiry routes agreed first.'],
      ['Designed website', 'The site designed and built with your real content.'],
      ['Connected forms', 'Forms, analytics and SEO basics set up and tested.'],
    ],
    example: [
      'A product brand’s own website beyond Amazon',
      'Pipe Patch Pro sold only through Amazon. A WordPress site now explains each kit, proves the build quality and offers Amazon or WooCommerce buying routes.',
    ],
    check: 'Gather your service descriptions, photos, reviews and logos before design.',
    costs: 'The quote depends on the number of pages, content support and integrations.',
    source: [
      'WordPress.org: first steps with WordPress',
      'https://wordpress.org/documentation/article/first-steps-with-wordpress/',
    ],
    pairs: ['seo', 'website-design', 'maintenance'],
    related: ['Business website development', '/business-website-development/'],
    project: workLibrary.pipePatch,
    priceKey: 'platforms/wordpress',
  },
  {
    slug: 'woocommerce',
    title: 'WooCommerce Development',
    name: 'WooCommerce store',
    group: 'types',
    badge: 'Online store',
    icon: 'cart',
    scene: 'catalogue',
    sceneLabel: 'A WooCommerce store that sells',
    nodes: [],
    highlights: [],
    noun: 'WooCommerce',
    answer: '',
    tools: '',
    intro:
      'Build or improve a WooCommerce store: products, payments, shipping and a checkout that works on phones, on a platform you own.',
    scope: [],
    decision: '',
    handover: '',
    enquiry: '',
    faqs: [],
    deliverables: [],
    example: ['', ''],
    check: '',
    costs: '',
    source: ['', ''],
    pairs: [],
    href: '/platforms/wordpress/woocommerce/',
  },
  {
    slug: 'booking-website',
    title: 'WordPress Booking Website Development',
    name: 'WordPress booking website',
    group: 'types',
    badge: 'Appointments',
    icon: 'calendar',
    scene: 'calendar',
    sceneLabel: 'Booked without the back-and-forth',
    nodes: ['Services', 'Staff', 'Pay', 'Confirm'],
    highlights: [
      'Services, staff and availability',
      'Deposits or payments online',
      'Calendar sync',
      'Reminders and confirmations',
    ],
    noun: 'a WordPress booking website',
    answer:
      'A WordPress booking website lets clients choose a service, time and staff member and book online, using a booking plugin such as WooCommerce Bookings or a dedicated appointment plugin. It can take deposits or full payment, sync with staff calendars and send confirmations and reminders.',
    tools: 'Booking plugin, WooCommerce Bookings, calendar sync, payments',
    intro:
      'Let clients book online from your WordPress site: services, staff and availability set up properly, payments or deposits where needed, and confirmations that reduce no-shows.',
    scope: [
      'Map services, durations, staff, locations and booking rules.',
      'Set up the booking plugin, payments and calendar sync.',
      'Test booking, rescheduling and cancellation from a phone.',
    ],
    decision:
      'Choose WordPress for bookings when the booking flow must sit inside a larger site you own and control.',
    handover:
      'Make a test booking, reschedule it and cancel it, checking each email and calendar entry.',
    enquiry: 'Share your services, durations, staff schedules and payment or deposit rules.',
    faqs: [
      [
        'Which booking plugin will you use?',
        'It depends on your rules: appointments, classes, rentals or deposits. I choose a well-maintained plugin that fits rather than a fixed favourite.',
      ],
      [
        'Can bookings sync with Google Calendar?',
        'Most booking plugins can sync with Google Calendar or Outlook. Check this during planning for your chosen plugin.',
      ],
    ],
    deliverables: [
      ['Booking rules', 'Services, staff, availability and policies mapped.'],
      ['Working booking flow', 'Plugin, payments, calendars and emails set up.'],
      ['Tested and handed over', 'Bookings, changes and cancellations tested on mobile.'],
    ],
    example: [
      'A clinic with several practitioners',
      'Each practitioner offers different treatments on different days. Map each service to its staff, sync their calendars and test a booking for every rule.',
    ],
    check: 'Confirm your payment provider and whether you need deposits, packages or memberships.',
    costs: 'The quote depends on services, staff, locations, payments and integrations.',
    source: ['WooCommerce Bookings documentation', 'https://woocommerce.com/document/bookings/'],
    priceKey: 'booking-systems',
    pairs: ['membership-website', 'woocommerce', 'maintenance'],
    related: ['Booking systems', '/booking-systems/'],
  },
  {
    slug: 'event-website',
    title: 'WordPress Event Website Development',
    name: 'WordPress event website',
    group: 'types',
    badge: 'Events & tickets',
    icon: 'ticket',
    scene: 'landing',
    sceneLabel: 'One event, one clear registration',
    nodes: ['Calendar', 'Tickets', 'Capacity', 'Confirm'],
    highlights: [
      'Event calendar and listings',
      'Tickets or RSVPs',
      'Capacity and attendee lists',
      'Event structured data',
    ],
    noun: 'a WordPress event website',
    answer:
      'A WordPress event website publishes events with dates, venues and details, usually with a calendar plugin such as The Events Calendar, and takes registrations or sells tickets. Each event can have its own page with structured data so it can appear in search results.',
    tools: 'Events calendar plugin, ticketing, WooCommerce, structured data',
    intro:
      'Publish and sell your events from WordPress: a calendar people can browse, event pages search engines understand and registration or tickets that work on any phone.',
    scope: [
      'Plan event types, recurring events, venues and ticket options.',
      'Set up the calendar, ticketing or RSVPs, capacity and confirmation emails.',
      'Test registration and sold-out behaviour, and train your organisers.',
    ],
    decision:
      'Choose WordPress for events when you run them regularly and want listings, tickets and content in one site you own.',
    handover:
      'Create an event with your team, register for it and check the attendee list and emails.',
    enquiry: 'Share your event types, ticket options, capacity and how often you publish events.',
    faqs: [
      [
        'Can events show in Google search?',
        'Event pages with correct structured data can be eligible for event results. The data must match what the page shows.',
      ],
      [
        'Can I sell tickets on WordPress?',
        'Yes, with a ticketing add-on or WooCommerce. Test payments and confirmations before launch.',
      ],
    ],
    deliverables: [
      ['Event structure', 'Event types, venues, recurring rules and tickets planned.'],
      ['Calendar and registration', 'Calendar, tickets or RSVPs, capacity and emails set up.'],
      ['Organiser handover', 'Your team trained to publish and manage events.'],
    ],
    example: [
      'A venue running weekly and one-off events',
      'A community venue lists weekly classes and occasional concerts. Recurring events cover the classes, while concerts get ticketed pages with capacity limits.',
    ],
    check: 'Confirm ticket prices, payment provider, refund rules and capacity per event.',
    costs: 'The quote depends on event volume, ticketing, payments and integrations.',
    source: ['The Events Calendar knowledgebase', 'https://theeventscalendar.com/knowledgebase/'],
    priceKey: 'platforms/wordpress',
    pairs: ['booking-website', 'membership-website', 'seo'],
  },
  {
    slug: 'membership-website',
    title: 'WordPress Membership Website Development',
    name: 'WordPress membership website',
    group: 'types',
    badge: 'Members & plans',
    icon: 'members',
    scene: 'membership',
    sceneLabel: 'Members in, content unlocked',
    nodes: ['Plans', 'Access', 'Payments', 'Renewals'],
    highlights: [
      'Plans and access rules',
      'Recurring payments',
      'Member dashboards',
      'Tested with real accounts',
    ],
    noun: 'a WordPress membership website',
    answer:
      'A WordPress membership website restricts content or features to members, using a plugin such as WooCommerce Memberships or MemberPress. Members sign up, pay once or by subscription, and get access to the pages, downloads or communities their plan includes.',
    tools: 'Membership plugin, subscriptions, payments, member area',
    intro:
      'Run a membership site on WordPress: clear plans, access rules that work, recurring payments and a member area people can navigate.',
    scope: [
      'Define plans, what each unlocks and what happens on cancellation.',
      'Set up the membership plugin, payments and member pages.',
      'Test sign-up, access, renewal and cancellation with real accounts.',
    ],
    decision:
      'Choose WordPress when you want full control and ownership of your membership, content and member data.',
    handover:
      'Sign up as a test member, check what each plan unlocks and cancel to confirm access ends correctly.',
    enquiry: 'Send your plans, prices, gated content and any existing member list.',
    faqs: [
      [
        'What does a membership website developer do?',
        'Plans the membership levels and what each can access, sets up the membership plugin and payments, builds the sign-up, account and member pages, and tests renewals, failed payments, cancellations and access rules with real test accounts before members join.',
      ],
      [
        'Which membership plugin is best?',
        'It depends on whether you sell other products, need courses or communities and how complex your rules are.',
      ],
      [
        'Can I move existing members?',
        'Usually, yes. Import members carefully and test their access and payment details before launch.',
      ],
    ],
    deliverables: [
      ['Plan and access map', 'Plans, rules and what happens on renewal or cancellation.'],
      ['Membership setup', 'Plugin, payments and member area configured.'],
      ['Account testing', 'Sign-up, access and renewal tested with real accounts.'],
    ],
    example: [
      'A trainer’s free preview and paid library',
      'Sample lessons stay public, while the full library unlocks with a monthly plan. Test what a member sees when their plan lapses.',
    ],
    check: 'Confirm your payment provider supports subscriptions in your countries.',
    costs: 'The quote depends on plans, gated content, payments and member migration.',
    source: [
      'WooCommerce Memberships documentation',
      'https://woocommerce.com/document/woocommerce-memberships/',
    ],
    priceKey: 'membership-platforms',
    pairs: ['learning-platform', 'booking-website', 'maintenance'],
    related: ['Membership platforms', '/membership-platforms/'],
  },
  {
    slug: 'learning-platform',
    title: 'WordPress LMS & Online Course Website',
    name: 'WordPress LMS',
    group: 'types',
    badge: 'Online courses',
    icon: 'course',
    scene: 'course',
    sceneLabel: 'From first lesson to certificate',
    nodes: ['Course', 'Lessons', 'Quiz', 'Certificate'],
    highlights: [
      'Courses, lessons and quizzes',
      'Progress tracking',
      'Certificates',
      'Sold or members-only',
    ],
    noun: 'a WordPress LMS',
    answer:
      'A WordPress LMS, or learning management system, turns WordPress into an online course platform with a plugin such as LearnDash. It organises courses into lessons and quizzes, tracks each learner’s progress, issues certificates and can sell courses or include them in a membership.',
    tools: 'LMS plugin such as LearnDash, payments, memberships',
    intro:
      'Sell or deliver online courses from your own WordPress site: structured lessons, quizzes and progress tracking, with payments or memberships built in.',
    scope: [
      'Plan courses, lessons, quizzes, drip schedules and certificates.',
      'Set up the LMS plugin, payments or memberships and the learner dashboard.',
      'Test a full learner journey, from purchase to certificate.',
    ],
    decision:
      'Choose WordPress for courses when you want to own your platform and learner data, rather than paying a hosted course platform.',
    handover:
      'Enrol as a test learner, complete a course and check progress, quizzes and the certificate.',
    enquiry: 'Share your courses, lesson formats, pricing and how learners should progress.',
    faqs: [
      [
        'What do WordPress e-learning services include?',
        'Choosing and setting up an LMS plugin, structuring courses into lessons, quizzes and certificates, connecting payments or memberships, designing the course and learner dashboard pages, and testing enrolment, progress and emails as a real learner before launch.',
      ],
      [
        'Which LMS plugin is best for WordPress?',
        'It depends on the courses and how you sell them. LearnDash is widely used for structured courses, quizzes and certificates; LifterLMS and Tutor LMS include more selling and membership features out of the box. Compare them against your quiz, drip, certificate and payment needs before building.',
      ],
      [
        'WordPress LMS or a hosted course platform?',
        'Hosted platforms are quicker to start. WordPress gives you ownership, design freedom and no platform fees, but needs maintenance.',
      ],
      [
        'Can I drip lessons over time?',
        'Most LMS plugins can release lessons on a schedule or after earlier lessons are completed.',
      ],
    ],
    deliverables: [
      ['Course structure', 'Courses, lessons, quizzes and rules planned.'],
      ['LMS setup', 'Plugin, payments and learner dashboard configured.'],
      ['Learner test', 'A full journey from purchase to certificate tested.'],
    ],
    example: [
      'A professional body’s CPD courses',
      'Members take short courses with quizzes and receive certificates. Course access comes with membership, and progress is visible in their dashboard.',
    ],
    check: 'Prepare course content and decide how learners pay or get access.',
    costs: 'The quote depends on the number of courses, quiz rules, payments and integrations.',
    source: ['LearnDash documentation', 'https://www.learndash.com/support/docs/'],
    priceKey: 'learning-platforms',
    pairs: ['membership-website', 'woocommerce', 'maintenance'],
    related: ['Learning platforms', '/learning-platforms/'],
  },
  {
    slug: 'blog-website',
    title: 'WordPress Blog Website Development',
    name: 'WordPress blog website',
    group: 'types',
    badge: 'Content & SEO',
    icon: 'blog',
    scene: 'answer',
    sceneLabel: 'Articles that answer real questions',
    nodes: ['Topics', 'Categories', 'Posts', 'Promote'],
    highlights: [
      'Topic and category plan',
      'Readable post layouts',
      'Author and schema markup',
      'Linked to your services',
    ],
    noun: 'a WordPress blog website',
    answer:
      'WordPress started as a blogging platform and remains one of the strongest for publishing. A WordPress blog website organises posts by category and tag, supports several authors with their own roles, and with good structure and markup helps articles rank in search and get cited by AI assistants.',
    tools: 'WordPress posts, categories, author roles, SEO plugin',
    intro:
      'Build a WordPress blog that brings the right readers: a clear topic structure, posts that are easy to read and articles linked to the services they support.',
    scope: [
      'Plan categories and the first topics around your customers’ questions.',
      'Design post and archive templates with author details and related posts.',
      'Set author roles, SEO defaults and links from posts to service pages.',
    ],
    decision:
      'Choose a blog when someone will publish regularly. Plan topics and authors before design.',
    handover: 'Publish a real post together and check how it appears in archives and search.',
    enquiry: 'Share your main services, common customer questions and who will write.',
    faqs: [
      [
        'Does blogging still help SEO?',
        'Useful, original articles that answer real questions still help, both in search and in AI answers that cite sources.',
      ],
      [
        'Can you move my blog from another platform?',
        'Yes. Posts can usually be imported, then checked, with old URLs redirected.',
      ],
    ],
    deliverables: [
      ['Topic plan', 'Categories and first topics tied to your services.'],
      ['Blog templates', 'Readable post and archive layouts with author details.'],
      ['Publishing setup', 'Roles, SEO defaults and an editorial walkthrough.'],
    ],
    example: [
      'A consultancy answering client questions',
      'Each month a post answers a common client question and links to the matching service, building search visibility around the work they want.',
    ],
    check: 'Decide who writes, how often and the first five topics.',
    costs: 'The quote depends on templates, categories, migration and whether writing is included.',
    source: [
      'WordPress.org: writing posts',
      'https://wordpress.org/documentation/article/writing-posts/',
    ],
    priceKey: 'platforms/wordpress',
    pairs: ['seo', 'multilingual-website', 'membership-website'],
    related: ['Answer-ready content', '/answer-ready-content/'],
  },
  {
    slug: 'directory-website',
    title: 'WordPress Directory Website Development',
    name: 'WordPress directory website',
    group: 'types',
    badge: 'Listings',
    icon: 'directory',
    scene: 'dashboard',
    sceneLabel: 'Listings visitors can filter',
    nodes: ['Fields', 'Listings', 'Filters', 'Submit'],
    highlights: [
      'Custom listing fields',
      'Search and filters',
      'Maps and categories',
      'Submissions and moderation',
    ],
    noun: 'a WordPress directory website',
    answer:
      'A WordPress directory website publishes listings, such as businesses, members, properties or resources, using custom post types and custom fields. Visitors search and filter by category or location, and listings can be submitted, moderated and, if needed, paid for.',
    tools: 'Custom post types, custom fields, search and filters, maps',
    intro:
      'Build a WordPress directory: listings with the fields you need, search and filters that work, and a submission process you can moderate.',
    scope: [
      'Define listing fields, categories, locations and who can submit.',
      'Build listing and archive templates with search, filters and maps.',
      'Set up submissions, moderation and any paid listing options.',
    ],
    decision:
      'Choose WordPress for a directory when you need custom fields and full control of listings and data.',
    handover: 'Submit a test listing, approve it and check it appears in search and filters.',
    enquiry: 'Share sample listings, the fields you need and how listings are added.',
    faqs: [
      [
        'Plugin or custom build?',
        'A directory plugin is quicker for standard needs. Custom post types and fields give more control and better performance for specific needs.',
      ],
      [
        'Can people pay to be listed?',
        'Yes, with paid submission or membership options. Test payment and approval before launch.',
      ],
    ],
    deliverables: [
      ['Listing structure', 'Fields, categories and rules defined.'],
      ['Search and templates', 'Listing pages, archives, filters and maps.'],
      ['Submission workflow', 'Submissions, moderation and paid options set up.'],
    ],
    example: [
      'A regional supplier directory',
      'A trade association lists members by service and county. Members submit updates through a form, and staff approve changes before they go live.',
    ],
    check: 'Prepare a sample spreadsheet of listings and decide who moderates them.',
    costs: 'The quote depends on fields, filters, maps, submissions and data import.',
    source: [
      'WordPress Plugin Handbook: custom post types',
      'https://developer.wordpress.org/plugins/post-types/',
    ],
    pairs: ['bricks', 'custom-plugin-development', 'seo'],
    related: ['Business website solutions', '/business-website-solutions/'],
  },
];

const builderCols = [
  ['block-editor', 'Block Editor'],
  ['elementor', 'Elementor'],
  ['divi', 'Divi'],
  ['bricks', 'Bricks'],
  ['beaver-builder', 'Beaver Builder'],
  ['oxygen', 'Oxygen'],
  ['breakdance', 'Breakdance'],
] as const;

export const wordpress: Hub = {
  key: 'wordpress',
  name: 'WordPress',
  eyebrow: 'WORDPRESS',
  startAccent: 'a WordPress project?',
  allLabel: 'All WordPress services',
  heroLinks: [
    ['Compare WordPress builders', '#wordpress-builders'],
    ['Explore all WordPress services', '#wordpress-services'],
  ],
  path: hubPath,
  parents: [['Platforms', '/platforms/']],
  role: 'WordPress designer & developer',
  docsLabel: 'Official documentation',
  groups: [
    {
      key: 'builders',
      eyebrow: 'BUILDERS & EDITORS',
      title: 'Choose how your WordPress site is built',
      intro:
        'WordPress can be built with its own Block Editor or with a page builder. Each suits different teams, budgets and levels of control.',
    },
    {
      key: 'projects',
      eyebrow: 'WEBSITE PROJECTS',
      title: 'Design, improve and look after a WordPress site',
      intro:
        'New builds, redesigns, custom code, speed, SEO, extra languages, migrations and ongoing care.',
    },
    {
      key: 'types',
      eyebrow: 'WEBSITE TYPES',
      title: 'WordPress websites built for what you do',
      intro:
        'Business sites, online stores, bookings, events, memberships, courses, blogs and directories, each planned around how your customers act.',
    },
  ],
  children,
  routes: [
    {
      icon: 'redesign',
      question: 'Existing WordPress site needs work?',
      label: 'Start with a WordPress redesign',
      href: href('website-redesign'),
    },
    {
      icon: 'elementor',
      question: 'Not sure which page builder to use?',
      label: 'Compare the WordPress builders',
      href: '#wordpress-compare',
    },
    {
      icon: 'speed',
      question: 'Site slow or hard to find?',
      label: 'Fix speed and SEO',
      href: href('speed-optimisation'),
    },
    {
      icon: 'cart',
      question: 'Know what your site must do?',
      label: 'Browse stores, bookings, events and memberships',
      href: '#wordpress-types',
    },
  ],
  startIntro:
    'If you already have a WordPress site, start with what is not working: speed, design, editing or visibility. For a new site, start with what visitors need to do, then choose the builder that suits the people who will edit it.',
  guides: [
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'Wix to WordPress migration',
      href: '/wix-to-wordpress-migration/',
      note: 'Moving from Wix',
    },
    {
      title: 'WooCommerce ↔ Shopify migration',
      href: '/woocommerce-shopify-migration/',
      note: 'Moving a store',
    },
    { title: 'All platform guides', href: '/platforms/', note: 'Explainers for each platform' },
  ],
  childGuides: [
    {
      title: 'Compare WordPress builders',
      href: '/platforms/wordpress/#wordpress-compare',
      note: 'Comparison table',
    },
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'All WordPress services',
      href: '/platforms/wordpress/',
      note: 'Builders, projects and website types',
    },
  ],
  about: {
    eyebrow: 'WORDPRESS GUIDES',
    title: 'About',
    accent: 'WordPress.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'wordpress')?.what ?? [],
  },
  capsIntro:
    'Every WordPress builder makes different trade-offs. Knowing them before you start avoids rebuilding pages later.',
  capsSource: 'each builder’s own documentation',
  capsNote: 'Builders update often, so I confirm versions and licences before scoping the work.',
  compare: {
    title: 'Compare the WordPress builders at a glance',
    intro: 'What each builder is, what it does well and where it is limited.',
    group: 'builders',
    note: 'Based on each builder’s own documentation, reviewed December 2026. Licences and features change, so I confirm them for your site before scoping the work.',
    link: 'Compare all WordPress builders',
    label: 'WordPress builder comparison table',
    columns: builderCols,
    rows: [
      [
        'What it is',
        'Built into WordPress',
        'Page builder plugin',
        'Theme with built-in builder',
        'Builder installed as a theme',
        'Page builder plugin',
        'Site builder plugin, no theme needed',
        'Site builder plugin, no theme needed',
      ],
      [
        'Free version',
        'Yes, part of WordPress',
        'Yes; Pro adds key features',
        'No',
        'No',
        'Yes, Lite on WordPress.org',
        'No',
        'Yes',
      ],
      [
        'Site templates',
        'Site Editor with block themes',
        'Theme Builder (Pro)',
        'Divi Theme Builder',
        'Templates with conditions',
        'Beaver Themer add-on',
        'Built in',
        'Built in',
      ],
      [
        'Best for',
        'Lean sites that follow WordPress core',
        'Visual editing with many widgets',
        'All-in-one theme and builder',
        'Fast sites with dynamic data',
        'Stable, simple client editing',
        'Developers wanting full control',
        'Visual building and WooCommerce design',
      ],
      [
        'Developer control',
        'Custom blocks and theme.json',
        'Classes and variables in V4',
        'Presets; rebuilt in Divi 5',
        'Query loops, components, classes',
        'Hooks and clean output',
        'Classes and fine control',
        'Global settings and dynamic data',
      ],
      [
        'Main limitation',
        'Fewer ready-made design effects',
        'Add-ons can slow pages',
        'Content tied to Divi',
        'More technical for editors',
        'Fewer design effects',
        'Steep learning curve',
        'Smaller ecosystem',
      ],
    ],
  },
};
