export type Quote = {
  text: string;
  author: string;
  id?: string;
};

import { LOCAL_QUOTES } from '@/assets/quotes';

export const STORAGE_KEY_LAST_QUOTE = 'lastQuote';

export async function getRandomQuoteFromApi(): Promise<Quote> {
  const res = await fetch('https://api.quotable.io/random');
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  const data = await res.json();
  // Quotable format: { content, author, _id }
  return {
    text: data.content,
    author: data.author ?? 'Unknown',
    id: data._id,
  } as Quote;
}

export function getRandomLocalQuote(): Quote {
  const idx = Math.floor(Math.random() * LOCAL_QUOTES.length);
  const q = LOCAL_QUOTES[idx];
  return { text: q.text, author: q.author };
}
