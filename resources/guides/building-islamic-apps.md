# Building Islamic Apps with Mosque.API

A concise guide for developers building prayer apps, mosque finders, and other Islamic applications.

## What Mosque.API provides

- **Mosque directory** — Search, filter, nearby search, full details.
- **Prayer and jamaat times** — Per-mosque times and calculation method.
- **Capacity and facilities** — Capacity, accessibility, amenities.
- **Events and services** — Programs, classes, Ramadan schedules.
- **Real-time updates** — Webhooks for mosque and prayer time changes.
- **Verified data** — Claimed and verified mosque listings.

## Recommended flow

1. **Discovery** — Use `/api/mosques/nearby` or `/api/mosques/search` for user location or query.
2. **Detail** — Use `/api/mosques/{id}` and nested endpoints (prayer-times, events, capacity).
3. **Updates** — Register webhooks so your app stays in sync.
4. **Quality** — Prefer verified/claimed mosques and show verification status.

## Best practices

- Cache mosque list and prayer times with a short TTL; refresh on focus or via webhooks.
- Handle missing or partial data (e.g. optional capacity, events).
- Respect user privacy: request location only when needed and explain usage.
- For women-focused apps: use facilities and accessibility data to surface women’s prayer areas and amenities.

## Use cases

- [Prayer apps & mosque finders](https://mosque.api/use-cases)
- [Donations and capacity](https://mosque.api/use-cases#donations)
- [Women-tailored mosque apps](https://mosque.api/use-cases#women)

## Next

- [API Reference](https://mosque.api/docs/reference)
- [Mosque data integration](mosque-data-integration.md)
- [Data model](data-model.md)

[← Guides](README.md)
