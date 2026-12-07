import { chatKnowledge } from '../data/chat';

// Prices, case studies and answers for the project chat, fetched when a visitor opens it.
export async function GET() {
  return new Response(JSON.stringify(await chatKnowledge()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
