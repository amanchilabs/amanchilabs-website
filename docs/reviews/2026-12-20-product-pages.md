# Product pages: decisions, claims and provenance (2026-12-20)

## Approach
The homepage stays the existing React/Vite view. Product and legal pages are hand-editable static HTML in `public/apps/` with one shared stylesheet (`public/assets/styles.css`), no script. Vite copies them into `dist` unchanged, so the Render build command (`npm run build`) and publish directory (`dist`) do not change. The repository has no `public/index.html`; `index.html` stays at the root.

## Differentiation and Simplicity Check
1. Simpler than the alternative (rewriting the site as plain HTML): keeps the accepted design and deployment as they are.
2. Removes: any hosting reconfiguration; a second stylesheet per product.
3. First visit: each product has one page with honest status, features and support.
4. $0 recurring; no new dependency, service or runtime.
5. No analytics or new data collection. Unreleased features are labelled.
6. Alternative: convert the homepage to static HTML later if the owner wants React removed; not needed for launch.

## URL map
| Product | Page | Privacy | Terms |
|---|---|---|---|
| DermaPrivate | `/apps/dermaprivate/` | `/apps/dermaprivate/privacy/` redirects to `https://www.dermaprivate.app/privacy/` | `/apps/dermaprivate/terms/` redirects to `https://www.dermaprivate.app/terms/` (draft there) |
| CampingTally | `/apps/campingtally/` | `/apps/campingtally/privacy/` (draft, noindex) | `/apps/campingtally/terms/` (draft, noindex) |
| LLCBookKeepingTaxReturn | `/apps/llc-tax/` | `/apps/llc-tax/privacy/` (draft, noindex) | `/apps/llc-tax/terms/` (draft, noindex) |

Support for all three: `support@amanchilabs.com`; each page has `#support`. Existing `/privacy.html` and homepage hashes (`#derma`, `#camping`, `#llc-tax`, `#wealth`) are unchanged.

## Claim sources
- DermaPrivate: `dermaprivate-website` branch `feature/web-retailers-fonts-content-20261219` (`index.html`, unpublished 2.0 beta copy) and the live privacy policy. Not independently verified against an accepted app build.
- CampingTally: `release_dev` `0bc602b` capability readiness matrix and continuity rev 25; subscription terms from the owner assignment and store configuration record.
- LLC: the previous homepage description; `COMMERCIAL-POLICY-v1.0.md` price is deliberately not published.

## Asset provenance
| File | Source |
|---|---|
| `dermaprivate/icon.png` | `dermaprivate-website/assets/brand/app-icon.png` |
| `dermaprivate/screenshots/welcome.jpg` | `dermaprivate-website/assets/screenshots/welcome-2.0.png` |
| `campingtally/icon.png` | `camping-tally` iOS AppIcon 1024 (approval not confirmed) |
| `campingtally/screenshots/campsite-illustration.jpg` | `camping-tally/app/assets/images/s001_hero_campsite.png` (artwork) |
| `llc-tax/icon.png` | `llc-bookkeeping-taxreturn/assets/branding/exports/app-icon.png` |

## Open before production
Owner approval of screenshots and icons; legal review of the four drafts; DermaPrivate terms finalisation; reconcile the live dermaprivate.app copy (advertises a 14-day Pro trial) with 2.0 commercial policy; confirm legal entity spelling ("Amanchi Labs LLC" used, matching published legal text).

## Independent review
A separate read-only agent reviewed `9092542` and reported eight findings (backup statements in two privacy drafts, DermaPrivate policy/affiliate/AI qualifiers, camera wording, redirect-page SEO, email subjects). All eight were addressed in the following commit. It did not run tests or a browser, and it did not re-review the fixes.
