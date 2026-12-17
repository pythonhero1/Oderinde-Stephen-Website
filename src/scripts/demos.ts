// Interactive sections. Without JavaScript, all of their content is shown in order.
const still = () =>
  document.documentElement.classList.contains('motion-off') ||
  matchMedia('(prefers-reduced-motion: reduce)').matches;

// Repeats while on screen, and stops while a visitor is using the section.
function whileSeen(box: HTMLElement, every: number, run: () => void) {
  let seen = false;
  let busy = false;
  new IntersectionObserver(([entry]) => (seen = entry.isIntersecting), { threshold: 0.3 }).observe(
    box,
  );
  box.addEventListener('pointerenter', () => (busy = true));
  box.addEventListener('pointerleave', () => (busy = false));
  box.addEventListener('focusin', () => (busy = true));
  box.addEventListener('focusout', () => (busy = false));
  setInterval(() => {
    if (seen && !busy && !still() && !document.hidden) run();
  }, every);
}

// Tabs
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((box, number) => {
  const list = box.querySelector<HTMLElement>('[data-tab-list]')!;
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('button')];
  const panels = [...box.querySelectorAll<HTMLElement>('[data-tab-panel]')];
  let current = 0;
  box.classList.add('is-ready');
  list.setAttribute('role', 'tablist');
  const show = (index: number, focus = false) => {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, at) => {
      tab.setAttribute('aria-selected', String(at === current));
      tab.tabIndex = at === current ? 0 : -1;
    });
    panels.forEach((panel, at) => (panel.hidden = at !== current));
    if (focus) tabs[current].focus();
  };
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.id ||= `tab-${number}-${index}`;
    panels[index].id ||= `panel-${number}-${index}`;
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panels[index].id);
    tab.addEventListener('click', () => show(index));
    tab.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      show(current + step, true);
    });
  });
  show(0);
  if (box.dataset.tabs === 'auto') whileSeen(box, 5200, () => show(current + 1));
});

// Highlights each step in turn. Visitors can also pick one.
for (const box of document.querySelectorAll<HTMLElement>('[data-flow]')) {
  const steps = [...box.querySelectorAll<HTMLElement>('[data-flow-step]')];
  let current = -1;
  const show = (index: number) => {
    current = index % steps.length;
    steps.forEach((step, at) => {
      step.classList.toggle('is-on', at === current);
      step.classList.toggle('is-done', at < current);
    });
    box.style.setProperty('--flow', String(current / Math.max(1, steps.length - 1)));
  };
  show(0);
  steps.forEach((step, index) => {
    step.addEventListener('pointerenter', () => show(index));
    step.addEventListener('focusin', () => show(index));
  });
  whileSeen(box, 2200, () => show(current + 1));
}

// The hand reaches each stage every 4.5 seconds while the wheel is in view.
for (const box of document.querySelectorAll<HTMLElement>('[data-wheel]')) {
  const parts = [...box.querySelectorAll<SVGGElement>('[data-wheel-seg]')];
  const items = [...box.querySelectorAll<HTMLElement>('[data-wheel-item]')];
  const count = box.querySelector('[data-wheel-count]');
  const hand = box.querySelector<HTMLElement>('[data-wheel-hand]');
  const stageDuration = 4500;
  let elapsed = 0;
  let current = -1;
  let frame = 0;
  let lastTime: number | undefined;

  const render = () => {
    const step = elapsed / stageDuration;
    const index = Math.floor(step);
    const angle = Number(parts[index].dataset.wheelSeg) + (step - index) * 90;
    hand?.style.setProperty('--angle', `${angle}deg`);
    if (index === current) return;
    current = index;
    parts.forEach((part, at) => {
      part.classList.toggle('is-on', at === index);
      part.setAttribute('aria-pressed', String(at === index));
    });
    items.forEach((item, at) => item.classList.toggle('is-on', at === index));
    if (count) count.textContent = String(index + 1).padStart(2, '0');
  };
  parts.forEach((part, index) => {
    const select = () => {
      elapsed = index * stageDuration;
      lastTime = undefined;
      render();
    };
    part.addEventListener('click', select);
    part.addEventListener('focus', select);
    part.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') select();
    });
    part.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      select();
    });
  });
  render();
  box.dataset.ready = '';
  const tick = (now: number) => {
    if (still() || document.hidden || box.matches(':hover, :focus-within')) {
      lastTime = undefined;
    } else {
      elapsed = (elapsed + Math.min(now - (lastTime ?? now), 100)) % (parts.length * stageDuration);
      lastTime = now;
      render();
    }
    frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver(
    ([entry]) => {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    },
    { threshold: 0.2 },
  ).observe(box);
}

// Homepage system demo
const demo = document.querySelector<HTMLElement>('[data-demo]');
if (demo) {
  const stories = JSON.parse(demo.dataset.demo!) as Record<string, string[]>;
  const buttons = [...demo.querySelectorAll<HTMLButtonElement>('[data-story]')];
  const cells = [...demo.querySelectorAll<HTMLElement>('[data-cell]')];
  const cards = [...demo.querySelectorAll<HTMLElement>('[data-demo-card]')];
  let timers: number[] = [];
  const play = (name: string) => {
    timers.forEach(clearTimeout);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.story === name)));
    cells.forEach((cell, index) => (cell.textContent = stories[name][index]));
    cards.forEach((card) => card.classList.remove('is-live'));
    timers = cards.map((card, index) =>
      window.setTimeout(() => card.classList.add('is-live'), still() ? 0 : 250 + index * 900),
    );
    demo.dataset.current = name;
  };
  buttons.forEach((b) => b.addEventListener('click', () => play(b.dataset.story!)));
  demo.querySelector('[data-replay]')?.addEventListener('click', () => play(demo.dataset.current!));
  play(buttons[0].dataset.story!);
  let at = 0;
  whileSeen(demo, 6500, () => play(buttons[(at = (at + 1) % buttons.length)].dataset.story!));
}

// Build your system
const builder = document.querySelector<HTMLElement>('[data-builder]');
if (builder) {
  const parts = [...builder.querySelectorAll<HTMLButtonElement>('[data-part]')];
  const list = builder.querySelector<HTMLElement>('[data-builder-list]')!;
  const count = builder.querySelector<HTMLElement>('[data-builder-count]')!;
  const map = builder.querySelector<HTMLElement>('.rx-builder-map')!;
  const hub = map.querySelector<HTMLElement>('[data-hub]')!;
  const svg = map.querySelector('svg')!;
  const namespace = 'http://www.w3.org/2000/svg';
  const routes = parts.map(() => {
    const group = document.createElementNS(namespace, 'g');
    const track = document.createElementNS(namespace, 'path');
    const signal = document.createElementNS(namespace, 'path');
    const port = document.createElementNS(namespace, 'circle');
    group.setAttribute('class', 'rx-builder-route');
    track.setAttribute('class', 'rx-builder-track');
    signal.setAttribute('class', 'rx-builder-signal');
    signal.setAttribute('pathLength', '100');
    port.setAttribute('r', '4');
    group.append(track, signal, port);
    svg.append(group);
    return { group, track, signal, port };
  });

  const update = () => {
    parts.forEach((part, index) => {
      routes[index].group.classList.toggle('is-on', part.getAttribute('aria-pressed') === 'true');
    });
    const on = parts.filter((part) => part.getAttribute('aria-pressed') === 'true');
    count.textContent = String(on.length);
    list.replaceChildren(
      ...on.map((part) => {
        const item = document.createElement('li');
        const name = document.createElement('a');
        name.href = part.dataset.href!;
        name.textContent = part.querySelector('span')!.textContent;
        const note = document.createElement('small');
        note.textContent = part.dataset.part!;
        item.append(name, note);
        return item;
      }),
    );
    if (!on.length) {
      const item = document.createElement('li');
      item.textContent = 'Choose a part to begin.';
      list.append(item);
    }
  };

  const layout = () => {
    const area = svg.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();
    const mobile = matchMedia('(max-width: 640px)').matches;
    const center = (box: DOMRect) => [
      box.left + box.width / 2 - area.left,
      box.top + box.height / 2 - area.top,
    ];
    const [x, y] = center(hubRect);
    parts.forEach((part, index) => {
      const rect = part.getBoundingClientRect();
      const [px, py] = center(rect);
      const dx = x - px;
      const dy = y - py;
      const nodeEdge = Math.min(rect.width / 2 / Math.abs(dx), rect.height / 2 / Math.abs(dy));
      const hubEdge = Math.min(hubRect.width / 2 / Math.abs(dx), hubRect.height / 2 / Math.abs(dy));
      const startX = mobile ? px + Math.sign(dx) * (rect.width / 2 + 4) : px + dx * nodeEdge;
      const startY = mobile ? py : py + dy * nodeEdge;
      const endX = x - dx * hubEdge;
      const endY = y - dy * hubEdge;
      const bend = (endX - startX) * 0.44;
      const turn = Math.min(9, Math.abs(x - startX));
      const corner = x - Math.sign(dx) * turn;
      const path = mobile
        ? `M${startX} ${startY} H${corner} Q${x} ${startY} ${x} ${startY - turn} V${y + hubRect.height / 2}`
        : `M${startX} ${startY} C${startX + bend} ${startY} ${endX - bend} ${endY} ${endX} ${endY}`;
      const { track, signal, port } = routes[index];
      track.setAttribute('d', path);
      signal.setAttribute('d', path);
      // Set the junction just outside the button so it stays visible above the track.
      port.setAttribute('cx', String(startX + (mobile ? 0 : (5 * dx) / Math.hypot(dx, dy))));
      port.setAttribute('cy', String(startY + (mobile ? 0 : (5 * dy) / Math.hypot(dx, dy))));
    });
  };

  parts.forEach((part, index) => {
    const { group } = routes[index];
    part.addEventListener('pointerenter', () => group.classList.add('is-hovered'));
    part.addEventListener('pointerleave', () => group.classList.remove('is-hovered'));
    part.addEventListener('focus', () => group.classList.add('is-focused'));
    part.addEventListener('blur', () => group.classList.remove('is-focused'));
    part.addEventListener('click', () => {
      part.setAttribute('aria-pressed', String(part.getAttribute('aria-pressed') !== 'true'));
      update();
    });
  });
  update();
  const resize = new ResizeObserver(layout);
  [map, hub, ...parts].forEach((part) => resize.observe(part));
}

// Carousels
for (const box of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = box.querySelector<HTMLElement>('[data-track]')!;
  const controls = document.createElement('div');
  controls.className = 'lx-arrows';
  const bar = document.createElement('i');
  const make = (sign: number, label: string) => {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.setAttribute('aria-label', label);
    arrow.textContent = sign < 0 ? '←' : '→';
    arrow.addEventListener('click', () =>
      track.scrollBy({
        left: sign * track.clientWidth * 0.8,
        behavior: still() ? 'auto' : 'smooth',
      }),
    );
    return arrow;
  };
  controls.append(make(-1, 'Previous items'), make(1, 'Next items'), bar);
  box.append(controls);
  const update = () => {
    const range = track.scrollWidth - track.clientWidth;
    controls.hidden = range < 4;
    bar.style.setProperty('--at', String(range > 0 ? track.scrollLeft / range : 0));
  };
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
}

// Project fit check
for (const box of document.querySelectorAll<HTMLElement>('[data-fit]')) {
  const inputs = [...box.querySelectorAll<HTMLInputElement>('input')];
  const note = box.querySelector<HTMLElement>('[data-fit-note]')!;
  const link = box.querySelector<HTMLAnchorElement>('[data-fit-link]');
  box.addEventListener('change', () => {
    const ticked = inputs.filter((input) => input.checked);
    const score = ticked.length;
    // Carry the ticked points to the proposal form, where they arrive pre-selected.
    if (link) {
      const params = new URLSearchParams();
      if (score) {
        params.set('service', box.dataset.fitService ?? '');
        if (box.dataset.fitType) params.set('type', box.dataset.fitType);
        for (const input of ticked) params.append('fit', input.value);
      }
      link.href = `/proposal/${score ? `?${params}` : ''}`;
    }
    box.style.setProperty('--fit', String(score / inputs.length));
    note.textContent = !score
      ? 'Tick the points that match you.'
      : score < 2
        ? 'A possible match. Ask me and I will check.'
        : score < inputs.length
          ? 'A good match for this service.'
          : 'A strong match for this service.';
  });
}

// Starting price picker
for (const box of document.querySelectorAll<HTMLElement>('[data-prices]')) {
  const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-price]')];
  const value = box.querySelector<HTMLElement>('[data-price-value]')!;
  const link = box.querySelector<HTMLAnchorElement>('[data-price-link]')!;
  let frame = 0;
  const choose = (button: HTMLButtonElement) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    link.href = button.dataset.href!;
    const from = Number(value.textContent);
    const to = Number(button.dataset.price);
    const start = performance.now();
    cancelAnimationFrame(frame);
    const tick = (now: number) => {
      const part = still() ? 1 : Math.min(1, (now - start) / 500);
      value.textContent = String(Math.round(from + (to - from) * part));
      if (part < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
  buttons.forEach((button) => button.addEventListener('click', () => choose(button)));
}

// Rotating word
for (const word of document.querySelectorAll<HTMLElement>('[data-words]')) {
  const words = word.dataset.words!.split('|');
  let at = 0;
  whileSeen(word, 2400, () => {
    at = (at + 1) % words.length;
    word.textContent = words[at];
    word.classList.remove('is-new');
    void word.offsetWidth;
    word.classList.add('is-new');
  });
}
export {};
