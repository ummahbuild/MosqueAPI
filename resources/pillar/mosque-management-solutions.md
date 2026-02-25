# Mosque Management Solutions

Resources for mosque administrators: claiming listings, updating prayer times, and managing presence on Mosque.API.

## Why mosque management matters

- **Accuracy** — Your mosque’s prayer times, events, and facilities stay correct across apps that use Mosque.API.
- **Visibility** — Claimed and verified listings are preferred by apps and users.
- **Updates** — Push changes (times, events, announcements) in one place; apps and webhooks stay in sync.

## Claim your mosque

- **Claim listing** — `POST /api/mosques/{id}/claim` to request administration of your mosque’s listing.
- **Verification** — `POST /api/mosques/{id}/verify`, `GET /api/mosques/{id}/verification-status` to verify and check status.
- **Admin settings** — `PUT /api/mosques/{id}/admin-settings` once claimed.

## What you can update

| Data | Endpoint |
|------|----------|
| Mosque info | `PUT /api/mosques/{id}` |
| Prayer times | `POST /api/mosques/{id}/prayer-times` |
| Events | `POST /api/mosques/{id}/events` |
| Announcements | `POST /api/mosques/{id}/announcements` |
| Capacity | (capacity/attendance endpoints) |
| Donation info | (donation-info endpoint) |

## Official onboarding

Mosque.API supports **official onboarding**: mosque leaders can register and manage their mosque so that prayer apps, mosque finders, and other Islamic applications show accurate, up-to-date information.

## Related

- [API Reference — Verification](https://mosque.api/docs/reference)
- [Building Islamic apps](building-islamic-apps.md)

[← Pillar](README.md)
