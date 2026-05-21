# NightRoute Istanbul MVP

Open locally:

open /Users/metinjakup/night-route-istanbul/index.html

Current version:

- Uses OpenStreetMap live map tiles
- Uses Leaflet for the interactive map
- Adds tourist-risk circle overlays for Istanbul zones
- Adds POI markers for attractions, transit, police/help points
- Adds a safer-route demo line
- Adds a simple scoring method panel
- Adds source/confidence text for every area
- Keeps responsible wording: “tourist risk signals”, not official danger claims

Prototype data warning:

The current risk data is sample product data. Public launch needs source URLs, local review, dates, moderation, and legal wording.

Production tile note:

The prototype uses the public OpenStreetMap demo tile endpoint:

https://tile.openstreetmap.org/{z}/{x}/{y}.png

This is fine for local testing, but not ideal for a public commercial product. For launch, use a proper tile provider such as MapTiler, Stadia Maps, Thunderforest, Jawg, Mapbox, or self-hosted OSM tiles.

Suggested data sheet columns:

- area
- risk score
- confidence
- risk type
- reason
- source URL
- last checked date
- local reviewer
- night advice
- tourist advice
