import type { MetadataRoute } from 'next';

export function GET(): Response {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002';
  
  const content = `
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`.trim();

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
