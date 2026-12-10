// Decorative illustrations. Art that is not already in the page ([data-art], or [data-lottie]
// for the older name-only boxes) is fetched from /art/ and inlined when it comes near the
// screen, so its parts can animate, react to hover and lean with the pointer.
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const paused = reduced;

// Only real paths are fetched: the menu's feature cards use bare data-art names ("grid") as a
// style hook.
const source = (box: HTMLElement) =>
  (box.dataset.art?.startsWith('/') ? box.dataset.art : '') ||
  (box.dataset.lottie ? `/art/obj-${box.dataset.lottie}.svg` : '');

async function load(box: HTMLElement) {
  if (box.querySelector('svg')) return;
  try {
    const response = await fetch(source(box));
    if (!response.ok) return;
    const markup = await response.text();
    if (!markup.trimStart().startsWith('<svg')) return;
    box.innerHTML = markup;
    const art = box.querySelector('svg')!;
    art.setAttribute('aria-hidden', 'true');
    art.setAttribute('focusable', 'false');
    art.removeAttribute('width');
    art.removeAttribute('height');
  } catch {}
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      void load(entry.target as HTMLElement);
    }
  },
  { rootMargin: '200px' },
);
const boxes = [...document.querySelectorAll<HTMLElement>('[data-art], [data-lottie]')];
for (const box of boxes) if (source(box)) observer.observe(box);

// Depth: layers inside the art drift with the pointer, and the art "wakes" while its card is
// hovered.
if (finePointer)
  for (const box of [...boxes, ...document.querySelectorAll<HTMLElement>('.pm-art-inline')]) {
    const area =
      box.closest<HTMLElement>('a, article, button, .lx-card, .pm-tile, .pm-hero__grid') ?? box;
    area.addEventListener('pointermove', (event) => {
      const rect = box.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      box.style.setProperty('--px', Math.max(-1, Math.min(1, x)).toFixed(2));
      box.style.setProperty('--py', Math.max(-1, Math.min(1, y)).toFixed(2));
    });
    area.addEventListener('pointerenter', () => box.classList.add('is-hot'));
    area.addEventListener('pointerleave', () => {
      box.classList.remove('is-hot');
      box.style.setProperty('--px', '0');
      box.style.setProperty('--py', '0');
    });
  }

// Motion stays off for visitors whose device asks for reduced motion. The old pause button is
// gone, so a pause saved by it is cleared.
root.classList.toggle('motion-off', paused);
try {
  localStorage.removeItem('site-motion');
} catch {}
