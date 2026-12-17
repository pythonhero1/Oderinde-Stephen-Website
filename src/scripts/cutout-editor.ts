// Hand-fixing for the image background remover (FreeTool.astro, [data-ft-editor]). Loaded only
// after a cut-out is ready. The cut-out is the original photo shown through a mask: Erase paints
// the mask away, Restore paints it back, so restored areas show the original pixels. Everything
// stays on the visitor's device.
type Tool = 'erase' | 'restore' | 'move';

const UNDO_LIMIT = 12;

export async function openCutoutEditor(
  root: HTMLElement,
  original: File,
  cutout: Blob,
  fileName: string,
) {
  const $ = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
  const view = $<HTMLCanvasElement>('[data-ft-canvas]');
  const stage = $<HTMLElement>('[data-ft-stage]');
  const ring = $<HTMLElement>('[data-ft-ring]');
  const brush = $<HTMLInputElement>('[data-ft-brush]');
  const zoom = $<HTMLSelectElement>('[data-ft-zoom]');
  const backdrop = $<HTMLSelectElement>('[data-ft-backdrop]');
  const undoButton = $<HTMLButtonElement>('[data-ft-undo]');
  const resetButton = $<HTMLButtonElement>('[data-ft-reset]');
  const compare = $<HTMLButtonElement>('[data-ft-compare]');
  const save = $<HTMLAnchorElement>('[data-ft-save]');
  const caption = $<HTMLElement>('[data-ft-caption]');
  const tools = [...root.querySelectorAll<HTMLButtonElement>('[data-ft-tool]')];

  // The caller dispatches "ft-editor-close" before opening the next image, which removes this
  // image's listeners and frees its memory.
  const controller = new AbortController();
  const live = () => !controller.signal.aborted;

  const [photo, result] = await Promise.all([
    createImageBitmap(original),
    createImageBitmap(cutout),
  ]);
  const width = result.width;
  const height = result.height;
  const layer = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return [canvas, canvas.getContext('2d')!] as const;
  };
  const [source, sourceContext] = layer();
  sourceContext.drawImage(photo, 0, 0, width, height);
  photo.close();
  const [mask, maskContext] = layer();
  const resetMask = () => {
    maskContext.globalCompositeOperation = 'copy';
    maskContext.drawImage(result, 0, 0);
    maskContext.globalCompositeOperation = 'source-over';
  };
  resetMask();
  view.width = width;
  view.height = height;
  const viewContext = view.getContext('2d')!;

  let tool: Tool = 'erase';
  let showOriginal = false;
  let frame = 0;
  const render = () => {
    frame = 0;
    viewContext.globalCompositeOperation = 'copy';
    viewContext.drawImage(source, 0, 0);
    if (!showOriginal) {
      viewContext.globalCompositeOperation = 'destination-in';
      viewContext.drawImage(mask, 0, 0);
    }
    viewContext.globalCompositeOperation = 'source-over';
  };
  const queueRender = () => {
    frame ||= requestAnimationFrame(render);
  };

  // Download link, refreshed shortly after each change.
  let saveUrl = '';
  let saveTimer = 0;
  let version = 0;
  const refreshDownload = () => {
    const mine = ++version;
    save.removeAttribute('href');
    save.setAttribute('aria-disabled', 'true');
    caption.textContent = 'Preparing the PNG…';
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      const [out, outContext] = layer();
      outContext.drawImage(source, 0, 0);
      outContext.globalCompositeOperation = 'destination-in';
      outContext.drawImage(mask, 0, 0);
      out.toBlob((blob) => {
        if (!blob || mine !== version || !live()) return;
        if (saveUrl) URL.revokeObjectURL(saveUrl);
        saveUrl = URL.createObjectURL(blob);
        save.href = saveUrl;
        save.download = fileName;
        save.removeAttribute('aria-disabled');
        const size =
          blob.size < 1024 * 1024
            ? `${(blob.size / 1024).toFixed(1)} KB`
            : `${(blob.size / 1024 / 1024).toFixed(2)} MB`;
        caption.textContent = `${fileName} · ${width} × ${height} px · ${size}`;
      }, 'image/png');
    }, 250);
  };

  // Undo keeps snapshots of the mask taken before each stroke.
  const history: ImageBitmap[] = [];
  const syncButtons = () => {
    undoButton.disabled = !history.length;
  };
  const snapshot = async () => {
    history.push(await createImageBitmap(mask));
    while (history.length > UNDO_LIMIT) history.shift()?.close();
    syncButtons();
  };

  // Size the canvas: "Fit" shows the whole image; zoom levels multiply the fitted width.
  const layout = () => {
    const level = Number(zoom.value) || 1;
    view.classList.remove('is-zoomed');
    view.style.width = '';
    if (level > 1) {
      const fitted = view.getBoundingClientRect().width;
      view.classList.add('is-zoomed');
      view.style.width = `${Math.round(fitted * level)}px`;
    }
    sizeRing();
  };
  const scale = () => width / view.getBoundingClientRect().width;
  const sizeRing = () => {
    const size = Number(brush.value);
    ring.style.width = ring.style.height = `${size}px`;
  };

  const setTool = (next: Tool) => {
    tool = next;
    for (const button of tools)
      button.setAttribute('aria-pressed', String(button.dataset.ftTool === next));
    stage.dataset.tool = next;
  };

  // A soft round stamp; strokes are stamps spaced along the pointer path.
  const stamp = (x: number, y: number, radius: number) => {
    const gradient = maskContext.createRadialGradient(x, y, radius * 0.6, x, y, radius);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    maskContext.fillStyle = gradient;
    maskContext.beginPath();
    maskContext.arc(x, y, radius, 0, Math.PI * 2);
    maskContext.fill();
  };
  const paint = (from: [number, number], to: [number, number], radius: number) => {
    maskContext.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over';
    const distance = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const steps = Math.max(1, Math.ceil(distance / Math.max(1, radius * 0.25)));
    for (let step = 1; step <= steps; step++)
      stamp(
        from[0] + ((to[0] - from[0]) * step) / steps,
        from[1] + ((to[1] - from[1]) * step) / steps,
        radius,
      );
    maskContext.globalCompositeOperation = 'source-over';
    queueRender();
  };

  const point = (event: PointerEvent): [number, number] => {
    const box = view.getBoundingClientRect();
    const ratio = width / box.width;
    return [(event.clientX - box.left) * ratio, (event.clientY - box.top) * ratio];
  };
  const moveRing = (event: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    ring.style.transform = `translate(${event.clientX - box.left + stage.scrollLeft}px, ${event.clientY - box.top + stage.scrollTop}px) translate(-50%, -50%)`;
  };

  let drawing: { last: [number, number]; id: number } | null = null;
  let panning: { x: number; y: number; left: number; top: number; id: number } | null = null;
  const on = <K extends keyof HTMLElementEventMap>(
    target: HTMLElement,
    type: K,
    handler: (event: HTMLElementEventMap[K]) => void,
  ) => target.addEventListener(type, handler, { signal: controller.signal });
  root.addEventListener(
    'ft-editor-close',
    () => {
      controller.abort();
      for (const bitmap of history.splice(0)) bitmap.close();
      result.close();
      if (saveUrl) URL.revokeObjectURL(saveUrl);
    },
    { once: true, signal: controller.signal },
  );

  on(view, 'pointerdown', (event) => {
    if (event.button !== 0 || showOriginal) return;
    event.preventDefault();
    view.setPointerCapture(event.pointerId);
    if (tool === 'move') {
      panning = {
        x: event.clientX,
        y: event.clientY,
        left: stage.scrollLeft,
        top: stage.scrollTop,
        id: event.pointerId,
      };
      return;
    }
    void snapshot();
    const at = point(event);
    drawing = { last: at, id: event.pointerId };
    paint(at, at, (Number(brush.value) / 2) * scale());
  });
  on(view, 'pointermove', (event) => {
    moveRing(event);
    if (panning?.id === event.pointerId) {
      stage.scrollLeft = panning.left - (event.clientX - panning.x);
      stage.scrollTop = panning.top - (event.clientY - panning.y);
      return;
    }
    if (drawing?.id !== event.pointerId) return;
    const at = point(event);
    paint(drawing.last, at, (Number(brush.value) / 2) * scale());
    drawing.last = at;
  });
  const finish = (event: PointerEvent) => {
    if (panning?.id === event.pointerId) panning = null;
    if (drawing?.id !== event.pointerId) return;
    drawing = null;
    refreshDownload();
  };
  on(view, 'pointerup', finish);
  on(view, 'pointercancel', finish);
  on(view, 'pointerenter', () => stage.classList.add('is-pointing'));
  on(view, 'pointerleave', () => stage.classList.remove('is-pointing'));

  for (const button of tools) on(button, 'click', () => setTool(button.dataset.ftTool as Tool));
  on(brush, 'input', sizeRing);
  on(zoom, 'change', layout);
  on(backdrop, 'change', () => {
    stage.dataset.backdrop = backdrop.value;
  });
  on(undoButton, 'click', () => {
    const last = history.pop();
    if (!last) return;
    maskContext.globalCompositeOperation = 'copy';
    maskContext.drawImage(last, 0, 0);
    maskContext.globalCompositeOperation = 'source-over';
    last.close();
    syncButtons();
    render();
    refreshDownload();
  });
  on(resetButton, 'click', async () => {
    await snapshot();
    resetMask();
    render();
    refreshDownload();
  });
  // Hold to compare with the original photo (mouse, touch, or Space/Enter on the keyboard).
  const showing = (value: boolean) => {
    showOriginal = value;
    compare.setAttribute('aria-pressed', String(value));
    render();
  };
  on(compare, 'pointerdown', () => showing(true));
  for (const type of ['pointerup', 'pointerleave', 'pointercancel', 'blur'] as const)
    on(compare, type, () => showOriginal && showing(false));
  on(compare, 'keydown', (event) => {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
      event.preventDefault();
      showing(true);
    }
  });
  on(compare, 'keyup', (event) => {
    if (event.key === ' ' || event.key === 'Enter') showing(false);
  });
  on(compare, 'click', (event) => event.preventDefault());
  on(save, 'click', (event) => {
    if (save.getAttribute('aria-disabled') === 'true') event.preventDefault();
  });
  const resize = () => live() && layout();
  window.addEventListener('resize', resize, { signal: controller.signal });

  setTool('erase');
  zoom.value = '1';
  backdrop.value = 'checks';
  stage.dataset.backdrop = 'checks';
  syncButtons();
  root.hidden = false;
  render();
  layout();
  refreshDownload();
}
