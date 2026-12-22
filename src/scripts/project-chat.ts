// Guided project assistant. Loaded only when a visitor opens the chat (see ui.ts).
// It asks a few questions about the project, gives the matching starting price and a similar case
// study, answers common questions, and sends the finished brief to Stephen through Formspree.
// Facts (prices, case studies, answers) come from /chat.json, built from the site data.
import chatCss from '../styles/sections/chat.css?url';
import type { ChatDoc, ChatKnowledge, ChatLink } from '../data/chat';

type Who = 'bot' | 'me';
type Entry = { who: Who; text: string; links?: ChatLink[]; list?: string[] };
type Choice = { label: string; keys?: string[] };
type Step = {
  id: string;
  label: string;
  ask: string;
  choices?: Choice[];
  input?: 'text' | 'url';
  placeholder?: string;
  skip?: string;
  /** Typed answers that match no choice are accepted as they are. */
  open?: boolean;
};
type Answers = Record<string, string>;
type Path = {
  goal: string;
  intro: string;
  steps: Step[];
  price: (a: Answers) => string;
  caseStudy: (a: Answers) => string | undefined;
  extra?: (a: Answers) => ChatLink[];
};
type Mode = 'menu' | 'flow' | 'offer' | 'capture' | 'faq' | 'forward' | 'done';
type State = {
  mode: Mode;
  path?: string;
  step: number;
  answers: Answers;
  capture: number;
  forward?: string;
  name?: string;
  email?: string;
  notes?: string;
};

const choice = (label: string, ...keys: string[]): Choice => ({ label, keys });
const timeline: Step = {
  id: 'timeline',
  label: 'Launch',
  ask: 'When would you like it live?',
  choices: [
    choice('As soon as possible', 'asap', 'urgent', 'now', 'soon', 'quick'),
    choice('In 1–2 months', 'month', 'months', '1 2', 'few weeks'),
    choice('In 3 months or later', 'later', '3 months', 'next year'),
    choice('Just exploring', 'exploring', 'not sure', 'no rush', 'flexible'),
  ],
};

const paths: Record<string, Path> = {
  website: {
    goal: 'A new website',
    intro: 'A new website, great. Three quick questions and I will show you the starting price.',
    steps: [
      {
        id: 'business',
        label: 'Business',
        ask: 'What kind of business or project is it? Pick one or type it in.',
        choices: [
          choice('A service business', 'service', 'consult', 'agency', 'clinic', 'coach', 'law'),
          choice('Products to sell', 'shop', 'products', 'sell', 'store'),
          choice('Author or creator', 'author', 'book', 'creator', 'artist', 'personal'),
          choice('Agency, white label', 'white label', 'my clients', 'reseller'),
        ],
        open: true,
      },
      {
        id: 'platform',
        label: 'Platform',
        ask: 'Do you have a platform in mind?',
        choices: [
          choice('WordPress', 'wordpress', 'wp', 'elementor', 'divi'),
          choice('Shopify', 'shopify'),
          choice('Wix', 'wix'),
          choice('Not sure yet', 'not sure', 'recommend', 'dont know', 'no idea', 'any'),
        ],
      },
      timeline,
    ],
    price: (a) =>
      ({
        WordPress: 'platforms/wordpress',
        Shopify: 'platforms/shopify',
        Wix: 'platforms/wix',
      })[a.platform] ??
      (a.business === 'Products to sell'
        ? 'ecommerce-development'
        : 'business-website-development'),
    caseStudy: (a) =>
      a.business === 'Products to sell'
        ? 'pipe-patch-pro-product-website'
        : a.business === 'Author or creator'
          ? 'samuel-edmond-stone-author-website'
          : 'bau-helden-construction-website-redesign',
    extra: (a) =>
      a.business === 'Agency, white label'
        ? [{ label: 'White-label development', href: '/white-label-website-development/' }]
        : [],
  },
  redesign: {
    goal: 'A website redesign',
    intro: 'A redesign, good call. I keep what already works and fix what does not.',
    steps: [
      {
        id: 'url',
        label: 'Current site',
        ask: 'What is your current website address?',
        input: 'url',
        placeholder: 'yourwebsite.com',
        skip: 'Skip this',
      },
      {
        id: 'issue',
        label: 'Main problem',
        ask: 'What bothers you most about it today?',
        choices: [
          choice('It looks dated', 'dated', 'old', 'outdated', 'ugly', 'design'),
          choice('Not enough enquiries', 'enquiries', 'leads', 'sales', 'customers', 'convert'),
          choice('Hard to update', 'update', 'edit', 'manage', 'hard'),
          choice('Slow or poor on mobile', 'slow', 'speed', 'mobile', 'phone'),
          choice(
            'Moving to a new platform',
            'move',
            'migrate',
            'switch',
            'platform',
            'wix',
            'wordpress',
          ),
        ],
        open: true,
      },
      timeline,
    ],
    price: (a) =>
      a.issue === 'Moving to a new platform' ? 'website-migration' : 'website-redesign',
    caseStudy: (a) =>
      a.issue === 'Hard to update'
        ? 'agentur-ostwest-agency-website-redesign'
        : 'einbruchschutz-baumgaertner-website-redesign',
  },
  store: {
    goal: 'An online store',
    intro: 'An online store, nice. Let me get a feel for the size of it.',
    steps: [
      {
        id: 'products',
        label: 'Products',
        ask: 'Roughly how many products will you sell?',
        choices: [
          choice('Under 20', 'few', 'under 20', 'less than 20', 'small'),
          choice('20 to 100', '20', '50', '100'),
          choice('More than 100', 'hundreds', 'thousands', 'more than 100', 'large', 'big'),
        ],
        open: true,
      },
      {
        id: 'platform',
        label: 'Platform',
        ask: 'Which platform would you like?',
        choices: [
          choice('Shopify', 'shopify'),
          choice('WooCommerce', 'woocommerce', 'woo', 'wordpress'),
          choice('Not sure yet', 'not sure', 'recommend', 'dont know', 'no idea', 'any'),
        ],
      },
      timeline,
    ],
    price: (a) =>
      ({ Shopify: 'platforms/shopify', WooCommerce: 'platforms/wordpress/woocommerce' })[
        a.platform
      ] ?? 'ecommerce-development',
    caseStudy: () => 'pipe-patch-pro-product-website',
  },
  systems: {
    goal: 'Automation or a business system',
    intro: 'Connecting your tools can save hours every week. What should it do?',
    steps: [
      {
        id: 'need',
        label: 'Needs',
        ask: 'Which of these is closest?',
        choices: [
          choice('Capture and follow up leads', 'lead', 'leads', 'follow up', 'enquiries'),
          choice(
            'Take online bookings',
            'booking',
            'bookings',
            'appointment',
            'calendar',
            'schedule',
          ),
          choice('Connect my CRM or email', 'crm', 'email', 'hubspot', 'mailchimp', 'newsletter'),
          choice('A client portal', 'portal', 'client area', 'login', 'members'),
          choice('A reporting dashboard', 'dashboard', 'report', 'analytics', 'kpi'),
          choice(
            'Automate a workflow',
            'automate',
            'automation',
            'zapier',
            'n8n',
            'make',
            'workflow',
          ),
        ],
        open: true,
      },
      {
        id: 'tools',
        label: 'Current tools',
        ask: 'Which tools do you use today? For example HubSpot, Calendly or Google Sheets.',
        input: 'text',
        placeholder: 'Your tools',
        skip: 'Skip this',
      },
      timeline,
    ],
    price: (a) =>
      ({
        'Capture and follow up leads': 'lead-generation-systems',
        'Take online bookings': 'booking-systems',
        'Connect my CRM or email': 'crm-email-integrations',
        'A client portal': 'client-portals',
        'A reporting dashboard': 'analytics-dashboards',
      })[a.need] ?? 'workflow-automation',
    caseStudy: () => undefined,
  },
};

const menu: (Choice & { path?: string })[] = [
  { label: 'Plan a new website', path: 'website' },
  { label: 'Redesign my website', path: 'redesign' },
  { label: 'Build an online store', path: 'store' },
  { label: 'Automate or connect tools', path: 'systems' },
  { label: 'I have a question' },
];
const captureSteps = [
  { id: 'name', ask: 'Lovely. What is your name?', placeholder: 'Your name' },
  {
    id: 'email',
    ask: 'And the best email for Stephen to reply to?',
    placeholder: 'you@company.com',
  },
  {
    id: 'notes',
    ask: 'Anything else Stephen should know? Goals, pages, examples you like. Or skip.',
    placeholder: 'Optional notes',
    skip: 'Nothing else, send it',
  },
] as const;

const store = sessionStorage;
const KEY = 'os-chat-v2';
const norm = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9@.]+/g, ' ')
    .trim()} `;
const has = (text: string, words: string[]) => words.some((word) => text.includes(norm(word)));
const emailOk = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text.trim());

let knowledge: ChatKnowledge | undefined;
let state: State = { mode: 'menu', step: 0, answers: {}, capture: 0 };
let transcript: Entry[] = [];
let panel: HTMLElement | undefined;
let log: HTMLElement;
let chips: HTMLElement;
let form: HTMLFormElement;
let input: HTMLInputElement;
let queue = Promise.resolve();

const save = () => store.setItem(KEY, JSON.stringify({ state, transcript }));

function bubble(entry: Entry) {
  const row = document.createElement('div');
  row.className = `pc-row is-${entry.who}`;
  const box = document.createElement('div');
  box.className = 'pc-bubble';
  const text = document.createElement('p');
  text.textContent = entry.text;
  box.append(text);
  if (entry.list?.length) {
    const list = document.createElement('ul');
    for (const item of entry.list) {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    }
    box.append(list);
  }
  if (entry.links?.length) {
    const links = document.createElement('div');
    links.className = 'pc-links';
    for (const link of entry.links) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      if (/^https?:/.test(link.href) && !link.href.includes(location.host)) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      links.append(a);
    }
    box.append(links);
  }
  row.append(box);
  log.append(row);
  log.scrollTop = log.scrollHeight;
}

/** Shows a bot message after a short typing pause, keeping messages in order. */
function say(text: string, extra: Omit<Entry, 'who' | 'text'> = {}) {
  const entry: Entry = { who: 'bot', text, ...extra };
  transcript.push(entry);
  save();
  queue = queue.then(
    () =>
      new Promise<void>((done) => {
        const typing = document.createElement('div');
        typing.className = 'pc-row is-bot';
        typing.innerHTML = '<div class="pc-typing" aria-label="Typing"><i></i><i></i><i></i></div>';
        log.append(typing);
        log.scrollTop = log.scrollHeight;
        const wait = matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 0
          : Math.min(900, 350 + text.length * 6);
        setTimeout(() => {
          typing.remove();
          bubble(entry);
          done();
        }, wait);
      }),
  );
  return queue;
}

function me(text: string) {
  const entry: Entry = { who: 'me', text };
  transcript.push(entry);
  save();
  bubble(entry);
}

function offer(
  options: { label: string; run: () => void }[],
  inputMode?: { placeholder: string; type?: string },
) {
  queue.then(() => {
    chips.replaceChildren();
    for (const option of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option.label;
      button.addEventListener('click', () => {
        chips.replaceChildren();
        me(option.label);
        option.run();
      });
      chips.append(button);
    }
    input.placeholder = inputMode?.placeholder ?? 'Type a message…';
    input.type = inputMode?.type ?? 'text';
    input.inputMode = inputMode?.type === 'email' ? 'email' : 'text';
    log.scrollTop = log.scrollHeight;
  });
}

// ───────── Conversation ─────────

function showMenu(again = false) {
  state = { mode: 'menu', step: 0, answers: {}, capture: 0 };
  save();
  if (again) say('What would you like to do next?');
  offer(
    menu.map((item) => ({
      label: item.label,
      run: () => (item.path ? startPath(item.path) : showFaq()),
    })),
  );
}

function startPath(key: string) {
  state = { mode: 'flow', path: key, step: 0, answers: {}, capture: 0 };
  save();
  say(paths[key].intro);
  ask();
}

function ask() {
  const path = paths[state.path!];
  const step = path.steps[state.step];
  if (!step) return summary();
  say(step.ask);
  const options = (step.choices ?? []).map((item) => ({
    label: item.label,
    run: () => answerStep(item.label),
  }));
  if (step.skip) options.push({ label: step.skip, run: () => answerStep('', true) });
  offer(
    options,
    step.placeholder
      ? { placeholder: step.placeholder }
      : { placeholder: 'Pick one or type your answer…' },
  );
}

function answerStep(value: string, skipped = false) {
  const step = paths[state.path!].steps[state.step];
  state.answers[step.id] = skipped ? 'Not given' : value;
  state.step += 1;
  save();
  ask();
}

function summary() {
  const path = paths[state.path!];
  const answers = state.answers;
  const price = knowledge?.prices[path.price(answers)];
  const study = path.caseStudy(answers);
  const caseInfo = study ? knowledge?.cases[study] : undefined;
  const list = path.steps
    .map((step) =>
      answers[step.id] && answers[step.id] !== 'Not given'
        ? `${step.label}: ${answers[step.id]}`
        : '',
    )
    .filter(Boolean);
  say('Here is your project so far:', { list: [`Goal: ${path.goal}`, ...list] });
  if (price) {
    const links: ChatLink[] = [{ label: price.label, href: price.href }];
    if (caseInfo) links.push({ label: `Similar project: ${caseInfo.client}`, href: caseInfo.href });
    links.push(...(path.extra?.(answers) ?? []));
    say(
      `${price.label} starts from ${price.from}. That covers: ${price.includes}. Your written proposal confirms the exact price before any work starts.`,
      { links },
    );
  }
  state.mode = 'offer';
  save();
  say(
    'Would you like a free written proposal with a fixed price? Stephen reviews every brief himself.',
  );
  offerProposal();
}

function offerProposal() {
  offer([
    { label: 'Yes, send me a proposal', run: () => startCapture() },
    {
      label: 'Book a free call instead',
      run: () => {
        say('Pick a time that suits you. The call is free and there is no obligation.', {
          links: [{ label: 'Choose a time', href: knowledge?.booking ?? '/contact/' }],
        });
        showMenu(true);
      },
    },
    {
      label: 'Not right now',
      run: () => {
        say('No problem. Your answers stay here while you browse, so you can pick up later.', {
          links: [
            { label: 'Case studies', href: '/case-studies/' },
            { label: 'All prices', href: '/pricing/' },
          ],
        });
        showMenu(true);
      },
    },
  ]);
}

function startCapture(forward?: string) {
  state.mode = forward ? 'forward' : 'capture';
  state.forward = forward;
  state.capture = 0;
  save();
  askCapture();
}

function askCapture() {
  const step = captureSteps[state.capture];
  if (!step) return send();
  if (step.id === 'notes' && state.mode === 'forward') {
    state.capture += 1;
    return askCapture();
  }
  say(step.ask);
  const options =
    'skip' in step
      ? [
          {
            label: step.skip,
            run: () => {
              state.notes = '';
              state.capture += 1;
              save();
              askCapture();
            },
          },
        ]
      : [];
  offer(options, { placeholder: step.placeholder, type: step.id === 'email' ? 'email' : 'text' });
}

function captureText(text: string) {
  const step = captureSteps[state.capture];
  if (step.id === 'name') state.name = text.slice(0, 80);
  if (step.id === 'email') {
    if (!emailOk(text)) {
      say('That email does not look quite right. Could you check it?');
      return askCaptureInput();
    }
    state.email = text.trim();
  }
  if (step.id === 'notes') state.notes = text;
  state.capture += 1;
  save();
  askCapture();
}

const askCaptureInput = () => offer([], { placeholder: 'you@company.com', type: 'email' });

async function send() {
  const path = state.path ? paths[state.path] : undefined;
  const data = new FormData();
  data.append('_subject', `Chat brief: ${path?.goal ?? 'Question'} from ${state.name}`);
  data.append('name', state.name ?? '');
  data.append('email', state.email ?? '');
  data.append('source', 'Website chat');
  data.append('page', location.href);
  if (path) {
    data.append('goal', path.goal);
    for (const step of path.steps) data.append(step.label, state.answers[step.id] ?? 'Not given');
    data.append('starting price shown', knowledge?.prices[path.price(state.answers)]?.from ?? '');
  }
  if (state.forward) data.append('question', state.forward);
  // The Formspree form requires name, email, message and service on every submission.
  data.append('service', path?.goal ?? 'Question');
  data.append('message', state.notes || 'No extra notes. See the chat answers above.');
  data.append('_gotcha', '');
  await say(state.forward ? 'Sending your message to Stephen…' : 'Sending your brief to Stephen…');
  try {
    const response = await fetch(knowledge!.endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(String(response.status));
    state.mode = 'done';
    save();
    say(
      `Thank you, ${state.name}. It is with Stephen now, and he will reply to ${state.email} personally.`,
      {
        links: [
          { label: 'Read the case studies', href: '/case-studies/' },
          { label: 'How a project runs', href: '/how-i-work/' },
        ],
      },
    );
    offer([{ label: 'Start a new chat', run: () => restart() }]);
  } catch {
    say(
      `Sorry, that did not send. Please try again, or email ${knowledge?.email ?? 'Stephen'} directly.`,
      { links: [{ label: 'Email Stephen', href: `mailto:${knowledge?.email ?? ''}` }] },
    );
    offer([
      { label: 'Try again', run: () => send() },
      { label: 'Start over', run: () => restart() },
    ]);
  }
}

function showFaq() {
  state = { mode: 'faq', step: 0, answers: {}, capture: 0 };
  save();
  say('Ask me anything, or pick a topic:');
  faqChips();
}

function faqChips() {
  const faqs = knowledge?.faqs.filter((faq) => faq.chip) ?? [];
  offer([
    ...faqs.map((faq) => ({
      label: faq.chip!,
      run: () => {
        say(faq.text, { links: faq.links });
        afterAnswer();
      },
    })),
    { label: 'Talk to Stephen', run: () => talk() },
    { label: 'Back to start', run: () => showMenu(true) },
  ]);
}

function afterAnswer() {
  offer([
    {
      label: 'Ask something else',
      run: () => (say('Sure, go ahead. Type your question or pick a topic.'), faqChips()),
    },
    { label: 'Start a project brief', run: () => showMenu(true) },
    { label: 'Talk to Stephen', run: () => talk() },
  ]);
}

function talk() {
  say(
    'Happy to connect you. You can book a free video call, or send your question and Stephen will reply by email.',
    {
      links: [{ label: 'Book a free call', href: knowledge?.booking ?? '/contact/' }],
    },
  );
  offer([
    { label: 'Send Stephen a message', run: () => askForward() },
    { label: 'Back to start', run: () => showMenu(true) },
  ]);
}

function askForward() {
  state.mode = 'forward';
  state.capture = -1;
  save();
  say('Sure. What would you like to ask him?');
  offer([], { placeholder: 'Your question' });
}

/** Free text typed at any point. */
function handleText(raw: string) {
  const text = raw.trim();
  if (!text) return;
  me(text);
  chips.replaceChildren();
  const n = norm(text);

  if (state.mode === 'forward' && state.capture === -1) return startCapture(text);
  if (state.mode === 'capture' || state.mode === 'forward') return captureText(text);

  if (state.mode === 'flow') {
    const step = paths[state.path!].steps[state.step];
    if (step.input) {
      if (step.input === 'url' && !/[a-z0-9-]+\.[a-z]{2,}/i.test(text)) {
        say(
          'That does not look like a web address. Try something like yourbusiness.com, or skip this.',
        );
        return ask2(step);
      }
      return answerStep(text);
    }
    const found = step.choices?.find((item) => has(n, [item.label, ...(item.keys ?? [])]));
    if (found) return answerStep(found.label);
    if (step.open) return answerStep(text);
    const faq = matchFaq(n);
    if (faq) {
      say(faq.text, { links: faq.links });
      say('Back to your project:');
      return ask();
    }
    say('Sorry, I did not catch that. Please pick one of the options, or type it differently.');
    return ask2(step);
  }

  if (state.mode === 'offer') {
    if (has(n, ['yes', 'sure', 'ok', 'okay', 'please', 'proposal', 'send'])) return startCapture();
    if (has(n, ['call', 'meeting', 'talk'])) return talk();
    if (has(n, ['no', 'not now', 'later'])) return showMenu(true);
  }
  reply(n, text);
}

function ask2(step: Step) {
  const options = (step.choices ?? []).map((item) => ({
    label: item.label,
    run: () => answerStep(item.label),
  }));
  if (step.skip) options.push({ label: step.skip, run: () => answerStep('', true) });
  offer(options, step.placeholder ? { placeholder: step.placeholder } : undefined);
}

function matchFaq(n: string) {
  let best;
  let score = 0;
  for (const faq of knowledge?.faqs ?? []) {
    const s = faq.keywords.reduce(
      (sum, word) => sum + (n.includes(norm(word)) ? word.length : 0),
      0,
    );
    if (s > score) {
      score = s;
      best = faq;
    }
  }
  return best && { ...best, score };
}

const priceWords = ['price', 'cost', 'how much', 'budget', 'quote', 'charge', 'rate'];
const serviceWords: [string, string[]][] = [
  ['platforms/shopify', ['shopify']],
  ['platforms/wordpress/woocommerce', ['woocommerce', 'woo']],
  ['ecommerce-development', ['online store', 'ecommerce', 'e commerce', 'shop']],
  ['website-redesign', ['redesign', 'revamp', 'refresh', 'existing website', 'my website']],
  ['platforms/wix', ['wix']],
  ['platforms/wordpress', ['wordpress']],
  ['landing-page-design', ['landing page']],
  ['booking-systems', ['booking']],
  ['workflow-automation', ['automation', 'automate']],
  ['website-maintenance', ['maintenance', 'care plan']],
  ['business-website-development', ['website', 'site']],
];

function reply(n: string, text: string) {
  if (
    has(n, ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'hiya']) &&
    n.length < 24
  ) {
    say('Hello! I can help you plan a project, give you a starting price, or answer a question.');
    return showMenu();
  }
  if (has(n, ['thank', 'thanks', 'cheers', 'great', 'perfect']) && n.length < 30) {
    say('You are welcome! Anything else I can help with?');
    return showMenu();
  }
  if (
    has(n, [
      'human',
      'real person',
      'talk to',
      'speak to',
      'call you',
      'phone',
      'whatsapp',
      'contact',
    ])
  )
    return talk();

  if (has(n, priceWords)) {
    const service = serviceWords.find(([, words]) => has(n, words));
    const price = service && knowledge?.prices[service[0]];
    if (price) {
      say(
        `${price.label} starts from ${price.from}: ${price.includes}. The final price is fixed in a written proposal.`,
        {
          links: [
            { label: price.label, href: price.href },
            { label: 'All prices', href: '/pricing/' },
          ],
        },
      );
      return offer([
        { label: 'Get a fixed-price proposal', run: () => showMenu(true) },
        { label: 'Ask something else', run: () => showFaq() },
      ]);
    }
  }
  // Questions ("what is…", "who…", "how does…") get an answer before any project path starts.
  const informational =
    /^ (what|whats|who|whos|why|how|which|where|when|is|are|does|tell me|explain) /.test(n);
  if (informational && answerQuestion(n, text)) return;
  if (has(n, ['redesign', 'revamp', 'refresh', 'outdated', 'old website', 'improve my website']))
    return startPath('redesign');
  if (
    has(n, [
      'online store',
      'ecommerce',
      'e commerce',
      'sell online',
      'shop',
      'shopify',
      'woocommerce',
    ])
  )
    return startPath('store');
  if (
    has(n, [
      'automate',
      'automation',
      'crm',
      'booking',
      'portal',
      'dashboard',
      'integration',
      'zapier',
      'n8n',
    ])
  )
    return startPath('systems');
  if (
    has(n, [
      'new website',
      'need a website',
      'build a website',
      'website for',
      'a site for',
      'make a website',
      'create a website',
    ])
  )
    return startPath('website');

  if (answerQuestion(n, text)) return;
  say(
    'I do not have a ready answer for that one, but Stephen does. Shall I pass your question to him?',
  );
  offer([
    { label: 'Yes, send it to Stephen', run: () => startCapture(text) },
    { label: 'Plan a project instead', run: () => showMenu(true) },
    { label: 'See common questions', run: () => showFaq() },
  ]);
}

// ───────── Site search ─────────
// Used when no prepared answer fits: finds the pages, articles and FAQ answers that best match the
// question's words, giving titles the most weight.
const stop = new Set(
  'a about all am an and any are as at be been but by can could did do does for from get got have how i if in into is it its just like me my need no not of on or our please should so some tell than that the their them then there these they this to us want was we what when where which who why will with would you your handle offer provide make build create help work use also really much many more kind sort type thing things ok okay site sites website websites page pages'.split(
    ' ',
  ),
);
const stem = (word: string) =>
  word.length > 5 && /(ing|ed)$/.test(word)
    ? word.replace(/(ing|ed)$/, '')
    : word.length > 3 && /[^s]s$/.test(word)
      ? word.slice(0, -1)
      : word;
const words = (text: string) =>
  norm(text)
    .trim()
    .split(' ')
    .filter((word) => word.length > 1 && !stop.has(word))
    .map(stem);

// Two words match when they share a stem, or the same first five letters (migrate, migration).
const same = (a: string, b: string) =>
  a === b || (a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5));
let indexed: { doc: ChatDoc; title: string[]; body: string[] }[] | undefined;

function search(question: string) {
  const terms = [...new Set(words(question))];
  if (!terms.length) return [];
  indexed ??= (knowledge?.docs ?? []).map((doc) => ({
    doc,
    title: words(doc.t),
    body: words(`${doc.d} ${doc.k ?? ''}`),
  }));
  const total = indexed.length || 1;
  // Rare words matter more: "portal" says more about the question than "website".
  const weight = terms.map((term) => {
    const df = indexed!.filter(
      (item) => item.title.some((w) => same(w, term)) || item.body.some((w) => same(w, term)),
    ).length;
    return Math.log((total + 1) / (df + 0.5));
  });
  const needed = weight.reduce((sum, w) => sum + w, 0);
  const scored: { doc: ChatDoc; score: number }[] = [];
  for (const item of indexed) {
    let score = 0;
    let covered = 0;
    terms.forEach((term, i) => {
      const inTitle = item.title.some((w) => same(w, term));
      const inBody = item.body.some((w) => same(w, term));
      if (inTitle || inBody) covered += weight[i];
      score += weight[i] * ((inTitle ? 3 : 0) + (inBody ? 1 : 0));
    });
    // Most of the meaning of the question has to be on the page.
    if (covered >= needed * 0.5 && score > 0)
      scored.push({ doc: item.doc, score: score + (item.doc.w ?? 0) });
  }
  scored.sort((a, b) => b.score - a.score);
  const seen = new Set<string>();
  return scored.filter(({ doc }) => !seen.has(doc.u) && seen.add(doc.u)).slice(0, 3);
}

/** Prepared answers win when the match is strong; otherwise the site search answers. */
function answerQuestion(n: string, text: string) {
  const faq = matchFaq(n);
  const found = search(text);
  if (faq && (faq.score >= 8 || !found.length)) {
    say(faq.text, { links: faq.links });
    afterAnswer();
    return true;
  }
  return answerFromSite(text, found);
}

function answerFromSite(question: string, found = search(question)) {
  if (!found.length) return false;
  const [best] = found;
  say(`Here is what I found on the site. ${best.doc.d}`, {
    links: found.map(({ doc }) => ({ label: doc.t, href: doc.u })),
  });
  afterAnswer();
  return true;
}

function restart() {
  store.removeItem(KEY);
  transcript = [];
  log.replaceChildren();
  chips.replaceChildren();
  greet();
}

function greet() {
  say(
    'Hi, I am Stephen’s project assistant. I can help you plan a website, show you a starting price, or answer a quick question.',
  );
  showMenu();
}

// ───────── Panel ─────────

function build(widget: HTMLElement) {
  panel = document.createElement('section');
  panel.className = 'pc';
  panel.id = 'project-chat';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Project assistant');
  panel.hidden = true;
  panel.innerHTML = `
    <header class="pc-head">
      <span class="pc-avatar" aria-hidden="true">OS<i></i></span>
      <div>
        <b>Project assistant</b>
        <small>Instant answers · personal replies</small>
      </div>
      <button type="button" class="pc-icon" data-pc-restart aria-label="Start over" title="Start over">
        <svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6M4 4v4.6h4.6"/></svg>
      </button>
      <button type="button" class="pc-icon" data-pc-close aria-label="Close chat" title="Close">
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </header>
    <div class="pc-log" role="log" aria-live="polite" aria-label="Conversation"></div>
    <div class="pc-chips" role="group" aria-label="Suggested replies"></div>
    <form class="pc-form">
      <label class="visually-hidden" for="pc-input">Your message</label>
      <input id="pc-input" autocomplete="off" maxlength="500" placeholder="Type a message…" />
      <button type="submit" aria-label="Send">
        <svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg>
      </button>
    </form>
    <p class="pc-note">Automated assistant. Your details are only used to reply. <a href="/privacy/">Privacy</a></p>`;
  widget.append(panel);
  log = panel.querySelector('.pc-log')!;
  chips = panel.querySelector('.pc-chips')!;
  form = panel.querySelector('form')!;
  input = form.querySelector('input')!;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = '';
    handleText(value);
  });
  panel.querySelector('[data-pc-close]')!.addEventListener('click', () => close());
  panel.querySelector('[data-pc-restart]')!.addEventListener('click', () => restart());
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

function close() {
  if (!panel) return;
  panel.hidden = true;
  document.documentElement.classList.remove('pc-open');
  const launcher = document.querySelector<HTMLButtonElement>('[data-chat-launch]');
  launcher?.setAttribute('aria-expanded', 'false');
  launcher?.focus();
}

function restore() {
  const saved = store.getItem(KEY);
  if (!saved) return greet();
  try {
    const parsed = JSON.parse(saved) as { state: State; transcript: Entry[] };
    state = parsed.state;
    transcript = parsed.transcript;
    for (const entry of transcript) bubble(entry);
    // Show the right replies for where the visitor left off.
    if (state.mode === 'flow') {
      const step = paths[state.path!]?.steps[state.step];
      return step ? ask2(step) : summary();
    }
    if (state.mode === 'offer') return offerProposal();
    if (state.mode === 'capture' || state.mode === 'forward')
      return state.capture === -1
        ? offer([], { placeholder: 'Your question' })
        : askCaptureInputFor();
    if (state.mode === 'faq') return faqChips();
    if (state.mode === 'done') return offer([{ label: 'Start a new chat', run: () => restart() }]);
    return showMenu();
  } catch {
    restart();
  }
}

function askCaptureInputFor() {
  const step = captureSteps[state.capture];
  if (!step) return send();
  offer(
    'skip' in step
      ? [
          {
            label: step.skip,
            run: () => ((state.notes = ''), (state.capture += 1), save(), askCapture()),
          },
        ]
      : [],
    { placeholder: step.placeholder, type: step.id === 'email' ? 'email' : 'text' },
  );
}

export async function openProjectChat() {
  if (panel && !panel.hidden) return close();
  const widget = document.querySelector<HTMLElement>('[data-project-chat]');
  if (!widget) return;
  if (!knowledge) {
    // The stylesheet is added here, not imported, so the main site script stays small.
    const styles = new Promise((ready) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = chatCss;
      link.onload = link.onerror = ready;
      document.head.append(link);
    });
    const [data] = await Promise.all([
      fetch('/chat.json').then((response) => response.json()),
      styles,
    ]);
    knowledge = data as ChatKnowledge;
  }
  if (!panel) {
    build(widget);
    restore();
  }
  panel!.hidden = false;
  document.documentElement.classList.add('pc-open');
  document.querySelector('[data-chat-launch]')?.setAttribute('aria-expanded', 'true');
  input.focus({ preventScroll: true });
}
