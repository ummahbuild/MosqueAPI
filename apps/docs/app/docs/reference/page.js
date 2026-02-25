'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });
import 'swagger-ui-react/swagger-ui.css';

const SPEC_URL = process.env.NEXT_PUBLIC_OPENAPI_URL || 'http://localhost:3001/openapi.json';

export default function ReferencePage() {
  const [spec, setSpec] = useState(null);

  useEffect(() => {
    fetch(SPEC_URL)
      .then((r) => r.json())
      .then(setSpec)
      .catch(() => setSpec({ openapi: '3.0.3', info: { title: 'Mosque.API', version: '0.1.0' }, paths: {} }));
  }, []);

  if (!spec) return <p>Loading API reference…</p>;
  return (
    <>
      <p style={{ marginBottom: '1rem' }}>Full OpenAPI reference. You can try endpoints in the <a href="/docs/try-it">Try it</a> page.</p>
      <div className="swagger-wrapper">
        <SwaggerUI spec={spec} />
      </div>
    </>
  );
}
