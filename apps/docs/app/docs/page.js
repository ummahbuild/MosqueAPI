import Link from 'next/link';

export const metadata = {
  title: 'API Documentation',
  description: 'Complete API documentation for Mosque.API.',
};

export default function DocsIndex() {
  return (
    <article>
      <h1>Documentation</h1>
      <p>Guides and reference for the Mosque.API.</p>
      <ul>
        <li><Link href="/docs/getting-started">Getting Started</Link> — Base URL, API key, first request</li>
        <li><Link href="/docs/try-it">Try it</Link> — Send live requests from the browser</li>
        <li><Link href="/docs/reference">API Reference</Link> — Full OpenAPI/Swagger reference</li>
        <li><Link href="/docs/authentication">Authentication</Link> — API keys and Bearer tokens</li>
        <li><Link href="/docs/errors">Errors</Link> — Error format and status codes</li>
        <li><Link href="/docs/pagination">Pagination</Link> — List pagination and meta</li>
        <li><Link href="/docs/examples">Examples</Link> — cURL, JavaScript, Python</li>
      </ul>
    </article>
  );
}
