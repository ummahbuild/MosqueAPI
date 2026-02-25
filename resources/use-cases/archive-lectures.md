# Archive — Mosque Database & Lectures

Use case: maintain an archive of mosque database and lectures for research, education, or public access.

## Mosque database archive

- Use `GET /api/mosques` (with pagination) and search/filter to export or mirror mosque data for archival.
- Respect API terms and rate limits; prefer bulk or sync endpoints if provided.
- Store historical snapshots if you need to track changes over time.

## Lectures and media

- Mosque.API provides `GET /api/mosques/{id}/photos`, `GET /api/mosques/{id}/videos` for media.
- For lecture archives, integrate with mosque-specific links or third-party platforms; the API can surface mosque identity and links so users can find lectures per mosque.

## Endpoints

| Action | Endpoint |
|--------|----------|
| List mosques | `GET /api/mosques` |
| Search/filter | `GET /api/mosques/search`, `GET /api/mosques/filter` |
| Mosque detail | `GET /api/mosques/{id}` |
| Media | `GET /api/mosques/{id}/photos`, `GET /api/mosques/{id}/videos` |

## Resources

- [Data model](../guides/data-model.md)
- [API Reference](https://mosque.api/docs/reference)

[← Use cases](README.md)
