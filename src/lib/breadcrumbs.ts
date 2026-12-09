// Parent links in the breadcrumb trail, shared by the visible trail (Breadcrumbs.astro) and the
// BreadcrumbList structured data (SEO.astro).
import { platformGuides } from '../data/platforms';

type Crumb = [name: string, href: string];

export function breadcrumbParents(page: { path?: string; type?: string }) {
  const path = page.path ?? '';
  const guide = path.startsWith('platforms/')
    ? platformGuides.find((item) => `platforms/${item.slug}` === path)
    : undefined;
  const parents: Crumb[] = path.startsWith('platforms/wix/')
    ? [
        ['Platforms', '/platforms/'],
        ['Wix', '/platforms/wix/'],
      ]
    : path === 'platforms/wix'
      ? [['Platforms', '/platforms/']]
      : page.type === 'service'
        ? [['Services', '/services/']]
        : page.type === 'project'
          ? [['Case Studies', '/case-studies/']]
          : page.type === 'post'
            ? [['Insights', '/insights/']]
            : guide
              ? [['Platform Guides', '/platforms/']]
              : [];
  return { parents, guide };
}
