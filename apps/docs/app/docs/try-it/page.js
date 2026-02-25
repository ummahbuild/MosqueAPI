import TryIt from '../../components/TryIt';

export const metadata = {
  title: 'Try it',
  description: 'Send live requests to the Mosque.API from the browser.',
};

const examples = [
  { method: 'GET', path: '/api/mosques', body: '', label: 'List mosques' },
  { method: 'GET', path: '/api/mosques/search?q=london', body: '', label: 'Search' },
  { method: 'GET', path: '/api/mosques/nearby?lat=51.5&lng=-0.1', body: '', label: 'Nearby' },
  { method: 'GET', path: '/api/mosques/m1', body: '', label: 'Get mosque' },
  { method: 'GET', path: '/api/mosques/m1/prayer-times', body: '', label: 'Prayer times' },
  { method: 'POST', path: '/api/mosques', body: '{"name":"Test","address":"1 St","city":"London","country":"GB"}', label: 'Create mosque' },
];

export default function TryItPage() {
  return (
    <article>
      <h1>Try it</h1>
      <p>Send live requests to the API. Set the base URL in your environment (<code>NEXT_PUBLIC_API_URL</code>, default <code>http://localhost:3001</code>) or use a full URL in the path.</p>

      <TryIt defaultMethod="GET" defaultPath="/api/mosques" />

      <h2>Example requests</h2>
      <p>Click an example to copy path/body, then paste into the tool above and Send.</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {examples.map((ex, i) => (
          <li key={i} style={{ marginBottom: '0.5rem' }}>
            <code>{ex.method} {ex.path}</code>
            {ex.body && <span> — body: <code>{ex.body}</code></span>}
          </li>
        ))}
      </ul>
      <p><a href="/docs/reference">Full API Reference</a> (OpenAPI)</p>
    </article>
  );
}
