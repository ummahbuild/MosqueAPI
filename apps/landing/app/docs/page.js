export const metadata = {
  title: 'Documentation',
  description: 'API documentation for Mosque.API — at docs.mosque.api',
  openGraph: { url: 'https://docs.mosque.api' },
};

const DOCS = 'https://docs.mosque.api';

export default function DocsPage() {
  return (
    <main className="site-main">
      <h1>Documentation</h1>
      <p className="lead">Full API documentation lives at <strong>docs.mosque.api</strong>.</p>
      <ul className="link-list">
        <li><a href={`${DOCS}/docs/getting-started`} target="_blank" rel="noopener noreferrer">Getting started</a></li>
        <li><a href={`${DOCS}/docs/try-it`} target="_blank" rel="noopener noreferrer">Try it</a></li>
        <li><a href={`${DOCS}/docs/reference`} target="_blank" rel="noopener noreferrer">API reference</a></li>
        <li><a href={`${DOCS}/docs/examples`} target="_blank" rel="noopener noreferrer">Examples</a></li>
        <li><a href={`${DOCS}/docs/authentication`} target="_blank" rel="noopener noreferrer">Authentication</a></li>
        <li><a href={`${DOCS}/docs/errors`} target="_blank" rel="noopener noreferrer">Errors</a></li>
        <li><a href={`${DOCS}/docs/pagination`} target="_blank" rel="noopener noreferrer">Pagination</a></li>
      </ul>
      <p><a href={DOCS} target="_blank" rel="noopener noreferrer">Open docs.mosque.api →</a></p>
      <p><a href="/">← Home</a></p>
    </main>
  );
}
