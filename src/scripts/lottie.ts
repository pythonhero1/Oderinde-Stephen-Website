// Decorative Lottie art. The player loads only when the first animation is near the screen.
import type { AnimationItem } from 'lottie-web';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused = reduced;
try {
  paused ||= localStorage.getItem('site-motion') === 'off';
} catch {}
const players = new Map<Element, AnimationItem>();
const visible = new Set<Element>();

// Adds matching art to older sections that have plain cards.
const path = location.pathname;
const decorate: Record<string, [string, string[]][]> = {
  '/pricing/': [
    ['.section-2 .width-8-24', ['website', 'store', 'redesign', 'automation', 'chat', 'plan']],
    ['.section-5 .width-8-24', ['chat', 'search', 'launch']],
    [
      '.section-6 .width-8-24',
      ['platform', 'crm', 'design', 'maintenance', 'automation', 'booking'],
    ],
    ['.section-8 .width-8-24', ['website', 'analytics', 'builder']],
  ],
  '/contact/': [
    ['.section-4 .width-8-24', ['chat', 'plan', 'launch']],
    [
      '.section-7 .width-8-24',
      ['landing', 'platform', 'website', 'analytics', 'builder', 'search'],
    ],
  ],
};
for (const [selector, names] of decorate[path] || [])
  document.querySelectorAll(`#main-content ${selector}`).forEach((card, index) => {
    const art = document.createElement('span');
    art.className = 'lx-lottie lx-lottie-card';
    art.dataset.lottie = names[index % names.length];
    art.setAttribute('aria-hidden', 'true');
    card.prepend(art);
  });

const boxes = document.querySelectorAll<HTMLElement>('[data-lottie]');
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        visible.add(entry.target);
        void start(entry.target as HTMLElement);
      } else {
        visible.delete(entry.target);
        players.get(entry.target)?.pause();
      }
    }
  },
  { rootMargin: '120px' },
);
async function start(box: HTMLElement) {
  const ready = players.get(box);
  if (ready) return paused ? undefined : ready.play();
  if (box.dataset.ready) return;
  box.dataset.ready = '';
  try {
    const { default: lottie } = await import('lottie-web/build/player/lottie_light');
    const player = lottie.loadAnimation({
      container: box,
      renderer: 'svg',
      loop: true,
      autoplay: false,
      path: `/lottie/${box.dataset.lottie}.json`,
      rendererSettings: { progressiveLoad: true },
    });
    players.set(box, player);
    player.addEventListener('DOMLoaded', () => {
      if (paused) player.goToAndStop(80, true);
      else if (visible.has(box)) player.play();
    });
    const card = box.closest('a, article, button, .lx-card, .column');
    card?.addEventListener('pointerenter', () => player.setSpeed(1.9));
    card?.addEventListener('pointerleave', () => player.setSpeed(1));
  } catch {
    delete box.dataset.ready;
  }
}
for (const box of boxes) observer.observe(box);

// Visitors can stop all moving parts.
const button = document.createElement('button');
button.type = 'button';
button.className = 'lx-motion';
const apply = () => {
  root.classList.toggle('motion-off', paused);
  button.setAttribute('aria-label', paused ? 'Play page motion' : 'Pause page motion');
  button.title = button.getAttribute('aria-label')!;
  button.textContent = paused ? '▶' : '❚❚';
  for (const [box, player] of players) {
    if (paused) player.goToAndStop(80, true);
    else if (visible.has(box)) player.play();
  }
};
button.addEventListener('click', () => {
  paused = !paused;
  try {
    localStorage.setItem('site-motion', paused ? 'off' : 'on');
  } catch {}
  apply();
});
if (!reduced) document.body.append(button);
apply();
