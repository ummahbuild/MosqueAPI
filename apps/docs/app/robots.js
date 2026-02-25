export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: [] },
    sitemap: 'https://docs.mosque.api/sitemap.xml',
  };
}
