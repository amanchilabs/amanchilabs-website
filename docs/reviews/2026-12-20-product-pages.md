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
- DermaPrivate: `dermaprivate-website` branch `feature/web-retailers-fonts-content-20261219` (unpublished 2.0 copy) and the live privacy policy. Commercial direction (owner-approved Dec 21, 2026, superseding historical $9.99 one-time Pro copy): $9.99/year or $0.99/month with first-year-free launch direction, preserving existing purchaser rights; exact offer/renewal/activation pending release.
- CampingTally: CampingTally continuity rev 31 (`90be314`) and the CampingTally agent's confirmation on 2026-12-20; subscription disclosure from the owner-approved in-app text.
- LLC: previous homepage description narrowed after the LLC agent's reply on 2026-12-20 (no optional AI, no available backup/export/deletion, tax figures not validated, no store release or pricing).

## Asset provenance
| File | Source |
|---|---|
| `dermaprivate/icon.png` | `dermaprivate/assets/brand/icon.png`, the icon configured in the app's `app.config.ts`, resized to 256 px |
| `dermaprivate/screenshots/discover-skincare.jpg` | `/Volumes/T7/amanchilabs-storage/dermaprivate-stage2-screenshots-20261219/followup-9eb7c51/iosn3-92-01-discover-landing.png` (iOS beta Stage 2 `9eb7c51`, Dec 19, 2026), resized to 600 px wide (600x1304, 134 KB), zero third-party bottle imagery |
| `dermaprivate/screenshots/saved-products.jpg` | `/Volumes/T7/amanchilabs-storage/DP2-BETA-2026-12-13/flow-results/ios/18-saved-shopping-screen52.png` (iOS beta flow `18-saved-shopping-screen52`, Dec 13, 2026), resized to 600 px wide (600x1304, 101 KB), zero third-party bottle imagery |
| `campingtally/icon.png` | `~/Documents/amanchilabs-storage/camping-tally/website-assets-20261220/icon/campingtally-app-icon-1024.png` (from `camping-tally/app/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024@1x.png`, SHA-256 `549fb1badba77c0e5d0876b01ca7fe58f8c374aaf4dd1747cab4a9e677a5b0c1`, verified), resized to 256 px |
| `campingtally/screenshots/trip-day-plan.jpg` | `~/Documents/amanchilabs-storage/camping-tally/website-assets-20261220/ios/04-trip-day-plan.png` (from accepted `camping-tally` `release_dev` `90be314`, synthetic data, SHA-256 verified), resized to 600 px wide (600x1304, 110 KB) |
| `campingtally/screenshots/event-expenses.jpg` | `~/Documents/amanchilabs-storage/camping-tally/website-assets-20261220/ios/07-expenses.png` (from accepted `camping-tally` `release_dev` `90be314`, synthetic data, SHA-256 verified), resized to 600 px wide (600x1304, 110 KB) |
| `llc-tax/icon.png` | `llc-bookkeeping-taxreturn/assets/branding/exports/app-icon.png`, SHA-256 `296866e7...2734`, resized to 256 px; no owner approval record found by the LLC agent |
| `llc-tax/screenshots/business-center.jpg` | `/Volumes/T7/amanchilabs-storage/LLCBookKeepingTaxReturn/batch04-p1-p3-20261220/results-passing-and-failed.tgz` (`ios-batch04-checkin/33-monthly-setup/2026-12-20_215640/33-monthly-setup/takeScreenshot/monthly-setup.png`, Batch 04 `1ecf91b`, synthetic data), resized to 600 px wide (600x1304, 121 KB) |
| `llc-tax/screenshots/monthly-close.jpg` | `/Volumes/T7/amanchilabs-storage/LLCBookKeepingTaxReturn/batch03-wave3-20261220/results.tgz` (`results/ios-batch03-monthly/34-monthly-checkin/2026-12-20_120315/34-monthly-checkin/takeScreenshot/monthly-closed.png`, frozen candidate `27e36b1`, synthetic data), resized to 600 px wide (600x1304, 116 KB) |

All six screenshots are authentic native iOS simulator captures from synthetic/test data, clearly labelled as beta or development builds.

## Test stability note
The keyboard test failed once when it ran alongside another test file. The cause was a test timing assumption: after a view change the app moves focus to the new heading two animation frames later (intended behavior), and the test did not wait for it, so a late move could take focus from the controls the test had just focused. The test now waits for that focus before continuing. No keyboard assertion was weakened and the application code is unchanged. The cause was found by reading the code, not by reproducing the failure.

## Open before production
See `docs/legal-drafts/LEGAL-REVIEW-PACKAGE.md`. Owner decisions: registered legal entity name, CampingTally terms wording, DermaPrivate 2.0 legal approval, merge and deploy authorization, image approvals.

## Independent review
A separate read-only agent reviewed `9092542` and reported eight findings (backup statements in two privacy drafts, DermaPrivate policy/affiliate/AI qualifiers, camera wording, redirect-page SEO, email subjects). All eight were addressed in the following commit. It did not run tests or a browser, and it did not re-review the fixes.

### Targeted review of the corrections (second pass)
A separate read-only agent reviewed `aab559d` (the diff from `134e40b`, the final HTML, the drafts and both test files). Verdict: **PASS WITH FINDINGS**, no blocker. It confirmed the draft boundary, the DermaPrivate redirects, the approved CampingTally disclosure wording, the backup and recovery statements, route preservation and that all eight earlier fixes still hold. It did not run builds or tests or fetch live pages. Its two Medium and five Low findings were corrected in the following commit: the LLC page and homepage card no longer mention "optional intelligence features" or "tax preparation support", the LLC privacy draft no longer implies export, the DermaPrivate card no longer mentions AI suggestions, and the tests now assert the exact sitemap entries, the full redirect metadata and absolute-URL links to drafts. Those last corrections were checked by the full browser suite (22/22), not by a third review.

## Proposed production deployment contents (not authorized, not merged)
Static additions: `/apps/dermaprivate/`, `/apps/dermaprivate/privacy/` (redirect), `/apps/campingtally/`, `/apps/llc-tax/`, `/assets/styles.css`, three `icon.png` files, `discover-skincare.jpg`, `saved-products.jpg`, `trip-day-plan.jpg`, `event-expenses.jpg`, `business-center.jpg`, `monthly-close.jpg`. Modified: `/sitemap.xml` and the React bundle (homepage product order, summaries, links to the product pages). Not deployed: all CampingTally and LLC privacy and terms drafts and the DermaPrivate terms route. Unchanged: `/privacy.html`, hash routes, favicon and brand files.
Render auto-deploy: not verifiable from here (no Render access). A static site connected to a branch normally deploys on each push to it, so assume merging to `main` publishes. Confirm the connected branch and auto-deploy setting in the Render dashboard before merging.
Because the DermaPrivate, CampingTally and LLC pages ship together, a product page can be held back by deleting its directory and its sitemap line and changing its homepage link.
