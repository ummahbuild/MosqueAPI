# Building Islamic Apps — Complete Developer Guide

A complete guide for developers building prayer apps, mosque finders, and other Islamic applications with Mosque.API.

## Overview

Mosque.API provides the data layer: mosque directory, prayer times, capacity, events, facilities, and real-time updates. Your app handles UX, platform (web/mobile), and any additional features (e.g. Qibla, Quran).

## Architecture

1. **Discovery** — User location or search → `GET /api/mosques/nearby` or `GET /api/mosques/search`.
2. **Detail** — Selected mosque → `GET /api/mosques/{id}` and nested resources (prayer-times, events, capacity).
3. **Updates** — Webhooks or polling so your app stays in sync.
4. **Quality** — Prefer verified/claimed mosques; show verification status.

## Key features to integrate

| Feature | Endpoints |
|---------|-----------|
| Mosque finder | `/api/mosques/nearby`, `/api/mosques/search`, `/api/mosques/filter` |
| Prayer & jamaat times | `/api/mosques/{id}/prayer-times`, `/api/mosques/{id}/jamaat-times` |
| Capacity & attendance | `/api/mosques/{id}/capacity`, `/api/mosques/{id}/attendance` |
| Events | `/api/mosques/{id}/events` |
| Facilities & accessibility | `/api/mosques/{id}/facilities`, `/api/mosques/{id}/accessibility` |
| Ramadan | `/api/mosques/{id}/ramadan-schedule`, `/api/mosques/{id}/taraweeh-info` |
| Donations | `/api/mosques/{id}/donation-info` |

## Best practices

- **Caching** — Cache list and prayer times; invalidate on webhook or TTL.
- **Errors** — Handle 4xx/5xx and missing data gracefully.
- **Privacy** — Request location only when needed; explain usage.
- **Women-focused** — Use facilities and accessibility data to highlight women’s spaces.

## Use cases

- [Prayer at the mosque](https://mosque.api/use-cases) — Nearest mosque and times.
- [Mosque finders](https://mosque.api/use-cases) — Search, filter, capacity.
- [Donations & capacity](https://mosque.api/use-cases) — Donate and check capacity.
- [Women-focused apps](https://mosque.api/use-cases) — Facilities and accessibility.

## Related

- [Mosque data integration guide](mosque-data-integration-guide.md)
- [Prayer time calculation methods](prayer-time-calculation-methods.md)
- [API Reference](https://mosque.api/docs/reference)

[← Pillar](README.md)
