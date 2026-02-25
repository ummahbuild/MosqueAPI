'use client';

import { useState, useEffect } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.mosque.api';

export default function TryApiBlock() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/mosques?perPage=2`)
      .then((r) => r.json())
      .then((data) => {
        setResult(data);
        setError(null);
      })
      .catch((e) => {
        setError(e.message || 'Request failed');
        setResult(null);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="try-api-block" role="region" aria-label="Live API response">
      <p className="try-api-label" id="try-api-desc">📡 Live response from <code>GET /api/mosques?perPage=2</code></p>
      <div aria-live="polite" aria-atomic="true" aria-describedby="try-api-desc">
        {loading && <p className="try-api-muted">⏳ Loading…</p>}
        {error && <p className="try-api-error" role="alert">❌ {error}</p>}
        {result && !loading && (
          <pre className="try-api-pre">{JSON.stringify(result, null, 2)}</pre>
        )}
      </div>
      <p className="try-api-cta">
        <a href="https://docs.mosque.api/docs/getting-started" target="_blank" rel="noopener noreferrer">🚀 Get started</a>
        {' · '}
        <a href="https://docs.mosque.api/docs/try-it" target="_blank" rel="noopener noreferrer">⚡ Try it in the docs</a>
        {' · '}
        <a href="https://docs.mosque.api" target="_blank" rel="noopener noreferrer">📖 Full documentation → docs.mosque.api</a>
      </p>
    </div>
  );
}
