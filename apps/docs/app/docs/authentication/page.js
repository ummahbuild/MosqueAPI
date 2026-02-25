export const metadata = {
  title: 'Authentication',
  description: 'API keys, Bearer tokens, and scopes for Mosque.API.',
};

export default function AuthenticationPage() {
  return (
    <article>
      <h1>Authentication</h1>
      <p>Read-only endpoints (list mosques, search, get by ID, prayer times, etc.) do not require authentication. Create, update, and delete operations require a valid API key or Bearer token.</p>

      <h2>API key</h2>
      <p>Get an API key from <a href="https://mosque.api">mosque.api</a>. Send it in one of two ways:</p>
      <ul>
        <li><strong>Header:</strong> <code>Authorization: Bearer YOUR_API_KEY</code></li>
        <li><strong>Header:</strong> <code>X-API-Key: YOUR_API_KEY</code></li>
      </ul>

      <h2>Example</h2>
      <pre>{`curl -X POST "https://api.mosque.api/api/mosques" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"name":"My Mosque","address":"1 High St","city":"London","country":"GB"}'`}</pre>

      <h2>Scopes (future)</h2>
      <p>Keys may be restricted by scope (e.g. <code>mosques:read</code>, <code>mosques:write</code>, <code>admin</code>). Unauthorized or missing scope returns <code>401</code> or <code>403</code>.</p>

      <h2>Rate limits</h2>
      <p>Rate limits may apply per API key. Check response headers (e.g. <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>) when implemented.</p>
      <p><a href="/docs/errors">Error responses</a> · <a href="/docs/getting-started">Getting started</a></p>
    </article>
  );
}
