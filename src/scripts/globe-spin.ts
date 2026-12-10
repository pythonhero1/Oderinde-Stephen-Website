// Turns the homepage and About globe west to east like the Earth. The artwork
// (public/art/home-globe.svg) is the still frame; once it is in the page this redraws its land,
// grid, flags and arcs for the current rotation, and stops while page motion is paused.
// Loaded by WorldReach.astro only when the globe nears the screen, so it costs nothing up front.
export function spin(globe: HTMLElement) {
  const root = document.documentElement;
  const rad = Math.PI / 180;
  const [cx, cy, r] = [200, 200, 140];
  const tilt = 34 * rad;
  const [s0, c0] = [Math.sin(tilt), Math.cos(tilt)];
  const home: [number, number] = [-0.13, 51.51];
  const degreesPerSecond = 3;
  let lon0 = 6;

  // Same maths as scripts/art/globe.mjs. `lift` raises a point above the surface, for arcs.
  const project = (lon: number, lat: number, lift = 0) => {
    const l = (lon - lon0) * rad;
    const p = lat * rad;
    const cosP = Math.cos(p);
    const cosL = Math.cos(l);
    const k = r * (1 + lift);
    const x = k * cosP * Math.sin(l);
    const y = k * (c0 * Math.sin(p) - s0 * cosP * cosL);
    const face = s0 * Math.sin(p) + c0 * cosP * cosL;
    return { x: cx + x, y: cy - y, face, seen: face > 0 || x * x + y * y > r * r };
  };
  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const f = (value: number) => value.toFixed(1);

  const unit = ([lon, lat]: [number, number]) => [
    Math.cos(lat * rad) * Math.cos(lon * rad),
    Math.cos(lat * rad) * Math.sin(lon * rad),
    Math.sin(lat * rad),
  ];
  // A flight-style arc along the great circle, highest in the middle; only the parts in sight.
  const arc = (from: [number, number], to: [number, number], steps = 48) => {
    const a = unit(from);
    const b = unit(to);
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
  };

  const start = async (art: SVGSVGElement) => {
    const response = await fetch('/art/home-globe-land.json').catch(() => null);
    if (!response?.ok) return;
    const raw: number[] = await response.json();
    const count = raw.length / 2;
    const lon = new Float32Array(count);
    const sinLat = new Float32Array(count);
    const cosLat = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      lon[i] = (raw[i * 2] / 10) * rad;
      sinLat[i] = Math.sin((raw[i * 2 + 1] / 10) * rad);
      cosLat[i] = Math.cos((raw[i * 2 + 1] / 10) * rad);
    }
    const get = (name: string) => [...art.querySelectorAll<SVGElement>(`[data-gl="${name}"]`)];
    const [far, mid, near] = get('land');
    const [grid] = get('grid');
    const where = (value = '0 0') => value.split(' ').map(Number) as [number, number];
    const [homePin] = get('home');
    const flags = get('flag').map((pin) => ({ pin, at: where(pin.dataset.at) }));
    const arcs = get('arc').map((path) => ({ path, to: where(path.dataset.to) }));
    if (!far || !mid || !near || !grid || !homePin) return;

    // Flags grow in as their country turns towards you and fade as it turns away.
    const place = (pin: SVGElement, [lon, lat]: [number, number]) => {
      const point = project(lon, lat);
      const shown = clamp((point.face - 0.05) * 6);
      const size = Number(pin.dataset.size ?? 1) * (0.55 + 0.45 * shown);
      pin.setAttribute(
        'transform',
        `translate(${f(point.x)} ${f(point.y)}) scale(${size.toFixed(2)})`,
      );
      pin.style.opacity = shown.toFixed(2);
    };
    const trace = (points: ReturnType<typeof project>[]) => {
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
      return d;
    };

    const draw = () => {
      const layers: string[][] = [[], [], []];
      const shift = lon0 * rad;
      for (let i = 0; i < count; i++) {
        const l = lon[i] - shift;
        const cosL = Math.cos(l);
        const face = s0 * sinLat[i] + c0 * cosLat[i] * cosL;
        if (face < 0.06) continue;
        const x = cx + r * cosLat[i] * Math.sin(l);
        const y = cy - r * (c0 * sinLat[i] - s0 * cosLat[i] * cosL);
        layers[face > 0.62 ? 0 : face > 0.3 ? 1 : 2].push(`M${f(x)} ${f(y)}h0`);
      }
      near.setAttribute('d', layers[0].join(''));
      mid.setAttribute('d', layers[1].join(''));
      far.setAttribute('d', layers[2].join(''));

      let d = '';
      for (let lon = -180; lon < 180; lon += 30)
        d += trace(Array.from({ length: 61 }, (_, i) => project(lon, -90 + i * 3)));
      for (let lat = -60; lat <= 60; lat += 30)
        d += trace(Array.from({ length: 121 }, (_, i) => project(-180 + i * 3, lat)));
      grid.setAttribute('d', d);

      place(homePin, home);
      for (const { pin, at } of flags) place(pin, at);
      for (const { path, to } of arcs) path.setAttribute('d', arc(home, to));
    };

    let visible = false;
    let last = 0;
    let running = false;
    const frame = (time: number) => {
      if (!visible) {
        running = false;
        return;
      }
      // About 30 frames a second is smooth for a slow turn and light on battery.
      if (time - last >= 33 && !root.classList.contains('motion-off')) {
        if (last) lon0 -= (degreesPerSecond * Math.min(time - last, 100)) / 1000;
        draw();
        last = time;
      } else if (root.classList.contains('motion-off')) last = 0;
      requestAnimationFrame(frame);
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !running) {
        running = true;
        last = 0;
        requestAnimationFrame(frame);
      }
    }).observe(globe);
  };

  // The artwork is inlined when it nears the screen (src/scripts/lottie.ts); wait for it.
  const box = globe.querySelector<HTMLElement>('.pm-art');
  const ready = () => {
    const art = box?.querySelector<SVGSVGElement>('svg');
    if (!art) return false;
    void start(art);
    return true;
  };
  if (box && !ready()) {
    const watch = new MutationObserver(() => ready() && watch.disconnect());
    watch.observe(box, { childList: true });
  }
}
