// Shopify hub (/platforms/shopify/): themes and build options, store projects and store types.
// Facts reviewed against Shopify's own documentation in December 2026. Plan names and features
// change, so pages say to confirm them for the store before scoping.
import type { Hub, HubChild } from './types';
import { platformGuides } from '../platforms';

const hubPath = 'platforms/shopify';
const href = (slug: string) => `/${hubPath}/${slug}/`;

const children: HubChild[] = [
  // ── Themes & build ────────────────────────────────────────────────────
  {
    slug: 'theme-customisation',
    title: 'Shopify Theme Customisation',
    name: 'Shopify theme customisation',
    group: 'build',
    badge: 'Most stores start here',
    icon: 'theme',
    scene: 'catalogue',
    sceneLabel: 'A theme shaped around your products',
    nodes: ['Theme', 'Sections', 'Blocks', 'Publish'],
    highlights: [
      'Online Store 2.0 themes',
      'Sections and blocks your team can edit',
      'Product pages that answer questions',
      'No rebuild from scratch',
    ],
    noun: 'Shopify theme customisation',
    answer:
      'Shopify theme customisation adapts a ready-made theme, such as Shopify’s free Horizon themes or a paid theme from the Theme Store, to your brand and products. Online Store 2.0 themes are built from sections and blocks that can be edited in the theme editor, and changes that the editor cannot make are added with Liquid code in the theme files.',
    tools: 'Shopify theme editor, Online Store 2.0 themes, Liquid, theme app extensions',
    intro:
      'Make a Shopify theme fit your brand and products: sections and blocks your team can edit, product pages that answer buyers’ questions and careful code changes where the editor stops.',
    scope: [
      'Review the theme, your products and the questions buyers ask before they buy.',
      'Customise sections, templates and styles, adding code only where the editor cannot.',
      'Test on phones and in checkout, then publish from a duplicate theme.',
    ],
    decision:
      'Choose theme customisation when a good theme gets you most of the way. If the design needs layouts the theme cannot support, compare a custom Shopify theme.',
    handover:
      'Edit a product page and a collection with your team, and show which sections are safe to change and how to roll back to the previous theme.',
    enquiry: 'Share your store address, your theme and the pages that are not working.',
    faqs: [
      [
        'What can I customise in a Shopify theme without code?',
        'In the theme editor you can change colours, fonts, images and text, reorder and add sections on Online Store 2.0 templates, create separate templates for different products, and show metafields through dynamic sources. New section types, custom product logic and layouts the editor does not offer need code changes.',
      ],
      [
        'What do Shopify theme customisation services include?',
        'Typically: a review of the current theme and apps, design changes in the editor, new or adjusted sections in code, product page improvements, mobile checks and work on a duplicate theme so the live store stays untouched until you approve the changes.',
      ],
      [
        'Will customising my theme affect theme updates?',
        'Code changes are not carried over automatically when a theme updates, so I keep them documented and minimal. Changes made in the theme editor are usually kept.',
      ],
      [
        'Can I keep my store open while the theme changes?',
        'Yes. The work is done on a duplicate theme and published when it is approved.',
      ],
    ],
    deliverables: [
      ['Theme plan', 'Which templates, sections and styles change, and why.'],
      ['Customised theme', 'Built on a duplicate theme with documented code changes.'],
      ['Editing walkthrough', 'How to update sections, products and collections safely.'],
    ],
    example: [
      'A retail store refined around bestsellers',
      'A basketball retail store was refined around bestsellers, categories, product quality and reviews, with Klaviyo flows to follow up with buyers.',
    ],
    check:
      'Check whether your theme is an Online Store 2.0 theme and whether it is still updated by its developer.',
    costs:
      'The quote depends on the number of templates, custom sections, apps involved and how much code the theme needs.',
    source: [
      'Shopify Help Center: themes',
      'https://help.shopify.com/en/manual/online-store/themes',
    ],
    pairs: ['speed-optimisation', 'store-redesign', 'custom-theme-development'],
    priceKey: 'platforms/shopify',
    capabilities: {
      can: [
        'Sections and blocks editable in the theme editor',
        'Free and paid themes from the Theme Store',
        'Apps add blocks without editing code',
        'Duplicate themes for safe testing',
      ],
      limits: [
        'Layouts are limited to what the theme supports',
        'Code changes need re-applying after theme updates',
        'Too many apps can slow the store down',
        'Checkout design is controlled by Shopify',
      ],
    },
  },
  {
    slug: 'custom-theme-development',
    title: 'Custom Shopify Theme Development',
    name: 'Custom Shopify theme',
    group: 'build',
    badge: 'Bespoke design',
    icon: 'velo-development',
    scene: 'template',
    sceneLabel: 'A theme built for your brand',
    nodes: ['Design', 'Liquid', 'Sections', 'Launch'],
    highlights: [
      'Your design, built in Liquid',
      'Sections your team can rearrange',
      'Lean code, fewer apps',
      'Version-controlled theme files',
    ],
    noun: 'custom Shopify theme development',
    answer:
      'Custom Shopify theme development builds a theme from your own design using Liquid, Shopify’s template language, with sections and blocks that your team can rearrange in the theme editor. It suits brands whose design or product presentation does not fit an existing theme, and it keeps the code lean because features are built in rather than added with many apps.',
    tools: 'Liquid, Shopify CLI, GitHub integration, theme editor sections and blocks',
    intro:
      'Turn your store design into a custom Shopify theme: built in Liquid, with sections and blocks your team can rearrange and code kept lean and under version control.',
    scope: [
      'Agree the design, page templates and the sections your team needs.',
      'Build the theme in Liquid with Shopify CLI, using version control.',
      'Test speed, accessibility and checkout flows, then publish.',
    ],
    decision:
      'Choose a custom theme when your design or product presentation cannot be achieved by adapting a good existing theme.',
    handover:
      'Build a page from the sections with your team and share the repository, the theme notes and how to deploy changes.',
    enquiry: 'Share your design files or references and the templates you need.',
    faqs: [
      [
        'What does a Shopify theme developer do?',
        'A Shopify theme developer writes and changes the code that controls how a store looks and behaves: Liquid templates, sections and blocks, CSS and JavaScript. For a custom theme, that means turning your design into an Online Store 2.0 theme your team can edit in the theme editor, then testing it with real products, collections and devices before it goes live.',
      ],
      [
        'What is the difference between Shopify theme customisation and custom theme development?',
        'Theme customisation adapts an existing theme, free or paid, with new sections, styling and small code changes. Custom theme development builds the theme around your own design, so it contains only the templates and sections your store needs. Customisation is faster and cheaper; a custom theme makes sense when your design, catalogue or content cannot fit an existing theme without heavy rewrites.',
      ],
      [
        'Should a custom Shopify theme be built from scratch?',
        'Rarely from a blank file. Starting from Dawn, Shopify’s reference theme, or a clean starter keeps the theme aligned with Shopify’s current theme architecture, while the templates, sections and styling are written for your design. A completely blank start only pays off when the store departs a long way from standard shopping patterns.',
      ],
      [
        'Is a custom theme worth it compared with a paid theme?',
        'Only when the design or product experience needs it. A well-chosen theme with customisation is faster and cheaper for many stores.',
      ],
      [
        'Can my team still edit a custom theme?',
        'Yes. A custom theme uses sections and blocks, so content and layouts stay editable in the theme editor.',
      ],
    ],
    deliverables: [
      ['Template and section plan', 'The templates, sections and settings the theme needs.'],
      ['Custom theme', 'Built in Liquid, version-controlled and tested.'],
      ['Developer notes', 'How the theme is structured and deployed.'],
    ],
    example: [
      'A product brand with an unusual catalogue',
      'A brand whose products need comparison tables and guided choices gets a custom theme with dedicated sections, instead of stacking apps onto a standard theme.',
    ],
    check: 'Confirm the design is final enough to build, and who will maintain the theme code.',
    costs: 'The quote depends on the number of templates, custom sections and integrations.',
    source: [
      'Shopify developer docs: theme architecture',
      'https://shopify.dev/docs/storefronts/themes/architecture',
    ],
    pairs: ['theme-customisation', 'speed-optimisation', 'headless'],
    related: ['Figma to Shopify', '/platforms/figma/figma-to-shopify/'],
    capabilities: {
      can: [
        'Any design built as editable sections and blocks',
        'Lean code with features built in',
        'Version control with GitHub',
        'Works with Shopify apps through app blocks',
      ],
      limits: [
        'Takes longer and costs more than customising a theme',
        'Needs a developer for future structural changes',
        'Theme Store updates do not apply',
        'Checkout still follows Shopify’s rules',
      ],
    },
  },
  {
    slug: 'headless',
    title: 'Headless Shopify Development',
    name: 'Headless Shopify (Hydrogen)',
    group: 'build',
    badge: 'Custom frontend',
    icon: 'headless',
    scene: 'servers',
    sceneLabel: 'Your own frontend, Shopify behind it',
    nodes: ['Storefront API', 'Frontend', 'Content', 'Checkout'],
    highlights: [
      'Custom frontend with Shopify commerce',
      'Hydrogen or another framework',
      'Shopify checkout kept',
      'For complex content and experiences',
    ],
    noun: 'headless Shopify',
    answer:
      'Headless Shopify separates the storefront from Shopify: a custom frontend, built with Shopify’s Hydrogen framework or another framework such as Next.js, fetches products and carts through the Storefront API, while Shopify still handles products, orders and checkout. It gives full design freedom but needs ongoing development, because theme editor features and many apps do not work in a headless storefront.',
    tools: 'Shopify Hydrogen, Storefront API, Next.js or React Router, a headless CMS',
    intro:
      'Build a custom frontend on top of Shopify: full control of design and content, with Shopify still running products, orders and checkout. Planned only when a theme cannot do the job.',
    scope: [
      'Confirm a theme cannot meet the need, then choose the framework and hosting.',
      'Build the frontend on the Storefront API with the content tools your team uses.',
      'Test product, cart and checkout journeys, speed and analytics end to end.',
    ],
    decision:
      'Choose headless only for complex content, unusual experiences or several storefronts. Most stores are faster and cheaper to run on a theme.',
    handover:
      'Walk through deployments, content editing and monitoring with the team that will maintain the frontend.',
    enquiry: 'Describe what a theme cannot do for you, and who will maintain the frontend.',
    faqs: [
      [
        'What is headless Shopify development?',
        'Headless Shopify development builds a separate storefront, usually in React, that reads products, collections and carts from Shopify’s Storefront API. Shopify still runs the catalogue, orders and checkout; the developer owns the design, content and performance of the frontend.',
      ],
      [
        'Hydrogen or Next.js for a headless Shopify store?',
        'Hydrogen is Shopify’s own React framework, with Shopify-specific components and hosting on Oxygen, which is included with most paid Shopify plans. Next.js is a general framework with a wider ecosystem, hosted elsewhere. Choose Hydrogen for the most direct Shopify fit, or Next.js when the storefront shares a codebase or CMS with other sites.',
      ],
      [
        'When is headless Shopify not worth it?',
        'When a theme can already deliver the design and content you need. Headless adds a second codebase to host, maintain and pay a developer for, and apps that rely on the theme, such as many review, search and upsell apps, need replacing. It suits content-led brands, several storefronts on one catalogue or requirements a theme cannot meet.',
      ],
      [
        'What should I look for in a headless Shopify developer?',
        'Experience with the Storefront API and the framework you choose, a plan for the apps that need theme integration, search engine basics handled in code (metadata, structured data, sitemaps and redirects), and a written agreement on who hosts and maintains the frontend after launch.',
      ],
      [
        'Is headless Shopify faster?',
        'It can be, but speed depends on how it is built. A well-built theme is often fast enough.',
      ],
      [
        'Do apps work with headless Shopify?',
        'Apps that rely on the theme usually do not. Apps with APIs can be integrated with extra development.',
      ],
    ],
    deliverables: [
      ['Architecture plan', 'Framework, hosting, content tools and data flow.'],
      ['Headless storefront', 'Frontend built on the Storefront API and Shopify checkout.'],
      ['Deployment and monitoring', 'Release process, analytics and error tracking.'],
    ],
    example: [
      'A content-led brand with a magazine',
      'A brand publishing long-form guides beside its products uses a headless frontend so editorial and product pages share one design and content system.',
    ],
    check: 'Make sure you have development capacity to maintain a custom frontend.',
    costs:
      'The quote depends on the framework, number of templates, content integration and hosting.',
    source: [
      'Shopify developer docs: Hydrogen',
      'https://shopify.dev/docs/storefronts/headless/hydrogen',
    ],
    pairs: ['custom-theme-development', 'custom-app-development', 'international'],
    capabilities: {
      can: [
        'Complete design and content freedom',
        'Shopify still runs products, orders and checkout',
        'Several storefronts from one store',
        'Any framework that can call the Storefront API',
      ],
      limits: [
        'No theme editor for the storefront',
        'Many theme-based apps do not work',
        'Needs ongoing developer maintenance',
        'Higher build and running costs than a theme',
      ],
    },
  },
  {
    slug: 'custom-app-development',
    title: 'Shopify App & Integration Development',
    name: 'Shopify apps & integrations',
    group: 'build',
    badge: 'Custom features',
    icon: 'plugin',
    scene: 'automation',
    sceneLabel: 'Shopify connected to your systems',
    nodes: ['Admin API', 'Webhooks', 'Functions', 'Sync'],
    highlights: [
      'Private apps for your store',
      'Connections to ERP, stock or CRM',
      'Shopify Functions for custom logic',
      'Fewer paid apps to maintain',
    ],
    noun: 'Shopify app and integration development',
    answer:
      'Shopify app and integration development builds features and connections that ready-made apps cannot provide: a custom app for your store using Shopify’s Admin API and webhooks, Shopify Functions for custom discounts or delivery rules, or a sync with your ERP, stock or CRM system.',
    tools: 'Shopify Admin API, webhooks, Shopify Functions, Shopify CLI',
    intro:
      'Connect Shopify to the rest of your business: custom apps, Shopify Functions and integrations with stock, ERP or CRM systems, built when no ready-made app fits.',
    scope: [
      'Check whether an existing app or Shopify Flow already solves the problem.',
      'Build the app or integration with the Admin API, webhooks or Functions.',
      'Test with real orders, add error alerts and document how it works.',
    ],
    decision:
      'Choose a custom app when ready-made apps do not fit, cost too much at your volume or create data problems.',
    handover: 'Show where logs and errors appear, and who to contact if a sync fails.',
    enquiry: 'Describe the feature or the systems Shopify needs to connect to.',
    faqs: [
      [
        'Do I need a custom app or an existing one?',
        'Start with existing apps and Shopify Flow. A custom app makes sense when they cannot do the job reliably.',
      ],
      [
        'What are Shopify Functions?',
        'Functions are small pieces of custom logic that run inside Shopify, for example for discounts, delivery or payment rules.',
      ],
    ],
    deliverables: [
      ['Integration plan', 'Data, triggers, failure cases and the right Shopify tools.'],
      ['App or integration', 'Built, tested with real orders and deployed.'],
      ['Monitoring and notes', 'Error alerts, logs and documentation.'],
    ],
    example: [
      'Stock synced with a warehouse system',
      'A store whose warehouse uses its own system gets a custom integration that updates stock levels and sends orders automatically, with alerts when something fails.',
    ],
    check: 'Confirm API access for the other system and who owns it.',
    costs: 'The quote depends on the systems, data volume and error handling needed.',
    source: ['Shopify developer docs: build apps', 'https://shopify.dev/docs/apps/build'],
    pairs: ['checkout-customisation', 'b2b-wholesale', 'headless'],
    related: ['E-commerce automation', '/workflow-automation/ecommerce-automation/'],
    capabilities: {
      can: [
        'Custom features for one store',
        'Connections to ERP, stock and CRM systems',
        'Custom discount and delivery logic with Functions',
        'Admin extensions for your team',
      ],
      limits: [
        'Needs maintenance as Shopify’s APIs are versioned',
        'Some features depend on your Shopify plan',
        'More work than installing an existing app',
        'API rate limits affect large syncs',
      ],
    },
  },
  {
    slug: 'checkout-customisation',
    title: 'Shopify Checkout Customisation',
    name: 'Shopify checkout customisation',
    group: 'build',
    badge: 'Plan-dependent',
    icon: 'checkout',
    scene: 'checkout',
    sceneLabel: 'A checkout that builds trust',
    nodes: ['Branding', 'Fields', 'Rules', 'Thank you'],
    highlights: [
      'Branded checkout pages',
      'Checkout and Thank you extensions',
      'Custom rules with Functions',
      'Upgrade-safe customisations',
    ],
    noun: 'Shopify checkout customisation',
    answer:
      'Shopify checkout customisation changes the look and behaviour of checkout within Shopify’s checkout extensibility. Standard customisations such as branding and app blocks are available from the Basic plan, while advanced features such as checkout UI extensions on every step are reserved for Shopify Plus.',
    tools: 'Checkout editor, checkout UI extensions, Shopify Functions, branding settings',
    intro:
      'Customise your Shopify checkout within what your plan allows: branding, extra fields, trust messages and custom rules, built with Shopify’s upgrade-safe checkout extensibility.',
    scope: [
      'Check your plan and what your checkout can and cannot change.',
      'Apply branding, extensions and rules that answer buyers’ doubts.',
      'Test every payment and delivery method on phones before publishing.',
    ],
    decision:
      'Start here when buyers drop out at checkout, or you need checkout fields, messages or rules. Confirm your plan first, because many features need Shopify Plus.',
    handover: 'Place test orders with each payment method and review what was changed and why.',
    enquiry: 'Tell me your Shopify plan and what you want to change in checkout.',
    faqs: [
      [
        'What is a custom Shopify checkout?',
        'A Shopify checkout adjusted beyond the default: branding such as colours, fonts and logo, plus checkout extensions that add fields, messages, upsells or delivery options, and Shopify Functions that change discounts, payment or delivery rules. Shopify keeps checkout itself secure and hosted, so changes happen through these supported tools rather than editing the checkout code.',
      ],
      [
        'Can I fully redesign the Shopify checkout?',
        'No. Checkout follows Shopify’s structure. You can brand it and add extensions and rules, with more options on Shopify Plus.',
      ],
      [
        'Do I need Shopify Plus?',
        'For branding and app blocks, no. For advanced checkout UI extensions on every step, yes.',
      ],
    ],
    deliverables: [
      ['Checkout review', 'Where buyers hesitate and what your plan allows.'],
      ['Checkout changes', 'Branding, extensions and rules, built upgrade-safe.'],
      ['Order testing', 'Test orders with every payment and delivery method.'],
    ],
    example: [
      'Delivery questions answered at checkout',
      'A store whose customers often asked about delivery dates adds clear delivery messages and a delivery-date field to checkout, so fewer buyers leave to ask.',
    ],
    check: 'Confirm your Shopify plan, because it decides which checkout changes are possible.',
    costs: 'The quote depends on your plan, the number of changes and custom extensions.',
    source: [
      'Shopify Help Center: checkout extensibility',
      'https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility',
    ],
    pairs: ['custom-app-development', 'speed-optimisation', 'b2b-wholesale'],
    capabilities: {
      can: [
        'Branding on all plans from Basic',
        'App blocks and extensions in checkout',
        'Custom discount, delivery and payment rules',
        'Changes survive Shopify updates',
      ],
      limits: [
        'Checkout layout follows Shopify’s structure',
        'Advanced customisation needs Shopify Plus',
        'Old checkout.liquid changes do not carry over',
        'Some extensions depend on installed apps',
      ],
    },
  },

  {
    slug: 'shopify-plus',
    title: 'Shopify Plus Development',
    name: 'Shopify Plus development',
    group: 'build',
    badge: 'High volume',
    icon: 'rocket',
    scene: 'orders',
    sceneLabel: 'A Shopify Plus store at scale',
    nodes: ['Checkout', 'Functions', 'Stores', 'B2B'],
    highlights: [
      'Checkout extensions and branding',
      'Custom Shopify Functions',
      'Expansion stores for other markets',
      'Moving to Plus from another platform',
    ],
    noun: 'Shopify Plus development',
    answer:
      'Shopify Plus development is building and customising a store on Shopify Plus, Shopify’s plan for high-volume and complex businesses, which starts from $2,300 a month. It uses the features only Plus allows, such as deeper checkout customisation, custom Shopify Functions for discount, shipping and payment rules, and expansion stores, alongside the theme, apps and integrations every Shopify store needs.',
    tools: 'Shopify Plus, checkout extensibility, Shopify Functions, Shopify CLI, Liquid',
    intro:
      'Build on Shopify Plus, or move to it, with checkout extensions, custom Shopify Functions, expansion stores and B2B, scoped so the higher plan earns its cost.',
    scope: [
      'Check which Plus features your store needs and whether Plus will pay for itself.',
      'Build checkout extensions, Functions, expansion stores and theme changes.',
      'Test every checkout rule and store with real orders, then train your team.',
    ],
    decision:
      'Choose Shopify Plus when checkout rules, several stores, trade buyers at scale or sales volume make the higher plan worth it. If a standard plan covers your needs, I will tell you.',
    handover:
      'Place test orders through each checkout rule and store, and show your team where every customisation lives.',
    enquiry:
      'Share your store, current plan, monthly order volume and the features you want from Plus.',
    faqs: [
      [
        'How much does Shopify Plus cost?',
        'Shopify’s pricing page lists Shopify Plus from $2,300 a month, on a term agreed with Shopify. The development work is quoted separately and fixed in writing.',
      ],
      [
        'What can Shopify Plus do that other plans cannot?',
        'Customise the checkout beyond branding with checkout extensions, run custom Shopify Functions for discount, shipping and payment rules, open expansion stores and pay lower fees on third-party payment providers.',
      ],
      [
        'Do I need a Shopify Plus agency?',
        'Not necessarily. An agency suits projects that need a large team at once. For most Plus stores, an experienced Shopify developer can scope, build and test the same work and you speak to them directly.',
      ],
      [
        'Can you move my store to Shopify Plus from Magento?',
        'Yes. Products, customers, orders and content are mapped, the storefront is rebuilt on Shopify and every old URL is redirected before launch.',
      ],
    ],
    deliverables: [
      ['Plus plan', 'Features needed, checked against the cost of Plus.'],
      ['Plus build', 'Checkout extensions, Functions, stores and theme work.'],
      ['Plus testing', 'Every rule and store tested with real orders.'],
    ],
    example: [
      'A brand selling to retail and trade buyers',
      'A growing brand moves to Plus to run trade buyers and a second market from one organisation, with a checkout rule that hides a payment method for trade accounts.',
    ],
    check: 'List the checkout rules, stores and markets you need before choosing Plus.',
    costs:
      'The quote depends on checkout extensions, Functions, the number of stores and any migration.',
    source: ['Shopify pricing', 'https://www.shopify.com/pricing'],
    pairs: ['checkout-customisation', 'b2b-wholesale', 'international'],
    related: ['E-commerce development', '/ecommerce-development/'],
    sections: [
      {
        kind: 'compare',
        eyebrow: 'SHOPIFY VS SHOPIFY PLUS',
        title: 'Shopify vs Shopify Plus:',
        accent: 'what changes when you upgrade.',
        intro: [
          'Shopify Plus runs on the same platform as the standard plans. What changes is how far the checkout can be customised, how many stores you can run, and the fees.',
          'Figures are from Shopify’s pricing page in December 2026. I confirm what your store needs before you commit to a term.',
        ],
        columns: ['Shopify (Basic to Advanced)', 'Shopify Plus'],
        rows: [
          ['Price', '$19 to $299 a month, paid yearly', 'From $2,300 a month'],
          [
            'Checkout',
            'Branding and the Thank you and order status pages',
            'Checkout extensions in the checkout steps too',
          ],
          ['Shopify Functions', 'From public apps only', 'Custom Functions built for your store'],
          ['Stores', 'One store per plan', 'Expansion stores in one organisation'],
          ['Third-party payment fee', '2% to 0.6%', '0.2%'],
        ],
      },
      {
        kind: 'steps',
        eyebrow: 'MOVING TO SHOPIFY PLUS',
        title: 'How a move to Shopify Plus',
        accent: 'is planned.',
        intro: [
          'Upgrading an existing Shopify store is a plan change with Shopify. Moving from Magento, BigCommerce or WooCommerce is a migration and is planned as one.',
        ],
        steps: [
          [
            'Check the case for Plus',
            'List the features you need and compare the plan cost with the savings and sales they bring.',
          ],
          [
            'Map data and URLs',
            'Products, customers, orders, content and every old URL are mapped before anything moves.',
          ],
          [
            'Build and test',
            'Theme, checkout extensions and Functions are built, then tested with real orders on every store.',
          ],
          [
            'Launch and watch',
            'Redirects, payments and analytics are checked on launch day, and the store is watched closely afterwards.',
          ],
        ],
        link: ['Migrate to Shopify', '/platforms/shopify/migration/'],
      },
    ],
  },
  // ── Store projects ────────────────────────────────────────────────────
  {
    slug: 'store-setup',
    title: 'Shopify Store Setup & Design',
    name: 'Shopify store setup',
    group: 'projects',
    badge: 'New store',
    icon: 'cart',
    scene: 'catalogue',
    sceneLabel: 'A store ready to sell',
    nodes: ['Products', 'Theme', 'Payments', 'Launch'],
    highlights: [
      'Products and collections organised',
      'Theme set up for your brand',
      'Payments, shipping and tax configured',
      'Launch checklist completed',
    ],
    noun: 'a Shopify store setup',
    answer:
      'A Shopify store setup takes a new store from an empty account to launch: products and collections structured for browsing, a theme designed around your brand, payments, shipping and tax configured, essential apps installed and the launch checked, so the store is ready to take real orders.',
    tools: 'Shopify admin, Online Store 2.0 theme, Shopify Payments, essential apps',
    intro:
      'Launch a Shopify store that is ready to sell: products and collections organised, a theme designed for your brand and payments, shipping and tax set up correctly.',
    scope: [
      'Plan products, variants, collections and navigation with you.',
      'Set up the theme, pages, payments, shipping, tax and essential apps.',
      'Place test orders, check policies and complete the launch checklist.',
    ],
    decision:
      'Choose this when you are starting on Shopify or replacing a store that never worked. For an existing store that needs a refresh, compare a store redesign.',
    handover: 'Add a product and fulfil a test order together, then review the launch checklist.',
    enquiry: 'Tell me what you sell, how many products and where you ship.',
    faqs: [
      [
        'How many products can you set up?',
        'The quote is based on the number of products and variants, or I can set up templates and import a spreadsheet.',
      ],
      [
        'Which Shopify plan should I choose?',
        'It depends on your sales, team and features. I explain the differences that matter for your store before you choose.',
      ],
    ],
    deliverables: [
      ['Store structure', 'Products, collections and navigation planned.'],
      ['Configured store', 'Theme, payments, shipping, tax and apps set up.'],
      ['Launch check', 'Test orders and a launch checklist completed.'],
    ],
    example: [
      'A maker moving from marketplace to own store',
      'A maker selling on a marketplace launches their own Shopify store with clear collections, simple shipping rules and a care guide on every product.',
    ],
    check: 'Have product photos, descriptions and shipping prices ready before the build.',
    costs: 'The quote depends on products, pages, apps and any custom design.',
    source: [
      'Shopify Help Center: themes',
      'https://help.shopify.com/en/manual/online-store/themes',
    ],
    pairs: ['theme-customisation', 'seo', 'maintenance'],
    related: ['E-commerce development', '/ecommerce-development/'],
    priceKey: 'platforms/shopify',
  },
  {
    slug: 'store-redesign',
    title: 'Shopify Store Redesign',
    name: 'Shopify store redesign',
    group: 'projects',
    badge: 'Existing store',
    icon: 'redesign',
    scene: 'before-after',
    sceneLabel: 'Same store, easier to buy from',
    nodes: ['Audit', 'Design', 'Build', 'Measure'],
    highlights: [
      'Audit before redesign',
      'Clearer navigation and product pages',
      'URLs and SEO kept',
      'Changes measured after launch',
    ],
    noun: 'a Shopify store redesign',
    answer:
      'A Shopify store redesign improves an existing store’s design and buying journey without losing what already works: navigation, collection and product pages are rebuilt around how customers shop, while products, URLs, reviews and search visibility are kept, and the result is measured after launch.',
    tools: 'Shopify theme editor, analytics, heatmaps, Online Store 2.0 theme',
    intro:
      'Redesign your Shopify store around how customers buy: clearer navigation, collections and product pages, with products, URLs and search visibility kept intact.',
    scope: [
      'Audit analytics, product pages and the path to checkout.',
      'Redesign templates and navigation on a duplicate theme.',
      'Launch, check redirects and compare results with the old store.',
    ],
    decision:
      'Choose a redesign when the store has traffic but buyers struggle to find or choose products.',
    handover: 'Review the before-and-after numbers together after the first weeks.',
    enquiry: 'Share your store address and what you think holds sales back.',
    faqs: [
      [
        'Will a redesign hurt my SEO?',
        'Not if URLs, content and redirects are handled carefully. Shopify product and collection URLs usually stay the same.',
      ],
      [
        'Do I need a new theme?',
        'Not always. Sometimes the current theme can be improved; sometimes a newer theme saves work.',
      ],
    ],
    deliverables: [
      ['Store audit', 'Where buyers struggle and what to change first.'],
      ['Redesigned templates', 'Navigation, collections and product pages rebuilt.'],
      ['Launch and review', 'Redirects checked and results compared.'],
    ],
    example: [
      'A retail store refined around bestsellers',
      'A basketball retail storefront was refined around bestsellers, categories, product quality and reviews, with Klaviyo flows to bring buyers back.',
    ],
    check: 'Make sure analytics are working so you can compare before and after.',
    costs: 'The quote depends on templates, products, apps and the amount of new design.',
    source: [
      'Shopify Help Center: themes',
      'https://help.shopify.com/en/manual/online-store/themes',
    ],
    pairs: ['theme-customisation', 'speed-optimisation', 'seo'],
    related: ['Website redesign', '/website-redesign/'],
    priceKey: 'website-redesign',
  },
  {
    slug: 'speed-optimisation',
    title: 'Shopify Speed Optimisation',
    name: 'Shopify speed optimisation',
    group: 'projects',
    badge: 'Core Web Vitals',
    icon: 'speed',
    scene: 'speed',
    sceneLabel: 'A faster store on every phone',
    nodes: ['Measure', 'Apps', 'Images', 'Theme'],
    highlights: [
      'Measured before and after',
      'Unused apps and scripts removed',
      'Images and fonts optimised',
      'Theme code cleaned up',
    ],
    noun: 'Shopify speed optimisation',
    answer:
      'Shopify speed optimisation makes a store load faster by measuring real performance, removing unused apps and leftover app code, optimising images and fonts, and cleaning up theme code. Shopify handles hosting, so most gains come from the theme and the apps installed.',
    tools: 'PageSpeed Insights, Shopify theme inspector, Chrome DevTools, Core Web Vitals',
    intro:
      'Make your Shopify store faster on phones: measure what slows it down, remove unused apps and scripts, optimise images and clean the theme, with results compared before and after.',
    scope: [
      'Measure real speed and find which apps, scripts and assets cost most.',
      'Remove or replace heavy apps, optimise media and clean theme code.',
      'Measure again and document what changed.',
    ],
    decision:
      'Start here when pages feel slow on phones or Core Web Vitals fail in Search Console.',
    handover: 'Compare before-and-after measurements and agree rules for adding new apps.',
    enquiry: 'Share your store address and the pages that feel slowest.',
    faqs: [
      [
        'Can Shopify stores be fast?',
        'Yes. Shopify’s hosting is fast; slow stores are usually caused by heavy themes, large images and too many apps.',
      ],
      [
        'Will removing apps break my store?',
        'I check what each app does first and remove leftover code carefully, on a duplicate theme.',
      ],
    ],
    deliverables: [
      ['Speed audit', 'What slows the store, ranked by impact.'],
      ['Fixes', 'Apps, images, fonts and theme code optimised.'],
      ['Before-and-after report', 'Measured results and rules for new apps.'],
    ],
    example: [
      'A store slowed by old apps',
      'A store that had tried many apps over the years still loaded code from apps it no longer used. Removing it and resizing images made product pages noticeably faster on phones.',
    ],
    check: 'List the apps you rely on so nothing important is removed.',
    costs: 'The quote depends on the number of templates, apps and theme complexity.',
    source: [
      'Shopify developer docs: theme performance',
      'https://shopify.dev/docs/storefronts/themes/best-practices/performance',
    ],
    pairs: ['theme-customisation', 'seo', 'maintenance'],
    related: ['Website performance', '/website-performance/'],
    priceKey: 'website-performance',
  },
  {
    slug: 'seo',
    title: 'Shopify SEO Services',
    name: 'Shopify SEO',
    group: 'projects',
    badge: 'Search & AI visibility',
    icon: 'seo',
    scene: 'serp',
    sceneLabel: 'Products that search and AI tools understand',
    nodes: ['Audit', 'Structure', 'Content', 'Schema'],
    highlights: [
      'Collection and product page structure',
      'Duplicate and thin pages fixed',
      'Product structured data checked',
      'Content that answers buyers',
    ],
    noun: 'Shopify SEO',
    answer:
      'Shopify SEO helps a store’s products and collections appear in search results and AI answers. It covers the store’s structure, titles and descriptions, collection pages with useful content, duplicate and thin pages, product structured data, image alt text and speed, using Shopify’s built-in settings and theme code.',
    tools: 'Shopify SEO settings, Google Search Console, structured data, theme code',
    intro:
      'Help customers find your products in search and AI answers: collection structure, product content, structured data and technical fixes, built on Shopify’s own SEO settings.',
    scope: [
      'Audit structure, indexing, duplicate pages and structured data.',
      'Fix technical issues and improve collection and product content.',
      'Set up tracking in Search Console and review progress.',
    ],
    decision:
      'Start here when products are hard to find in search, or collections compete with each other.',
    handover: 'Review Search Console with you and agree what to watch each month.',
    enquiry: 'Share your store and the products or collections that matter most.',
    faqs: [
      [
        'Is Shopify good for SEO?',
        'Yes, for most stores. It handles the basics; results depend on structure, content and speed.',
      ],
      [
        'Can you guarantee rankings?',
        'No one can. I fix what holds the store back and make products easier for search engines to understand.',
      ],
    ],
    deliverables: [
      ['SEO audit', 'Structure, indexing and content issues ranked.'],
      ['Fixes and content', 'Technical fixes and improved collection and product pages.'],
      ['Tracking', 'Search Console set up with a simple review routine.'],
    ],
    example: [
      'Collections that stopped competing',
      'A store with overlapping collections and thin descriptions merged collections, wrote useful category introductions and fixed product structured data.',
    ],
    check: 'Make sure Search Console is connected to the store domain.',
    costs: 'The quote depends on the size of the catalogue and content needed.',
    source: [
      'Shopify Help Center: SEO',
      'https://help.shopify.com/en/manual/promoting-marketing/seo',
    ],
    pairs: ['speed-optimisation', 'store-redesign', 'international'],
    related: ['SEO-ready websites', '/seo-ready-websites/'],
  },
  {
    slug: 'migration',
    title: 'Migrate to Shopify',
    name: 'Migration to Shopify',
    group: 'projects',
    badge: 'Move platforms',
    icon: 'migration',
    scene: 'move',
    sceneLabel: 'Your store moved to Shopify',
    nodes: ['Inventory', 'Import', 'Redirects', 'Launch'],
    highlights: [
      'Products, customers and orders planned',
      'URLs mapped with redirects',
      'Design rebuilt on a Shopify theme',
      'Domain switched when ready',
    ],
    noun: 'a migration to Shopify',
    answer:
      'A migration to Shopify moves a store from another platform, such as WooCommerce, Wix or Squarespace: products, customers and, where possible, orders are imported, every old URL is redirected to its new address, and the design is rebuilt on a Shopify theme before the domain is switched.',
    tools: 'Shopify Store Migration app, CSV imports, URL redirects, Shopify theme',
    intro:
      'Move your store to Shopify without losing customers or search traffic: products and customers imported, every old URL redirected and the domain switched only when the new store is ready.',
    scope: [
      'Inventory products, customers, orders, pages and URLs.',
      'Import data, rebuild the design and map redirects.',
      'Test thoroughly, switch the domain and check search traffic.',
    ],
    decision:
      'Choose a migration when your current platform limits the store or costs too much to maintain.',
    handover: 'Check priority URLs and orders after launch and review the first weeks of traffic.',
    enquiry: 'Tell me your current platform, product count and essential integrations.',
    faqs: [
      [
        'How do I migrate my store to Shopify?',
        'Inventory and clean your products, customers and pages; test-import a sample with Shopify’s Store Migration app or CSV files; build the theme; import everything; set up payments, shipping and taxes; add 301 redirects in Shopify’s URL redirects; place test orders; then switch the domain. Orders and other data the app cannot move may need a third-party tool.',
      ],
      [
        'Why do my URLs change when I move to Shopify?',
        'Shopify uses fixed paths such as /products/, /collections/, /pages/ and /blogs/news/, so most addresses from WooCommerce, Wix or Squarespace change. Every page that brings visitors needs a redirect to its new address, set up before the domain switches, so links and search results keep working.',
      ],
      [
        'Will customer passwords move to Shopify?',
        'Usually not. Customers are invited to activate their accounts on the new store.',
      ],
      [
        'Will I lose my search rankings?',
        'A careful redirect map protects them. Some movement is normal for a few weeks.',
      ],
    ],
    deliverables: [
      ['Migration plan', 'Data, URLs, integrations and risks.'],
      ['Migrated store', 'Data imported, design rebuilt, redirects in place.'],
      ['Launch checks', 'Priority URLs, orders and traffic checked.'],
    ],
    example: [
      'A WooCommerce store tired of maintenance',
      'A shop spending too much time on plugin updates moves to Shopify with products, customers and redirects planned, so search traffic follows the new URLs.',
    ],
    check: 'Export your data early and list the integrations the new store must replace.',
    costs: 'The quote depends on data volume, design work and integrations.',
    source: [
      'Shopify Help Center: migrating to Shopify',
      'https://help.shopify.com/en/manual/migrating-to-shopify',
    ],
    pairs: ['store-setup', 'seo', 'theme-customisation'],
    related: ['WooCommerce ↔ Shopify migration', '/woocommerce-shopify-migration/'],
  },
  {
    slug: 'international',
    title: 'Shopify Markets & International Stores',
    name: 'Shopify international store',
    group: 'projects',
    badge: 'Sell abroad',
    icon: 'languages',
    scene: 'transfer',
    sceneLabel: 'One store for every market',
    nodes: ['Markets', 'Languages', 'Currencies', 'Duties'],
    highlights: [
      'Markets for countries or regions',
      'Local languages and currencies',
      'Translated content and URLs',
      'Market-specific pricing where needed',
    ],
    noun: 'an international Shopify store',
    answer:
      'An international Shopify store uses Shopify Markets to sell to several countries or regions from one store, with local languages, currencies and pricing, translated content and market-specific domains or subfolders, so customers abroad shop in their own language and currency.',
    tools: 'Shopify Markets, Translate & Adapt or translation apps, market domains',
    intro:
      'Sell abroad from one Shopify store: markets for each country or region, local languages and currencies, translated content and clear duties and delivery information.',
    scope: [
      'Choose markets, languages, currencies and the domain structure.',
      'Set up Markets, translations and market-specific content.',
      'Test checkout in each market and check search settings for every language.',
    ],
    decision:
      'Choose Markets when a meaningful share of buyers is abroad. Separate stores suit teams that run each market independently.',
    handover: 'Place a test order in each market and show how to update translations.',
    enquiry: 'List the countries, languages and currencies you want to sell in.',
    faqs: [
      [
        'One store or several stores?',
        'One store with Markets suits most businesses. Separate stores suit teams that manage each market independently.',
      ],
      [
        'Is machine translation enough?',
        'It is a start. Product pages and checkout messages should be reviewed by someone fluent.',
      ],
    ],
    deliverables: [
      ['Market plan', 'Markets, languages, currencies and domains.'],
      ['Configured markets', 'Markets, translations and local content set up.'],
      ['Market testing', 'Checkout and search settings checked per market.'],
    ],
    example: [
      'A UK brand selling into the EU',
      'A UK store adds an EU market with euro pricing, German and French translations and clear duties information at checkout.',
    ],
    check: 'Confirm the tax, duties and delivery rules for each market.',
    costs: 'The quote depends on the number of markets, languages and translated content.',
    source: [
      'Shopify Help Center: international sales tools',
      'https://help.shopify.com/en/manual/international',
    ],
    pairs: ['seo', 'theme-customisation', 'b2b-wholesale'],
  },
  {
    slug: 'maintenance',
    title: 'Shopify Store Maintenance & Support',
    name: 'Shopify maintenance',
    group: 'projects',
    badge: 'Ongoing care',
    icon: 'care',
    scene: 'care',
    sceneLabel: 'A store looked after every month',
    nodes: ['Check', 'Update', 'Fix', 'Report'],
    highlights: [
      'Theme and app checks',
      'Small changes each month',
      'Speed and broken-link checks',
      'A developer when you need one',
    ],
    noun: 'Shopify store maintenance',
    answer:
      'Shopify store maintenance keeps a store working well after launch. Shopify maintains hosting and security, so maintenance focuses on the theme, apps, content and speed: checking theme and app updates, fixing issues, making small changes and watching performance each month.',
    tools: 'Shopify admin, theme editor, analytics, speed monitoring',
    intro:
      'Keep your Shopify store running smoothly: theme and app checks, small changes, speed and broken-link checks each month, and a developer when something needs fixing.',
    scope: [
      'Review the store, theme, apps and current issues.',
      'Agree monthly checks and the changes included.',
      'Report what was done and what to consider next.',
    ],
    decision:
      'Choose ongoing care when you want someone to own the store’s technical health without hiring a developer.',
    handover: 'Agree how requests are sent and what a monthly report includes.',
    enquiry: 'Share your store and what usually takes your time.',
    faqs: [
      [
        'Does Shopify need maintenance?',
        'Less than a self-hosted store, but themes, apps and content still need care, and problems are easier to fix early.',
      ],
      [
        'Can you make small changes each month?',
        'Yes. A set amount of small changes is included, agreed in advance.',
      ],
    ],
    deliverables: [
      ['Store check', 'Theme, apps, speed and content reviewed.'],
      ['Monthly care', 'Checks, fixes and small changes.'],
      ['Monthly report', 'What changed and what to plan next.'],
    ],
    example: [
      'A store owner who wanted to sell, not fix',
      'A store owner hands over theme tweaks, app reviews and small fixes each month, with a short report of what changed.',
    ],
    check: 'Give collaborator access rather than sharing your login.',
    costs: 'Monthly, based on the store size and number of changes included.',
    source: [
      'Shopify Help Center: staff and collaborator accounts',
      'https://help.shopify.com/en/manual/your-account/staff-accounts',
    ],
    pairs: ['speed-optimisation', 'seo', 'theme-customisation'],
    related: ['Website maintenance', '/website-maintenance/'],
    priceKey: 'website-maintenance',
  },

  // ── Store types ───────────────────────────────────────────────────────
  {
    slug: 'b2b-wholesale',
    title: 'Shopify B2B & Wholesale Store Development',
    name: 'Shopify B2B & wholesale',
    group: 'types',
    badge: 'Trade buyers',
    icon: 'business',
    scene: 'portal',
    sceneLabel: 'Trade buyers ordering on their own',
    nodes: ['Companies', 'Catalogues', 'Pricing', 'Terms'],
    highlights: [
      'Company accounts and catalogues',
      'Volume pricing and quantity rules',
      'Quick order lists',
      'Payment terms for trade buyers',
    ],
    noun: 'a Shopify B2B store',
    answer:
      'A Shopify B2B store lets trade customers order online with their own prices and terms. Shopify B2B is available on the Basic, Grow, Advanced and Plus plans, with features depending on the plan: company accounts, catalogues, volume pricing, quantity rules, quick order lists and payment terms, which Horizon themes support without custom code.',
    tools: 'Shopify B2B, companies, catalogues, volume pricing, Horizon themes',
    intro:
      'Let trade buyers order on their own: company accounts, wholesale catalogues and pricing, quantity rules and payment terms, set up in Shopify B2B beside your retail store.',
    scope: [
      'Map trade customers, price lists, terms and how they order today.',
      'Set up companies, catalogues, pricing and the theme for trade buyers.',
      'Test orders as a trade buyer and train your team.',
    ],
    decision:
      'Choose Shopify B2B when trade orders arrive by email or phone and follow repeatable rules. Check which features your plan includes.',
    handover: 'Place an order as a trade customer and show your team how to add a new company.',
    enquiry: 'Describe your trade customers, price lists and how they order now.',
    faqs: [
      [
        'Do I need Shopify Plus for B2B?',
        'Not always. B2B is available from the Basic plan, but some features depend on the plan, so I check them against your needs.',
      ],
      [
        'Can retail and trade share one store?',
        'Yes. Shopify B2B runs alongside your retail store with separate prices and terms.',
      ],
    ],
    deliverables: [
      ['B2B plan', 'Customers, catalogues, pricing and terms mapped.'],
      ['B2B setup', 'Companies, catalogues and theme configured.'],
      ['Trade testing', 'Orders tested as a trade buyer, team trained.'],
    ],
    example: [
      'A supplier replacing emailed order forms',
      'A supplier whose trade customers emailed spreadsheets moves them to company accounts with their own prices and a quick order list.',
    ],
    check: 'Confirm your plan and which B2B features it includes.',
    costs: 'The quote depends on customers, catalogues, pricing rules and theme changes.',
    source: ['Shopify Help Center: B2B', 'https://help.shopify.com/en/manual/b2b'],
    pairs: ['custom-app-development', 'international', 'theme-customisation'],
    related: ['Client portals', '/client-portals/'],
  },
  {
    slug: 'subscription-store',
    title: 'Shopify Subscription Store Development',
    name: 'Shopify subscription store',
    group: 'types',
    badge: 'Recurring orders',
    icon: 'repeat',
    scene: 'membership',
    sceneLabel: 'Products that reorder themselves',
    nodes: ['Plans', 'Discounts', 'Portal', 'Renewals'],
    highlights: [
      'Subscribe-and-save options',
      'Flexible delivery frequencies',
      'Customers manage their own plans',
      'Clear subscription messaging',
    ],
    noun: 'a Shopify subscription store',
    answer:
      'A Shopify subscription store sells products on a recurring schedule, such as monthly refills or boxes, using the Shopify Subscriptions app or another subscription app. Customers choose a frequency and discount on the product page and can modify, skip, pause or cancel from their account.',
    tools: 'Shopify Subscriptions or a subscription app, theme, customer accounts',
    intro:
      'Sell products on repeat: subscribe-and-save options on product pages, flexible frequencies and a customer portal where subscribers can skip, pause or change their plan.',
    scope: [
      'Choose products, frequencies, discounts and the subscription app.',
      'Set up plans, product page options and customer account management.',
      'Test sign-up, renewal, skip and cancellation journeys.',
    ],
    decision: 'Choose subscriptions when customers reorder the same products regularly.',
    handover: 'Walk through a subscription from sign-up to renewal and cancellation.',
    enquiry: 'List the products and how often customers would reorder them.',
    faqs: [
      [
        'Which subscription app should I use?',
        'Shopify Subscriptions covers many stores. Others suit boxes, prepaid plans or complex rules.',
      ],
      [
        'Can customers manage their own subscription?',
        'Yes. They can modify, skip, pause or cancel from their account, depending on the app settings.',
      ],
    ],
    deliverables: [
      ['Subscription plan', 'Products, frequencies, discounts and app choice.'],
      ['Subscription setup', 'Plans, product options and customer portal.'],
      ['Journey testing', 'Sign-up, renewal, skip and cancel tested.'],
    ],
    example: [
      'A coffee roaster’s monthly delivery',
      'A roaster offers every-two-weeks and monthly deliveries with a small discount, and customers skip a delivery from their account when they travel.',
    ],
    check: 'Check that your payment gateway supports subscriptions.',
    costs: 'The quote depends on products, plans, the app and theme changes.',
    source: [
      'Shopify Help Center: Shopify Subscriptions',
      'https://help.shopify.com/en/manual/products/purchase-options/shopify-subscriptions',
    ],
    pairs: ['theme-customisation', 'custom-app-development', 'maintenance'],
    related: ['Membership platforms', '/membership-platforms/'],
  },
  {
    slug: 'pos-retail',
    title: 'Shopify POS & Retail Store Setup',
    name: 'Shopify POS & retail',
    group: 'types',
    badge: 'Online + in person',
    icon: 'pos',
    scene: 'orders',
    sceneLabel: 'Shop and website in one system',
    nodes: ['Products', 'Stock', 'POS', 'Orders'],
    highlights: [
      'One product catalogue',
      'Stock shared online and in store',
      'Shopify POS for in-person sales',
      'Click and collect options',
    ],
    noun: 'Shopify POS for retail',
    answer:
      'Shopify POS lets a shop sell in person with the same products, stock and customers as its online store. In-store sales, online orders and options such as local pickup are managed in one Shopify admin, so stock stays accurate across channels.',
    tools: 'Shopify POS, Shopify admin, local pickup, inventory locations',
    intro:
      'Run your shop and website as one: one catalogue, stock shared between locations, Shopify POS for in-person sales and pickup options for online orders.',
    scope: [
      'Map products, locations, stock and how you sell in person.',
      'Set up inventory locations, POS, pickup and the online store.',
      'Test sales, returns and stock updates across channels.',
    ],
    decision: 'Choose Shopify POS when you sell in a shop or at events as well as online.',
    handover: 'Run a test sale and return with staff, and show how stock updates online.',
    enquiry: 'Tell me your locations, how you sell in person and your current system.',
    faqs: [
      [
        'Do I need special hardware?',
        'Shopify POS runs on supported phones and tablets, with optional card readers and printers. I help you check what you need.',
      ],
      [
        'Can online orders be collected in store?',
        'Yes. Local pickup can be offered for chosen locations.',
      ],
    ],
    deliverables: [
      ['Channel plan', 'Products, locations, stock and sales channels.'],
      ['POS and store setup', 'Inventory, POS, pickup and online store configured.'],
      ['Staff walkthrough', 'Sales, returns and stock checks practised.'],
    ],
    example: [
      'A boutique with one shop and a website',
      'A boutique sells in its shop with Shopify POS and offers local pickup online, so stock is correct on both and staff use one system.',
    ],
    check: 'Check which card readers are supported in your country.',
    costs: 'The quote depends on locations, products and the setup needed.',
    source: [
      'Shopify Help Center: selling in person',
      'https://help.shopify.com/en/manual/sell-in-person',
    ],
    pairs: ['store-setup', 'maintenance', 'b2b-wholesale'],
  },
  {
    slug: 'digital-products',
    title: 'Shopify Digital Products & Services Store',
    name: 'Shopify digital products',
    group: 'types',
    badge: 'Downloads & services',
    icon: 'download',
    scene: 'course',
    sceneLabel: 'Downloads and services sold online',
    nodes: ['Product', 'Checkout', 'Delivery', 'Access'],
    highlights: [
      'Downloads delivered after purchase',
      'Services without shipping',
      'Clear product pages',
      'Apps chosen for delivery',
    ],
    noun: 'selling digital products on Shopify',
    answer:
      'Shopify can sell digital products and services, such as downloads, templates, tickets or consultations, alongside or instead of physical goods. Shipping is turned off for these products and an app delivers files or access after purchase.',
    tools: 'Shopify products, digital delivery apps, theme',
    intro:
      'Sell downloads and services on Shopify: products without shipping, files or access delivered automatically after purchase and pages that explain exactly what buyers get.',
    scope: [
      'Plan products, delivery method and the right app.',
      'Set up products, delivery and clear product pages.',
      'Test purchase and delivery from start to finish.',
    ],
    decision:
      'Choose Shopify for digital products when you also sell physical goods or want Shopify’s checkout. For courses and memberships, compare a learning or membership platform.',
    handover: 'Buy a test product together and check delivery and the customer email.',
    enquiry: 'Describe what you sell and how buyers should receive it.',
    faqs: [
      [
        'Can Shopify deliver files automatically?',
        'Yes, with a digital delivery app such as Shopify’s own Digital Downloads app.',
      ],
      [
        'Can I sell courses on Shopify?',
        'Through apps, yes. For full course features, a dedicated learning platform can work better.',
      ],
    ],
    deliverables: [
      ['Product plan', 'Products, delivery method and app choice.'],
      ['Store setup', 'Products, delivery and pages configured.'],
      ['Purchase test', 'Purchase and delivery tested end to end.'],
    ],
    example: [
      'A designer selling templates',
      'A designer sells template packs with instant download after purchase and a short guide on each product page.',
    ],
    check: 'Decide whether files, licence keys or bookings must be delivered.',
    costs: 'The quote depends on products, delivery apps and page design.',
    source: [
      'Shopify Help Center: digital products and services',
      'https://help.shopify.com/en/manual/products/digital-service-product',
    ],
    pairs: ['store-setup', 'subscription-store', 'seo'],
    related: ['Learning platforms', '/learning-platforms/'],
  },
];

export const shopify: Hub = {
  key: 'shopify',
  name: 'Shopify',
  eyebrow: 'SHOPIFY',
  startAccent: 'a Shopify project?',
  allLabel: 'All Shopify services',
  heroLinks: [
    ['Compare build options', '#shopify-build'],
    ['Explore all Shopify services', '#shopify-services'],
  ],
  path: hubPath,
  parents: [['Platforms', '/platforms/']],
  role: 'Shopify designer & developer',
  docsLabel: 'Shopify documentation',
  groups: [
    {
      key: 'build',
      eyebrow: 'THEMES & BUILD',
      title: 'Choose how your Shopify store is built',
      intro:
        'Most stores customise a theme. Custom themes, headless storefronts, apps and checkout changes are for needs a theme cannot meet.',
    },
    {
      key: 'projects',
      eyebrow: 'STORE PROJECTS',
      title: 'Launch, improve and look after a Shopify store',
      intro:
        'New stores, redesigns, speed, SEO, migrations, international selling and ongoing care.',
    },
    {
      key: 'types',
      eyebrow: 'STORE TYPES',
      title: 'Shopify stores built for how you sell',
      intro:
        'Wholesale, subscriptions, shops with a counter and digital products, each set up around how your customers buy.',
    },
  ],
  children,
  routes: [
    {
      icon: 'redesign',
      question: 'Store has traffic but few sales?',
      label: 'Start with a Shopify store redesign',
      href: href('store-redesign'),
    },
    {
      icon: 'theme',
      question: 'Theme, custom build or headless?',
      label: 'Compare the Shopify build options',
      href: '#shopify-compare',
    },
    {
      icon: 'migration',
      question: 'Moving from another platform?',
      label: 'Plan a migration to Shopify',
      href: href('migration'),
    },
    {
      icon: 'business',
      question: 'Selling wholesale or on subscription?',
      label: 'Browse Shopify store types',
      href: '#shopify-types',
    },
  ],
  startIntro:
    'If you already have a store, start with where buyers drop off: finding products, choosing, or checkout. For a new store, start with your products and how customers buy, then choose a theme before considering a custom build.',
  guides: [
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'WooCommerce ↔ Shopify migration',
      href: '/woocommerce-shopify-migration/',
      note: 'Moving a store',
    },
    { title: 'E-commerce development', href: '/ecommerce-development/', note: 'Related service' },
    { title: 'All platforms', href: '/platforms/', note: 'Every platform I work with' },
  ],
  childGuides: [
    {
      title: 'Compare Shopify build options',
      href: '/platforms/shopify/#shopify-compare',
      note: 'Comparison table',
    },
    {
      title: 'WordPress vs Shopify vs Wix',
      href: '/wordpress-vs-shopify-vs-wix-which-platform-fits-your-business/',
      note: 'Platform comparison',
    },
    {
      title: 'All Shopify services',
      href: '/platforms/shopify/',
      note: 'Build options, projects and store types',
    },
  ],
  about: {
    eyebrow: 'SHOPIFY GUIDES',
    title: 'About',
    accent: 'Shopify.',
    paragraphs: platformGuides.find((guide) => guide.slug === 'shopify')?.what ?? [],
  },
  capsIntro:
    'Every way of building on Shopify makes different trade-offs. Knowing them before you start avoids rebuilding later.',
  capsSource: 'Shopify’s own documentation',
  capsNote:
    'Shopify changes plans and features often, so I confirm what your plan includes before scoping the work.',
  compare: {
    title: 'Compare the Shopify build options at a glance',
    intro: 'What each option is, who it suits and where it is limited.',
    group: 'build',
    note: 'Based on Shopify’s own documentation, reviewed December 2026. Plan features change, so I confirm them for your store before scoping the work.',
    link: 'Compare all Shopify build options',
    label: 'Shopify build option comparison table',
    columns: [
      ['theme-customisation', 'Theme customisation'],
      ['custom-theme-development', 'Custom theme'],
      ['headless', 'Headless'],
      ['custom-app-development', 'Apps & integrations'],
      ['checkout-customisation', 'Checkout'],
    ],
    rows: [
      [
        'What it is',
        'Adapting an existing theme',
        'A theme built from your design',
        'Your own frontend on Shopify',
        'Custom features and connections',
        'Changes within checkout extensibility',
      ],
      [
        'Best for',
        'Most stores',
        'Brands a theme cannot express',
        'Complex content or several storefronts',
        'Needs no app meets',
        'Checkout questions and rules',
      ],
      [
        'Team can edit in the theme editor',
        'Yes',
        'Yes, sections and blocks',
        'No, a separate CMS is used',
        'Not applicable',
        'Checkout editor for branding',
      ],
      [
        'Plan',
        'Any plan with an online store',
        'Any plan with an online store',
        'Check hosting and plan with Shopify',
        'Some features depend on plan',
        'Advanced features need Shopify Plus',
      ],
      [
        'Main limitation',
        'Limited to the theme’s layouts',
        'Higher cost; needs a developer',
        'Most apps and editor features lost',
        'Ongoing API maintenance',
        'Layout fixed by Shopify',
      ],
    ],
  },
};
