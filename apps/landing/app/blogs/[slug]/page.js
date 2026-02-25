import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogBySlug, getRelatedBlogs, getAllSlugs } from '../../lib/blogs';

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const blog = getBlogBySlug(params.slug);
  if (!blog) return { title: 'Blog' };
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      url: `https://mosque.api/blogs/${blog.slug}`,
      title: blog.title,
      description: blog.excerpt,
      ...(blog.image && { images: [{ url: blog.image }] }),
    },
  };
}

export default function BlogPostPage({ params }) {
  const blog = getBlogBySlug(params.slug);
  if (!blog) notFound();

  const related = getRelatedBlogs(blog.related, blog.slug);
  const paragraphs = blog.body.split(/\n\n+/).filter(Boolean);

  return (
    <main className="site-main">
      <article className="blog-post">
        {blog.image && (
          <div className="blog-post-image">
            <img src={blog.image} alt="" />
          </div>
        )}
        <header className="blog-post-header">
          <h1>{blog.title}</h1>
          <p className="blog-post-excerpt">{blog.excerpt}</p>
        </header>
        <div className="blog-post-body">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="blog-related" aria-label="Related posts">
          <h2>🔗 Related</h2>
          <ul className="link-list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blogs/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="page-nav">
        <a href="/blogs">← Blogs</a>
        {' · '}
        <a href="/">Home</a>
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
