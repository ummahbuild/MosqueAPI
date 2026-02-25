export const metadata = {
  title: 'Getting Started',
  description: 'Get started with Mosque.API: API key, base URL, first request.',
  openGraph: { url: 'https://mosque.api/docs/getting-started' },
};

export default function DocsGettingStartedPage() {
  return (
    <main className="site-main">
      <h1>Getting started</h1>
      <p className="lead">Get an API key at mosque.api. Base URL: <code>https://api.mosque.api</code></p>
      <p>Use <code>Authorization: Bearer YOUR_API_KEY</code> for write operations. Full guide in the docs app (run <code>npm run dev:docs</code>).</p>
      <p><a href="/docs">← Docs</a> · <a href="/docs/reference">Reference</a></p>
    </main>
  );
}
