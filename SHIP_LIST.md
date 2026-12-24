# SHIP_LIST.md — 7-Day Commercial Ship Freeze

Repository: `worldwar21944ac-cyber/Wealth_Worker-_Agent`
Default asset: Wealth Worker / KnockoutForever
Target live URL: https://knockoutforever.com
Scope: reuse current Worker, existing code, existing data and schemas. No parallel prototype, new database, or production cutover without separate Principal approval.

## Exactly three active tickets

### T1 — Core Engine: Repair Existing Wealth Worker Product
- **Status:** ACTIVE — first source-security repair implemented on branch `ticket-1-remove-hardcoded-vault-credential`; tests/preview verification pending.
- **Goal:** Keep the current production dashboard and existing routes intact while making the current product's commercial asset/catalog flow safe and ready to connect to checkout.
- **Pass:** Existing source and schemas are inspected; hard-coded access credential is removed from source and replaced with a Worker-secret-only flow; no new D1 schema/database or side-system is introduced; existing product routes remain; automated source checks pass.
- **Fail:** Credential remains in code, existing routes regress, new infrastructure is introduced, or change requires unapproved production deployment.
- **Evidence required:** PR diff, test output, and staging/preview route smoke test.

### T2 — Front Door & Checkout: Real Buyer Intake
- **Status:** ACTIVE — checkout/payment wiring not present in inspected Wealth Worker README/source; design and implementation pending T1.
- **Goal:** Add a buyer-facing product/intake and existing Stripe checkout path using the current asset catalog and existing Stripe account/infrastructure.
- **Pass:** Live product page accepts a real buyer's required information and routes to a configured Stripe Checkout/payment flow; test mode validated end-to-end; no new database or schema unless existing source proves unavoidable and Principal approves.
- **Fail:** Static mockup only, no checkout handoff, invented payment wiring, or any live charge without separate approval.
- **Evidence required:** Source diff, test-mode checkout session evidence, route smoke test, and explicit live-payment approval gate.

### T3 — Live Smoke Test & Outreach
- **Status:** ACTIVE — blocked until T1/T2 verified and production cutover separately approved.
- **Goal:** Verify the approved production URL and prepare buyer outreach for the shipped offer.
- **Pass:** Approved production URL responds; health/product/intake/checkout routes pass; rollback instructions and release packet exist; outreach reaches 10 target buyers and records actual interaction.
- **Fail:** Staging-only URL, docs-only progress, unverified deployment, live charge without approval, or outreach not sent.
- **Evidence required:** Timestamped smoke-test results, release diff, rollback step, and outreach delivery/response record.

## Freeze rules
- These are the only three active tickets. Reject work not tied to T1, T2, or T3.
- Reuse existing code, Worker, data, D1/R2/KV and schemas after inspecting actual bindings and dependencies.
- Do not create databases, tables, buckets, parallel apps, side-systems, or speculative schemas during the freeze.
- Staging, documentation, mockups, and unverified claims do not count as commercial progress.
- No production cutover, customer-facing live payment, or live charge without separate explicit approval.
- Report status only as Proposed, Implemented, Tested, Verified, Released, or Commercially operational—with evidence for each.
