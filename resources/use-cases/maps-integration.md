# Maps Integration — Google Maps, Mapbox

Use case: integrate mosque data into Google Maps, Mapbox, and other mapping platforms so mosque information is accurate and discoverable.

## Approach

1. **Data source** — Use Mosque.API as the source of truth for mosque locations, names, addresses, and optional details.
2. **Display** — Fetch mosques (e.g. by viewport or nearby) and plot markers; link to mosque detail or your own detail page.
3. **Sync** — Use webhooks or periodic sync to update your map data when mosques are added or updated.
4. **Attribution** — Follow API terms and attribute mosque data appropriately.

## Endpoints

| Action | Endpoint |
|--------|----------|
| List (viewport/pagination) | `GET /api/mosques?page=&perPage=` |
| Nearby | `GET /api/mosques/nearby?lat=&lng=&radius=` |
| Search | `GET /api/mosques/search?q=&city=&country=` |
| Detail | `GET /api/mosques/{id}` |

## Resources

- [Mosque data integration](../guides/mosque-data-integration.md)
- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
