import type { APIRoute } from 'astro';

const rutas = ['', 'privacidad'];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const hoy = new Date().toISOString().slice(0, 10);

  const urls = rutas
    .map((r) => {
      const loc = new URL(`${base}/${r}`.replace(/\/+$/, '/'), site).href;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${hoy}</lastmod>\n    <priority>${r === '' ? '1.0' : '0.4'}</priority>\n  </url>`;
    })
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
