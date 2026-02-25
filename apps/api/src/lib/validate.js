const REQUIRED_MOSQUE_FIELDS = ['name', 'address', 'city', 'country'];

export function validateMosqueCreate(body) {
  if (!body || typeof body !== 'object') return { valid: false, details: [{ field: 'body', reason: 'Must be a JSON object' }] };
  const details = [];
  for (const field of REQUIRED_MOSQUE_FIELDS) {
    const v = body[field];
    if (v === undefined || v === null || (typeof v === 'string' && v.trim() === '')) {
      details.push({ field, reason: 'required' });
    }
  }
  return details.length ? { valid: false, details } : { valid: true };
}

export function parsePagination(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const perPage = Math.min(100, Math.max(1, parseInt(query.perPage, 10) || 20));
  return { page, perPage };
}
