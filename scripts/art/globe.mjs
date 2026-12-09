// A dotted globe drawn from real coastlines: Natural Earth 1:110m land (public domain), as
// packaged by world-atlas (ISC) in data/land-110m.json. Orthographic view centred on Europe.
import { readFileSync } from 'node:fs';

const topo = JSON.parse(readFileSync(new URL('./data/land-110m.json', import.meta.url), 'utf8'));
const { scale, translate } = topo.transform;
const arcs = topo.arcs.map((arc) => {
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
  });
});
const ring = (indexes) =>
  indexes.flatMap((index, i) => {
    const points = index < 0 ? [...arcs[~index]].reverse() : arcs[index];
    return i ? points.slice(1) : points;
  });
const polygons = topo.objects.land.geometries.flatMap((geometry) =>
  (geometry.type === 'Polygon' ? [geometry.arcs] : geometry.arcs).map((rings) =>
    rings.map((indexes) => {
      const points = ring(indexes);
      const lons = points.map(([lon]) => lon);
      const lats = points.map(([, lat]) => lat);
      return {
        points,
        box: [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)],
      };
    }),
  ),
);
const inside = ({ points, box }, lon, lat) => {
  if (lon < box[0] || lon > box[1] || lat < box[2] || lat > box[3]) return false;
  let hit = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const isLand = (lon, lat) =>
  polygons.some((rings) => rings.reduce((hit, r) => (inside(r, lon, lat) ? !hit : hit), false));

const rad = Math.PI / 180;
const f = (value) => +value.toFixed(1);

/** Orthographic projection: screen point and how directly it faces the viewer (0 at the edge). */
export function projector({ cx, cy, r, lon0, lat0 }) {
  const s0 = Math.sin(lat0 * rad);
  const c0 = Math.cos(lat0 * rad);
  // `lift` raises the point above the surface (0.1 = a tenth of the radius), for arcs.
  return (lon, lat, lift = 0) => {
    const l = (lon - lon0) * rad;
    const p = lat * rad;
    const k = r * (1 + lift);
    const x = k * Math.cos(p) * Math.sin(l);
    const y = k * (c0 * Math.sin(p) - s0 * Math.cos(p) * Math.cos(l));
    const face = s0 * Math.sin(p) + c0 * Math.cos(p) * Math.cos(l);
    // A raised point stays in sight past the edge until the globe itself hides it.
    return { x: cx + x, y: cy - y, face, seen: face > 0 || x * x + y * y > r * r };
  };
}

/**
 * A flight-style arc along the great circle from one place to another, raised highest in the
 * middle. Returns an SVG path of the parts in sight. WorldReach.astro has the same maths.
 */
export function arcPath(project, [lon1, lat1], [lon2, lat2], steps = 48) {
  const v = (lon, lat) => [
    Math.cos(lat * rad) * Math.cos(lon * rad),
    Math.cos(lat * rad) * Math.sin(lon * rad),
    Math.sin(lat * rad),
  ];
  const a = v(lon1, lat1);
  const b = v(lon2, lat2);
  const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const height = 0.05 + 0.3 * (angle / Math.PI);
  let d = '';
  let pen = false;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const wa = Math.sin((1 - t) * angle) / Math.sin(angle);
    const wb = Math.sin(t * angle) / Math.sin(angle);
    const [x, y, z] = [0, 1, 2].map((k) => wa * a[k] + wb * b[k]);
    const point = project(
      Math.atan2(y, x) / rad,
      Math.asin(Math.max(-1, Math.min(1, z))) / rad,
      height * Math.sin(Math.PI * t),
    );
    if (!point.seen) {
      pen = false;
      continue;
    }
    d += `${pen ? 'L' : 'M'}${f(point.x)} ${f(point.y)}`;
    pen = true;
  }
  return d;
}

/** Land as rows of dots, grouped by depth so dots shrink and fade towards the edge. */
export function landDots(project, step = 2.3) {
  const layers = [[], [], []];
  for (let lat = -84; lat <= 84; lat += step) {
    const lonStep = step / Math.max(Math.cos(lat * rad), 0.2);
    for (let lon = -180; lon < 180; lon += lonStep) {
      const point = project(lon, lat);
      if (point.face < 0.06 || !isLand(lon, lat)) continue;
      layers[point.face > 0.62 ? 0 : point.face > 0.3 ? 1 : 2].push(
        `M${f(point.x)} ${f(point.y)}h0`,
      );
    }
  }
  return layers.map((parts) => parts.join(''));
}

/** Meridians and parallels every 30°, front half only. */
export function graticule(project) {
  const paths = [];
  const trace = (points) => {
    let d = '';
    let pen = false;
    for (const point of points) {
      if (point.face <= 0) {
        pen = false;
        continue;
      }
      d += `${pen ? 'L' : 'M'}${f(point.x)} ${f(point.y)}`;
      pen = true;
    }
    if (d) paths.push(d);
  };
  for (let lon = -180; lon < 180; lon += 30)
    trace(Array.from({ length: 61 }, (_, i) => project(lon, -90 + i * 3)));
  for (let lat = -60; lat <= 60; lat += 30)
    trace(Array.from({ length: 121 }, (_, i) => project(-180 + i * 3, lat)));
  return paths.join('');
}

/** Every land dot on the whole globe as [lon, lat] pairs in tenths of a degree, for the live view. */
export function landPoints(step = 1.75) {
  const out = [];
  for (let lat = -84; lat <= 84; lat += step) {
    const lonStep = step / Math.max(Math.cos(lat * rad), 0.2);
    for (let lon = -180; lon < 180; lon += lonStep)
      if (isLand(lon, lat)) out.push(Math.round(lon * 10), Math.round(lat * 10));
  }
  return out;
}
