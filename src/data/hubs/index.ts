// All service hubs. A hub is a parent service page with grouped child pages; see types.ts.
import type { Hub, HubChild } from './types';
import { wix } from './wix';
import { wordpress } from './wordpress';
import { automation } from './automation';
import { shopify } from './shopify';
import { squarespace } from './squarespace';
import { framer } from './framer';
import { figma } from './figma';

export type { Hub, HubChild } from './types';
export const hubs: readonly Hub[] = [
  wordpress,
  shopify,
  wix,
  squarespace,
  framer,
  figma,
  automation,
];

const clean = (path: string) => path.replace(/^\/+|\/+$/g, '');

/** Address of a hub child: its own page, or the full page it points to (e.g. WooCommerce). */
export const hubChildHref = (hub: Hub, child: HubChild) =>
  child.href ?? `/${hub.path}/${child.slug}/`;

/** The hub whose parent page is at `path`. */
export const hubForPath = (path: string) => hubs.find((hub) => hub.path === clean(path));

/** The hub child page at `path`, with its hub. Children that link elsewhere are not pages here. */
export function hubChildForPath(path: string): { hub: Hub; child: HubChild } | undefined {
  const target = clean(path);
  for (const hub of hubs) {
    if (!target.startsWith(`${hub.path}/`)) continue;
    const child = hub.children.find((item) => !item.href && `${hub.path}/${item.slug}` === target);
    if (child) return { hub, child };
  }
  return undefined;
}

/** Hub child pages whose broader `related` service is `href`, for "Building on …?" links. */
export const hubChildrenRelatedTo = (href: string) =>
  hubs.flatMap((hub) =>
    hub.children.filter((child) => child.related?.[1] === href).map((child) => ({ hub, child })),
  );
