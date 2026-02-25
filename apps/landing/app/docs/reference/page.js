export const metadata = {
  title: 'API Reference',
  description: 'Full API reference for Mosque.API.',
  openGraph: { url: 'https://mosque.api/docs/reference' },
};

export default function DocsReferencePage() {
  return (
    <main className="site-main">
      <h1>API reference</h1>
      <p className="lead">Interactive OpenAPI reference is in the docs app.</p>
      <p>Run <code>npm run dev:docs</code> and open localhost:3002/docs/reference. Production: mosque.api/docs/reference</p>
      <p><a href="/docs">← Docs</a> · <a href="/docs/getting-started">Getting started</a></p>
    </main>
  );
}
