import TryApiBlock from './components/TryApiBlock';

export const metadata = {
  title: 'Mosque API — Comprehensive Islamic Center Database & Prayer Times API',
  description: "Access the world's most comprehensive mosque database API. Integrate real-time prayer times, mosque locations, capacity info, and events into your Islamic apps. Free tier available.",
  openGraph: { title: 'Mosque.API', description: "Mosque database API for prayer apps and mosque finders. Free tier.", url: 'https://mosque.api' },
  twitter: { title: 'Mosque.API', description: 'Mosque database API for prayer apps and mosque finders.' },
};

const DOCS = 'https://docs.mosque.api';

export default function HomePage() {
  return (
    <main className="site-main" id="main-content" tabIndex={-1} aria-label="Main content">
      <h1>🕌 Mosque.API</h1>
      <p className="lead">
        Mosque database API for developers. Prayer times, locations, capacity, events. Free tier.
      </p>

      <p>
        <a href={`${DOCS}/docs/getting-started`} className="cta" target="_blank" rel="noopener noreferrer">🚀 Get started</a>
        {' · '}
        <a href={DOCS} target="_blank" rel="noopener noreferrer">📖 Full docs → docs.mosque.api</a>
      </p>

      <section>
        <h2>⚡ Try the API</h2>
        <p>Example request below. Full interactive docs at <a href={`${DOCS}/docs/try-it`} target="_blank" rel="noopener noreferrer">docs.mosque.api/docs/try-it</a>.</p>
        <TryApiBlock />
      </section>

      <section>
        <h2>📖 What it is</h2>
        <p>
          Open-source API for mosque data. Mosque leaders can update info; apps use it for prayer times, mosque finders, and Islamic tools. Centralized directory, jamaat times, capacity, facilities, real-time updates.
        </p>
      </section>

      <section>
        <h2>🔗 Links</h2>
        <ul className="link-list">
          <li><a href={DOCS} target="_blank" rel="noopener noreferrer">📄 Documentation (docs.mosque.api)</a></li>
          <li><a href={`${DOCS}/docs/getting-started`} target="_blank" rel="noopener noreferrer">🚀 Getting started</a></li>
          <li><a href={`${DOCS}/docs/try-it`} target="_blank" rel="noopener noreferrer">⚡ Try it</a></li>
          <li><a href={`${DOCS}/docs/reference`} target="_blank" rel="noopener noreferrer">📋 API reference</a></li>
          <li><a href={`${DOCS}/docs/examples`} target="_blank" rel="noopener noreferrer">💡 Examples</a></li>
          <li><a href="/resources">Resources</a></li>
          <li><a href="/blogs">Blogs</a></li>
          <li><a href="/use-cases">Use cases</a></li>
          <li><a href="/faq">FAQ</a></li>
          <li><a href="https://github.com/ummah-build/MosqueAPI" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        </ul>
      </section>

      <section>
        <h2>🤝 Partners</h2>
        <ul className="link-list">
          <li><a href="https://prayatthemosque.com" target="_blank" rel="noopener noreferrer">PRAYATTHEMosque.com</a></li>
          <li><a href="https://praysap.com" target="_blank" rel="noopener noreferrer">PRAYSAP.com</a></li>
        </ul>
      </section>
    </main>
  );
}
