# Getting Started with Mosque.API

Get an API key, make your first request, and explore the API.

## 1. Sign up and get an API key

Visit [mosque.api](https://mosque.api) to sign up. Free tier is available for development and low-volume use.

## 2. Base URL

```
https://api.mosque.api
```

## 3. Your first request

List mosques (public, no auth required for read):

```bash
curl "https://api.mosque.api/api/mosques?page=1&perPage=10"
```

With authentication for write operations:

```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"My Mosque","address":"123 Main St","city":"London","country":"GB"}' \
  "https://api.mosque.api/api/mosques"
```

## 4. Authentication

- **Read** (list mosques, search, prayer times, events, etc.): no auth required.
- **Write** (create/update mosque, prayer times, events, claim mosque): use `Authorization: Bearer YOUR_API_KEY` or `X-API-Key: YOUR_API_KEY`.

## 5. Next steps

- [API Reference](https://mosque.api/docs/reference) — All endpoints
- [Mosque data integration](mosque-data-integration.md) — Integration patterns
- [Use cases](https://mosque.api/use-cases) — Prayer apps, mosque finders, donations

[← Guides](README.md)
