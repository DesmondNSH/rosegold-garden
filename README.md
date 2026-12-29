# Rosegold Garden

A family-run guesthouse in Kuantan, Malaysia. Alfred Goi named it in tribute to his wife, Rose Tan. The website's primary goal is direct WhatsApp enquiries for **exclusive whole-house stays**. Individual rooms remain available.

**Handoff · 29 December 2026** — Pre-launch. This repository contains the current preview source and built pages. Publishing a commit here does not update the hosted preview or the original Netlify site.

[English preview](https://rosegold-garden-kuantan-preview.placidchant512.chatgpt.site/) · [Bahasa Melayu](https://rosegold-garden-kuantan-preview.placidchant512.chatgpt.site/ms/) · [简体中文](https://rosegold-garden-kuantan-preview.placidchant512.chatgpt.site/zh/)

## Start here

1. Keep **one scrolling homepage per language**. The owner deferred additional landing pages until there is more original photography. Group links should go to `#together`.
2. Keep the preview on `noindex,nofollow`. A permanent domain and production launch are pending.
3. The next technical task proposed for review is to expand JSON-LD in `build.py`. The expanded schema is still a proposal. Preserve the existing design and avoid inventing room inventory, group rates or event limits.
4. Review the open items below before changing any booking details. Update this handoff when a task is finished.

## Run locally

Use Python 3 from the repository root. The build uses the standard library.

```sh
unset PUBLIC_ORIGIN
python3 build.py
python3 -m http.server 8000 --directory dist --bind 127.0.0.1
```

Visit [English](http://127.0.0.1:8000/), [Malay](http://127.0.0.1:8000/ms/) and [Chinese](http://127.0.0.1:8000/zh/). Serve the site at the domain root because assets use absolute paths starting with `/`.

**Keep `dist/` in Git.** It contains original assets and runtime code as well as generated files. Deleting it will break the build.

| Where | What to change |
| --- | --- |
| `templates/home.html` | English layout, inline CSS and JS, room data, rates, enquiry form and WhatsApp draft |
| `dist/languages.js` | Translation dictionary and dynamic UI text. The build parses the first assignment as JSON. Update matching keys whenever English copy changes. |
| `build.py` | Language paths, metadata, business identity, JSON-LD, canonical URLs, hreflang, sitemap and indexing |
| `dist/garden.js`, `dist/garden.css` | Rose growth, butterfly, motion and accordions |
| `dist/collection.css`, `dist/language.css` | Room selector, responsive styling and language switcher |
| `dist/` images and fonts | Logo, illustrations, room photographs and typography |

Rebuild and commit the three generated HTML files, `dist/sitemap.xml` and `dist/robots.txt` alongside relevant source changes. Direct edits to these five outputs will be overwritten.

## Implemented

- [x] Single-page storytelling in English, Bahasa Melayu and Simplified Chinese with header language links.
- [x] Illustrated day/night scene, scroll-grown rose that retains progress in the tab session, butterfly and animated single-open accordions.
- [x] Whole-house section covering wedding guests, family reunions, corporate retreats, school and association trips.
- [x] Six rose-themed room choices with photos, capacities and date-based estimates. Current pricing logic applies weekend rates Friday through Sunday.
- [x] Whole-house, individual-room and mixed-room WhatsApp enquiries. Generated labels and room names are English in all languages. Free text stays as entered. The guest reviews and sends the draft. The form has no live inventory or booking confirmation backend.
- [x] Static translated HTML, localized titles and descriptions, canonical links, reciprocal hreflang, sitemap and robots file. JSON-LD currently includes LodgingBusiness, PostalAddress and WebPage linked by a shared guesthouse ID.

## Owner-confirmed facts

- Exclusive bookings reserve the property for one group. There are 20 en-suite rooms and approximately 60 overnight guests. Daytime event capacity requires separate confirmation.
- Three floors with a lift and wheelchair access. The first and second floors each have 10 guest rooms and identical layouts. The exact room-type distribution is unknown.
- Back garden, indoor gathering areas and second-floor deck. Confirm event arrangements with the hosts. No barbecue facilities currently.
- Complimentary parking for up to 10 cars inside the compound, with additional parking outside. Free Wi-Fi, lobby coffee and tea. Snacks and refreshments available. Breakfast excluded.
- Check-in from 2 pm, checkout by noon, reception staffed until 10 pm. No late-night walk-ins.

## Open work

### Before launch

- [ ] Confirm the reservation number with the owner. The preview currently uses `+60172619990`. Keep the form, footer and structured data consistent. Verify room rates, capacities, address, map pin and contact details.
- [ ] Obtain a whole-house starting rate and conditions. Until confirmed, quote on enquiry. Keep approximate overnight capacity distinct from maximum event attendance.
- [ ] Review proposed schema additions. Start with WebSite, ContactPoint and amenityFeature. Model the exclusive stay and six room types with Accommodation, HotelRoom, BedDetails, ImageObject and relevant offers where supported by visible facts. Consider Service for group enquiries. Keep entity IDs consistent across languages. Avoid unverified availability, ratings and pricing.
- [ ] Review translations and all photo captions. Check rights and attribution for bundled assets before wider reuse.

### When the domain is ready

- [ ] Confirm the permanent HTTPS origin and production host. In a release checkout, replace the example domain in `PUBLIC_ORIGIN=https://example.com python3 build.py` and publish `dist/` at the root. Setting a custom origin enables indexing. Leave the variable unset on previews.
- [ ] Check production canonicals, language links, image URLs, JSON-LD IDs, sitemap and robots directives. Verify no preview URLs or noindex remain in production output. Plan redirects from the original host if controlled by the owner.
- [ ] Validate with [Schema.org Validator](https://validator.schema.org/) and [Google Rich Results Test](https://search.google.com/test/rich-results). Verify Search Console, submit the production sitemap and inspect all three URLs.
- [ ] Obtain Google Business Profile access, reconcile business details, then add verified map coordinates and official profile links.
- [ ] Track group enquiry opens and WhatsApp clicks separately from confirmed bookings. Exclude guest notes and personal details from analytics.

### Later, after photography

- [ ] Collect exterior, deck, garden, parking, lobby, accessibility and host photos. Current house illustrations are artistic impressions.
- [ ] Get the room-by-room layout before drawing a floor plan. Revisit dedicated group pages only when the owner wants to expand.

## Regression checklist

- Run `python3 build.py` with PUBLIC_ORIGIN unset. A fresh checkout should have no generated diff. Run `node --check dist/garden.js` and `node --check dist/languages.js` if Node is available.
- Test all three languages on desktop and narrow mobile screens. Check navigation, rose timing at Our Story, reverse scrolling, reduced motion and accordion transitions.
- Switch through all six rooms. Check the selected photo, guest count, bed description, date fields and weekday/weekend totals.
- Review whole-house, single-room and mixed-room drafts in each language. Check dates, guest counts and special characters without sending test messages to the hosts.
