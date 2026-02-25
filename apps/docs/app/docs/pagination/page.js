export const metadata = {
  title: 'Pagination',
  description: 'List pagination, page size, and sorting for Mosque.API.',
};

export default function PaginationPage() {
  return (
    <article>
      <h1>Pagination</h1>
      <p>List endpoints (e.g. <code>GET /api/mosques</code>) return paginated results with a consistent shape.</p>

      <h2>Query parameters</h2>
      <ul>
        <li><code>page</code> — Page number (1-based). Default: <code>1</code></li>
        <li><code>perPage</code> — Items per page. Default: <code>20</code>, max typically <code>100</code></li>
      </ul>

      <h2>Response shape</h2>
      <pre>{`{
  "data": [ { "id": "...", "name": "...", ... } ],
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 42
  }
}`}</pre>

      <h2>Example</h2>
      <pre>{`GET /api/mosques?page=2&perPage=10`}</pre>
      <p>Returns the second page of 10 mosques and <code>meta.total</code> for the total count (when available).</p>
      <p><a href="/docs/try-it">Try it</a> · <a href="/docs/reference">API Reference</a></p>
    </article>
  );
}
