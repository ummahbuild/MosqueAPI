# PRAYSAP — Accurate Prayer Times at Mosques

Use case: set and display accurate prayer times at mosques, supplemented with self-hosted or local calculation.

## Example: PRAYSAP.com

[PRAYSAP.com](https://praysap.com) helps mosques set accurate prayer times and can be supplemented with self-hosted solutions.

## Implementation with Mosque.API

1. **Mosque listing and details** — Use `GET /api/mosques/{id}` and prayer-time endpoints to show mosque-specific times.
2. **Push updates** — Mosque admins update times via `POST /api/mosques/{id}/prayer-times`; your app or displays can consume this via API or webhooks.
3. **Calculation method** — Store and display which method each mosque uses (ISNA, MWL, etc.) for transparency.
4. **Sync** — Use webhooks or polling to keep displays and apps in sync when times change.

## Endpoints

| Action | Endpoint |
|--------|----------|
| Get/update prayer times | `GET/POST /api/mosques/{id}/prayer-times` |
| Jamaat times | `GET /api/mosques/{id}/jamaat-times` |
| Webhooks | `POST /api/webhooks/register` |

## Resources

- [Prayer time calculation](../guides/prayer-time-calculation.md)
- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
