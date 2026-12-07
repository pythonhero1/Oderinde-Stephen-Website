import { chatKnowledge } from '../data/chat';

// Prices, case studies and answers for the project chat, fetched when a visitor opens it.
export function GET() {
  return new Response(JSON.stringify(chatKnowledge()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
