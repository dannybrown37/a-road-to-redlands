import { getEntry, type CollectionEntry } from 'astro:content';

type PageName = 'book' | 'trivia' | 'about' | 'connections' | 'passage' | 'author';

// Not in the editor: the page design is built around these exact words.
export const TITLE_LINES = ['A Road to', 'Redlands'] as const;
export const TITLE: string = TITLE_LINES.join(' ');
export const AUTHOR = 'Obrey Brown';

export async function pageContent<N extends PageName>(name: N): Promise<CollectionEntry<N>['data']> {
  const entry = await getEntry(name, name);
  if (!entry) throw new Error(`Missing content file for "${name}" in src/content/pages/`);
  return (entry as CollectionEntry<N>).data;
}
