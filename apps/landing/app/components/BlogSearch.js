'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

function normalize(s) {
  return s.toLowerCase().trim().replace(/\s+/g, ' ');
}

export default function BlogSearch({ blogs }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return blogs;
    const q = normalize(query);
    return blogs.filter((b) => {
      const title = normalize(b.title);
      const excerpt = normalize(b.excerpt);
      const body = normalize(b.body);
      return title.includes(q) || excerpt.includes(q) || body.includes(q);
    });
  }, [blogs, query]);

  return (
    <>
      <div className="blog-search-wrap">
        <label htmlFor="blog-search" className="sr-only">Search blogs</label>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Search blogs…"
          className="blog-search-input"
          aria-describedby="blog-search-result"
        />
        <span id="blog-search-result" className="blog-search-result" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'post' : 'posts'}
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="blog-empty">📭 No posts match your search.</p>
      ) : (
        <ul className="blog-list">
          {filtered.map((b) => (
            <li key={b.slug}>
              <article className="blog-card">
                {b.image && (
                  <div className="blog-card-image">
                    <img src={b.image} alt="" />
                  </div>
                )}
                <div className="blog-card-body">
                  <h2 className="blog-card-title">
                    <Link href={`/blogs/${b.slug}`}>{b.title}</Link>
                  </h2>
                  <p className="blog-card-excerpt">{b.excerpt}</p>
                  <p><Link href={`/blogs/${b.slug}`} className="blog-card-link">📖 Read more</Link></p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
