import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 静态 sitemap：不依赖任何插件，构建时直接吐一个 sitemap.xml
export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://example.com')).origin;
  const styles = (await getCollection('styles')).sort((a, b) => a.data.order - b.data.order);

  const urls: { loc: string; priority: string }[] = [
    { loc: '/', priority: '1.0' },
    { loc: '/styles/', priority: '0.9' },
    ...styles.map((s) => ({ loc: `/styles/${s.id}/`, priority: '0.8' })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${new URL(u.loc, origin).href}</loc>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
