# Mosque Finders & Building Apps

Use case: identify where mosques are, show capacity and facilities, and support planning (e.g. new mosque placement, overflow).

## Scenarios

- **Mosque finder apps** — Search by location, name, or filters; show on map with details.
- **Building and planning** — Use capacity and location data to understand coverage and demand.
- **Overflow** — Show capacity and attendance so users can choose less crowded times or nearby mosques.

## Implementation with Mosque.API

1. **Search and filter:** `GET /api/mosques/search`, `GET /api/mosques/filter` (capacity, denomination, facilities).
2. **Geolocation:** `GET /api/mosques/nearby?lat=&lng=&radius=`
3. **Capacity:** `GET /api/mosques/{id}/capacity`, optional `GET /api/mosques/{id}/attendance` for real-time feel.
4. **Facilities:** `GET /api/mosques/{id}/facilities`, `GET /api/mosques/{id}/accessibility`.

## Endpoints

| Action | Endpoint |
|--------|----------|
| List/search | `GET /api/mosques`, `GET /api/mosques/search` |
| Nearby | `GET /api/mosques/nearby` |
| Filter | `GET /api/mosques/filter` |
| Capacity | `GET /api/mosques/{id}/capacity` |
| Facilities | `GET /api/mosques/{id}/facilities` |

## Resources

- [Mosque data integration](../guides/mosque-data-integration.md)
- [Data model](../guides/data-model.md)

[← Use cases](README.md)
