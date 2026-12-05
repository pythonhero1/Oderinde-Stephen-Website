// Turns Title Case data headings into the site's sentence-case style and splits off the closing
// phrase so it can carry the gradient accent. Brand names and acronyms keep their capitals.
const keep = new Set([
  'I',
  'Wix',
  'Studio',
  'Shopify',
  'Squarespace',
  'Framer',
  'Figma',
  'Elementor',
  'Divi',
  'Google',
  'Amazon',
  'Stripe',
  'Zapier',
  'Calendly',
  'Klaviyo',
  'Mailchimp',
  'Teachable',
  'Kajabi',
  'LearnDash',
  'London',
  'Europe',
  'English',
  'German',
]);
const isTitleWord = (word: string) => /^[A-Z][a-z’']*$/.test(word);

export function sentence(text: string) {
  let startOfSentence = true;
  return text
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token) || !token) return token;
      const result = startOfSentence
        ? token
        : token
            .split('-')
            .map((part) => {
              const bare = part.replace(/[^A-Za-z’']/g, '');
              return isTitleWord(bare) && !keep.has(bare) && !/^I[’']/.test(bare)
                ? part.toLowerCase()
                : part;
            })
            .join('-');
      startOfSentence = /[.?!:]$/.test(token);
      return result;
    })
    .join('');
}

/** Sentence-case `text` and return [lead, accent], with the last `words` words as the accent. */
export function accent(text: string, words = 3): [string, string] {
  const parts = sentence(text).trim().split(/\s+/);
  const count = Math.min(words, Math.max(1, parts.length - 2));
  return [parts.slice(0, -count).join(' '), parts.slice(-count).join(' ')];
}
