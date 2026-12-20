import './demos';
import './lottie';
// Page-aware enquiry pop-up. effects.ts itself loads only after the page is ready.
import './lead-popup';
// Optional visual layer. Every page is complete and usable without it.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const main = document.querySelector<HTMLElement>('#main-content')!;

// Page search: uses the footer and menu links already in the document.
const searchButton = document.querySelector<HTMLButtonElement>('[data-search-open]');
if (searchButton && typeof HTMLDialogElement === 'function') {
  let dialog: HTMLDialogElement | undefined;
  const open = () => {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'fx-dialog';
      dialog.setAttribute('aria-label', 'Search pages');
      dialog.innerHTML =
        '<input type="search" placeholder="Search pages and services" aria-label="Search pages and services"><ul></ul><p role="status"></p>';
      document.body.append(dialog);
      const input = dialog.querySelector('input')!;
      const list = dialog.querySelector('ul')!;
      const note = dialog.querySelector('p')!;
      const links = new Map<string, string>();
      for (const link of document.querySelectorAll<HTMLAnchorElement>(
        '.nx-drawer a[href^="/"], .nx-footer a[href^="/"]',
      )) {
        const label = link.textContent!.trim();
        const href = link.getAttribute('href')!;
        if (label && label !== 'View all →' && !link.matches('.nx-brand') && !links.has(href))
          links.set(href, label);
      }
      links.set('/services/', 'All services');
      const draw = () => {
        const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
        const found = [...links].filter(([href, label]) =>
          words.every((word) => `${label} ${href}`.toLowerCase().includes(word)),
        );
        list.replaceChildren(
          ...found.map(([href, label]) => {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = href;
            link.textContent = label;
            item.append(link);
            return item;
          }),
        );
        note.textContent = found.length
          ? `${found.length} ${found.length === 1 ? 'page' : 'pages'} found`
          : 'No pages found. Try a shorter word.';
      };
      input.addEventListener('input', draw);
      dialog.addEventListener('keydown', (event) => {
        const items = [...list.querySelectorAll('a')];
        const at = items.indexOf(document.activeElement as HTMLAnchorElement);
        if (event.key === 'Enter' && document.activeElement === input) items[0]?.click();
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        (items[at + (event.key === 'ArrowDown' ? 1 : -1)] || input).focus();
      });
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog!.close();
      });
      draw();
    }
    dialog.showModal();
    dialog.querySelector('input')!.select();
  };
  searchButton.hidden = false;
  searchButton.addEventListener('click', open);
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!dialog?.open) open();
    }
  });
}

// Footer groups start closed on phones so the page end is short.
if (matchMedia('(max-width: 767px)').matches)
  for (const group of document.querySelectorAll<HTMLDetailsElement>('.nx-footer-grid details'))
    group.open = false;
for (const summary of document.querySelectorAll('.nx-footer-grid summary'))
  summary.addEventListener('click', (event) => {
    if (innerWidth > 767) event.preventDefault();
  });
addEventListener('resize', () => {
  if (innerWidth > 767)
    for (const group of document.querySelectorAll<HTMLDetailsElement>('.nx-footer-grid details'))
      group.open = true;
});

if (!reduced) {
  const progress = document.createElement('div');
  progress.className = 'fx-progress';
  document.body.append(progress);
  let queued = false;
  const move = () => {
    queued = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${range > 0 ? scrollY / range : 0})`;
  };
  addEventListener(
    'scroll',
    () => {
      if (!queued) requestAnimationFrame(move);
      queued = true;
    },
    { passive: true },
  );

  // Reveal content that is still below the screen.
  {
    const blocks = main.querySelectorAll<HTMLElement>(
      '.page-section > .container > .column, .service-section-heading, .service-container > div > article, .service-related-grid > a, .service-decision-grid > div, .service-final-cta, .insight-card, .portfolio-card, .insight-related__card, .st-reveal, .lx-reveal, .rx-reveal',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          observer.unobserve(target);
          target.classList.add('fx-shown');
          target.classList.remove('fx-hidden');
          setTimeout(() => target.classList.remove('fx-shown'), 1500);
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    for (const block of blocks) {
      if (block.getBoundingClientRect().top < innerHeight * 1.05) continue;
      const place = [...block.parentElement!.children].indexOf(block);
      block.style.setProperty('--fx-delay', `${(place % 4) * 80}ms`);
      block.classList.add('fx-hidden');
      observer.observe(block);
    }
  }

  // Premium illustrations below the screen wait, then play their entrance when scrolled to.
  {
    const scenes = main.querySelectorAll<HTMLElement>(
      '.pm-tile, .pm-cta__art, .pm-tabs__art, .pm-globe, .pm-page-art, .pm-video',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.remove('pm-wait');
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    for (const scene of scenes) {
      if (scene.getBoundingClientRect().top < innerHeight) continue;
      scene.classList.add('pm-wait');
      observer.observe(scene);
    }
  }

  // Count up real numbers that are already printed in the page.
  for (const counter of main.querySelectorAll<HTMLElement>('[data-count], #project-count-value')) {
    const end = Number(counter.textContent);
    if (!Number.isFinite(end) || end < 2) continue;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const part = Math.min(1, (now - start) / 1200);
        counter.textContent = String(Math.round(end * (1 - (1 - part) ** 3)));
        if (part < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    observer.observe(counter);
  }

  // A light network that reacts to the pointer behind each page's first section.
  const hero = main.querySelector<HTMLElement>(
    '.rx-hero, .lx-hero, .page-section, .service-hero, .portfolio-hero, .insights-hero, .insight-article-hero, .site-article',
  );
  if (hero) {
    const canvas = document.createElement('canvas');
    canvas.className = 'fx-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.classList.add('fx-hero');
    hero.prepend(canvas);
    const context = canvas.getContext('2d')!;
    let width = 0;
    let height = 0;
    let running = false;
    const pointer = { x: -999, y: -999 };
    let points: { x: number; y: number; vx: number; vy: number }[] = [];
    const resize = () => {
      const box = hero.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio, 1.5);
      width = box.width;
      height = Math.min(box.height, 1100);
      canvas.width = width * scale;
      canvas.height = height * scale;
      canvas.style.height = `${height}px`;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(70, Math.round((width * height) / 16000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };
    const frame = () => {
      if (!running) return;
      const light = document.documentElement.dataset.theme === 'light';
      const colour = light ? '37,99,235' : '96,165,250';
      context.clearRect(0, 0, width, height);
      points.forEach((point, index) => {
        point.x = (point.x + point.vx + width) % width;
        point.y = (point.y + point.vy + height) % height;
        context.fillStyle = `rgba(${colour},.55)`;
        context.beginPath();
        context.arc(point.x, point.y, 1.4, 0, 7);
        context.fill();
        for (const other of [pointer, ...points.slice(index + 1)]) {
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          const reach = other === pointer ? 190 : 120;
          if (distance > reach) continue;
          const strength = (1 - distance / reach) * (other === pointer ? 0.5 : 0.2);
          context.strokeStyle = `rgba(${colour},${strength})`;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      });
      requestAnimationFrame(frame);
    };
    new ResizeObserver(resize).observe(hero);
    let visible = false;
    const update = () => {
      const next = visible && !document.hidden;
      if (next && !running) requestAnimationFrame(frame);
      running = next;
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(hero);
    document.addEventListener('visibilitychange', update);
    hero.addEventListener('pointermove', (event) => {
      const box = hero.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    });
    hero.addEventListener('pointerleave', () => (pointer.x = pointer.y = -999));
  }

  // Framed hero media tilts toward the pointer.
  if (finePointer)
    for (const frame of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
      frame.addEventListener('pointermove', (event) => {
        const box = frame.getBoundingClientRect();
        frame.classList.add('is-tilting');
        frame.style.setProperty('--ry', `${((event.clientX - box.left) / box.width - 0.5) * 6}deg`);
        frame.style.setProperty('--rx', `${(0.5 - (event.clientY - box.top) / box.height) * 6}deg`);
      });
      frame.addEventListener('pointerleave', () => {
        frame.classList.remove('is-tilting');
        frame.style.setProperty('--rx', '0deg');
        frame.style.setProperty('--ry', '0deg');
      });
    }

  // Cards lean gently towards the pointer and carry a soft light.
  if (finePointer) {
    const cards = [...main.querySelectorAll<HTMLElement>('article, a, div, li')].filter((item) => {
      const box = item.getBoundingClientRect();
      if (box.width < 180 || box.width > 640 || box.height < 110 || box.height > 800) return false;
      const style = getComputedStyle(item);
      return (
        parseFloat(style.borderTopLeftRadius) >= 12 &&
        parseFloat(style.borderTopWidth) > 0 &&
        style.position !== 'absolute' &&
        !item.closest(
          'form, dialog, .os-workspace, [data-no-tilt], [data-tilt], [data-tabs], [data-flow], .tm-partner',
        )
      );
    });
    const cardSet = new Set(cards);
    const glow = document.createElement('span');
    glow.className = 'fx-glow';
    glow.setAttribute('aria-hidden', 'true');
    for (const card of cards) {
      let parent = card.parentElement;
      while (parent && !cardSet.has(parent)) parent = parent.parentElement;
      if (parent) continue;
      card.classList.add('fx-card');
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
      card.addEventListener('pointerenter', () => card.append(glow));
      card.addEventListener('pointermove', (event) => {
        const box = card.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        glow.style.setProperty('--fx-x', `${x}px`);
        glow.style.setProperty('--fx-y', `${y}px`);
        const tiltX = (0.5 - y / box.height) * 5;
        const tiltY = (x / box.width - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        glow.remove();
      });
    }
  }
}
export {};
