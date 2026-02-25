import Link from 'next/link';
import { getAllBlogs } from '../lib/blogs';
import BlogSearch from '../components/BlogSearch';

export const metadata = {
  title: 'Blogs',
  description: 'Guides and posts about Mosque.API, mosque data, and prayer times integration.',
  openGraph: { url: 'https://mosque.api/blogs' },
};

export default function BlogsPage() {
  const blogs = getAllBlogs();

  return (
    <main className="site-main">
      <h1>✍️ Blogs</h1>
      <p className="lead">Guides and posts about the API, mosque data, and integration.</p>

      <section aria-label="Blog list">
        <BlogSearch blogs={blogs} />
      </section>

      <p className="page-nav">
        <a href="/">← Home</a>
        {' · '}
        <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">Docs</a>
        {' · '}
        <a href="/resources">Resources</a>
        {' · '}
        <a href="/use-cases">Use cases</a>
        {' · '}
        <a href="/faq">FAQ</a>
      </p>
    </main>
  );
}
