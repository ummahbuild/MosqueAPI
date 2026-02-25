# Mosque Data Integration Guide

How to integrate mosque data from Mosque.API into your application.

## Overview

Mosque.API provides a RESTful API for mosque directory, prayer times, capacity, events, facilities, and more. This guide covers common integration patterns.

## Endpoints you’ll use most

| Goal | Endpoint |
|------|----------|
| List/search mosques | `GET /api/mosques`, `GET /api/mosques/search` |
| Find nearby | `GET /api/mosques/nearby?lat=&lng=&radius=` |
| Mosque details | `GET /api/mosques/{id}` |
| Prayer & jamaat times | `GET /api/mosques/{id}/prayer-times`, `GET /api/mosques/{id}/jamaat-times` |
| Events | `GET /api/mosques/{id}/events` |
| Capacity | `GET /api/mosques/{id}/capacity` |

## Integration patterns

### Mosque finder

1. Use `GET /api/mosques/nearby` with user’s lat/lng (and optional radius).
2. Optionally filter with `GET /api/mosques/filter` (capacity, denomination, facilities).
3. For each result, show name, address, and link to detail; optionally call `GET /api/mosques/{id}` for full info.

### Prayer app

1. Get user location → `GET /api/mosques/nearby`.
2. For selected mosque: `GET /api/mosques/{id}/prayer-times` and `GET /api/mosques/{id}/jamaat-times`.
3. Optionally subscribe to updates via webhooks so changes (e.g. time changes) are pushed.

### Event listings

1. `GET /api/mosques/{id}/events` for a given mosque.
2. Combine with mosque list or search to show events across multiple mosques.

## Pagination and filtering

- List: `?page=1&perPage=20`.
- Search: `?q=...`, `?city=`, `?country=`.
- Filter: query params for capacity, denomination, facilities, language (see API Reference).

## Webhooks

Register a webhook to receive real-time updates when mosque or prayer times change:

```
POST /api/webhooks/register
Body: { "url": "https://your-app.com/webhook", "events": ["mosque.updated", "prayer_times.updated"] }
```

## Data quality

- Prefer mosques with `verificationStatus: "verified"` or claimed listings.
- Use `GET /api/mosques/{id}/verification-status` to show verification state.

## Next

- [API Reference](https://mosque.api/docs/reference)
- [Prayer time calculation](prayer-time-calculation.md)
- [Use cases](https://mosque.api/use-cases)

[← Guides](README.md)
