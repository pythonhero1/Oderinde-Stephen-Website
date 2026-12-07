import type { chatFallback, chatServices, chatTopics, ChatReply } from '../data/chat';

const normalize = (text: string) =>
  ` ${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()} `;

function bestMatch<T extends { keywords: string[] }>(question: string, entries: T[]) {
  let best: T | undefined;
  let bestScore = 0;
  for (const entry of entries) {
    const score = entry.keywords.reduce(
      (total, keyword) =>
        total + (question.includes(normalize(keyword)) ? 1 + keyword.split(' ').length : 0),
      0,
    );
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best;
}

const widget = document.querySelector<HTMLElement>('[data-project-chat]');

if (widget) {
  const knowledge: {
    chatTopics: typeof chatTopics;
    chatServices: typeof chatServices;
    chatFallback: typeof chatFallback;
  } = JSON.parse(widget.dataset.knowledge!);
  const dialog = widget.querySelector('dialog')!;
  const launcher = widget.querySelector<HTMLButtonElement>('[data-chat-launch]')!;
  const form = widget.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const input = form.querySelector('input')!;
  const log = widget.querySelector<HTMLElement>('[data-chat-log]')!;

  function answer(question: string): ChatReply {
    const normalized = normalize(question);
    const topic = bestMatch(normalized, knowledge.chatTopics);
    const service = bestMatch(normalized, knowledge.chatServices);
    if (service && topic === knowledge.chatTopics[0]) {
      return { text: service.pricedText, links: service.links };
    }
    return topic ?? service ?? knowledge.chatFallback;
  }

  function submitQuestion(value: string) {
    const question = value.trim();
    if (!question) return;
    const reply = answer(question);
    const message = document.createElement('p');
    message.className = 'chat-bubble chat-question';
    message.textContent = question;
    const response = document.createElement('div');
    response.className = 'chat-bubble';
    const text = document.createElement('p');
    text.textContent = reply.text;
    response.append(text);
    for (const link of reply.links) {
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.textContent = link.label;
      response.append(anchor);
    }
    input.value = '';
    log.append(message, response);
    response.scrollIntoView({ block: 'end' });
  }

  widget.querySelector('[data-chat-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => launcher.focus());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitQuestion(input.value);
  });
  for (const button of widget.querySelectorAll<HTMLButtonElement>('[data-chat-prompt]')) {
    button.addEventListener('click', () => submitQuestion(button.dataset.chatPrompt!));
  }
}

export function openProjectChat() {
  widget?.querySelector('dialog')?.showModal();
}
