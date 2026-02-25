'use client';

import { useState } from 'react';

const API_BASE = typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001') : '';

export default function TryIt({ defaultMethod = 'GET', defaultPath = '/api/mosques', defaultBody = '' }) {
  const [method, setMethod] = useState(defaultMethod);
  const [path, setPath] = useState(defaultPath);
  const [body, setBody] = useState(defaultBody);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;

  const run = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const opts = { method, headers: {} };
      if (['POST', 'PUT', 'PATCH'].includes(method) && body.trim()) {
        try {
          JSON.parse(body);
          opts.headers['Content-Type'] = 'application/json';
          opts.body = body;
        } catch {
          setResponse({ error: 'Invalid JSON body' });
          setLoading(false);
          return;
        }
      }
      const res = await fetch(url, opts);
      const text = await res.text();
      let data = text;
      try {
        data = JSON.parse(text);
      } catch {}
      setResponse({ status: res.status, statusText: res.statusText, data, headers: Object.fromEntries(res.headers.entries()) });
    } catch (err) {
      setResponse({ error: err.message || 'Request failed' });
    }
    setLoading(false);
  };

  const curl = () => {
    let c = `curl -X ${method} "${url}"`;
    if (['POST', 'PUT', 'PATCH'].includes(method) && body.trim()) c += ` -H "Content-Type: application/json" -d '${body.replace(/'/g, "'\\''")}'`;
    return c;
  };

  return (
    <div className="try-it" role="region" aria-label="Try the API">
      <div className="try-it-row">
        <select value={method} onChange={(e) => setMethod(e.target.value)} aria-label="HTTP method">
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input type="text" value={path} onChange={(e) => setPath(e.target.value)} placeholder="/api/mosques" aria-label="API path or full URL" />
        <button type="button" onClick={run} disabled={loading} aria-busy={loading} aria-live="polite">{loading ? 'Sending…' : 'Send'}</button>
      </div>
      {['POST', 'PUT', 'PATCH'].includes(method) && (
        <div className="try-it-body">
          <label htmlFor="try-it-json-body">Body (JSON)</label>
          <textarea id="try-it-json-body" value={body} onChange={(e) => setBody(e.target.value)} placeholder='{"name":"My Mosque","city":"London","country":"GB"}' spellCheck="false" />
        </div>
      )}
      {response && (
        <div className="try-it-response" role="region" aria-label="Response" aria-live="polite">
          {response.error ? (
            <p className="error" role="alert">{response.error}</p>
          ) : (
            <>
              <div className="status">{response.status} {response.statusText}</div>
              <pre>{typeof response.data === 'object' ? JSON.stringify(response.data, null, 2) : response.data}</pre>
            </>
          )}
          <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--muted)' }}>
            Copy: <code style={{ wordBreak: 'break-all' }}>{curl()}</code>
          </p>
        </div>
      )}
    </div>
  );
}
