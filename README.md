# Joy Wellness Spa · Ramnagar, Vizag

Static site. No npm dependencies or build step. Serve the website document root (or dist folder locally) with `python -m http.server 8000`.

## GitHub / Hostinger
Unzip and commit `index.html`, `services/`, `assets/`, and this README. Back up the existing Hostinger site before replacing it. Upload `index.html`, `services/` and `assets/` at the same level in the correct document root. All 11 approved production pages use `index, follow` and unique metadata with canonical URLs on https://joywellnessspavizag.com/. Submit `https://joywellnessspavizag.com/spa-sitemap.xml` in Search Console. Keep review copies noindex. Preserve redirects for any replaced URLs that receive traffic.

## Contact tracking
`assets/contact.js` sends `call_click`, `whatsapp_click`, `directions_click` and `listing_click` via the Google tag event command, explicitly routed only to GA4 G-29D15RF5SM, with contact_method, cta_location, treatment_name and cta_id. It falls back to a plain dataLayer event without the Google tag function. All 11 pages load GTM-M8HMKDCW. The existing published Google tag already sends page views to GA4 and Google Ads. Do not publish additional base tags or GA4 event tags for these same contact events. These are contact clicks, not completed calls, messages or bookings; existing native Google Ads call conversions remain unchanged. Do not import duplicate call click conversions as primary in Ads.

## Files and photography
Each of the ten treatment cards links to its own HTML page. Keep the services and assets folders intact when deploying. The same photograph is intentionally used within a particular treatment's card and its corresponding detail page, but never for a different treatment. Treatment imagery is illustrative and is not verified photography of Joy staff or premises. The couple massage and four hands imagery currently depicts generic individual massage rather than the complete service arrangement. The retained wordmark comes from the existing Joy site. The retained general guide and visit imagery use Pexels photos 6560291 and 35884499.
