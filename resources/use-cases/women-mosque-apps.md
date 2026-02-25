# Women-Focused Mosque Apps

Use case: encourage and direct women to mosques with clear information about women’s prayer spaces, facilities, and accessibility.

## Why it matters

Women often need to know in advance about separate entrances, quality of women’s areas, wudu and restroom facilities, and safety. Mosque.API provides structured data for these.

## Implementation with Mosque.API

1. **Facilities** — `GET /api/mosques/{id}/facilities` for women’s facilities, separate entrance, prayer space, nursing room.
2. **Accessibility** — `GET /api/mosques/{id}/accessibility` for wheelchair access, restrooms, and accessibility rating.
3. **Ratings** — `GET /api/mosques/{id}/ratings` can include women’s facilities rating.
4. **Filter** — Use `GET /api/mosques/filter` to surface mosques that offer strong women’s facilities (when filters support it).
5. **Events** — `GET /api/mosques/{id}/events` and services for women’s programs.

## Endpoints

| Action | Endpoint |
|--------|----------|
| Facilities | `GET /api/mosques/{id}/facilities` |
| Accessibility | `GET /api/mosques/{id}/accessibility` |
| Ratings | `GET /api/mosques/{id}/ratings` |
| Events & services | `GET /api/mosques/{id}/events`, `GET /api/mosques/{id}/services` |

## Resources

- [Data model — facilities](../guides/data-model.md)
- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
