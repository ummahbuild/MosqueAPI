import TryIt from '../../components/TryIt';

export const metadata = {
  title: 'Getting Started',
  description: 'Get started with Mosque.API: API keys, base URL, first request, and Try it.',
};

export default function GettingStartedPage() {
  return (
    <article>
      <h1>Getting Started</h1>
      <p>Use the API with a few steps: base URL, optional API key, and your first request.</p>

      <h2>Base URL</h2>
      <p><code>https://api.mosque.api</code> (production) or <code>http://localhost:3001</code> (local).</p>

      <h2>API key (optional for read)</h2>
      <p>Sign up at <a href="https://mosque.api">mosque.api</a> for an API key. List and read endpoints work without auth; create/update/delete require <code>Authorization: Bearer YOUR_API_KEY</code> or <code>X-API-Key: YOUR_API_KEY</code>.</p>

      <h2>Try a request</h2>
      <p>Use the tool below to call <code>GET /api/mosques</code>. Point the base URL to your running API (e.g. localhost:3001) if needed.</p>
      <TryIt defaultMethod="GET" defaultPath="/api/mosques" />

      <h2>First request (cURL)</h2>
      <pre>{`# List mosques (no auth)
curl "https://api.mosque.api/api/mosques?page=1&perPage=10"

# Create mosque (with auth)
curl -X POST "https://api.mosque.api/api/mosques" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"name":"My Mosque","address":"1 High St","city":"London","country":"GB"}'`}</pre>
      <p>Required fields for create: <code>name</code>, <code>address</code>, <code>city</code>, <code>country</code>. See <a href="/docs/examples">Examples</a> for more.</p>

      <h2>Next steps</h2>
      <ul>
        <li><a href="/docs/try-it">Try it</a> — Run any endpoint interactively</li>
        <li><a href="/docs/reference">API Reference</a> — Full OpenAPI reference</li>
        <li><a href="/docs/authentication">Authentication</a> — API keys and scopes</li>
        <li><a href="/docs/errors">Errors</a> — Error format and codes</li>
        <li><a href="/docs/pagination">Pagination</a> — List pagination and sorting</li>
      </ul>
    </article>
  );
}
