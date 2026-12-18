// Website technology detector (/website-technology-detector/): page copy, plus questions shared
// by the page and its FAQPage structured data. What it detects comes from src/lib/tech-signals.js.

// Category labels for the report and the coverage list, in display order.
export const detectorCategories: [string, string, string][] = [
  ['CMS', 'Website platform', 'Content management systems and website builders'],
  ['Commerce', 'Online store', 'E-commerce platforms and store plugins'],
  ['Builder', 'Page builder', 'WordPress page builders and builder themes'],
  ['Framework', 'Framework', 'Frameworks and static site generators for custom sites'],
  ['Library', 'JavaScript library', 'Front-end libraries'],
  ['Theme asset', 'WordPress theme', 'Theme folder names in public WordPress asset paths'],
  ['Plugin asset', 'WordPress plugin', 'Plugin folder names in public WordPress asset paths'],
  ['Network', 'Network and CDN', 'The provider answering requests at the network edge'],
];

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

export const detectorSteps: [string, string][] = [
  [
    'Enter a website address',
    'Type or paste the public address of any page, such as example.com or example.com/shop. The homepage usually shows the most signals.',
  ],
  [
    'Run the check',
    'Select Detect technologies. The page is fetched once from Cloudflare, following up to four redirects, and its HTML and response headers are checked against known signatures.',
  ],
  [
    'Read the report',
    'Each match shows its category and the evidence that triggered it. Categories with no recognisable signal are marked Unknown.',
  ],
];

export const detectorReading: string[] = [
  'Evidence is a public trace, such as an asset path, a page attribute or a generator tag. It shows what the page uses, but a site can leave traces from tools it no longer relies on.',
  'Unknown means the page gave no recognisable signal for that category, not that nothing is there.',
  'Network shows the service answering the request, such as Cloudflare. The website itself may be hosted elsewhere behind it.',
  'WordPress theme and plugin names are the folder names in public asset paths, so a renamed or child theme shows under its folder name.',
  'Only the first 1 MB of HTML is checked. The report says so when a page is larger.',
];

export const detectorLimits: string[] = [
  'Pages behind a login, a paywall or a security check, and sites that block automated requests.',
  'Content added by JavaScript after the page loads. The check reads the HTML the server sends.',
  'The hosting company, server software, analytics, fonts and marketing tools.',
  'Private addresses: local development sites, IP addresses and intranet pages.',
  'Version numbers and licence details.',
];

export const detectorFaqs: [string, string][] = [
  [
    'How do I find out what a website is built with?',
    'Enter the website’s address and select Detect technologies. The detector checks the page’s public HTML and response headers for known traces of website platforms, online stores, page builders, frameworks and network providers, and shows the evidence for each match.',
  ],
  [
    'Can it tell if a site uses WordPress or Shopify?',
    'Usually, yes. WordPress sites load files from public paths such as /wp-content/, and Shopify stores load files from Shopify’s CDN, so both are normally visible. The report also lists WordPress theme and plugin folder names when the page loads their files.',
  ],
  [
    'Why does it say Unknown?',
    'The page gave no recognisable signal for that category. The site may be custom-built, use a technology the detector does not recognise yet, hide its traces, or add its content with JavaScript after the page loads.',
  ],
  [
    'Does the detector find the hosting company?',
    'No. The Network result shows the service answering requests, such as Cloudflare, Vercel or Netlify. Many sites sit behind a CDN, so the server that stores the website can be somewhere else.',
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
    'The website sees one ordinary page request from Cloudflare’s network, not from your device. Nothing is installed or changed on the site.',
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
