# Mosque Data Integration Guide

Comprehensive resource on integrating mosque data into your application using Mosque.API.

## Why integrate mosque data?

- **Prayer apps** — Show mosque-specific prayer and jamaat times.
- **Mosque finders** — Let users discover mosques by location, name, or filters.
- **Islamic centers** — Surface facilities, events, and services.
- **Donations and capacity** — Link to donation info and show capacity.

## What Mosque.API provides

- **RESTful API** — JSON endpoints for mosques, search, prayer times, events, capacity, facilities, and more.
- **Real-time updates** — Webhooks when mosque or prayer times change.
- **Verified data** — Claimed and verified listings for higher accuracy.
- **Rich data** — Capacity, accessibility, imams, Ramadan schedules, donations.

## Getting started

1. Get an API key at [mosque.api](https://mosque.api).
2. Use base URL: `https://api.mosque.api`.
3. Start with read endpoints: `GET /api/mosques`, `GET /api/mosques/nearby`, `GET /api/mosques/{id}/prayer-times`.
4. See [Getting Started](../guides/getting-started.md) and [API Reference](https://mosque.api/docs/reference).

## Key endpoints

| Use case | Endpoints |
|----------|-----------|
| List and search | `GET /api/mosques`, `/api/mosques/search`, `/api/mosques/filter` |
| Nearby | `GET /api/mosques/nearby?lat=&lng=&radius=` |
| Detail | `GET /api/mosques/{id}` |
| Prayer times | `GET /api/mosques/{id}/prayer-times`, `/api/mosques/{id}/jamaat-times` |
| Events | `GET /api/mosques/{id}/events` |
| Capacity | `GET /api/mosques/{id}/capacity` |
| Webhooks | `POST /api/webhooks/register` |

## Best practices

- Cache responses with a short TTL; use webhooks for critical updates.
- Prefer verified/claimed mosque data when displaying to users.
- Handle missing or partial data (optional fields).
- Respect rate limits and API terms.

## Related

- [Prayer time calculation methods](prayer-time-calculation-methods.md)
- [Building Islamic apps](building-islamic-apps.md)
- [Use cases](https://mosque.api/use-cases)

[← Pillar](README.md)
