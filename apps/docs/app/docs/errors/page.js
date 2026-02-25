export const metadata = {
  title: 'Errors',
  description: 'Error format, status codes, and handling for Mosque.API.',
};

export default function ErrorsPage() {
  return (
    <article>
      <h1>Errors</h1>
      <p>The API returns standard HTTP status codes and a JSON body for errors when the client sends <code>Accept: application/json</code> (or no Accept).</p>

      <h2>Response shape</h2>
      <pre>{`{
  "error": {
    "code": "validation_error",
    "message": "Invalid request body.",
    "details": [{ "field": "name", "reason": "required" }]
  }
}`}</pre>

      <h2>Status codes</h2>
      <ul>
        <li><strong>200</strong> — Success (GET, PUT, PATCH)</li>
        <li><strong>201</strong> — Created (POST)</li>
        <li><strong>204</strong> — No content (DELETE)</li>
        <li><strong>400</strong> — Bad request (validation, malformed body)</li>
        <li><strong>401</strong> — Unauthorized (missing or invalid API key)</li>
        <li><strong>403</strong> — Forbidden (insufficient scope or resource access)</li>
        <li><strong>404</strong> — Not found (mosque, imam, or resource not found)</li>
        <li><strong>409</strong> — Conflict (e.g. duplicate mosque)</li>
        <li><strong>429</strong> — Too many requests (rate limit)</li>
        <li><strong>500</strong> — Server error</li>
      </ul>

      <h2>Error codes</h2>
      <p>Typical <code>error.code</code> values: <code>validation_error</code> (missing/invalid fields), <code>bad_request</code> (e.g. invalid JSON body), <code>not_found</code>, <code>unauthorized</code>, <code>forbidden</code>, <code>rate_limited</code>, <code>internal_error</code>.</p>

      <h2>Example: validation_error</h2>
      <p>POST <code>/api/mosques</code> with missing required fields returns 400:</p>
      <pre>{`{
  "error": {
    "code": "validation_error",
    "message": "Invalid request body",
    "details": [
      { "field": "address", "reason": "required" },
      { "field": "city", "reason": "required" },
      { "field": "country", "reason": "required" }
    ]
  }
}`}</pre>
      <p>Required for create: <code>name</code>, <code>address</code>, <code>city</code>, <code>country</code>.</p>
      <p><a href="/docs/authentication">Authentication</a> · <a href="/docs/getting-started">Getting started</a></p>
    </article>
  );
}
