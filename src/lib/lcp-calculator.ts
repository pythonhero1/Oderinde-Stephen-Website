// Hero image LCP calculator (/why-hero-image-lcp-is-still-slow/). Shared by the build, which
// renders the first worked example as static HTML, and by the browser script, which recalculates
// as visitors type. Everything runs locally; nothing is sent or stored.

export interface Phase {
  name: string;
  short: string;
  colour: string;
  tip: string;
  anchor: string;
}

export const phases: Phase[] = [
  {
    name: 'Time to first byte',
    short: 'TTFB',
    colour: '#4a3fd0',
    tip: 'Inspect the document request, redirects and HTML cache status.',
    anchor: '#1-high-ttfb--inspect-the-first-document-request',
  },
  {
    name: 'Resource load delay',
    short: 'Load delay',
    colour: '#2556cc',
    tip: 'Check the request initiator, initial HTML, lazy loading and priority.',
    anchor: '#2-long-resource-load-delay--find-what-starts-the-request',
  },
  {
    name: 'Resource load duration',
    short: 'Load duration',
    colour: '#0f7a5a',
    tip: 'Compare the selected image dimensions with its rendered size and device pixel ratio.',
    anchor: '#3-long-resource-load-duration--check-the-file-the-phone-received',
  },
  {
    name: 'Element render delay',
    short: 'Render delay',
    colour: '#b45309',
    tip: 'Look for hidden slides, blocking styles or long tasks after the response.',
    anchor: '#4-long-element-render-delay--check-what-hides-the-finished-image',
  },
];

export const examples = {
  slow: [1200, 1500, 400, 1300],
  fast: [600, 900, 250, 650],
};

const GOOD = 2500;

export const ms = (value: number) => `${Math.round(value).toLocaleString('en-GB')} ms`;
export const seconds = (value: number) => `${parseFloat((value / 1000).toFixed(3))} s`;

export type Analysis =
  | { ok: false; message: string }
  | {
      ok: true;
      values: number[];
      total: number;
      shares: number[];
      largest: number[];
      halfTransfer: number;
      zeroTransfer: number;
      target: string;
      summary: string;
    };

// values: the four phase durations in milliseconds, in the order of `phases`.
export function analyse(values: number[]): Analysis {
  if (values.length !== 4 || values.some((value) => !Number.isFinite(value)))
    return { ok: false, message: 'Enter all four durations in milliseconds.' };
  if (values.some((value) => value < 0))
    return { ok: false, message: 'Durations cannot be negative.' };
  const total = values.reduce((sum, value) => sum + value, 0);
  if (total <= 0) return { ok: false, message: 'Enter at least one duration above zero.' };

  const top = Math.max(...values);
  const largest = values.flatMap((value, index) => (value === top ? [index] : []));
  const transfer = values[2];
  const halfTransfer = total - transfer / 2;
  const zeroTransfer = total - transfer;
  const needed = total - GOOD;

  let target: string;
  if (total <= GOOD)
    target =
      'This trace is within 2.5 seconds. A single lab trace cannot confirm a Core Web Vitals pass, so check field data as well.';
  else if (zeroTransfer > GOOD)
    target = `Even with no transfer time, this trace would still take ${seconds(zeroTransfer)}. A smaller file alone cannot reach 2.5 seconds here, so start with the other phases.`;
  else
    target = `Reaching 2.5 seconds needs ${ms(needed)} less in total. Cutting the transfer by that much could get there if the other phases stayed the same.`;

  const names = largest.map((index) => phases[index].name.toLowerCase()).join(' and ');
  const summary = `LCP ${ms(total)}. Largest ${largest.length > 1 ? 'phases' : 'phase'}: ${names}.`;

  return {
    ok: true,
    values,
    total,
    shares: values.map((value) => (value / total) * 100),
    largest,
    halfTransfer,
    zeroTransfer,
    target,
    summary,
  };
}

export const share = (percent: number) => `${percent.toFixed(1)}%`;
