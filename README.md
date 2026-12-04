# Joy Wellness Spa · Ramnagar, Vizag

Production website: https://joywellnessspavizag.com/

Static HTML, CSS and JavaScript. No npm dependencies, server runtime or build step. The home page and ten treatment pages use relative assets and links.

## Deployment

The current site was deployed manually through Hostinger File Manager on 2026-12-04. GitHub auto-deployment is not configured. Upload index.html, assets/ and services/ into the website document root. Back up existing files and databases first. Preserve existing WordPress files and routing rules; the deployed server prepends `DirectoryIndex index.html index.php` outside the WordPress rules. Clear Hostinger cache after deployment. Production pages are indexable; use noindex on review copies only.

## Contact tracking

assets/contact.js pushes call_click and whatsapp_click events to window.dataLayer with contact_method, cta_location, treatment_name and cta_id. These indicate clicks, not completed calls or bookings. GA4 and Google Tag Manager are not installed yet. The appointment selector prepares a treatment-specific WhatsApp draft without submitting a booking.

## Images

All ten treatment images are original AI-generated editorial illustrations with Indian models. They are not photographs of actual Joy staff or premises. Each treatment card and its detail page share the corresponding image; each treatment has its own image. General photography reference: https://taaraawellnessspa.com/ . Reference photographs were not copied. The approved Deep Tissue image uses a clear two-handed technique. Thai and Signature stretching scenes remain clothed; oil massage scenes use appropriate towel coverage.
