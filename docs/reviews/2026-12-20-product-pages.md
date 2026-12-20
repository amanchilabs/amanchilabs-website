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
| Product | Product page (deployed) | Privacy | Terms |
|---|---|---|---|
| DermaPrivate | `/apps/dermaprivate/` | `/apps/dermaprivate/privacy/` redirects to `https://www.dermaprivate.app/privacy/` (the only effective text, still the 1.x policy) | none on this site; canonical is `https://www.dermaprivate.app/terms/`, which calls itself a draft, so it is not linked |
| CampingTally | `/apps/campingtally/` | not deployed (draft in `docs/legal-drafts/`) | not deployed (draft in `docs/legal-drafts/`) |
| LLCBookKeepingTaxReturn | `/apps/llc-tax/` | not deployed (draft) | not deployed (draft) |

Intended permanent routes once approved: `/apps/campingtally/{privacy,terms}/`, `/apps/llc-tax/{privacy,terms}/`. Support for all three is `support@amanchilabs.com`; each page has `#support` (CampingTally support URL: `https://amanchilabs.com/apps/campingtally/#support`). Existing `/privacy.html` and homepage hashes (`#derma`, `#camping`, `#llc-tax`, `#wealth`) are unchanged. Draft legal text and the six-document review package are in `docs/legal-drafts/` (`LEGAL-REVIEW-PACKAGE.md`). A test fails if a draft appears in `dist/` or is linked from a product page.

## Claim sources
- DermaPrivate: `dermaprivate-website` branch `feature/web-retailers-fonts-content-20261219` (unpublished 2.0 copy) and the live privacy policy. Commercial record: `dermaprivate/docs/phase5/PRO-CAPABILITY-MATRIX.md` (2026-12-11, $9.99 one-time Pro, customer-owned AI keys, no app-level trial). The page is price-neutral. Not verified against an accepted app build.
- CampingTally: CampingTally continuity rev 31 (`90be314`) and the CampingTally agent's confirmation on 2026-12-20; subscription disclosure from the owner-approved in-app text.
- LLC: previous homepage description narrowed after the LLC agent's reply on 2026-12-20 (no optional AI, no available backup/export/deletion, tax figures not validated, no store release or pricing).

## Asset provenance
| File | Source |
|---|---|
| `dermaprivate/icon.png` | `dermaprivate/assets/brand/icon.png`, the icon configured in the app's `app.config.ts`, resized to 256 px |
| `dermaprivate/screenshots/welcome.jpg` | `dermaprivate-website/assets/screenshots/welcome-2.0.png` (unchanged; no accepted-build replacement exists) |
| `campingtally/icon.png` | `camping-tally/app/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024@1x.png`, SHA-256 `549fb1ba...b0c1`, resized to 256 px; the CampingTally agent confirmed it is the shipped icon |
| `campingtally/screenshots/campsite-illustration.jpg` | `camping-tally/app/assets/images/s001_hero_campsite.png` (artwork, labelled as such) |
| `llc-tax/icon.png` | `llc-bookkeeping-taxreturn/assets/branding/exports/app-icon.png`, SHA-256 `296866e7...2734`, resized to 256 px; no owner approval record found by the LLC agent |

No screenshot of the LLC app is used (no build is accepted). The Stage 2 DermaPrivate captures are not used (QA build, affiliate product imagery). Authentic CampingTally screenshots from `90be314` have been requested.

## Test stability note
The keyboard test failed once when it ran alongside another test file. The cause was a test timing assumption: after a view change the app moves focus to the new heading two animation frames later (intended behavior), and the test did not wait for it, so a late move could take focus from the controls the test had just focused. The test now waits for that focus before continuing. No keyboard assertion was weakened and the application code is unchanged. The cause was found by reading the code, not by reproducing the failure.

## Open before production
See `docs/legal-drafts/LEGAL-REVIEW-PACKAGE.md`. Owner decisions: registered legal entity name, CampingTally terms wording, DermaPrivate 2.0 legal approval, merge and deploy authorization, image approvals.

## Independent review
A separate read-only agent reviewed `9092542` and reported eight findings (backup statements in two privacy drafts, DermaPrivate policy/affiliate/AI qualifiers, camera wording, redirect-page SEO, email subjects). All eight were addressed in the following commit. It did not run tests or a browser, and it did not re-review the fixes.
