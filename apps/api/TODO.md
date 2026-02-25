# API — TODO

Backend implementation tasks. See [root TODO](/TODO.md) for overview.

## Core

- [ ] Choose and set up database (PostgreSQL recommended)
- [ ] Implement mosque CRUD with full data model (see root README data points)
- [ ] Pagination and filtering for `GET /api/mosques`
- [ ] Authentication (JWT or API keys) and role-based access (admin, moderator, mosque admin, user)
- [ ] Rate limiting and CORS configuration

## Search & discovery

- [ ] `GET /api/mosques/search` — by name, city, country, criteria
- [ ] `GET /api/mosques/nearby` — geolocation (lat/lng, radius)
- [ ] `GET /api/mosques/filter` — capacity, denomination, facilities, language
- [ ] `GET /api/mosques/heritage` — heritage/landmark status
- [ ] Index frequently searched fields (name, city, country, coordinates)

## Prayer times

- [ ] `GET /api/mosques/{id}/prayer-times` and jamaat-times
- [ ] Prayer calculation method per mosque (ISNA, MWL, Egypt, etc.)
- [ ] `POST /api/mosques/{id}/prayer-times` — mosque admin update
- [ ] Integration with Mawaqit/Adhnan or self-hosted calculation

## Events, services, imams, capacity, reviews

- [ ] Events CRUD and listing
- [ ] Services and programs listing
- [ ] Imams and leadership (per-mosque and global `GET /api/imams/{id}`)
- [ ] Capacity and optional real-time attendance
- [ ] Reviews and ratings (with moderation)

## Facilities, notifications, donations, media

- [ ] Facilities and accessibility endpoints
- [ ] Subscribe/unsubscribe and announcements
- [ ] Donation info, financial reports (no payment processing without spec)
- [ ] Photos, videos, floor plan, virtual tour (storage and URLs)

## Historical, Ramadan, verification, community

- [ ] History and architecture
- [ ] Ramadan schedule, Taraweeh, I'tikaf
- [ ] Claim mosque, verify, verification-status, admin-settings
- [ ] Volunteer opportunities, discussion, youth/education programs

## Other

- [ ] Language and translation endpoints
- [ ] Emergency/safety and incident report
- [ ] Analytics and peak-times (admin), regional analytics
- [ ] Webhooks: register, delete, event payloads
- [ ] `GET /api/users/{userId}/subscriptions`
- [ ] Integrations and sync endpoints (external mosque systems)
- [ ] Data validation (e.g. Zod/Joi) and error responses
- [ ] OpenAPI spec: complete all paths and schemas to match routes
- [ ] Tests (unit and integration)
