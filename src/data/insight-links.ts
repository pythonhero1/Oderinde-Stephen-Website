// Insight guides linked from existing pages, keyed by page path. Each page lists its guides
// in a short "Related guides" block (see components/insights/RelatedGuides.astro). Only
// published articles are shown, so a slug can be listed before its article goes live.
export const guideLinks: Record<string, string[]> = {
  'analytics-dashboards': ['how-to-calculate-business-website-roi'],
  'answer-ready-content': ['answer-ready-service-pages'],
  'booking-systems': [
    'salon-online-booking-processing-time',
    'hotel-direct-booking-website-handoff',
    'how-to-structure-appointment-pages-for-a-healthcare-practice',
  ],
  'business-website-development': [
    'how-to-write-a-website-brief',
    'restaurant-menu-website-mobile',
    'responsive-mobile-comparison-tables',
    'how-to-prioritise-the-first-five-pages-of-a-new-website',
    'how-to-organise-a-school-website-around-parent-tasks',
  ],
  'business-website-solutions': ['nonprofit-recurring-donation-page'],
  'client-portals': ['when-to-build-a-client-portal'],
  'crm-email-integrations': ['manufacturing-rfq-website-form'],
  'ecommerce-development': [
    'ecommerce-product-page-specification-checklist',
    'fix-website-search-no-results',
    'where-should-shipping-and-returns-information-appear',
    'how-to-improve-category-navigation-in-a-large-catalogue',
  ],
  'figma-website-design': [
    'where-to-find-business-website-images',
    'figma-developer-handoff-component-states',
    'responsive-images-mobile-art-direction',
    'how-to-design-property-filters-buyers-can-understand',
    'how-to-design-useful-empty-and-loading-states',
    'how-to-test-navigation-labels-before-designing-menus',
  ],
  'framer-development': ['accessible-motion-design-reduced-motion'],
  'how-i-work': [
    'prepare-website-content-before-design',
    'website-project-change-requests',
    'how-to-price-a-website-discovery-phase',
  ],
  'how-to-plan-a-business-website-that-generates-qualified-leads': ['ga4-form-submission-tracking'],
  'landing-page-design': ['landing-page-or-full-website'],
  'lead-generation-systems': [
    'trade-website-quote-request-form',
    'accessible-form-error-messages',
    'how-to-write-a-project-enquiry-page-for-an-architecture-practice',
  ],
  'learning-platforms': ['course-website-or-membership'],
  platforms: ['test-a-cms-before-you-buy'],
  'platforms/shopify': ['shopify-collections-vs-filters-seo'],
  portfolio: ['freelance-portfolio-case-study-without-metrics'],
  pricing: [
    'how-to-set-a-website-budget-for-year-two',
    'how-to-build-a-website-procurement-scorecard',
  ],
  proposal: ['how-to-audit-a-prospects-website-before-writing-a-proposal'],
  'seo-ready-websites': [
    'why-search-console-impressions-up-clicks-down',
    'local-business-location-pages',
    'how-to-build-a-buying-guide-that-connects-readers-to-products',
  ],
  'shopify-development': [
    'shopify-checkout-abandonment-audit',
    'b2b-wholesale-website-catalogue-pricing',
    'how-to-communicate-stock-and-back-order-timelines',
  ],
  'website-maintenance': [
    'wordpress-backup-restore-rehearsal',
    'who-controls-my-business-domain',
    'who-should-own-your-website-accounts',
    'how-to-give-a-client-a-website-they-can-maintain',
    'what-belongs-in-a-website-maintenance-report',
  ],
  'website-migration': [
    'when-should-two-corporate-websites-merge',
    'what-should-an-enterprise-website-launch-rehearsal-cover',
    'how-to-test-website-redirects-before-deployment',
  ],
  'website-performance': [
    'why-hero-image-lcp-is-still-slow',
    'how-to-set-a-third-party-script-budget-for-a-landing-page',
  ],
  'website-redesign': [
    'first-72-hours-after-website-launch',
    'collect-actionable-website-design-feedback',
    'can-i-improve-my-website-without-rebuilding-it',
  ],
  'white-label-website-development': ['white-label-website-development-handoff'],
  'wix-to-wordpress-migration': ['what-moves-wix-to-wordpress'],
  'woocommerce-shopify-migration': ['woocommerce-to-shopify-redirect-map'],
  'wordpress-development': ['bilingual-website-language-switcher-hreflang'],
  'workflow-automation': [
    'enterprise-website-content-approval-workflow',
    'how-to-audit-website-content-across-multiple-brands',
  ],
};
