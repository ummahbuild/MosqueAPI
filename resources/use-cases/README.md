# Use Cases

How Mosque.API is used in practice: prayer apps, mosque finders, donations, and more.

## Use cases

| Use case | Description | Links |
|----------|-------------|--------|
| [Prayer at the mosque](prayer-at-the-mosque.md) | Find nearest mosque and access prayer/jamaat times | [PRAYATTHEMosque.com](https://prayatthemosque.com) |
| [Prayer times at mosques](praysap.md) | Accurate mosque prayer times with self-hosted support | [PRAYSAP.com](https://praysap.com) |
| [Mosque finders & building apps](mosque-finders.md) | Locate mosques, capacity, and planning | — |
| [Maps integration](maps-integration.md) | Google Maps, Mapbox, and other map providers | — |
| [Women-focused mosque apps](women-mosque-apps.md) | Direct women to suitable prayer spaces and facilities | — |
| [Donations & capacity](donations-capacity.md) | Donate to mosques and check capacity | — |
| [Archive & lectures](archive-lectures.md) | Mosque database and lecture archive | — |

## API areas by use case

- **Discovery:** `GET /api/mosques`, `/api/mosques/search`, `/api/mosques/nearby`, `/api/mosques/filter`
- **Prayer times:** `GET /api/mosques/{id}/prayer-times`, `/api/mosques/{id}/jamaat-times`, Ramadan endpoints
- **Capacity:** `GET /api/mosques/{id}/capacity`, `/api/mosques/{id}/attendance`
- **Events & services:** `GET /api/mosques/{id}/events`, `/api/mosques/{id}/services`
- **Facilities & accessibility:** `GET /api/mosques/{id}/facilities`, `/api/mosques/{id}/accessibility`
- **Donations:** `GET /api/mosques/{id}/donation-info`, `/api/mosques/{id}/financial-reports`

[← Resources](../README.md) · [API Docs](https://mosque.api/docs)
