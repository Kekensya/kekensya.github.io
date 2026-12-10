import rss from '@astrojs/rss';
import { getPosts } from '../lib/content';
import { site } from '../site';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} | Blog`,
    description: 'CTF writeups with solver scripts, and notes from the things I build.',
    site: context.site,
    items: posts
      .filter((p) => !p.data.draft)
      .map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: `/blog/${post.id}/`,
        categories: [post.data.category, ...post.data.tags],
      })),
  });
}
