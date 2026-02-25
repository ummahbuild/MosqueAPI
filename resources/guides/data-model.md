# Data Model Reference

High-level reference for Mosque.API data points. See the [API Reference](https://mosque.api/docs/reference) for request/response schemas.

## Mosque (core)

- **Identity:** id, name, alternative names (multi-language).
- **Location:** address, city, state/province, country, postal code, latitude, longitude, timezone (IANA).
- **Contact:** phone, email, website, social media, mobile app link.
- **Classification:** denomination (Sunni/Shia/etc.), school of thought (madhab), Islamic center type.

## Capacity

- Total capacity, main prayer hall, women’s area, overflow areas.
- Total area, number of floors.
- Optional: average attendance by prayer, current occupancy.

## Prayer times

- Calculation method (e.g. ISNA, MWL, Egypt).
- Jamaat times: Fajr, Dhuhr, Asr, Maghrib, Isha, Jumu'ah (including multiple Jumu'ah), Eid.

## Imam and leadership

- Head imam, assistant imams, khateeb, rotation, board, administrator contact.

## Facilities and accessibility

- Parking, wudu, restrooms, shoe storage, women’s facilities, children’s area, library, bookstore, classrooms, kitchen/dining, climate, audio, live streaming.
- Wheelchair access, ramps, elevator, accessible restrooms and parking, hearing loop, braille, accessibility rating.

## Services and programs

- Daily programs, Quranic and Islamic studies, Arabic, youth, women’s programs, convert support, counseling, funeral, marriage, zakat, food pantry, interfaith.

## Ramadan

- Taraweeh timing and rakats, iftar, suhoor, I'tikaf, Laylat al-Qadr programs.

## Historical and media

- Year founded/built, architect, style, significance, heritage status.
- Photos, 360° tour, video, floor plan.

## Reviews and ratings

- User reviews, overall and category ratings (cleanliness, hospitality, women’s facilities, sermon, safety).

## Administrative

- Verification status, verified by, last updated, data source, claimed, API push enabled.
- Donation methods, financial transparency.

For full field lists and enums, see the OpenAPI schemas in the [API Reference](https://mosque.api/docs/reference).

[← Guides](README.md)
