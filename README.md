# Nitin — creative portfolio

A lightweight, responsive portfolio built with HTML, CSS and vanilla JavaScript. No build step, package installation, external font dependency or database is required.

## Run

From this directory: `python3 -m http.server 3000 --bind 0.0.0.0`

## Edit

- `index.html`: content, concept projects, form options and metadata.
- `style.css`: responsive layouts and custom artwork.
- `config.js`: WhatsApp destination and LinkedIn URL. Display-name text in HTML must also be updated if changing the name.
- `app.js`: project filters, accessible native dialogs and WhatsApp message preparation.

The inquiry form uses WhatsApp's click-to-chat link. It does not send automatically or store responses. Visitors must review and press Send in WhatsApp. No real messages were sent during testing.

All four portfolio projects are explicitly labeled self-initiated concepts, not client commissions or evidence of commercial results. Replace these with your actual work when available.

## Validation

Checked at 360, 390, 768, 1024 and 1440 pixel widths for horizontal overflow; tested category filters, project dialogs, Escape dismissal, service preselection, encoded WhatsApp destination/message and fallback link. No JavaScript runtime errors during those checks. Metadata, semantic sections, labeled inputs, visible focus indicators, skip link and reduced-motion support are included. This is not a claim of a full accessibility audit or search ranking results.

## Publication

This workspace build is not publicly published. Publish the static files to a host and set a canonical URL, social preview image and sitemap for the final domain. The temporary Cloud preview may need its server restarted after the environment sleeps.
