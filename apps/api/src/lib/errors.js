/**
 * Standard error response helper for Mosque.API
 * Format: { error: { code, message, details? } }
 */
export function sendError(res, status, code, message, details = null) {
  const body = { error: { code, message } };
  if (details) body.error.details = details;
  res.status(status).json(body);
}

export function validationError(res, message = 'Validation failed', details = []) {
  sendError(res, 400, 'validation_error', message, details);
}

export function notFound(res, resource = 'Resource') {
  sendError(res, 404, 'not_found', `${resource} not found`);
}

export function badRequest(res, message = 'Bad request') {
  sendError(res, 400, 'bad_request', message);
}
