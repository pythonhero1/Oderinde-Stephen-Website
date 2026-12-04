// Price estimator behaviour for src/components/pricing/PriceEstimator.astro.
// Kept small: the homepage has an 8 KB browser JavaScript budget.
type Units = { included: number; per: number; max: number };
type Price = {
  key: string;
  href: string;
  from: number;
  monthly?: boolean;
  includes: string;
  pages?: Units;
  products?: Units;
  addOns?: boolean;
};

const money = (value: number) => '£' + value.toLocaleString('en-GB');

for (const box of document.querySelectorAll<HTMLElement>('[data-estimator]')) {
  const { prices, addOnPrices: add } = JSON.parse(box.dataset.estimator!) as {
    prices: Price[];
    addOnPrices: { languagePerPage: number; languageMinimum: number; copyPerPage: number };
  };
  const $ = (name: string) => box.querySelector(`[data-pe-${name}]`) as HTMLInputElement;
  const field = (name: string) => $(`input="${name}"`);
  const row = (name: string) => $(`row="${name}"`);
  const tabs = [...box.querySelectorAll<HTMLElement>('[data-pe-tab]')];
  const pick = (key?: string) => prices.find((item) => item.key === key) || prices[0];
  let current = pick(
    $('service')?.value ?? tabs.find((t) => t.ariaPressed === 'true')?.dataset.peTab,
  );

  // Read a page/product count, keep it within range and return the extra cost line.
  const units = (name: 'pages' | 'products') => {
    const range = current[name];
    if (!range) return 0;
    const input = field(name);
    const value = Math.min(range.max, Math.max(1, Math.round(+input.value) || 1));
    if (document.activeElement !== input) input.value = String(value);
    return value;
  };

  const update = () => {
    const lines: [string, number][] = [];
    const pages = units('pages');
    const products = units('products');
    for (const [name, value] of [
      ['pages', pages],
      ['products', products],
    ] as const) {
      const range = current[name];
      if (range && value > range.included)
        lines.push([
          `${value - range.included} extra ${name} × ${money(range.per)}`,
          (value - range.included) * range.per,
        ]);
    }
    if (current.addOns) {
      const count = pages || 1;
      const languages = +field('languages').value;
      if (languages)
        lines.push([
          `${languages} extra language${languages > 1 ? 's' : ''}`,
          languages * Math.max(add.languageMinimum, count * add.languagePerPage),
        ]);
      if (field('copy').checked)
        lines.push([
          `Copywriting for ${count} page${count > 1 ? 's' : ''}`,
          count * add.copyPerPage,
        ]);
    }
    $('total').textContent = money(lines.reduce((sum, [, cost]) => sum + cost, current.from));
    $('monthly').hidden = !current.monthly;
    $('includes').textContent =
      `Starting from ${money(current.from)}${current.monthly ? ' a month' : ''}: ${current.includes}.`;
    $('lines').innerHTML = lines
      .map(([label, cost]) => `<li><span>${label}</span><b>+ ${money(cost)}</b></li>`)
      .join('');
    ($('link') as unknown as HTMLAnchorElement).href = current.href;
  };

  const choose = (key: string) => {
    current = pick(key);
    for (const name of ['pages', 'products'] as const) {
      row(name).hidden = !current[name];
      if (current[name]) field(name).value = String(current[name]!.included);
    }
    row('addons').hidden = !current.addOns;
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.peTab === key)));
    update();
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => choose(tab.dataset.peTab!)));
  box.addEventListener('click', (event) => {
    const step = (event.target as HTMLElement).closest<HTMLElement>('[data-pe-step]');
    if (!step) return;
    const input = field(step.dataset.peStep!);
    input.value = String(+input.value + +step.dataset.dir!);
    update();
  });
  box.addEventListener('input', update);
  box.addEventListener('change', (event) => {
    if ((event.target as HTMLElement).hasAttribute('data-pe-service')) choose($('service').value);
    else update();
  });
  update();
}
