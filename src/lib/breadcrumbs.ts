// Parent links in the breadcrumb trail, shared by the visible trail (Breadcrumbs.astro) and the
// BreadcrumbList structured data (SEO.astro).
import { platformGuides } from '../data/platforms';
import { hubChildForPath, hubForPath, hubs } from '../data/hubs';

type Crumb = [name: string, href: string];

export function breadcrumbParents(page: { path?: string; type?: string; parent?: Crumb }) {
  const path = page.path ?? '';
  const guide = path.startsWith('platforms/')
    ? platformGuides.find((item) => `platforms/${item.slug}` === path)
    : undefined;
  const child = hubChildForPath(path);
  const hub = child ? undefined : hubForPath(path);
  // A full page that sits inside a hub, e.g. /platforms/wordpress/woocommerce/.
  const owner = child || hub ? undefined : hubs.find((item) => path.startsWith(`${item.path}/`));
  const parents: Crumb[] = page.parent
    ? // A page that names its own parent in pages.json, e.g. a video's watch page.
      [page.parent]
    : child
      ? [...(child.hub.parents as Crumb[]), [child.hub.name, `/${child.hub.path}/`]]
      : hub
        ? [...(hub.parents as Crumb[])]
        : owner
          ? [...(owner.parents as Crumb[]), [owner.name, `/${owner.path}/`]]
          : guide && page.type === 'service'
            ? // A platform service page without a hub yet, e.g. /platforms/webflow/.
              [['Platforms', '/platforms/']]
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
