# Prayer at the Mosque — Find Nearest Mosque

Use case: help users quickly find the nearest mosque and see prayer and jamaat times.

## Example: PRAYATTHEMosque.com

[PRAYATTHEMosque.com](https://prayatthemosque.com) uses mosque data to let users access the nearest mosque and its times.

## Implementation with Mosque.API

1. **Get user location** (browser geolocation or map picker).
2. **Nearby mosques:** `GET /api/mosques/nearby?lat={lat}&lng={lng}&radius=10`
3. **Prayer and jamaat times:** `GET /api/mosques/{id}/prayer-times`, `GET /api/mosques/{id}/jamaat-times`
4. **Optional:** Show capacity, facilities, and events for the selected mosque.

## Endpoints

| Action | Endpoint |
|--------|----------|
| Find nearby | `GET /api/mosques/nearby` |
| Mosque details | `GET /api/mosques/{id}` |
| Prayer times | `GET /api/mosques/{id}/prayer-times` |
| Jamaat times | `GET /api/mosques/{id}/jamaat-times` |

## Resources

- [Mosque data integration guide](../guides/mosque-data-integration.md)
- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
