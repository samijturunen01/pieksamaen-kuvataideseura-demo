# PROJECT STATUS – Pieksämäen Kuvataideseura ry

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Pieksämäen Kuvataideseura ry (Y-tunnus 0932658-4) |
| Original website | https://www.pieksamaenkuvataideseura.fi/ (WordPress) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/pieksamaen-kuvataideseura-demo |
| Live demo | https://samijturunen01.github.io/pieksamaen-kuvataideseura-demo/ |
| Starter | Hades Design Technical Starter v2.3.1 (`package.json → hadesStarter`), initialised 2026-12-04 |

## Project-specific requirements and user instructions

- User prompt: "Read `C:\VERKKOSIVUT\Prompt.md` and follow its instructions. Target website Pieksämäen Kuvataideseura ry. Build the Apollo package." (2026-12-04)
- Speculative demo, footer-only "Konseptidemo", noindex, mock form.
- "Do not link content to the previous website – if they take our website, they don't need their old site." (2026-12-05) – all links to pieksamaenkuvataideseura.fi removed.

## Conversion strategy

Primary goal: membership (supporting 26 € / artist 35 € / company 100 €). Secondary: exhibition-slot inquiries (Abeli, library, Veturitori), studio and course inquiries, exhibition visits. Details: docs/CONVERSION_STRATEGY.md.

## Brand kit

- **Logo colours** (measured as cluster averages from `source-assets/original/brand/pks-60-vuotta-original.jpg`, cross-checked with `pks-logo-rgb-original.jpg`): apricot **#F6A957**, coral **#EF7E3A**, ember **#EC6502**, flame **#EF7B00** (the "I" and the umlaut dots); lockup grey **#555553** ("60 VUOTTA").
- **Tokens** (`src/styles/index.css`): apricot/coral/ember/flame = the logo colours; graphite #555553 = lockup grey (secondary text); rust #A64300 = ember darkened for text (5.8:1 on paper, derived); paper #FFF8F1, wash #FCEBDA, line #EBD3BE, ink #2A1A10 = neutrals tinted toward the logo oranges; night #1F140D / night-2 #2B1C12 = dark sections, from the brand-in-the-wild art-school posts (orange brush swirls on near-black); dim #D9C6B6 = text on night. The logo is designed for white → light base.
- **Fonts:** *Outfit Variable* (display, nav, buttons) echoes the wordmark's geometric, monoline, all-caps construction (round S, straight-sided letters); *Bitter Variable* (body, big numerals) echoes the bracketed slab of the "60 VUOTTA" lockup. Pairing not used in any earlier Hades Design project (checked all `C:\VERKKOSIVUT\*\package.json`; the sister art-society demo Arttiimi uses Bodoni Moda + Jost).
- **Motifs from the logo:** (1) the colour bar – the four oranges side by side (print control strip), section dividers and footer; (2) the banded stem of the E (alternating light/deep blocks) – `.stem` markers; (3) the apex triangle of the crossbar-less Λ – list markers (`.apex-list`), timeline markers; (4) the translucent tonal blocks – photo-frame corners (`.frame`), active nav underline; (5) the whole Ä glyph (traced layers) – hero moment, 404, favicon, closing CTA.
- **Logo files:** `public/logo.svg` (traced per colour layer from the 2560 px original, RDP-simplified, 58 kB, compared 1:1), `src/data/glyph.ts` (first Ä, layered), `public/favicon.svg` (Ä), `public/og.jpg` (official 60-year lockup). Theme colour `<meta name="theme-color" content="#EC6502">` in index.html (ember).
- **Brand in the wild:** Facebook graphics use the orange wordmark on white, orange watercolour washes (the association's own textures IMG_2033–2057, used here for the "60" numeral and the closing band), orange brush swirls on near-black for the art school, a high-contrast serif in jubilee posts; the new identity (2025) is by Henna Tarkiainen.
- **Voice:** warm, inviting, community-first; "me" / "seura"; addresses the reader with *sinä* ("Tule mukaan!", "Haluatko…"); many "Tervetuloa!"; existing slogan **"Taide yhdistää. Taide inspiroi. Taide kuuluu kaikille."** and jubilee theme **YHDESSÄ** – both used on the site.

## Creative direction

**"Vedos – neljä oranssia kohdalleen"** (a print proof: four oranges in register). The logo's letters are built of translucent tonal blocks; the site treats them as layers of a colour print – a nod to the association's printing press and printmaking courses. Signature hero moment **"Kohdistus"**: the Ä's layers start out of register and slide into place (≈1.25 s, CSS only, `html.intro`), H1/CTA/nav untouched. Light paper base, generous editorial type, night sections for the jubilee and booking blocks.

## Current phase

Phase 13–14 – deployment and handover.

## Completed

- Research: website (all pages/posts/media via REST API), Facebook (posts + 83 photos), Google Maps listing, PRH, Poleeni, Visit Pieksämäki.
- Pages: Etusivu, Näyttelyt, Taiteilijoille (+ Galleria Veturitori, Galleria Abeli, Kuukauden taiteilija, Työhuone), Kurssit, Jäsenyys, Seura (+ Historia and 30 history articles), Yhteystiedot, Tietosuojaseloste, 404.
- Features: "Nyt esillä" (date-aware), programme tabs, open-slot list, comparison table, membership cards, copyable payment details, FAQ (FAQPage JSON-LD), preselectable inquiry form (topic/membership/venue/period), click-to-load venue map, parallax drift, scroll reveals.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (+ PDF, visually inspected).
- Tests: `npm run validate` green (139 browser tests incl. 16 site-specific in `tests/site/`).

## Remaining

- Production only after customer approval (see "Production readiness" in the handover).

## Design decisions

- Hero photo: eco-print course group (community + colour) rather than an empty gallery.
- No Google reviews (single 1-star rating) – member quotes from the history blog instead, verbatim with links.
- No links to the association's current site (it will be replaced, 5.12.2026 user instruction, now in Master Prompt §2).
- Online history migrated (5.12.2026, user request "add the Historia page and rules PDF"): `/seura/historia` (index: documents + 29 member texts) and one page per text (30 incl. Mervi Riikonen's essay). Bodies are per-article JSON chunks loaded with React.lazy and **no Suspense boundary**, so the prerendered HTML is complete (a boundary made React stream a fallback + swap script). Runs of consecutive pictures render as a two-column grid. 40-year history PDF and rules PDF are self-hosted in `public/files/`; the rules PDF is generated by `npm run rules:pdf` from `source-assets/original/documents/seuran-saannot.txt`. Home member quotes link to their full texts again (internal). Footer has a "Historia" link.
- Studio address shown (Kuusitie 41, course venue); postal address Saarantie 10 shown as text only, never on the map.

## Known issues

- Programme data is static (checked 4.12.2026) – "Nyt esillä" follows the date in the browser but needs manual updates when the association publishes new programmes.

## Asset permissions

All photos and logos are the association's own (website / own Facebook page) – covered by the master prompt's authorisation. See docs/ASSET_PROVENANCE.md.

## Testing status

`npm run validate`: lint, typecheck, 134 unit tests, build (43 routes), check-dist (0 errors, 0 warnings), check:secrets, 271 Playwright tests (desktop, mobile, production-preview; 1 skipped) – all passing (2026-12-05).

## Deployment status

Deployed 2026-12-04 via `deploy.yml` (DEPLOY_ENABLED=true on this repository only; Pages source GitHub Actions). CI and deploy runs green (139 tests in CI). Live check: all routes 200, unknown URL 404, noindex on every page, footer "Konseptidemo"; `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop` → 70 passed, 1 skipped.

Redeployed 2026-12-05 (commit 379a8d2, links to the old website removed): CI and deploy green; all 12 live routes return 200 with zero references to pieksamaenkuvataideseura.fi; live site tests 9/9 passed.

Redeployed 2026-12-05 (commit 9006240, Historia page + 30 articles + rules PDF): CI and deploy green; /seura/historia, articles and both PDFs return 200 live (PDFs application/pdf); live site tests 12/12 passed, no page references the old domain.

## Next recommended action

Present the demo and the PDF report to the association; collect the confirmations listed in docs/CONTENT_SOURCES.md.
