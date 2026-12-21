import { getCollection, type CollectionEntry } from 'astro:content';

/** All published notes, newest first. Drafts show only in `npm run dev`. */
export async function getNotes() {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** A note inside another note's folder (mini-muse/routing) is a subpage of it. */
export const isSubpage = (note: CollectionEntry<'notes'>) => note.id.includes('/');

/** Published notes for lists: subpages are reached from their parent instead. */
export async function getTopNotes() {
  return (await getNotes()).filter((n) => !isSubpage(n));
}

/** The subpages of a note, in reading order. */
export async function getSubpages(parentId: string) {
  return (await getNotes())
    .filter((n) => n.id.startsWith(`${parentId}/`))
    .sort((a, b) => a.data.order - b.data.order);
}

/** Prefix an internal path with the site's base path. */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
