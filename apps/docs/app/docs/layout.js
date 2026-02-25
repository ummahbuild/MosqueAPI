import DocActions from '../components/DocActions';

const AI_SUMMARY = `Mosque.API: REST API for mosque data. Base URL: https://api.mosque.api. Endpoints: GET/POST /api/mosques, GET /api/mosques/search, /api/mosques/nearby, GET /api/mosques/:id, GET /api/mosques/:id/prayer-times, /api/mosques/:id/jamaat-times, /api/mosques/:id/events, /api/mosques/:id/capacity, POST /api/webhooks/register. Auth: Bearer token or X-API-Key for write operations. Required fields for POST /api/mosques: name, address, city, country.`;

export default function DocsLayout({ children }) {
  return (
    <>
      <DocActions />
      <div data-ai-doc-summary={AI_SUMMARY} aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} />
      {children}
    </>
  );
}
