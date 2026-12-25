# Hyderabad rental shortlist

2 and 3 BHK rentals for a family of four in Narayanguda, Chikkadpally (RTC X Roads), Himayatnagar, Ashok Nagar, VST, Shivam Road, DD Colony, Kachiguda, Barkatpura, Gaganmahal and Liberty, plus a "next door" group for neighbouring localities, collected from NoBroker, SquareYards and RealEstateIndia on 26 Oct 2026 and last refreshed on 25 Dec 2026 by searching NoBroker around each area, newest first, plus SquareYards' pages for the same areas. Only listings their owners posted or re-posted in the 14 days up to 25 Dec (11 Dec onwards) are included, each checked open on 25 Dec; the pages also hide any listing once it passes 14 days old. A listing's area is the owner's stated locality, and its map pin must also sit within 3.2 km of Himayatnagar.

- `docs/report.html`: the detailed shortlist page (open it in a browser). It covers listings whose photos show an Indian-style toilet, clean listings to ask about, the full filterable list, and a checklist for the visit.
- `docs/index.html`: a compact, phone-friendly version that opens on the homes: four summary tiles (top picks, Indian toilet, up to ₹20k, new), search and areas, cards or a short list, with the other filters (including a posted-date range) folded behind Filters, copying (as a message or spreadsheet rows) behind Copy, and saved collections behind the heart. Tap or long-press a home for a quick look: every photo in a full-screen, zoomable viewer, the main facts, the map pin with directions, and the owner contact link. Photos load from NoBroker. Collections stay in the browser; turning on sync (Manage → Turn on sync) gives a private link that keeps them the same on other phones and browsers, stored in Supabase.
- `listings.csv`: all 224 listings with rent, deposit, size, floor, water, lift, power backup, move-in date, when the listing was last checked open, link, whether an Indian-style toilet appears in the photos, and a condition note.

The site is hosted on Vercel at https://rcheck-cyan.vercel.app (project `rcheck`, root directory `docs`, no build step); every push to this branch redeploys it. The same `docs` folder also works with GitHub Pages (Settings → Pages, deploy from this branch's `/docs` folder).

Every home shows whether it was still open the last time its listing was opened, with the time, and the owner's move-in date. That line changes from "Available now" to "Was open 25 Dec" from the next day, because the pages can't check NoBroker by themselves.

Owner names and phone numbers are not included: both sites show them only to logged-in users (on a phone, NoBroker's red "Contact" button and then "Get Owner Details"; "View Number" on SquareYards). "Get number" on each home opens its listing.

## Collection sync

Sync uses the `roadfix-hyderabad` Supabase project: one table, `rentals.collection_sync`, reachable only through the `rentals_get_collections` and `rentals_save_collections` functions. A row is keyed by the SHA-256 of the sync code, so the code itself is never stored. Anyone holding a sync link can read and change that link's collections, so share it only with family.
