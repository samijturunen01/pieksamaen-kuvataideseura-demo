# Conversion measurement – Pieksämäen Kuvataideseura ry

Internal document. **No analytics, pixels or cookies are active in the demo.** The starter's `track()` calls are no-ops until an approved, consent-based analytics tool is configured in production (Zeus add-on or separate agreement).

## Primary conversion metric

Membership inquiries: successful form submissions with `topic = jasenyys` (+ the membership type). Confirmed joins (fee paid) are counted by the association's treasurer – the website cannot see payments.

## Secondary metrics

- Exhibition slot inquiries (`topic = nayttelytila`, by venue) and Veturitori phone/email clicks
- Studio and course inquiries
- `phone_click`, `email_click` (location only, no numbers or addresses)
- `cta_click` (location + label) – hero, header, membership cards, venue pages
- `map_load`, directions link clicks (exhibition visits)
- Copy of payment details (`cta_click` with label `copy_Tilinumero` / `copy_Viite`)

## Event definitions (already wired in the code)

| Event | Where | Parameters |
|---|---|---|
| `cta_click` | CtaLink everywhere, payment copy buttons | `location`, `label` |
| `phone_click` / `email_click` | PhoneLink / EmailLink | `location` |
| `form_start` | first input in the inquiry form | `form` |
| `form_validation_error` | failed submit | `form`, `fields` (count) |
| `form_submit_success` | backend confirmed `{ ok: true }` | `form` |
| `map_load` | click-to-load map | – |
| `page_view` | each route (PageViewTracker) | path |

Micro-conversions (clicks, form starts) are not completed memberships or bookings. Revenue (fees, rents) is measured outside the website.

## Implementation requirements

- Customer approval of the analytics tool and the privacy notice text; consent UI before any tracking.
- `ANALYTICS_ID` as a GitHub repository variable; production mode; integration selected in `site.config.ts`.
- No personal data in events (the starter's sanitiser enforces this).

## Baseline

No baseline exists: the current WordPress site has no analytics visible to us. **No lab speed baseline was measured for the demo** (speed is built in by the starter's rules; real-visitor speed can be followed after launch).

## Optimisation ideas after launch

- Hero headline and CTA wording ("Liity jäseneksi" vs. "Liity kannattajajäseneksi 26 €").
- Order of the four paths on the home page.
- Whether the open-slot list fills 2027 slots faster.
- Mobile: share of phone/SMS contacts vs. form.
