export const metadata = {
  title: 'Resources',
  description: 'Guides and pillar content for Mosque.API.',
  openGraph: { url: 'https://mosque.api/resources' },
};

export default function ResourcesPage() {
  return (
    <main className="site-main">
      <h1>📚 Resources</h1>
      <p className="lead">Guides and integration content.</p>

      <section>
        <h2>📘 Guides</h2>
        <ul className="link-list">
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/guides/getting-started.md" target="_blank" rel="noopener noreferrer">Getting started</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/guides/mosque-data-integration.md" target="_blank" rel="noopener noreferrer">Mosque data integration</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/guides/prayer-time-calculation.md" target="_blank" rel="noopener noreferrer">Prayer time calculation</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/guides/building-islamic-apps.md" target="_blank" rel="noopener noreferrer">Building Islamic apps</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/guides/data-model.md" target="_blank" rel="noopener noreferrer">Data model</a></li>
        </ul>
      </section>

      <section>
        <h2>📄 Pillar</h2>
        <ul className="link-list">
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/pillar/mosque-data-integration-guide.md" target="_blank" rel="noopener noreferrer">Mosque data integration guide</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/pillar/prayer-time-calculation-methods.md" target="_blank" rel="noopener noreferrer">Prayer time calculation</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/pillar/building-islamic-apps.md" target="_blank" rel="noopener noreferrer">Building Islamic apps</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/pillar/mosque-management-solutions.md" target="_blank" rel="noopener noreferrer">Mosque management</a></li>
        </ul>
      </section>

      <section>
        <h2>🗃️ Data sources</h2>
        <p><a href="https://github.com/ummah-build/MosqueAPI/blob/main/resources/data-sources.md" target="_blank" rel="noopener noreferrer">Data sources and integrations</a></p>
      </section>

      <p className="page-nav">
        <a href="/">← Home</a>
        {' · '}
        <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">Docs</a>
        {' · '}
        <a href="/blogs">Blogs</a>
        {' · '}
        <a href="/use-cases">Use cases</a>
        {' · '}
        <a href="/faq">FAQ</a>
      </p>
    </main>
  );
}
