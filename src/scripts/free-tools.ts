// Browser side of the free tools (FreeTool.astro). Ported from the owner's standalone tool
// repositories. Everything runs on the visitor's device: the libraries are loaded on demand, so
// they only download when a tool is used, and files are never uploaded.
type Kind = 'background' | 'qr' | 'merge' | 'jpg-pdf' | 'compress';

const stem = (name: string) => name.replace(/\.[^.]+$/, '') || 'file';
const kb = (size: number) =>
  size < 1024 * 1024 ? `${(size / 1024).toFixed(1)} KB` : `${(size / 1024 / 1024).toFixed(2)} MB`;
const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

function canvasFor(image: CanvasImageSource, width: number, height: number, type: string) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Your browser could not create an image canvas.');
  // JPG has no transparency: fill with white so transparent areas do not turn black.
  if (type === 'image/jpeg') {
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
  }
  context.drawImage(image, 0, 0, width, height);
  return canvas;
}

function encode(canvas: HTMLCanvasElement, type: string, quality?: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob?.type === type) resolve(blob);
        else reject(new Error(`Your browser could not export ${type.replace('image/', '')}.`));
      },
      type,
      quality,
    );
  });
}

async function bitmapFor(file: File) {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new Error(
      `Could not open ${file.name}. Check that it is a JPG, PNG, WebP or AVIF image.`,
    );
  }
}

export function initFreeTool() {
  const form = document.querySelector<HTMLFormElement>('[data-ft-form]');
  if (!form) return;
  const kind = form.dataset.ftForm as Kind;
  const $ = <T extends Element>(selector: string) => form.querySelector<T>(selector);
  const status = $<HTMLElement>('[data-ft-status]')!;
  const submit = $<HTMLButtonElement>('[data-ft-submit]')!;
  const results = document.querySelector<HTMLElement>('[data-ft-results]')!;
  const input = $<HTMLInputElement>('[data-ft-files]');
  const drop = $<HTMLElement>('[data-ft-drop]');
  const queue = $<HTMLOListElement>('[data-ft-queue]');
  const multiple = Boolean(input?.multiple);
  const accepts = (file: File) =>
    kind === 'merge'
      ? file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
      : imageTypes.includes(file.type);
  let selected: File[] = [];
  const urls: string[] = [];
  let busy = false;

  const say = (message: string) => {
    status.textContent = message;
  };

  function renderQueue() {
    if (!queue) return;
    queue.replaceChildren();
    selected.forEach((file, index) => {
      const row = document.createElement('li');
      row.className = 'ft-file';
      const name = document.createElement('span');
      name.className = 'ft-file__name';
      name.textContent = file.name;
      const size = document.createElement('small');
      size.textContent = kb(file.size);
      name.append(size);
      row.append(name);
      const controls: [string, number][] = multiple
        ? [
            ['Up', -1],
            ['Down', 1],
            ['Remove', 0],
          ]
        : [['Remove', 0]];
      for (const [label, delta] of controls) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'ft-file__button';
        button.textContent = label;
        button.setAttribute('aria-label', `${label} ${file.name}`);
        button.disabled = busy || (delta !== 0 && !selected[index + delta]);
        button.addEventListener('click', () => {
          if (delta === 0) selected.splice(index, 1);
          else
            [selected[index], selected[index + delta]] = [selected[index + delta], selected[index]];
          renderQueue();
          // Keep keyboard focus on the list after it is redrawn.
          const rows = queue.querySelectorAll<HTMLElement>('.ft-file');
          const target = rows[Math.min(Math.max(index + delta, 0), rows.length - 1)];
          (target?.querySelector<HTMLButtonElement>(`button:not(:disabled)`) ?? drop)?.focus();
        });
        row.append(button);
      }
      queue.append(row);
    });
  }

  function add(files: File[]) {
    const usable = files.filter(accepts);
    if (!usable.length) {
      say(
        kind === 'merge'
          ? 'Choose PDF files.'
          : 'Choose a JPG, PNG, WebP or AVIF image. HEIC photos need converting to JPG first.',
      );
      return;
    }
    selected = multiple ? [...selected, ...usable] : [usable[0]];
    renderQueue();
    say(
      usable.length < files.length
        ? `${files.length - usable.length} file(s) skipped because the format is not supported.`
        : '',
    );
  }

  input?.addEventListener('change', () => {
    if (input.files?.length) add([...input.files]);
    input.value = '';
  });
  if (drop) {
    for (const type of ['dragenter', 'dragover'])
      drop.addEventListener(type, (event) => {
        event.preventDefault();
        drop.classList.add('is-over');
      });
    for (const type of ['dragleave', 'drop'])
      drop.addEventListener(type, () => drop.classList.remove('is-over'));
    drop.addEventListener('drop', (event) => {
      event.preventDefault();
      if (!busy && event.dataTransfer?.files.length) add([...event.dataTransfer.files]);
    });
  }

  function addResult(blob: Blob, name: string, detail = '') {
    const url = URL.createObjectURL(blob);
    urls.push(url);
    const card = document.createElement('article');
    card.className = 'ft-result';
    if (blob.type.startsWith('image/')) {
      const frame = document.createElement('div');
      frame.className = 'ft-result__preview';
      const image = document.createElement('img');
      image.src = url;
      image.alt = `Preview of ${name}`;
      frame.append(image);
      card.append(frame);
    } else {
      const badge = document.createElement('div');
      badge.className = 'ft-result__file';
      badge.textContent = 'PDF';
      badge.setAttribute('aria-hidden', 'true');
      card.append(badge);
    }
    const body = document.createElement('div');
    body.className = 'ft-result__body';
    const title = document.createElement('h3');
    title.textContent = name;
    body.append(title);
    const caption = document.createElement('p');
    caption.textContent = [kb(blob.size), detail].filter(Boolean).join(' · ');
    body.append(caption);
    const link = document.createElement('a');
    link.className = 'rx-btn rx-btn-soft ss-download';
    link.href = url;
    link.download = name;
    link.textContent = `Download ${name.split('.').pop()?.toUpperCase()}`;
    link.setAttribute('aria-label', `Download ${name}`);
    body.append(link);
    card.append(body);
    results.append(card);
  }

  const editor = document.querySelector<HTMLElement>('[data-ft-editor]');
  const quality = $<HTMLSelectElement>('[data-ft-quality]');
  if (
    quality &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  )
    quality.value = 'fast';
  const progress = $<HTMLProgressElement>('[data-ft-progress]');
  // Once the processor runtime has loaded, the graphics-card runtime can no longer start in the
  // same visit, so later runs stay on the processor.
  let cpuLoaded = false;
  const mb = (bytes: number) => Math.round(bytes / 1e6);

  async function cutOut(file: File, best: boolean, device: 'gpu' | 'cpu') {
    const { removeBackground } = await import('@imgly/background-removal');
    // The library downloads the model and runtime in parts; add them up for one progress figure.
    const parts = new Map<string, [number, number]>();
    // Processing stages. The page cannot redraw while the model runs, so the label stays general.
    const steps: Record<string, [number, string]> = {
      'compute:decode': [1, 'Removing the background'],
      'compute:inference': [2, 'Removing the background'],
      'compute:mask': [3, 'Removing the background'],
      'compute:encode': [4, 'Preparing the cut-out'],
    };
    if (device === 'cpu') cpuLoaded = true;
    return removeBackground(file, {
      model: best ? 'isnet' : 'isnet_quint8',
      device,
      output: { format: 'image/png' },
      progress: (key: string, current: number, total: number) => {
        if (!progress) return;
        progress.hidden = false;
        if (key.startsWith('fetch:') && total > 0) {
          parts.set(key, [current, total]);
          let done = 0;
          let size = 0;
          for (const [part, whole] of parts.values()) {
            done += part;
            size += whole;
          }
          progress.max = size;
          progress.value = Math.min(done, size);
          say(`Downloading the model… ${mb(done)} of ${mb(size)} MB`);
        } else if (steps[key]) {
          const [step, label] = steps[key];
          progress.max = 4;
          progress.value = step;
          say(`${label}…`);
        }
      },
    });
  }

  async function removeBackground(file: File) {
    say('Loading the background removal model…');
    // "isnet" is IMG.LY's large, full-precision model (cleanest edges). It runs on the graphics
    // card when the browser offers WebGPU, otherwise on the processor. "isnet_quint8" is the small
    // model for slow connections; its quantised layers run faster on the processor.
    const best = quality?.value !== 'fast';
    let blob: Blob;
    try {
      try {
        blob = await cutOut(file, best, best && !cpuLoaded ? 'gpu' : 'cpu');
      } catch (error) {
        // A graphics card that cannot run the model: try once more on the processor.
        if (!best || cpuLoaded) throw error;
        console.warn(error);
        say('Your graphics card could not run the model. Trying again on the processor…');
        blob = await cutOut(file, best, 'cpu');
      }
    } catch (error) {
      console.warn(error);
      if (best && quality) {
        quality.value = 'fast';
        throw new Error(
          'Background removal did not finish. Faster quality is now selected: select Remove background to try again, or try a smaller image.',
        );
      }
      throw new Error(
        'Background removal did not finish. Check your connection and select Remove background to try again, or try a smaller image or another browser.',
      );
    } finally {
      if (progress) progress.hidden = true;
    }
    const name = `${stem(file.name)}-transparent.png`;
    if (!editor) {
      addResult(blob, name, 'Transparent background');
      return;
    }
    say('Opening the editor…');
    const { openCutoutEditor } = await import('./cutout-editor');
    await openCutoutEditor(editor, file, blob, name);
  }

  // QR code generator: one panel of fields per content type (src/data/qr-types.ts).
  const qrType = () => $<HTMLInputElement>('[data-qr-type]:checked')?.value ?? 'link';
  const qrPanel = () => $<HTMLElement>(`[data-qr-panel="${qrType()}"]`)!;
  if (kind === 'qr') {
    for (const radio of form.querySelectorAll<HTMLInputElement>('[data-qr-type]'))
      radio.addEventListener('change', () => {
        for (const panel of form.querySelectorAll<HTMLElement>('[data-qr-panel]'))
          panel.hidden = panel.dataset.qrPanel !== radio.value;
        results.replaceChildren();
        results.hidden = true;
        say('');
      });
    const text = $<HTMLTextAreaElement>('[data-qr-panel="text"] textarea');
    const count = $<HTMLElement>('[data-qr-count]');
    text?.addEventListener('input', () => {
      const bytes = new TextEncoder().encode(text.value).length;
      count!.textContent = `${bytes.toLocaleString('en-GB')} of 2,331 bytes. ${
        bytes > 300
          ? 'Long text makes a dense code: print it larger.'
          : 'Under 300 makes a code that scans easily.'
      }`;
    });
    const fileUrl = $<HTMLInputElement>('[data-qr-panel="file"] input[name="url"]');
    const host = $<HTMLElement>('[data-qr-host]');
    fileUrl?.addEventListener('input', async () => {
      const { fileHost } = await import('../lib/qr-payload.js');
      const tip = fileUrl.value.trim() ? fileHost(fileUrl.value) : '';
      host!.textContent = tip;
      host!.hidden = !tip;
    });
  }

  async function makeQr() {
    const { buildQrPayload, QrInputError } = await import('../lib/qr-payload.js');
    const panel = qrPanel();
    const fields: Record<string, string | boolean> = {};
    for (const field of panel.querySelectorAll<HTMLInputElement>('[name]'))
      fields[field.name] = field.type === 'checkbox' ? field.checked : field.value;
    let payload: { value: string; summary: string; label: string };
    try {
      payload = buildQrPayload(qrType() as never, fields);
    } catch (error) {
      if (error instanceof QrInputError && error.field) {
        const target = panel.querySelector<HTMLElement>(`[name="${error.field}"]`);
        // Controls are re-enabled after the message shows; focus once they are.
        setTimeout(() => target?.focus());
      }
      throw error;
    }
    const { default: QRCode } = await import('qrcode');
    const size = Number($<HTMLSelectElement>('[data-ft-qr-size]')!.value);
    const options = { width: size, margin: 4, errorCorrectionLevel: 'M' as const };
    const canvas = document.createElement('canvas');
    await QRCode.toCanvas(canvas, payload.value, options);
    const svg = await QRCode.toString(payload.value, { ...options, type: 'svg' });
    const name = `qr-code-${qrType()}`;
    addResult(
      await encode(canvas, 'image/png'),
      `${name}.png`,
      `${size} × ${size} px · ${payload.summary}`,
    );
    addResult(
      new Blob([svg], { type: 'image/svg+xml' }),
      `${name}.svg`,
      `Vector, for print · ${payload.summary}`,
    );
  }

  async function mergePdfs(files: File[]) {
    const { PDFDocument } = await import('pdf-lib');
    const output = await PDFDocument.create();
    for (const file of files) {
      say(`Adding ${file.name}…`);
      try {
        const source = await PDFDocument.load(await file.arrayBuffer());
        const pages = await output.copyPages(source, source.getPageIndices());
        for (const page of pages) output.addPage(page);
      } catch {
        throw new Error(
          `Could not read ${file.name}. Check that the file opens and is not password protected.`,
        );
      }
    }
    const count = output.getPageCount();
    addResult(
      new Blob([await output.save()], { type: 'application/pdf' }),
      'merged.pdf',
      `${count} page${count === 1 ? '' : 's'} from ${files.length} files`,
    );
  }

  async function imagesToPdf(files: File[]) {
    const { PDFDocument } = await import('pdf-lib');
    const output = await PDFDocument.create();
    for (const file of files) {
      say(`Adding ${file.name}…`);
      const bitmap = await bitmapFor(file);
      try {
        // Keep the PDF a manageable size: at most 2,400 px on the longest side, still sharp on A4.
        const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
        const canvas = canvasFor(
          bitmap,
          Math.max(1, Math.round(bitmap.width * scale)),
          Math.max(1, Math.round(bitmap.height * scale)),
          'image/jpeg',
        );
        const jpeg = await encode(canvas, 'image/jpeg', 0.95);
        const image = await output.embedJpg(await jpeg.arrayBuffer());
        // A4 in points, turned to match the image; 24 pt (about 8.5 mm) margin.
        const page = output.addPage(
          image.width > image.height ? [841.89, 595.28] : [595.28, 841.89],
        );
        const fit = Math.min(
          (page.getWidth() - 48) / image.width,
          (page.getHeight() - 48) / image.height,
        );
        const width = image.width * fit;
        const height = image.height * fit;
        page.drawImage(image, {
          width,
          height,
          x: (page.getWidth() - width) / 2,
          y: (page.getHeight() - height) / 2,
        });
      } finally {
        bitmap.close();
      }
    }
    const count = output.getPageCount();
    addResult(
      new Blob([await output.save()], { type: 'application/pdf' }),
      'images.pdf',
      `${count} A4 page${count === 1 ? '' : 's'}`,
    );
  }

  async function compress(file: File) {
    say(`Processing ${file.name}…`);
    const bitmap = await bitmapFor(file);
    try {
      const value = (selector: string) => Number($<HTMLInputElement>(selector)?.value) || 0;
      const type = $<HTMLSelectElement>('[data-ft-format]')!.value;
      const target = value('[data-ft-target]') * 1024;
      const requestedWidth = value('[data-ft-width]');
      const requestedHeight = value('[data-ft-height]');
      let width =
        requestedWidth ||
        (requestedHeight
          ? Math.round((bitmap.width * requestedHeight) / bitmap.height)
          : bitmap.width);
      let height =
        requestedHeight ||
        (requestedWidth
          ? Math.round((bitmap.height * requestedWidth) / bitmap.width)
          : bitmap.height);
      width = Math.max(1, width);
      height = Math.max(1, height);
      const fixed = Boolean(requestedWidth || requestedHeight);
      if (width * height > 40_000_000)
        throw new Error(`Choose smaller dimensions for ${file.name}.`);

      let blob!: Blob;
      for (let step = 0; step < 16; step++) {
        const canvas = canvasFor(bitmap, width, height, type);
        blob = await encode(canvas, type, 0.92);
        if (!target || blob.size <= target) break;
        // Lossy formats: find the highest quality that fits before shrinking the dimensions.
        if (type !== 'image/png') {
          const lowest = await encode(canvas, type, 0.05);
          if (lowest.size <= target) {
            let low = 0.05;
            let high = 0.92;
            blob = lowest;
            for (let attempt = 0; attempt < 8; attempt++) {
              const mid = (low + high) / 2;
              const candidate = await encode(canvas, type, mid);
              if (candidate.size <= target) {
                low = mid;
                blob = candidate;
              } else high = mid;
            }
            break;
          }
          blob = lowest;
        }
        if (fixed || step === 15) break;
        width = Math.max(1, Math.floor(width * 0.8));
        height = Math.max(1, Math.floor(height * 0.8));
      }
      const suffix = type === 'image/jpeg' ? 'jpg' : type.split('/')[1];
      const change = blob.size < file.size ? Math.round((1 - blob.size / file.size) * 100) : 0;
      const missed =
        target && blob.size > target
          ? ' · Still above the size limit. Try smaller dimensions or WebP.'
          : '';
      addResult(
        blob,
        `${stem(file.name)}-${width}x${height}.${suffix}`,
        `${width} × ${height} px · was ${kb(file.size)}${change ? `, ${change}% smaller` : ''}${missed}`,
      );
    } finally {
      bitmap.close();
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const files = [...selected];
    if (kind !== 'qr' && files.length < (kind === 'merge' ? 2 : 1)) {
      say(kind === 'merge' ? 'Add at least two PDF files.' : 'Choose an image first.');
      drop?.focus();
      return;
    }
    busy = true;
    const controls = [
      ...form.querySelectorAll<HTMLButtonElement | HTMLInputElement>(
        'button, input, select, textarea',
      ),
    ].filter((element) => !element.disabled);
    for (const control of controls) control.disabled = true;
    results.replaceChildren();
    results.hidden = true;
    if (editor) {
      editor.dispatchEvent(new Event('ft-editor-close'));
      editor.hidden = true;
    }
    for (const url of urls.splice(0)) URL.revokeObjectURL(url);
    say('Working…');
    try {
      if (kind === 'background') await removeBackground(files[0]);
      else if (kind === 'qr') await makeQr();
      else if (kind === 'merge') await mergePdfs(files);
      else if (kind === 'jpg-pdf') await imagesToPdf(files);
      else for (const file of files) await compress(file);
      results.hidden = !results.childElementCount;
      say(
        kind === 'compress' && files.length > 1
          ? `${files.length} images ready to download.`
          : kind === 'background' && editor
            ? 'Done. Check the edges below and fix any spots before you download.'
            : 'Ready to download.',
      );
    } catch (error) {
      results.hidden = !results.childElementCount;
      say(
        error instanceof Error && error.message
          ? error.message
          : 'Something went wrong. Try a smaller file.',
      );
    } finally {
      busy = false;
      for (const control of controls) control.disabled = false;
      renderQueue();
    }
  });
}
