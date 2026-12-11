export const GROOM_NAME = 'Krevin';
export const BRIDE_NAME = 'Pragya';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;

/** Combine prefix + name. "Dear" adds nothing (the greeting already says Dear). */
export function buildDisplayName(prefix: string | null | undefined, name: string | null | undefined): string {
  const n = (name ?? '').trim();
  if (!n) return '';
  const p = (prefix ?? '').trim();
  if (!p || p === 'Dear') return n;
  if (p === 'Family') return `${n} and Family`;
  return `${p} ${n}`;
}
