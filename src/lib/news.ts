import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'news'>;

// All articles, most recent first
export async function getNews(): Promise<NewsEntry[]> {
  const news = await getCollection('news');
  return news.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Dates in the articles have no time: read them as UTC so the day never shifts
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
