# Hyderabad rental shortlist

2 and 3 BHK rentals for a family of four in Narayanguda, Chikkadpally (RTC X Roads), Himayatnagar, Ashok Nagar, VST, Shivam Road, DD Colony, Kachiguda, Barkatpura, Gaganmahal and Liberty, plus a "next door" group for neighbouring localities, collected from NoBroker, SquareYards and RealEstateIndia on 26 Oct 2026 and last refreshed on 22 Dec 2026 by searching NoBroker around each area, newest first, plus SquareYards' pages for the same areas. Only listings their owners posted or re-posted in the 14 days up to 22 Dec (8 Dec onwards) are included, each checked open on 22 Dec; the pages also hide any listing once it passes 14 days old. A listing's area is the owner's stated locality, and its map pin must also sit within 3.2 km of Himayatnagar.

- `docs/report.html`: the detailed shortlist page (open it in a browser). It covers listings whose photos show an Indian-style toilet, clean listings to ask about, the full filterable list, and a checklist for the visit.
- `docs/index.html`: a compact, phone-friendly version with tap filters, a posted-date range, copy buttons (as a message or spreadsheet rows) and saved collections. Long-press a listing (or tap its photo) for a quick look: every photo in a full-screen, zoomable viewer, the main facts, the map pin with directions, and the owner contact link. Photos load from NoBroker. Collections stay in the browser; turning on sync (Manage → Turn on sync) gives a private link that keeps them the same on other phones and browsers, stored in Supabase.
- `listings.csv`: all 222 listings with rent, deposit, size, floor, water, lift, power backup, owner name, link, whether an Indian-style toilet appears in the photos, and a condition note.

The site is hosted on Vercel at https://rcheck-cyan.vercel.app (project `rcheck`, root directory `docs`, no build step); every push to this branch redeploys it. The same `docs` folder also works with GitHub Pages (Settings → Pages, deploy from this branch's `/docs` folder).

Phone numbers are not included: both sites show them only to logged-in users ("Get Owner Details" on NoBroker, "View Number" on SquareYards).

## Collection sync

Sync uses the `roadfix-hyderabad` Supabase project: one table, `rentals.collection_sync`, reachable only through the `rentals_get_collections` and `rentals_save_collections` functions. A row is keyed by the SHA-256 of the sync code, so the code itself is never stored. Anyone holding a sync link can read and change that link's collections, so share it only with family.
