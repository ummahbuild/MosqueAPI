# Prayer Time Calculation Methods

Different calculation standards and how Mosque.API supports mosque-specific prayer and jamaat times.

## Calculation methods

Mosques may use different calculation authorities:

- **ISNA** (Islamic Society of North America)
- **MWL** (Muslim World League)
- **Egypt** (Egyptian General Authority)
- **Umm al-Qura** (Saudi Arabia)
- **Other** regional or custom methods

Mosque.API stores the calculation method per mosque where known, and stores **jamaat times** (congregation start times) set by the mosque — these are often the most relevant for attendees.

## Jamaat times

Jamaat times are the actual times when congregational prayer starts (iqama). They may differ slightly from the calculated adhan time. Endpoints:

- `GET /api/mosques/{id}/prayer-times` — Prayer times (and method).
- `GET /api/mosques/{id}/jamaat-times` — Congregation times.
- `POST /api/mosques/{id}/prayer-times` — Mosque admin update.

## Ramadan and special times

- **Ramadan schedule:** `GET /api/mosques/{id}/ramadan-schedule`
- **Taraweeh:** `GET /api/mosques/{id}/taraweeh-info`
- **Eid** — Typically in events or a dedicated field.

## Integration

- Use jamaat times for “when to go” in prayer apps.
- Combine with your own or third-party adhan calculation if you need adhan times; use API for authoritative mosque times.
- Sync with Mawaqit or similar systems where mosques already use them.

## Related

- [Mosque data integration guide](mosque-data-integration-guide.md)
- [Guides: Prayer time calculation](../guides/prayer-time-calculation.md)
- [API Reference](https://mosque.api/docs/reference)

[← Pillar](README.md)
