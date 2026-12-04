# Joy Wellness Spa · Ramnagar, Vizag

Static site. No npm dependencies or build step. Open index.html locally or serve the folder with `python -m http.server 8000`.

## GitHub / Hostinger
Unzip and commit `index.html`, `services/`, `assets/`, and this README. Back up the existing Hostinger site before replacing it. Upload `index.html`, `services/` and `assets/` at the same level in the correct document root. The review copy uses `noindex,nofollow`; remove that meta tag from every HTML file only when the approved page is live and ready for indexing. Preserve redirects for any replaced URLs that receive traffic.

## Contact tracking
`assets/contact.js` pushes `call_click` and `whatsapp_click` events to `window.dataLayer`, with `contact_method`, `cta_location`, `treatment_name` and `cta_id`. No GTM container or GA4 property is installed. Install only one container, configure Custom Event triggers, and check them in Tag Assistant. These events report clicks, not completed calls, messages or bookings.

## Files and photography
Each of the ten treatment cards links to its own HTML page. Keep the services and assets folders intact when deploying. The same photograph is intentionally used within a particular treatment's card and its corresponding detail page, but never for a different treatment. Treatment photos are AI-generated editorial illustrations with Indian models in spa settings; they are not photographs of Joy staff or premises. The retained wordmark comes from the existing Joy site. The retained general guide and visit imagery use Pexels photos 6560291 and 35884499.
