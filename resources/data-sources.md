# Data Sources & Integrations

Existing data sources and how they relate to Mosque.API.

## Current resources

- **[PRAYATTHEMosque.com](https://prayatthemosque.com)** — Find nearest mosque.
- **[PRAYSAP.com](https://praysap.com)** — Accurate prayer times at mosques (with self-hosted option).

## Data sources we can use

| Source | Coverage | Notes |
|--------|----------|--------|
| [MuslimsInBritain.org](http://www.muslimsinbritain.org/) | UK mosques | Directory with Google Maps, affiliations, facilities. |
| [Hartford Institute Mosque Database](https://hirr.hartfordinternational.edu/research/mosque-database/) | US masjids | Denominational affiliation, address, contact, websites. |
| [Wikipedia — List of largest mosques](https://en.wikipedia.org/wiki/List_of_largest_mosques) | Global (large) | Capacity, area, city, country, denomination for major mosques. |
| [Mosqpedia](https://mosqpedia.org) | General | Mosque and architecture knowledge. |
| [Mawaqit](https://mawaqit.net) | ~22k mosques (e.g. Europe) | Prayer time displays; operational system; potential sync or link. |
| Adhnan API | — | Prayer/time related; integration TBD. |

## Gaps

- **Capacity** — Systematic capacity data is lacking for most mosques worldwide; Mosque.API aims to collect and expose it.
- **Jamaat times** — Many apps show calculated adhan only; mosque-specific jamaat times improve accuracy.
- **Verification** — Official mosque-claimed listings and verification status improve trust.

## Mosque.API role

- **Aggregator** — Centralized database that can ingest and normalize from multiple sources.
- **Real-time** — API and webhooks so mosque admins and apps get updates quickly.
- **Verified data** — Claim and verify flow so mosque leaders own their listing.

[← Resources](README.md)
