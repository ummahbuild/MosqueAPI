# Prayer Time Calculation Methods

Mosque.API supports mosque-specific prayer time calculation methods and jamaat (congregation) times.

## Calculation methods

Many mosques use a fixed calculation method (e.g. ISNA, MWL, Egyptian General Authority). The API stores:

- **Calculation method** per mosque (e.g. ISNA, MWL, Egypt, Umm al-Qura).
- **Jamaat times** — congregation start times for Fajr, Dhuhr, Asr, Maghrib, Isha, and Jumu'ah.

Jamaat times are often set by the mosque and may differ slightly from calculated adhan times.

## Endpoints

- `GET /api/mosques/{id}/prayer-times` — Prayer times (and method if available).
- `GET /api/mosques/{id}/jamaat-times` — Congregation times.
- `POST /api/mosques/{id}/prayer-times` — Update times (mosque admin).

## Ramadan and special times

- `GET /api/mosques/{id}/ramadan-schedule` — Ramadan prayer and iftar schedule.
- `GET /api/mosques/{id}/taraweeh-info` — Taraweeh timing and rakats.
- Eid and other special prayer times may be included in events or a dedicated field.

## Integration with calculation services

You can combine Mosque.API (authoritative jamaat times per mosque) with:

- Self-hosted or third-party calculation (e.g. Adhnan, local calculation) for adhan times.
- Mawaqit and similar systems that already serve many mosques — data can be synced or linked.

## References

- [API Reference — Prayer times](https://mosque.api/docs/reference#tag/Prayer-Times)
- [Building Islamic apps](building-islamic-apps.md)

[← Guides](README.md)
