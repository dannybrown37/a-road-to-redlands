// The editor may save a cleared field as "" or null. Without this, one empty field fails the whole build.
export function cleanText(value: unknown): unknown {
  if (value === null) return undefined;
  if (typeof value === 'number') return String(value);
  return typeof value === 'string' ? value.trim() || undefined : value;
}

export function webAddress(value: unknown): string | undefined {
  const text = cleanText(value);
  if (typeof text !== 'string' || !/^(https?:\/\/)?[^\s/@:]+\.[^\s/@:]+(\/\S*)?$/i.test(text)) return undefined;
  const address = /^https?:/i.test(text) ? text : `https://${text}`;
  return URL.canParse(address) ? address : undefined;
}

export function paragraphs(value: unknown): string[] {
  const text = cleanText(value);
  if (typeof text !== 'string') return [];
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}
