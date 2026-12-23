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
    'how-to-choose-a-website-developer-for-your-small-business',
    'how-much-does-a-professional-business-website-cost-in-2027',
    'how-to-plan-a-business-website-that-generates-qualified-leads',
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
    'how-much-does-an-ecommerce-website-cost',
    'ecommerce-product-page-specification-checklist',
    'fix-website-search-no-results',
    'where-should-shipping-and-returns-information-appear',
    'how-to-improve-category-navigation-in-a-large-catalogue',
  ],
  'platforms/figma': [
    'where-to-find-business-website-images',
    'figma-developer-handoff-component-states',
    'responsive-images-mobile-art-direction',
    'how-to-design-property-filters-buyers-can-understand',
    'how-to-design-useful-empty-and-loading-states',
    'how-to-test-navigation-labels-before-designing-menus',
  ],
  'platforms/framer': ['accessible-motion-design-reduced-motion'],
  'how-i-work': [
    'prepare-website-content-before-design',
    'website-project-change-requests',
    'how-to-price-a-website-discovery-phase',
  ],
  'how-to-plan-a-business-website-that-generates-qualified-leads': ['ga4-form-submission-tracking'],
  'landing-page-design': [
    'landing-page-seo',
    'landing-page-or-full-website',
    'wordpress-conversion-rate-optimisation',
    'how-to-set-a-third-party-script-budget-for-a-landing-page',
  ],
  'lead-generation-systems': [
    'trade-website-quote-request-form',
    'accessible-form-error-messages',
    'how-to-write-a-project-enquiry-page-for-an-architecture-practice',
  ],
  'learning-platforms': ['course-website-or-membership'],
  platforms: ['test-a-cms-before-you-buy'],
  'platforms/squarespace': ['how-much-does-a-squarespace-website-cost'],
  portfolio: ['freelance-portfolio-case-study-without-metrics'],
  pricing: [
    'how-much-does-a-professional-business-website-cost-in-2027',
    'how-much-does-a-squarespace-website-cost',
    'how-to-set-a-website-budget-for-year-two',
    'how-much-does-a-woocommerce-store-cost',
    'how-to-build-a-website-procurement-scorecard',
  ],
  proposal: ['how-to-audit-a-prospects-website-before-writing-a-proposal'],
  'seo-ready-websites': [
    'why-search-console-impressions-up-clicks-down',
    'local-business-location-pages',
    'how-to-build-a-buying-guide-that-connects-readers-to-products',
  ],
  'platforms/shopify': [
    'shopify-collections-vs-filters-seo',
    'shopify-checkout-abandonment-audit',
    'b2b-wholesale-website-catalogue-pricing',
    'how-to-communicate-stock-and-back-order-timelines',
  ],
  'website-maintenance': [
    'how-much-does-website-maintenance-cost',
    'wix-website-maintenance-checklist',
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
    'wordpress-to-wix-migration',
    'migrate-online-store-to-woocommerce',
  ],
  'website-performance': [
    'why-hero-image-lcp-is-still-slow',
    'how-to-set-a-third-party-script-budget-for-a-landing-page',
  ],
  'website-redesign': [
    'how-much-does-a-website-redesign-cost',
    'website-redesign-checklist-signs-your-business-site-needs-an-update',
    'first-72-hours-after-website-launch',
    'collect-actionable-website-design-feedback',
    'can-i-improve-my-website-without-rebuilding-it',
  ],
  'white-label-website-development': [
    'how-to-choose-a-white-label-web-development-partner',
    'nda-for-white-label-web-development',
    'white-label-website-development-handoff',
  ],
  'wix-to-wordpress-migration': ['what-moves-wix-to-wordpress', 'wordpress-to-wix-migration'],
  'woocommerce-shopify-migration': [
    'migrate-online-store-to-woocommerce',
    'woocommerce-to-shopify-redirect-map',
  ],
  'platforms/wix/website-maintenance': ['wix-website-maintenance-checklist'],
  'platforms/wix/website-redesign': ['wordpress-to-wix-migration'],
  'platforms/shopify/migration': ['woocommerce-to-shopify-redirect-map'],
  'platforms/shopify/custom-theme-development': ['free-shopify-themes'],
  'platforms/shopify/theme-customisation': ['free-shopify-themes'],
  'platforms/wordpress/woocommerce': [
    'how-much-does-a-woocommerce-store-cost',
    'add-woocommerce-to-existing-wordpress-site',
    'migrate-online-store-to-woocommerce',
  ],
  'platforms/wordpress/migration': [
    'what-moves-wix-to-wordpress',
    'migrate-online-store-to-woocommerce',
  ],
  'platforms/wordpress/learning-platform': ['course-website-or-membership'],
  'platforms/wordpress/membership-website': ['course-website-or-membership'],
  'platforms/wordpress/speed-optimisation': [
    'why-hero-image-lcp-is-still-slow',
    'why-website-speed-matters-for-seo-conversions-and-customer-trust',
  ],
  'platforms/wordpress': ['bilingual-website-language-switcher-hreflang'],
  'workflow-automation': [
    'enterprise-website-content-approval-workflow',
    'how-to-audit-website-content-across-multiple-brands',
  ],
};

/** The cost guide linked from a service's price section, keyed by its pricing key. */
export const costGuides: Record<string, [label: string, slug: string]> = {
  'business-website-development': [
    'What a professional business website costs',
    'how-much-does-a-professional-business-website-cost-in-2027',
  ],
  'ecommerce-development': [
    'What an e-commerce website costs',
    'how-much-does-an-ecommerce-website-cost',
  ],
  'platforms/wordpress/woocommerce': [
    'What a WooCommerce store costs to build and run',
    'how-much-does-a-woocommerce-store-cost',
  ],
  'website-redesign': ['What a website redesign costs', 'how-much-does-a-website-redesign-cost'],
  'platforms/squarespace': [
    'What a Squarespace website costs',
    'how-much-does-a-squarespace-website-cost',
  ],
  'website-maintenance': [
    'What website maintenance costs',
    'how-much-does-website-maintenance-cost',
  ],
};
