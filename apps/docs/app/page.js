export const metadata = {
  title: 'API Documentation | Mosque Database Integration Guide',
  description: 'Complete API documentation for mosque data integration. RESTful endpoints for prayer times, locations, events, and more.',
};

export default function DocsHomePage() {
  return (
    <article>
      <h1>Mosque.API Documentation</h1>
      <p>Build Islamic apps with reliable mosque data. RESTful API for prayer times, mosque directory, capacity, events, and more.</p>
      <section>
        <h2>Quick links</h2>
        <ul>
          <li><a href="/docs/getting-started">Getting Started</a> — API keys, first request, authentication</li>
          <li><a href="/docs/try-it">Try it</a> — Send live requests from the browser</li>
          <li><a href="/docs/reference">API Reference</a> — Full endpoint and schema reference (OpenAPI)</li>
          <li><a href="https://mosque.api/resources">Resources</a> — Integration guides, data model, pillar content</li>
          <li><a href="https://mosque.api/use-cases">Use Cases</a> — Prayer apps, mosque finders, donations</li>
        </ul>
      </section>
      <section>
        <h2>Base URL</h2>
        <p><code>https://api.mosque.api</code></p>
      </section>
      <section>
        <h2>Authentication</h2>
        <p>Public read endpoints do not require authentication. Create and update operations use Bearer tokens or API keys. See <a href="/docs/getting-started">Getting Started</a>.</p>
      </section>
    </article>
  );
}
