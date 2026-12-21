// Website technology signatures for /api/detect (functions/api/detect.js), from the owner's
// Website Detector project. Each rule matches a public trace in a page's HTML; headers identify
// the network edge. A match is evidence, not proof, and hidden technologies stay unknown.
export const rules = [
  [
    'CMS',
    'WordPress',
    /\/wp-(?:content|includes|json)\/|name=["']generator["'][^>]+wordpress/i,
    'WordPress asset path or generator tag',
  ],
  [
    'CMS',
    'Webflow',
    /\bdata-wf-(?:site|page)=|\.website-files\.com\//i,
    'Webflow page attribute or asset host',
  ],
  ['CMS', 'Wix', /static\.wixstatic\.com\/|wix-thunderbolt/i, 'Wix asset or renderer marker'],
  [
    'CMS',
    'Squarespace',
    /static\d*\.squarespace\.com\/|\bstatic\.squarespace-cdn\.com\//i,
    'Squarespace asset host',
  ],
  ['CMS', 'Drupal', /drupalSettings|\/core\/misc\/drupal\.js/i, 'Drupal settings or script'],
  [
    'CMS',
    'Ghost',
    /name=["']generator["'][^>]+Ghost|cdn\.ghost\.io\//i,
    'Ghost generator or asset host',
  ],
  [
    'CMS',
    'Joomla',
    /name=["']generator["'][^>]+Joomla|\/media\/system\/js\/core\.min\.js/i,
    'Joomla generator or core asset',
  ],
  ['CMS', 'Framer', /\bdata-framer-name=|framerusercontent\.com\//i, 'Framer markup or asset host'],
  [
    'Commerce',
    'Shopify',
    /\bShopify\.(?:shop|routes|theme)\b|cdn\.shopify\.com\/s\//i,
    'Shopify storefront marker or CDN asset',
  ],
  [
    'Commerce',
    'WooCommerce',
    /\/plugins\/woocommerce\/|\bwoocommerce-(?:page|cart|checkout)\b/i,
    'WooCommerce plugin asset or page class',
  ],
  [
    'Commerce',
    'BigCommerce',
    /cdn\d*\.bigcommerce\.com\/s-|\bdata-stencil-/i,
    'BigCommerce CDN or Stencil markup',
  ],
  [
    'Commerce',
    'Magento',
    /Magento_[A-Za-z]+\/|\bdata-mage-init=/i,
    'Magento module asset or component attribute',
  ],
  [
    'Commerce',
    'PrestaShop',
    /\bprestashop\.urls\b|name=["']generator["'][^>]+PrestaShop/i,
    'PrestaShop storefront configuration or generator',
  ],
  [
    'Framework',
    'Astro',
    /<astro-island\b|\bdata-astro-cid-|\/(?:_astro)\//i,
    'Astro island, scoped CSS attribute, or build asset',
  ],
  [
    'Framework',
    'Next.js',
    /\/_next\/(?:static|image)\b|\bid=["']__NEXT_DATA__["']|self\.__next_f\.push/i,
    'Next.js build asset or hydration marker',
  ],
  [
    'Framework',
    'Nuxt',
    /\/_nuxt\/|\bid=["']__NUXT_DATA__["']|window\.__NUXT__\b/i,
    'Nuxt build asset or hydration marker',
  ],
  [
    'Framework',
    'SvelteKit',
    /\/_app\/immutable\/|\bdata-sveltekit-(?:preload-data|preload-code)\b/i,
    'SvelteKit build asset or preload attribute',
  ],
  [
    'Framework',
    'Angular',
    /\bng-version=|\b_nghost-[\w-]+=/i,
    'Angular runtime or component attribute',
  ],
  [
    'Framework',
    'Gatsby',
    /\bid=["']___gatsby["']|\/page-data\/app-data\.json/i,
    'Gatsby root or page data path',
  ],
  [
    'Framework',
    'Remix',
    /window\.__remixContext\b|window\.__remixManifest\b/i,
    'Remix hydration context or manifest',
  ],
  [
    'Framework',
    'React Router',
    /window\.__reactRouterContext\b/i,
    'React Router framework hydration context',
  ],
  ['Framework', 'Hugo', /name=["']generator["'][^>]+Hugo/i, 'Hugo generator tag'],
  ['Framework', 'Jekyll', /name=["']generator["'][^>]+Jekyll/i, 'Jekyll generator tag'],
  [
    'Library',
    'React',
    /\bdata-reactroot\b|\breact-dom(?:\.production)?(?:\.min)?\.js\b/i,
    'React root marker or React DOM script',
  ],
  [
    'Library',
    'Vue',
    /\bdata-v-app\b|\bvue(?:\.runtime)?(?:\.global)?(?:\.prod)?\.js\b/i,
    'Vue mount marker or Vue script',
  ],
  [
    'Builder',
    'Elementor',
    /\/plugins\/elementor(?:-pro)?\/|\bdata-elementor-(?:id|type)=/i,
    'Elementor assets or document attributes',
  ],
  ['Builder', 'Divi', /\/themes\/Divi\/|\bet_pb_section\b/i, 'Divi theme asset or layout class'],
  [
    'Builder',
    'WPBakery',
    /\/plugins\/js_composer\/|\bwpb_wrapper\b/i,
    'WPBakery asset or layout class',
  ],
  [
    'Builder',
    'Bricks',
    /\/themes\/bricks\/|\bbrxe-section\b/i,
    'Bricks theme asset or layout class',
  ],
  [
    'Builder',
    'Beaver Builder',
    /\/plugins\/bb-plugin\/|\/plugins\/beaver-builder-lite-version\/|\bfl-builder-content\b/i,
    'Beaver Builder asset or layout class',
  ],
  ['Builder', 'Oxygen', /\/plugins\/oxygen\/|\bct-section\b/i, 'Oxygen asset or layout class'],
  [
    'Builder',
    'Avada (Fusion Builder)',
    /\/themes\/Avada\/|\bfusion-builder-row\b|\bfusion-fullwidth\b/i,
    'Avada theme asset or Fusion layout class',
  ],
  [
    'Builder',
    'Block editor (Gutenberg)',
    /\/wp-includes\/css\/dist\/block-library\/|\bclass=["'][^"']*\bwp-block-/i,
    'WordPress block library styles or block classes',
  ],
  [
    'CMS',
    'Showit',
    /static\.showit\.co\/|\bshowit\.com\/|\bsi-embed\b/i,
    'Showit asset host or embed',
  ],
  ['CMS', 'Weebly', /editmysite\.com\/|\bweebly-/i, 'Weebly asset host or markup'],
  [
    'CMS',
    'GoDaddy Website Builder',
    /img\d*\.wsimg\.com\/|\bdata-ux=["']/i,
    'GoDaddy builder asset host or markup',
  ],
  ['CMS', 'Duda', /irp\.cdn-website\.com\/|\bdmBody\b/i, 'Duda asset host or layout class'],
  ['CMS', 'Jimdo', /jimstatic\.com\/|jimcdn\.com\//i, 'Jimdo asset host'],
  [
    'CMS',
    'Blogger',
    /blogger\.com\/static\/|content=["']blogger["']/i,
    'Blogger asset or blog host',
  ],
  [
    'CMS',
    'HubSpot CMS',
    /\bhs-sites\.com\b|\/hubfs\/|\bhs_cos_wrapper\b/i,
    'HubSpot CMS file path or module wrapper',
  ],
  ['CMS', 'Contentful', /images\.ctfassets\.net\//i, 'Contentful image host (headless CMS)'],
  ['CMS', 'Sanity', /cdn\.sanity\.io\//i, 'Sanity image host (headless CMS)'],
  ['CMS', 'Prismic', /images\.prismic\.io\//i, 'Prismic image host (headless CMS)'],
  ['CMS', 'Storyblok', /a\.storyblok\.com\//i, 'Storyblok asset host (headless CMS)'],
  ['Commerce', 'Ecwid', /app\.ecwid\.com\/|\becwid-/i, 'Ecwid store script or markup'],
  ['Commerce', 'Big Cartel', /bigcartel\.com\//i, 'Big Cartel asset host'],
  [
    'Commerce',
    'OpenCart',
    /catalog\/view\/theme\/|index\.php\?route=common\/home/i,
    'OpenCart theme path or route',
  ],
  [
    'Commerce',
    'Shopware',
    /\/bundles\/storefront\/|\bsw-(?:product|cms)-/i,
    'Shopware storefront asset',
  ],
  [
    'Library',
    'jQuery',
    /\/jquery(?:[.-][\d.]+)?(?:\.min)?\.js\b|\/jquery\/jquery\b/i,
    'jQuery script file',
  ],
  ['Library', 'Bootstrap', /\bbootstrap(?:\.bundle)?(?:\.min)?\.(?:css|js)\b/i, 'Bootstrap file'],
  [
    'Library',
    'GSAP',
    /\bgsap(?:\.min)?\.js\b|\bScrollTrigger(?:\.min)?\.js\b/i,
    'GSAP animation script',
  ],
  ['Library', 'Alpine.js', /\balpinejs\b|\balpine(?:\.min)?\.js\b/i, 'Alpine.js script'],
  ['Library', 'Swiper', /\bswiper(?:-bundle)?(?:\.min)?\.(?:js|css)\b/i, 'Swiper slider file'],
  ['Library', 'Lottie', /\blottie(?:-player|\.min\.js|\.js)\b/i, 'Lottie animation player'],
  ['Library', 'htmx', /\bhtmx(?:\.min)?\.js\b|\bhtmx\.org\b/i, 'htmx script'],
  [
    'Analytics',
    'Google Analytics',
    /googletagmanager\.com\/gtag\/js\?id=G-|google-analytics\.com\/(?:analytics|ga)\.js|gtag\(\s*["']config["']\s*,\s*["']G-/i,
    'Google Analytics tag',
  ],
  [
    'Analytics',
    'Google Tag Manager',
    /googletagmanager\.com\/gtm\.js|\bGTM-[A-Z0-9]{4,}\b/,
    'Google Tag Manager container',
  ],
  [
    'Analytics',
    'Meta Pixel',
    /connect\.facebook\.net\/[^"']*\/fbevents\.js|\bfbq\(\s*["']init["']/i,
    'Meta (Facebook) Pixel script',
  ],
  ['Analytics', 'Hotjar', /static\.hotjar\.com\/|\bhjid\s*:/i, 'Hotjar tracking script'],
  ['Analytics', 'Microsoft Clarity', /clarity\.ms\/tag\//i, 'Microsoft Clarity tag'],
  [
    'Analytics',
    'LinkedIn Insight Tag',
    /snap\.licdn\.com\/li\.lms-analytics/i,
    'LinkedIn Insight Tag',
  ],
  ['Analytics', 'TikTok Pixel', /analytics\.tiktok\.com\//i, 'TikTok Pixel script'],
  ['Analytics', 'Plausible', /plausible\.io\/js\//i, 'Plausible Analytics script'],
  ['Analytics', 'Matomo', /\b(?:matomo|piwik)\.(?:js|php)\b/i, 'Matomo tracking script'],
  ['Analytics', 'Fathom', /cdn\.usefathom\.com\//i, 'Fathom Analytics script'],
  [
    'Analytics',
    'Cloudflare Web Analytics',
    /static\.cloudflareinsights\.com\/beacon/i,
    'Cloudflare Web Analytics beacon',
  ],
  [
    'Marketing',
    'HubSpot',
    /js\.hs-scripts\.com\/|js\.hsforms\.net\//i,
    'HubSpot tracking or form script',
  ],
  ['Marketing', 'Mailchimp', /chimpstatic\.com\/|list-manage\.com\//i, 'Mailchimp form or script'],
  ['Marketing', 'Klaviyo', /static\.klaviyo\.com\/|klaviyo\.com\/onsite/i, 'Klaviyo script'],
  [
    'Marketing',
    'Intercom',
    /widget\.intercom\.io\/|js\.intercomcdn\.com\//i,
    'Intercom chat widget',
  ],
  ['Marketing', 'Tawk.to', /embed\.tawk\.to\//i, 'Tawk.to chat widget'],
  ['Marketing', 'Crisp', /client\.crisp\.chat\//i, 'Crisp chat widget'],
  ['Marketing', 'Zendesk', /static\.zdassets\.com\//i, 'Zendesk widget'],
  [
    'Marketing',
    'Calendly',
    /assets\.calendly\.com\/|calendly\.com\/[a-z0-9-]+/i,
    'Calendly booking embed',
  ],
  ['Marketing', 'Typeform', /embed\.typeform\.com\//i, 'Typeform embed'],
  ['Marketing', 'Trustpilot', /widget\.trustpilot\.com\//i, 'Trustpilot review widget'],
  [
    'Marketing',
    'Google reCAPTCHA',
    /google\.com\/recaptcha\/|\bg-recaptcha\b/i,
    'reCAPTCHA spam protection',
  ],
  ['Payments', 'Stripe', /js\.stripe\.com\//i, 'Stripe.js payment script'],
  ['Payments', 'PayPal', /paypal\.com\/sdk\/js|paypalobjects\.com\//i, 'PayPal button or SDK'],
  ['Payments', 'Klarna', /klarna(?:services|cdn)?\.(?:com|net)\//i, 'Klarna payment messaging'],
  ['Payments', 'Square', /web\.squarecdn\.com\/|squareup\.com\/v2/i, 'Square payment script'],
  ['Consent', 'Cookiebot', /consent\.cookiebot\.com\//i, 'Cookiebot consent banner'],
  ['Consent', 'OneTrust', /cdn\.cookielaw\.org\/|\boptanon\b/i, 'OneTrust consent banner'],
  ['Consent', 'CookieYes', /cdn-cookieyes\.com\//i, 'CookieYes consent banner'],
  ['Consent', 'Complianz', /\/plugins\/complianz-gdpr/i, 'Complianz consent plugin'],
  ['Consent', 'Termly', /app\.termly\.io\//i, 'Termly consent banner'],
  ['Consent', 'Usercentrics', /usercentrics\.eu\//i, 'Usercentrics consent banner'],
  [
    'Fonts',
    'Google Fonts',
    /fonts\.googleapis\.com\/|fonts\.gstatic\.com\//i,
    'Google Fonts stylesheet',
  ],
  ['Fonts', 'Adobe Fonts', /use\.typekit\.net\/|p\.typekit\.net\//i, 'Adobe Fonts (Typekit) kit'],
  ['Fonts', 'Font Awesome', /\bfont-?awesome\b|kit\.fontawesome\.com\//i, 'Font Awesome icons'],
];

// Response headers that pass through unchanged when the page is fetched from a Cloudflare Worker.
// Cloudflare rewrites Server and adds cf-ray, so neither is used; Cloudflare itself is detected from
// the site's IP addresses in functions/api/detect.js.
export const headerRules = [
  ['CMS', 'Showit', (h) => h.has('x-showit') || h.has('x-si-design'), 'Showit hosting header'],
  ['Network', 'Vercel', (h) => h.has('x-vercel-id'), 'Vercel response header'],
  ['Network', 'Netlify', (h) => h.has('x-nf-request-id'), 'Netlify response header'],
  [
    'Network',
    'Amazon CloudFront',
    (h) => /cloudfront/i.test(h.get('via') || ''),
    'CloudFront Via header',
  ],
  [
    'Network',
    'Fastly',
    (h) => h.has('x-fastly-request-id') || /^cache-/i.test(h.get('x-served-by') || ''),
    'Fastly cache header',
  ],
  [
    'Network',
    'Akamai',
    (h) => h.has('x-akamai-transformed') || h.has('akamai-grn'),
    'Akamai response header',
  ],
  [
    'Network',
    'Bunny CDN',
    (h) => h.has('cdn-pullzone') || h.has('cdn-requestid'),
    'Bunny CDN response header',
  ],
  [
    'Hosting',
    'WP Engine',
    (h) => /wp ?engine/i.test(h.get('x-powered-by') || '') || h.has('wpe-backend'),
    'WP Engine response header',
  ],
  ['Hosting', 'Kinsta', (h) => h.has('x-kinsta-cache'), 'Kinsta cache header'],
  [
    'Hosting',
    'SiteGround',
    (h) =>
      h.has('x-sg-id') ||
      /siteground/i.test(h.get('x-proxy-cache-info') || '') ||
      h.has('x-siteground-optimizer'),
    'SiteGround response header',
  ],
  ['Hosting', 'Pantheon', (h) => h.has('x-pantheon-styx-hostname'), 'Pantheon response header'],
  [
    'Hosting',
    'Shopify',
    (h) => h.has('x-shopid') || h.has('x-shardid'),
    'Shopify storefront header',
  ],
  ['Hosting', 'Wix', (h) => h.has('x-wix-request-id'), 'Wix response header'],
  ['Hosting', 'GitHub Pages', (h) => h.has('x-github-request-id'), 'GitHub Pages response header'],
  ['Hosting', 'Heroku', (h) => /vegur/i.test(h.get('via') || ''), 'Heroku router Via header'],
  [
    'Hosting',
    'Render',
    (h) => h.has('x-render-origin-server') || h.has('rndr-id'),
    'Render response header',
  ],
  ['Hosting', 'Fly.io', (h) => h.has('fly-request-id'), 'Fly.io response header'],
  [
    'Hosting',
    'Firebase Hosting',
    (h) => /firebase/i.test(h.get('x-served-by') || '') || h.has('x-firebase-hosting'),
    'Firebase Hosting header',
  ],
  [
    'Server',
    'PHP',
    (h) => /php/i.test(h.get('x-powered-by') || ''),
    'X-Powered-By header names PHP',
  ],
  [
    'Server',
    'ASP.NET',
    (h) => h.has('x-aspnet-version') || /asp\.net/i.test(h.get('x-powered-by') || ''),
    'ASP.NET response header',
  ],
  [
    'Server',
    'Express',
    (h) => /express/i.test(h.get('x-powered-by') || ''),
    'X-Powered-By header names Express',
  ],
  [
    'Server',
    'Next.js server',
    (h) => /next\.js/i.test(h.get('x-powered-by') || ''),
    'X-Powered-By header names Next.js',
  ],
  [
    'Server',
    'LiteSpeed Cache',
    (h) => h.has('x-litespeed-cache') || h.has('x-lsadc-cache'),
    'LiteSpeed cache header',
  ],
];

// Version numbers a site publishes itself, such as a generator tag or an asset's ?ver= query.
const versionPatterns = {
  WordPress: [
    /name=["']generator["'][^>]*content=["']WordPress ([\d.]+)/i,
    /content=["']WordPress ([\d.]+)["'][^>]*name=["']generator/i,
  ],
  WooCommerce: [
    /content=["']WooCommerce ([\d.]+)/i,
    /\/plugins\/woocommerce\/[^"'?]+\?ver=([\d.]+)/i,
  ],
  Elementor: [/content=["']Elementor ([\d.]+)/i, /\/plugins\/elementor\/[^"'?]+\?ver=([\d.]+)/i],
  Drupal: [/content=["']Drupal (\d+)/i],
  Joomla: [/content=["']Joomla! ([\d.]+)/i],
  Ghost: [/content=["']Ghost ([\d.]+)/i],
  Hugo: [/content=["']Hugo ([\d.]+)/i],
  Jekyll: [/content=["']Jekyll v?([\d.]+)/i],
  Angular: [/ng-version=["']([\d.]+)/i],
  jQuery: [/\/jquery(?:\.min)?\.js\?ver=([\d.]+)/i, /\/jquery[.-]([\d]+\.[\d.]+)(?:\.min)?\.js/i],
  Bootstrap: [/bootstrap(?:@|[/-])([\d]+\.[\d.]+)/i],
  'Font Awesome': [/font-?awesome(?:@|[/-])([\d]+\.[\d.]+)/i],
};

const clip = (text, size = 96) => {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > size ? `${flat.slice(0, size - 1)}…` : flat;
};

export function detect(html, headers = new Headers()) {
  const findings = [];
  const seen = new Set();
  const add = (finding) => {
    const key = `${finding.category}:${finding.name}`;
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(finding);
  };
  for (const [category, name, pattern, evidence] of rules) {
    const global = new RegExp(pattern.source, pattern.flags.replace('g', '') + 'g');
    let count = 0;
    let excerpt = '';
    for (const match of html.matchAll(global)) {
      if (!count) excerpt = clip(match[0]);
      if (++count >= 99) break;
    }
    if (!count) continue;
    // A generator tag, a vendor's own asset host or repeated traces are strong; one class name is not.
    const generator = /generator|\.[a-z]{2,}\/|\.(?:js|css)\b/i.test(excerpt);
    const version = (versionPatterns[name] || [])
      .map((p) => html.match(p)?.[1])
      .find((v) => v && /^\d/.test(v));
    add({
      category,
      name,
      evidence,
      excerpt,
      count,
      confidence: count >= 2 || generator ? 'strong' : 'likely',
      ...(version ? { version } : {}),
    });
  }
  for (const kind of ['themes', 'plugins']) {
    const counts = new Map();
    for (const match of html.matchAll(
      new RegExp('/wp-content/' + kind + '/([a-z0-9_-]{1,90})/', 'gi'),
    )) {
      const slug = match[1].toLowerCase();
      counts.set(slug, (counts.get(slug) || 0) + 1);
    }
    for (const [slug, count] of [...counts].slice(0, 25))
      add({
        category: kind === 'themes' ? 'Theme asset' : 'Plugin asset',
        name: slug,
        evidence:
          kind === 'themes' ? 'Public WordPress theme path' : 'Public WordPress plugin path',
        excerpt: `/wp-content/${kind}/${slug}/`,
        count,
        confidence: count >= 2 ? 'strong' : 'likely',
      });
  }
  for (const [category, name, test, evidence] of headerRules) {
    if (test(headers))
      add({ category, name, evidence, excerpt: '', count: 1, confidence: 'strong' });
  }
  return findings;
}
