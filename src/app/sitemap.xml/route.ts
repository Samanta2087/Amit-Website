import type { MetadataRoute } from 'next';

export function GET(): Response {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002';
  
  const routes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
  ];

  const content = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `
    <url>
      <loc>${route.url}</loc>
      <lastModified>${route.lastModified?.toISOString()}</lastModified>
      <changeFrequency>${route.changeFrequency}</changeFrequency>
      <priority>${route.priority}</priority>
    </url>
  `
    )
    .join('')}
</urlset>
`;

  return new Response(content.trim(), {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
