// Website technology detector (/website-technology-detector/): page copy, plus questions shared
// by the page and its FAQPage structured data. What it detects comes from src/lib/tech-signals.js;
// the search, AI-readiness and security checks come from src/lib/site-audit.js.

// Category labels for the report and the coverage list, in display order.
export const detectorCategories: [string, string, string][] = [
  [
    'CMS',
    'Website platform (CMS)',
    'Content management systems, website builders and headless CMSs',
  ],
  ['Commerce', 'Online store', 'E-commerce platforms and store plugins'],
  ['Builder', 'Page builder', 'WordPress page builders, builder themes and the block editor'],
  ['Framework', 'Framework', 'Frameworks and static site generators for custom sites'],
  ['Library', 'JavaScript library', 'Front-end libraries, sliders and animation tools'],
  ['Theme asset', 'WordPress theme', 'Theme folder names in public WordPress asset paths'],
  ['Plugin asset', 'WordPress plugin', 'Plugin folder names in public WordPress asset paths'],
  ['Analytics', 'Analytics and tracking', 'Analytics tags, tag managers and advertising pixels'],
  [
    'Marketing',
    'Marketing, forms and chat',
    'Email marketing, CRM, live chat, booking and review widgets',
  ],
  ['Payments', 'Payments', 'Payment scripts and buttons'],
  ['Consent', 'Cookie consent', 'Cookie banners and consent management platforms'],
  ['Fonts', 'Fonts and icons', 'Web font services and icon sets'],
  ['Hosting', 'Hosting', 'Hosting companies that identify themselves in response headers'],
  ['Server', 'Server software', 'Server languages and caches named in response headers'],
  ['Network', 'Network and CDN', 'The provider answering requests at the network edge'],
];

// The categories that make up the "built with" headline, in priority order.
export const detectorPrimary = ['CMS', 'Commerce', 'Builder', 'Framework'];

// Found on most WordPress sites, so left out of the headline to keep it informative.
export const detectorHeadlineSkip = ['Block editor (Gutenberg)'];

// Where a detected technology has a guide on this site: [name in the report, link, label].
export const detectorGuides: [string, string, string][] = [
  ['WordPress', '/platforms/wordpress/', 'WordPress development'],
  ['WooCommerce', '/platforms/wordpress/woocommerce/', 'WooCommerce development'],
  ['Elementor', '/platforms/wordpress/elementor/', 'Elementor websites'],
  ['Divi', '/platforms/wordpress/divi/', 'Divi websites'],
  ['Bricks', '/platforms/wordpress/bricks/', 'Bricks websites'],
  ['Shopify', '/platforms/shopify/', 'Shopify development'],
  ['Wix', '/platforms/wix/', 'Wix websites'],
  ['Squarespace', '/platforms/squarespace/', 'Squarespace websites'],
  ['Framer', '/platforms/framer/', 'Framer websites'],
  ['Webflow', '/platforms/webflow/', 'Webflow websites'],
];

// The next step shown under a report, by the main platform found: [name, title, text, link, label].
export const detectorNext: [string, string, string, string, string][] = [
  [
    'Wix',
    'Thinking of moving off Wix?',
    'I move Wix sites to WordPress with the content carried over and redirects set up, so visitors and search rankings follow.',
    '/wix-to-wordpress-migration/',
    'Wix to WordPress migration',
  ],
  [
    'WooCommerce',
    'Need help with a WooCommerce store?',
    'Store builds, fixes, speed work and moves between WooCommerce and Shopify.',
    '/platforms/wordpress/woocommerce/',
    'WooCommerce development',
  ],
  [
    'Shopify',
    'Running a Shopify store?',
    'Theme changes, store setup, speed and SEO fixes, or a move to or from WooCommerce.',
    '/platforms/shopify/',
    'Shopify development',
  ],
  [
    'WordPress',
    'Is this WordPress site looked after?',
    'Monthly updates, backups, security checks and fixes so a WordPress site stays fast and safe.',
    '/website-maintenance/',
    'Website maintenance',
  ],
  [
    'Squarespace',
    'Outgrowing Squarespace?',
    'Redesigns, SEO fixes or a move to a platform with more room to grow.',
    '/platforms/squarespace/',
    'Squarespace websites',
  ],
  [
    'Webflow',
    'Working on a Webflow site?',
    'Webflow builds, CMS setup and redesigns.',
    '/platforms/webflow/',
    'Webflow websites',
  ],
  [
    'Framer',
    'Working on a Framer site?',
    'Framer builds, maintenance and redesigns.',
    '/platforms/framer/',
    'Framer websites',
  ],
];

export const detectorSteps: [string, string][] = [
  [
    'Enter a website address',
    'Type or paste the public address of any page, such as example.com or example.com/shop. The homepage usually shows the most signals.',
  ],
  [
    'Run the check',
    'Select Detect technologies. The page is fetched once from Cloudflare, following up to four redirects. Its HTML and headers are checked against about 110 signatures, and robots.txt, the sitemap and the HTTPS redirect are looked up.',
  ],
  [
    'Read the report',
    'See the platform it is built with, then switch tabs for SEO and AI checks, security headers and page details. Copy the report or download it as a CSV.',
  ],
];

export const detectorReading: string[] = [
  'Evidence is a public trace, such as an asset path, a page attribute, a generator tag or a header. The report shows the matched text so you can check it yourself.',
  'Strong means several traces, a generator tag or the vendor’s own file host. Likely means a single trace, such as one class name.',
  'Not detected means the page gave no recognisable signal for that category, not that nothing is there.',
  'Network shows the service answering the request, such as Cloudflare. The website itself may be hosted elsewhere behind it.',
  'WordPress theme and plugin names are the folder names in public asset paths, so a renamed or child theme shows under its folder name.',
  'Versions appear only when a site publishes them, for example in a generator tag or a file’s ?ver= number.',
];

export const detectorLimits: string[] = [
  'Pages behind a login, a paywall or a security check, and sites that block automated requests.',
  'Content and tags added by JavaScript after the page loads, including tools that wait for cookie consent. The check reads the HTML the server sends.',
  'The hosting company when a site sits behind a CDN and its host adds no header of its own.',
  'Private addresses: local development sites, IP addresses and intranet pages.',
  'Licence details, and anything the site keeps on its server, such as its database or admin plugins that load no public files.',
];

// Signs of each platform, for the "what CMS is this website using" section: [platform, traces, guide].
export const platformTraces: [string, string, string][] = [
  [
    'WordPress',
    'Files under /wp-content/ and /wp-includes/, a “WordPress” generator tag, and a REST API link to /wp-json/.',
    '/platforms/wordpress/',
  ],
  [
    'Shopify',
    'Files from cdn.shopify.com, a Shopify.theme script object and checkout links on the store’s own domain.',
    '/platforms/shopify/',
  ],
  [
    'Wix',
    'Images from static.wixstatic.com and the “wix-thunderbolt” page renderer.',
    '/platforms/wix/',
  ],
  [
    'Squarespace',
    'Files from static1.squarespace.com or squarespace-cdn.com.',
    '/platforms/squarespace/',
  ],
  [
    'Webflow',
    'data-wf-site and data-wf-page attributes, and files from website-files.com.',
    '/platforms/webflow/',
  ],
  [
    'Framer',
    'data-framer-name attributes and files from framerusercontent.com.',
    '/platforms/framer/',
  ],
  [
    'WooCommerce',
    'Files under /plugins/woocommerce/ and page classes such as woocommerce-cart, on a WordPress site.',
    '/platforms/wordpress/woocommerce/',
  ],
  [
    'Drupal, Joomla and Ghost',
    'A generator tag naming the CMS, or core files such as drupal.js.',
    '',
  ],
];

// "Is this a WordPress site?" cards: [title, text].
export const wordpressChecks: [string, string][] = [
  [
    'Is it WordPress?',
    'Look for /wp-content/ or /wp-includes/ in the page source. Almost every WordPress site loads its theme and plugin files from those folders. The detector finds them and shows the matched path as evidence.',
  ],
  [
    'Which WordPress version?',
    'Many sites publish it in a generator tag such as content="WordPress 6.7". The detector shows the version when it is there. Security plugins often remove it, which is good practice, so a missing version is normal.',
  ],
  [
    'Which theme and plugins?',
    'The folder name after /wp-content/themes/ is the theme, and each folder after /wp-content/plugins/ is a plugin that loads public files. The report lists up to 25 of each. Plugins that only run in the admin area stay invisible.',
  ],
];

// How to find what a website is built with by hand: [step, text].
export const manualSteps: [string, string][] = [
  [
    'View the page source',
    'Right-click the page and choose View page source (or press Ctrl+U, or Cmd+Option+U on a Mac). This shows the HTML the server sent.',
  ],
  [
    'Search for a generator tag',
    'Press Ctrl+F (Cmd+F) and search for “generator”. Many platforms name themselves here, such as WordPress, Joomla, Drupal, Ghost or Hugo.',
  ],
  [
    'Look at where files load from',
    'Search for “cdn”, “static” or “.js”. Hosts such as cdn.shopify.com, static.wixstatic.com or framerusercontent.com give the platform away.',
  ],
  [
    'Check the response headers',
    'Open the browser’s developer tools, go to the Network tab, reload and select the first request. Headers such as x-powered-by, x-vercel-id or x-kinsta-cache can name the server or host.',
  ],
  [
    'Read the footer and credits',
    'Some sites link to their builder or agency in the footer, such as “Powered by Shopify” or “Website by…”. This is also the quickest way to see who built a website.',
  ],
];

// The extra report tabs explained: [title, text].
export const stackExtras: [string, string][] = [
  [
    'Full tech stack',
    'Beyond the CMS: analytics and tracking tags, marketing and chat tools, payment scripts, cookie consent tools, fonts, JavaScript libraries, hosting and server headers.',
  ],
  [
    'SEO and AI readiness',
    'Title and meta description lengths, the H1, canonical URL, indexing, language, mobile viewport, social tags, structured data types, image alt text, robots.txt and the XML sitemap.',
  ],
  [
    'Security headers',
    'HTTPS, the HTTP to HTTPS redirect, HSTS, Content Security Policy, clickjacking protection, nosniff, Referrer-Policy, Permissions-Policy and mixed content.',
  ],
  [
    'Page details',
    'Final address and redirect chain, status code, response time, HTML size, and how many scripts, stylesheets, images and third-party services the page loads.',
  ],
];

export const detectorFaqs: [string, string][] = [
  [
    'How do I find out what a website is built with?',
    'Enter the website’s address and select Detect technologies. The detector checks the page’s public HTML and response headers for known traces of website platforms, online stores, page builders, frameworks, analytics, marketing tools and network providers, and shows the evidence for each match.',
  ],
  [
    'What CMS is this website using?',
    'Paste the address into the detector. It recognises WordPress, Shopify, Wix, Squarespace, Webflow, Framer, Drupal, Joomla, Ghost, HubSpot CMS, Duda, Weebly, GoDaddy and headless CMSs such as Contentful and Sanity. If no platform shows, the site is probably custom-built or hides its traces.',
  ],
  [
    'How can I tell if a website is WordPress?',
    'Look for /wp-content/ or /wp-includes/ in the page source, or run the detector, which also lists the theme and plugin folder names and the WordPress version when the site publishes it.',
  ],
  [
    'How do I check which WordPress theme a site is using?',
    'The theme is the folder name after /wp-content/themes/ in the page’s files. The detector lists it under WordPress theme. A child theme shows under its own folder name, and a renamed theme shows the new name.',
  ],
  [
    'Can it check a website’s SEO?',
    'It runs quick SEO and AI-readiness checks on the page you enter: title, meta description, H1, canonical URL, indexing, language, mobile viewport, social tags, structured data, image alt text, robots.txt and sitemap. It is a first look at one page, not a full site audit.',
  ],
  [
    'Can I find out who built a website?',
    'Sometimes. Check the footer for a “Website by” credit and the page source for an agency name in comments or the generator tag. The detector shows the platform and tools, not the person or agency behind them.',
  ],
  [
    'Why does it say Not detected?',
    'The page gave no recognisable signal for that category. The site may be custom-built, use a technology the detector does not recognise yet, hide its traces, or add its content with JavaScript after the page loads.',
  ],
  [
    'Does the detector find the hosting company?',
    'When the host adds its own header, yes: for example WP Engine, Kinsta, SiteGround, Pantheon, Vercel or Netlify. Many sites sit behind a CDN such as Cloudflare, so the server that stores the website can be somewhere else.',
  ],
  [
    'Is the website technology detector free?',
    'Yes. There is no sign-up and nothing to install. A check can fail if the website blocks automated requests; if it does, try again later or check another page.',
  ],
  [
    'Is the address I check stored?',
    'No. The address is sent to a Cloudflare function on this website, which fetches the page once and returns the result to your browser. Neither the address nor the result is saved.',
  ],
  [
    'Will the website know I checked it?',
    'The website sees one ordinary page request, plus requests for robots.txt and its sitemap, from Cloudflare’s network, not from your device. Nothing is installed or changed on the site.',
  ],
  [
    'Why is the result different from other technology lookup tools?',
    'Tools differ in what they check. This one reads the HTML of the page you enter and its response headers, and reports only what it can show evidence for. Tools that run the page in a browser or keep historical data can find technologies this check cannot see.',
  ],
  [
    'Can I check a competitor’s website?',
    'Yes. The detector reads only what any visitor’s browser receives from a public page, so you can use it to research the platforms other businesses use before you choose your own.',
  ],
];
