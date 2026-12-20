import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { localePath, stripLocaleFromBlogId } from '../data/i18n';

export async function GET(context) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: 'Miguel Ángel Mejía — Strategic Thinking & Technical Insights',
    description:
      'Bilingual (EN/ES) essays on hardware strategy, artificial intelligence, decision architecture, and engineering governance.',
    site: context.site,
    items: posts.map((post) => {
      const slug = stripLocaleFromBlogId(post.id);
      return {
        title: `[${post.data.lang.toUpperCase()}] ${post.data.title}`,
        description: post.data.description,
        pubDate: post.data.date,
        link: `${localePath(post.data.lang, `/blog/${slug}`)}/`,
        categories: [post.data.category, post.data.lang],
      };
    }),
    customData: '<language>en</language>',
  });
}
