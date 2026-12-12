// Cover images for the insight articles that use a three-step diagram. Each cover keeps the
// owner's supplied layout (three cards joined by arrows, 1200 × 675) in the site's brand colours,
// and is written to src/assets/images/<slug>-cover.webp. Run: node scripts/insight-covers.mjs
import sharp from 'sharp';

const covers = {
  'wordpress-success-stories': ['Pick the goal', 'Build the system', 'Keep improving'],
  'wordpress-tips-and-tricks': ['Secure the basics', 'Keep it fast', 'Maintain monthly'],
  'elementor-pro': ['Get it officially', 'Update on staging', 'Go live safely'],
  'top-1-divi-5-new-features-for-wordpress-designer-2025': [
    'Test on staging',
    'Migrate from Divi 4',
    'Build with presets',
  ],
  'free-shopify-themes': ['Start free', 'Test with products', 'Upgrade if needed'],
  'wordpress-google-drive': ['Choose file home', 'Protect the link', 'Set an expiry'],
  'ultimate-guide-build-domain-authority-fast': [
    'Fix foundations',
    'Publish useful pages',
    'Earn real links',
  ],
  'wordpress-marketing-strategy': ['Attract visitors', 'Convert them', 'Follow up'],
  'wordpress-conversion-rate-optimisation': [
    'Measure conversions',
    'Find the friction',
    'Test one change',
  ],
  'free-wordpress-themes-and-plugins': ['Official source', 'Recent updates', 'Real need'],
  'how-to-calculate-business-website-roi': ['£3,000 cost', '£4,000 contribution', '£1,000 net'],
  'first-72-hours-after-website-launch': ['Launch day', 'Day one', 'Days two and three'],
  'wordpress-backup-restore-rehearsal': [
    'Choose restore point',
    'Restore in isolation',
    'Verify a real task',
  ],
  'why-search-console-impressions-up-clicks-down': [
    'Compare periods',
    'Split query groups',
    'Investigate the loss',
  ],
  'ecommerce-product-page-specification-checklist': [
    'Check compatibility',
    'Select pack size',
    'Verify order details',
  ],
  'small-business-website-accessibility-check': [
    'Keyboard journey',
    'Record the barrier',
    'Retest the fix',
  ],
};

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Long labels go on two lines so they stay inside the card.
const lines = (label) => {
  if (label.length <= 14) return [label];
  const words = label.split(' ');
  let best = [label];
  let gap = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    if (Math.abs(a.length - b.length) < gap) {
      gap = Math.abs(a.length - b.length);
      best = [a, b];
    }
  }
  return best;
};

const card = (label, index) => {
  const x = 37 + index * 380;
  const text = lines(label);
  const top = 340 - (text.length - 1) * 19;
  return `<g filter="url(#shadow)"><rect x="${x}" y="230" width="349" height="185" rx="22" fill="#fff"/></g>
<rect x="${x}" y="230" width="349" height="185" rx="22" fill="none" stroke="#d9e1fb"/>
<circle cx="${x + 38}" cy="268" r="17" fill="url(#brand)"/>
<text x="${x + 38}" y="274.5" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${index + 1}</text>
${text
  .map(
    (line, i) =>
      `<text x="${x + 175}" y="${top + i * 38}" text-anchor="middle" font-size="31" font-weight="700" fill="#102946">${escape(line)}</text>`,
  )
  .join('\n')}
<rect x="${x + 145}" y="${top + (text.length - 1) * 38 + 22}" width="60" height="5" rx="2.5" fill="url(#brand)"/>`;
};

const arrow = (x) =>
  `<path d="M${x} 322h22m-8-9 9 9-9 9" stroke="#4d6bfe" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

for (const [slug, labels] of Object.entries(covers)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf1fd"/><stop offset=".6" stop-color="#f3f6ff"/><stop offset="1" stop-color="#efeaff"/></linearGradient>
<linearGradient id="brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4d6bfe"/><stop offset="1" stop-color="#7a5cf0"/></linearGradient>
<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#c9d5f3"/></pattern>
<filter id="shadow" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#2b3f8f" flood-opacity=".16"/></filter>
</defs>
<rect width="1200" height="675" fill="url(#bg)"/>
<rect width="1200" height="675" fill="url(#dots)" opacity=".7"/>
<circle cx="1080" cy="96" r="190" fill="#7a5cf0" opacity=".07"/>
<circle cx="110" cy="600" r="160" fill="#4d6bfe" opacity=".07"/>
${labels.map(card).join('\n')}
${arrow(390)}
${arrow(770)}
</svg>`;
  await sharp(Buffer.from(svg))
    .webp({ quality: 88 })
    .toFile(`src/assets/images/${slug}-cover.webp`);
  console.log(`src/assets/images/${slug}-cover.webp`);
}
