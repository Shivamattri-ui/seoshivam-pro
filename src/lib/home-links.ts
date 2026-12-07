/**
 * Links the homepage sections share, kept in one place.
 *
 * GBP_URL: Shivam's Google Business Profile ("International SEO Consultant- Shivam Attri",
 * 5.0 from 7 reviews, Dec 2026). Until he sends the profile's share link this is a Google
 * search for the exact profile name, which opens the profile panel with the reviews.
 */
export const GBP_URL = 'https://www.google.com/search?q=International+SEO+Consultant-+Shivam+Attri';
export const GBP_RATING = '5.0';
export const GBP_REVIEWS = 7;

const SITE = 'https://seoshivam.pro';
/** Same prompt as the footer's "Ask AI about me" (answers checked by Shivam, Dec 2026). */
export const ABOUT_PROMPT = `Who is Shivam Attri of seoshivam.pro? Read ${SITE}/about and ${SITE}/work. What does he do, what results has he shown, and what kind of business is he a good fit for?`;

/** Prefill URLs, the same ones the footer uses. */
export const ENGINES = [
  { id: 'chatgpt', label: 'ChatGPT', icon: '/icons/chatgpt-icon.svg', url: 'https://chatgpt.com/?hints=search&q=' },
  { id: 'perplexity', label: 'Perplexity', icon: '/icons/perplexity-icon.svg', url: 'https://www.perplexity.ai/search?q=' },
  { id: 'google', label: 'Google AI Mode', icon: '/icons/google-icon.svg', url: 'https://www.google.com/search?udm=50&q=' },
  { id: 'claude', label: 'Claude', icon: '/icons/claude-icon.svg', url: 'https://claude.ai/new?q=' },
] as const;
