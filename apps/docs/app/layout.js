import './globals.css';

const DOCS_CANONICAL = 'https://docs.mosque.api';

export const metadata = {
  metadataBase: new URL(DOCS_CANONICAL),
  title: {
    default: 'API Documentation | Mosque.API — Mosque Database & Prayer Times API',
    template: '%s | Mosque.API Docs',
  },
  description: 'Complete API documentation for Mosque.API: mosque database, Islamic prayer times API, mosque finder API. RESTful endpoints for prayer times, locations, events, capacity, and more. Get started, try it, examples in cURL and JavaScript.',
  keywords: ['Mosque API documentation', 'mosque database API', 'Islamic prayer times API docs', 'mosque finder API', 'REST API mosque', 'API reference mosque'],
  openGraph: {
    title: 'API Documentation | Mosque.API',
    description: 'Complete API documentation for mosque data integration. RESTful endpoints for prayer times, locations, events.',
    url: DOCS_CANONICAL,
    type: 'website',
    siteName: 'Mosque.API Docs',
  },
  twitter: { card: 'summary_large_image', title: 'API Documentation | Mosque.API' },
  robots: { index: true, follow: true },
  alternates: { canonical: DOCS_CANONICAL },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={DOCS_CANONICAL} />
        <meta name="robots" content="index, follow, max-snippet:-1" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <nav aria-label="Documentation">
          <a href="https://mosque.api" style={{ fontWeight: 600 }}>Mosque.API</a>
          <a href="/docs">Docs</a>
          <a href="/docs/getting-started">Getting Started</a>
          <a href="/docs/try-it">Try it</a>
          <a href="/docs/reference">API Reference</a>
          <a href="/docs/authentication">Authentication</a>
          <a href="/docs/errors">Errors</a>
          <a href="/docs/pagination">Pagination</a>
          <a href="/docs/examples">Examples</a>
          <a href="https://mosque.api/resources">Resources</a>
          <a href="https://mosque.api/use-cases">Use Cases</a>
        </nav>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
