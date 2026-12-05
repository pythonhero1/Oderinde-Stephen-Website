// Real client projects, shared by the home page, service pages and the work hub. Every summary
// and quote comes from the matching case study; do not add results that are not documented there.
export type Project = {
  name: string;
  type: string;
  summary: string;
  proof: string;
  tags: string[];
  href: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    name: 'Einbruchschutz Baumgaertner',
    type: 'Redesign · 11 pages',
    summary:
      'A security company’s live website modernised page by page, with a responsive rebuild, on-page SEO, reviews and a staged move to production.',
    proof: 'Repeat client: hired again after the Bau-Helden project.',
    tags: ['WordPress', 'On-page SEO', 'Migration'],
    href: '/case-study/einbruchschutz-baumgaertner-modernizing-website-redesign-case-study/',
    image: 'einbruchschutz-baumgaertner-website-security-homepage-1024x512.avif',
    alt: 'Einbruchschutz Baumgaertner homepage with alarm and video surveillance services and the branded security van.',
  },
  {
    name: 'BORN Accelerators',
    type: 'Bilingual platform',
    summary:
      'A German and English accelerator website that routes startups and investors to the right action, launched while the campaign was still changing.',
    proof: 'Fiverr review: 5/5 quality and 5/5 value.',
    tags: ['WordPress', 'Elementor', 'DE / EN'],
    href: '/case-study/born-accelerators-case-study-website/',
    image: 'born-accelerators-bilingual-website-homepage-de-en-1024x512.gif',
    alt: 'BORN Accelerators homepage switching between German and English versions.',
  },
  {
    name: 'Agentur Ostwest',
    type: 'Redesign · bilingual',
    summary:
      'An outdated voice-over agency site turned into a clean DE/EN portfolio with simpler navigation and a workflow the owner manages himself.',
    proof: 'Fiverr review: 5/5 communication, quality and value.',
    tags: ['WordPress', 'Portfolio', 'DE / EN'],
    href: '/case-study/agentur-ostwest-turning-an-outdated-agency-site-into-a-clean-bilingual-portfolio/',
    image: 'agentur-ostwest-bilingual-website-homepage-1024x512.gif',
    alt: 'Agentur Ostwest bilingual homepage with the agency introduction and portfolio sections.',
  },
  {
    name: 'Bau-Helden',
    type: 'Redesign · construction',
    summary:
      'A three-page construction website redesigned through visual planning and mobile refinement. It became the style reference for the client’s next project.',
    proof: '“I’d like a similar style to Bau-Helden.” The client, returning with a larger site.',
    tags: ['WordPress', 'Elementor', 'Mobile UX'],
    href: '/case-study/bau-helden-website-redesign-case-study/',
    image: 'bau-helden-website-construction-homepage-1024x512.avif',
    alt: 'Bau-Helden construction company homepage with hero, navigation and service messaging.',
  },
  {
    name: 'Samuel Edmond Stone',
    type: 'Author website',
    summary:
      'A launch-ready author website for a book project, with a focused landing page, book presentation and clear calls to action for readers.',
    proof: 'Fiverr review: 5/5 communication, quality and value.',
    tags: ['WordPress', 'Hosting', 'Responsive'],
    href: '/case-study/samuel-edmond-stone-landing-page/',
    image: 'samuel-edmondstone-homeless-trilogy-website-website-1024x576.avif',
    alt: 'Samuel Edmondstone Homeless Trilogy author website homepage.',
  },
  {
    name: 'Pipe Patch Pro',
    type: 'Product website',
    summary:
      'A product website for three pipe-repair kits, with Amazon purchase links and WooCommerce ready for direct sales.',
    proof: 'Website launched with WooCommerce in place for direct payments.',
    tags: ['WordPress', 'WooCommerce', 'Product'],
    href: '/case-study/pipe-patch-pro-amazon-listing-website/',
    image: 'pipe-patch-pro-product-website-case-study-feature-image-1024x576.avif',
    alt: 'Pipe Patch Pro product website showing emergency pipe repair kits.',
  },
];
