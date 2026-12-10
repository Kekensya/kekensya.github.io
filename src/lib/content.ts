import { getCollection } from 'astro:content';

// Drafts show up while you run `npm run dev`, never on the live site.
const showDrafts = import.meta.env.DEV;

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => showDrafts || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export const categoryLabel = { writeup: 'Writeup', notes: 'Notes' } as const;
