# Legal review package: six product documents (2026-12-20)

Status of everything here: **drafts for owner and qualified legal review. None is effective.** The draft HTML for CampingTally and LLCBookKeepingTaxReturn lives in this folder and is deliberately **not** part of the deployment output (`public/`). Nothing here may be submitted to App Store Connect or Google Play Console.

Entity name: published legal text, these drafts, and the executed Operating Agreement (effective November 21, 2026, per LLCBookKeepingTaxReturn continuity rev 105) use **Amanchi Labs LLC**. Corporate brand headers use "AmanchiLabs LLC". Confirm during owner review that **Amanchi Labs LLC** is the exact registered legal entity name for all app store and legal filings (O-1).

## Permanent URL map and readiness

| Application | Product URL | Privacy Policy URL | Terms of Use URL | Support URL | Current status |
|---|---|---|---|---|---|
| DermaPrivate | `https://amanchilabs.com/apps/dermaprivate/` | `https://amanchilabs.com/apps/dermaprivate/privacy/` (redirects to `https://www.dermaprivate.app/privacy/`) | `https://amanchilabs.com/apps/dermaprivate/terms/` (canonical `https://www.dermaprivate.app/terms/` is still a draft; not linked) | `https://amanchilabs.com/apps/dermaprivate/#support` | Product page & privacy redirect ready; privacy is 1.x policy; 2.0 policy & terms await approval |
| CampingTally | `https://amanchilabs.com/apps/campingtally/` | `https://amanchilabs.com/apps/campingtally/privacy/` (draft) | `https://amanchilabs.com/apps/campingtally/terms/` (draft) | `https://amanchilabs.com/apps/campingtally/#support` | Product page & support ready; privacy & terms drafts in `docs/legal-drafts/` (not deployed) |
| LLCBookKeepingTaxReturn | `https://amanchilabs.com/apps/llc-tax/` | `https://amanchilabs.com/apps/llc-tax/privacy/` (draft) | `https://amanchilabs.com/apps/llc-tax/terms/` (draft) | `https://amanchilabs.com/apps/llc-tax/#support` | Product page & support ready; privacy & terms drafts in `docs/legal-drafts/` (not deployed) |

Local review index: open `docs/legal-drafts/index.html` locally to inspect the four corporate draft HTML documents together.

Common contact: support@amanchilabs.com (owner-approved, per the DermaPrivate checkpoint 3 record; it is the address on all pages).

## 1. DermaPrivate Privacy Policy
- Canonical URL: https://www.dermaprivate.app/privacy/ (the corporate route `/apps/dermaprivate/privacy/` only redirects there).
- Publication status: **live, but it is the 1.x policy** (effective Oct 15, 2026). It is the only effective text, so the redirect stays.
- Authoritative source for the replacement: `dermaprivate/docs/phase5/legal/PRIVACY-POLICY-2.0-DRAFT.md`, `DP2-LEGAL-UPDATE-DRAFT.md`, `LEGAL-REVIEW-NOTES.md`, `PUBLICATION-CHECKLIST.md`. The dedicated-site agent owns publication.
- Behavior that changes from 1.x: encrypted local database and photo vault; no trial in the app; catalog downloaded by shipping country; customer-owned AI keys with a per-request preview; affiliate links disclosed; encrypted user-created backup instead of OS device backups; "Delete all data" scope.
- Unresolved facts: entitlement-service retention and deletion (LEGAL-REVIEW-NOTES, L2); named affiliate networks (Awin only today, Rakuten and CJ unpublished); which AI providers ship (the notes say Groq, the portfolio policy says Groq, OpenAI, Anthropic and Gemini).
- Owner approval: publication date, wording. Legal review: AI provider and affiliate disclosures, retention.

## 2. DermaPrivate Terms of Use
- Canonical URL: https://www.dermaprivate.app/terms/ (no corporate route; the redirect was removed from the deployment because the live page calls itself a draft).
- Publication status: **live page is a self-described draft** (Oct 14, 2026). Until approved, store standard terms apply and the in-app link stays unset.
- Source: `TERMS-OF-USE-2.0-DRAFT.md`.
- Unresolved: disclaimers, liability, governing law and venue (L4); subscription, refund and Pro scope wording; backup-password responsibility.
- Owner approval: Pro model wording. Legal review: all of L4.
- Commercial record (updated December 21, 2026): superseding regular pricing direction is **$9.99/year** or **$0.99/month** with a **first-year-free launch direction** approved, while preserving existing purchaser rights from earlier one-time purchase products. Exact introductory offer eligibility, payment requirements, automatic renewal terms, and migration terms remain subject to explicit confirmation before commercial activation. The corporate page reflects this prerelease direction without claiming unactivated offers are live.

## 3. CampingTally Privacy Policy
- Intended URL: https://amanchilabs.com/apps/campingtally/privacy/ (**not deployed**). Draft: `campingtally-privacy.html`.
- Authoritative source: CampingTally checkpoint rev 31 (branch `feature/campingtally-verified-clubs-entitlements-20261220`, `90be314`), `FUNCTIONAL-CAPABILITY-READINESS.csv`, owner decisions CT-BILL-DEC-06 and S076-D01.
- Current behavior, as the draft states it: records stay on the device; nothing syncs to other members; no nearby exchange, organizer email, in-app backup, restore or export; the app excludes its records from OS backups; no account is created; store purchases are handled by Apple or Google; no analytics or advertising software in the build; permission prompts are photo library (profile picture) and device authentication (App Lock).
- Delete Local Data: the typed-confirmation screen exists, **execution is gated** on accepted secure credential deletion. The draft says "not yet operational". Re-verify before release.
- Unresolved: retention of support email; children and minimum age; regional rights wording; effective date; whether Bluetooth, local-network or location permissions appear when nearby exchange ships (the policy must then be re-issued); Apple and Google data-control requirements (account deletion rules apply to apps that create accounts and CampingTally creates none, so confirm with counsel); store privacy labels and Data safety answers.
- Owner approval: wording, effective date. Legal review: regional rights, minimum age, club-member data about third parties.

## 4. CampingTally Terms of Use
- Intended URL: https://amanchilabs.com/apps/campingtally/terms/ (**not deployed**). Draft: `campingtally-terms.html`.
- Reconciled on December 21, 2026 with the superseding commercial direction: **$79.99/year** or **$8.99/month** organizer subscription, **first-year-free launch direction approved** (replacing the obsolete one-month trial wording), **invited participants remain free**, native-store-managed billing (Apple App Store / Google Play). Exact introductory offer eligibility, payment requirements, automatic renewal terms, and applicability to annual versus monthly plans remain subject to explicit confirmation before commercial activation.
- Not invented: no refund, cancellation, device-ownership, or renewal policy beyond confirmed store terms.
- Unresolved: liability and warranty; refunds beyond store policy; termination, governing law, disputes; minimum age; effective date; exact first-year-free eligibility/renewal terms; whether "Restore Purchases" is named in the terms.
- Owner approval: the final text and whether to name Restore Purchases. Legal review: all items above, plus the club-organizer responsibility and offline-communication limits.
- Support URL for the app: https://amanchilabs.com/apps/campingtally/#support (the product page, which **will** be deployed with the showcase).

## 5. LLCBookKeepingTaxReturn Privacy Policy
- Intended URL: https://amanchilabs.com/apps/llc-tax/privacy/ (**not deployed**). Draft: `llc-tax-privacy.html`.
- Source: LLC checkpoint rev 104 and the LLC agent's reply of 2026-12-20. Local financial records; app excludes records from OS backups; no AI service offered; no purchases.
- Not claimed: native recovery, in-app backup, restore, export or deletion. The LLC agent states these are on governance hold and not certified.
- Unresolved: confirmation against a release build; deletion, backup and recovery controls; support message retention; regional rights; effective date.
- Owner approval: wording and wording of "records stay on your device" for a release build. Legal review: handling of taxpayer identifiers and member information.

## 6. LLCBookKeepingTaxReturn Terms of Use
- Intended URL: https://amanchilabs.com/apps/llc-tax/terms/ (**not deployed**). Draft: `llc-tax-terms.html`.
- Contains the required disclaimer. It states the application does not file returns.
- Unresolved: commercial terms (none exist; no pricing or billing has been approved), liability, warranty, refunds, governing law, effective date.
- Owner approval: commercial model. Legal review: tax-advice disclaimer sufficiency.

## Focused owner clarifications
- O-1: confirm **Amanchi Labs LLC** (from the Nov 21, 2026 Operating Agreement) is the exact registered legal name for all app store and legal documents.
- O-2: approval to name "Restore Purchases" in the CampingTally terms, and the final text for items 3 and 4.
- O-3: DermaPrivate 2.0 policy and terms approval, and which AI providers ship (notes say Groq; portfolio policy lists Groq, OpenAI, Anthropic and Gemini).

## Publication path (after approval)
1. Move the approved draft HTML into `public/apps/<app>/{privacy,terms}/index.html`, remove the draft banner and noindex, add it to `public/sitemap.xml`, add the footer link on the product page.
2. Update `tests/product-pages.spec.ts` (the "unapproved drafts" test lists the draft routes).
3. Merge, deploy with owner authorization, verify HTTP 200 and no draft banner, then send the exact URLs to the CampingTally agent.
