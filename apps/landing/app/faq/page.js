export const metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about Mosque.API.',
  openGraph: { url: 'https://mosque.api/faq' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is Mosque.API?', acceptedAnswer: { '@type': 'Answer', text: 'Open-source API for mosque data: directory, prayer times, jamaat times, capacity, events. For prayer apps and mosque finders.' } },
    { '@type': 'Question', name: 'Is there a free tier?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Sign up at mosque.api for an API key.' } },
    { '@type': 'Question', name: 'How do I get prayer times for a mosque?', acceptedAnswer: { '@type': 'Answer', text: 'GET /api/mosques/[id]/prayer-times and GET /api/mosques/[id]/jamaat-times.' } },
    { '@type': 'Question', name: 'How can a mosque update its info?', acceptedAnswer: { '@type': 'Answer', text: 'Claim via POST /api/mosques/[id]/claim, then update via API.' } },
  ],
};

export default function FAQPage() {
  return (
    <main className="site-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1>❓ FAQ</h1>
      <p className="lead">Common questions.</p>

      <section>
        <h2>🕌 What is Mosque.API?</h2>
        <p>Open-source API for mosque data: directory, prayer times, jamaat times, capacity, events. For prayer apps and mosque finders.</p>
      </section>
      <section>
        <h2>✅ Free tier?</h2>
        <p>Yes. Sign up at <a href="/">mosque.api</a> for an API key.</p>
      </section>
      <section>
        <h2>🕐 Prayer times for a mosque?</h2>
        <p><code>GET /api/mosques/[id]/prayer-times</code> and <code>GET /api/mosques/[id]/jamaat-times</code>.</p>
      </section>
      <section>
        <h2>✏️ Mosque updates?</h2>
        <p>Claim via <code>POST /api/mosques/[id]/claim</code>, then update via API.</p>
      </section>

      <p className="page-nav">
        <a href="/">← Home</a>
        {' · '}
        <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">Docs</a>
        {' · '}
        <a href="/resources">Resources</a>
        {' · '}
        <a href="/blogs">Blogs</a>
        {' · '}
        <a href="/use-cases">Use cases</a>
      </p>
    </main>
  );
}
