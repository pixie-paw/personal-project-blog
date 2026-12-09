import { getCollection } from 'astro:content';

export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export async function getEntries() {
  const entries = await getCollection('log');
  return entries.sort((a, b) => a.data.week - b.data.week || a.id.localeCompare(b.id));
}

export const pad = (n: number) => String(n).padStart(2, '0');
