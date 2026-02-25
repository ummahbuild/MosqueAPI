# Donations & Capacity

Use case: enable quick donation to mosques and show capacity so users can plan visits or donations with context.

## Donations

1. **Donation info** — `GET /api/mosques/{id}/donation-info` for methods and online donation link.
2. **Transparency** — `GET /api/mosques/{id}/financial-reports` for public financial reports where available.
3. **Payment** — If your app processes donations, use your own payment provider; the API provides links and metadata, not payment processing.

## Capacity

1. **Capacity** — `GET /api/mosques/{id}/capacity` for total and per-area capacity.
2. **Attendance** — Optional `GET /api/mosques/{id}/attendance` for recent or real-time occupancy (when supported).
3. **Peak times** — `GET /api/mosques/{id}/peak-times` for busiest times (useful for planning visits or overflow).

## Endpoints

| Action | Endpoint |
|--------|----------|
| Donation info | `GET /api/mosques/{id}/donation-info` |
| Financial reports | `GET /api/mosques/{id}/financial-reports` |
| Capacity | `GET /api/mosques/{id}/capacity` |
| Attendance | `GET /api/mosques/{id}/attendance` |
| Peak times | `GET /api/mosques/{id}/peak-times` |

## Resources

- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
