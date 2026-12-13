// Rules for what must never appear in public copy on this site.
// Internal system and colleague names are blocked by truncated SHA-256 hashes of
// lower-case tokens. The hashes are not committed: a hash of a short word is easy
// to reverse with a word list, so they come from the PUBLIC_COPY_BLOCKED
// environment variable (comma-separated), set from a repository secret in CI.
import { createHash } from 'node:crypto';

export const hashToken = (t) => createHash('sha256').update(t).digest('hex').slice(0, 16);

export const BLOCKED = new Set(
  (process.env.PUBLIC_COPY_BLOCKED ?? '').split(/[\s,]+/).filter(Boolean),
);

const PATTERNS = [
  // Ticket or incident keys: ABC-123, ABC 123 (case-sensitive on purpose).
  { name: 'ticket key', re: /\b[A-Z]{2,10}[- ]\d{2,}\b/g },
  // Money in any common form.
  { name: 'money', re: /\$\s*\.?\d/g },
  { name: 'money', re: /&#0*36;/g },
  { name: 'money', re: /\b(?:USD|dollars?)\b/gi },
];

/** Returns every blocked match in text. extra adds hashes (used by tests). */
export function findHits(text, extra = new Set()) {
  const hits = [];
  for (const { name, re } of PATTERNS) {
    for (const m of text.matchAll(re)) hits.push(`${name}: ${m[0]}`);
  }
  const blocked = extra.size ? new Set([...BLOCKED, ...extra]) : BLOCKED;
  const tokens = text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  tokens.forEach((t, i) => {
    const forms = [t, t.replace(/s$/, '')];
    if (i + 1 < tokens.length) {
      const pair = t + tokens[i + 1];
      forms.push(pair, pair.replace(/s$/, ''));
    }
    if (forms.some((f) => blocked.has(hashToken(f)))) hits.push(`blocked term: ${t}`);
  });
  return hits;
}
