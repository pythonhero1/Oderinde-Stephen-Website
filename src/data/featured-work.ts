// Real client projects, shared by the home page, service pages and the work hub. Names, summaries,
// proof lines and tags come from src/data/case-studies.ts, so they always match the case studies.
import { projectCard } from './case-studies';

export type Project = {
  name: string;
  client: string;
  type: string;
  summary: string;
  proof: string;
  tags: string[];
  href: string;
  image: string;
  alt: string;
};

export const projects: Project[] = (
  [
    ['einbruchschutz-baumgaertner-website-redesign', 'Redesign · 11 pages'],
    ['born-accelerators-bilingual-website', 'Bilingual platform'],
    ['agentur-ostwest-agency-website-redesign', 'Redesign · bilingual'],
    ['bau-helden-construction-website-redesign', 'Redesign · construction'],
    ['samuel-edmond-stone-author-website', 'Author website'],
    ['pipe-patch-pro-product-website', 'Product website'],
    ['midwife-divi-template-system', 'Template system · Divi 5'],
    ['glowbeat-women-fitness-studio-homepage', 'Homepage · Elementor'],
  ] as const
).map(([slug, type]) => {
  const card = projectCard(slug);
  return {
    name: card.title,
    client: card.client,
    type,
    summary: card.description,
    proof: card.proof,
    tags: card.tags,
    href: card.caseStudy,
    image: card.image,
    alt: card.alt,
  };
});
