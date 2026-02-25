export const metadata = {
  title: 'Use Cases',
  description: 'How Mosque.API is used: prayer apps, mosque finders, donations.',
  openGraph: { url: 'https://mosque.api/use-cases' },
};

export default function UseCasesPage() {
  return (
    <main className="site-main">
      <h1>🎯 Use cases</h1>
      <p className="lead">How the API is used in practice.</p>

      <section>
        <h2>🤝 Partners & apps</h2>
        <ul className="link-list">
          <li><a href="https://prayatthemosque.com" target="_blank" rel="noopener noreferrer">PRAYATTHEMosque.com</a> — find nearest mosque</li>
          <li><a href="https://praysap.com" target="_blank" rel="noopener noreferrer">PRAYSAP.com</a> — prayer times at mosques</li>
        </ul>
      </section>

      <section>
        <h2>📋 Use case outline</h2>
        <ul className="link-list">
          <li><strong>Mosque finders</strong> — search and nearby endpoints with maps (Google, Mapbox)</li>
          <li><strong>Prayer & jamaat apps</strong> — prayer times and congregation times per mosque</li>
          <li><strong>Women-focused mosque apps</strong> — facilities and capacity data</li>
          <li><strong>Donations & capacity</strong> — capacity and facility info for planning</li>
          <li><strong>Archive & lectures</strong> — events and mosque metadata</li>
        </ul>
      </section>

      <p><a href="https://github.com/ummah-build/MosqueAPI/tree/main/resources/use-cases" target="_blank" rel="noopener noreferrer">Use case details in repo</a></p>

      <p className="page-nav">
        <a href="/">← Home</a>
        {' · '}
        <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">Docs</a>
        {' · '}
        <a href="/resources">Resources</a>
        {' · '}
        <a href="/blogs">Blogs</a>
        {' · '}
        <a href="/faq">FAQ</a>
      </p>
    </main>
  );
}
