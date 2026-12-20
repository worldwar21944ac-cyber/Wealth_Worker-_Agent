# SHIP LIST — Wealth Worker / KnockoutForever

**Freeze window:** 7 days from approval  
**Selected repository:** `worldwar21944ac-cyber/Wealth_Worker-_Agent`  
**Production target:** `https://knockoutforever.com`  
**Execution branch:** `ship/core-engine-freeze`  
**Scope rule:** Exactly three active tickets. No fourth ticket, parallel prototype, new schema, migration, side-system, or unrelated feature is authorized during this freeze.

## Active tickets

### TICKET 1 — Core Engine
**Status:** BLOCKED — production-source reconciliation required  
**Owner:** Builder  
**Objective:** Make the existing Wealth Worker core safe and coherent for a real user intake-to-checkout path, reusing existing Worker, existing bindings/secrets, and existing data structures.

**Allowed scope**
- Inspect and reconcile repository source with the currently deployed Cloudflare Worker and its bindings.
- Repair only the existing request flow, server-side validation, authorization, and handoff needed by the existing checkout integration.
- Use the existing `WEALTH_WORKER_GRANT_TOKEN` secret binding if confirmed by deployed configuration; never hardcode or expose credentials.
- Preserve existing schemas and existing D1/KV/R2 resources. No new schema or database migration.
- Add focused tests for the changed path.

**Pass**
- Existing production source and deployed Worker identity/configuration are reconciled with evidence.
- Core route accepts a valid test-mode/synthetic intake and rejects malformed/unauthorized input.
- No credential is embedded in source or returned to the browser.
- Existing data model and bindings are reused; tests and static checks pass.

**Fail**
- Production source cannot be identified; checkout ownership or auth boundary is ambiguous; a new schema/resource is required; tests fail; or the change would require an unapproved production mutation.

**Target URL:** `https://knockoutforever.com` (code only; no production deployment in this ticket).

### TICKET 2 — Front Door & Checkout
**Status:** QUEUED  
**Owner:** Builder  
**Objective:** Connect the existing public landing/intake surface to the existing checkout Worker and existing Stripe integration, without adding a parallel payment system.

**Pass**
- A real user can submit the defined intake on the existing front door.
- Checkout is created only in Stripe test mode until separate production approval.
- Success, cancel, and error paths return to the correct public URLs.
- No charge is created in live mode.

**Fail**
- Existing checkout Worker or Stripe account wiring cannot be verified; test-mode checkout fails; or any live-mode mutation/charge would be required.

**Target URL:** `https://knockoutforever.com` → existing checkout route `https://checkout.knockoutforever.com`.

### TICKET 3 — Live Smoke Test & Outreach
**Status:** QUEUED  
**Owner:** Verifier / Packager  
**Objective:** Independently verify the complete user-input-to-test-checkout path and prepare the first 10-buyer outreach packet.

**Pass**
- Automated smoke test returns binary PASS against a preview/staging deployment.
- Evidence records request/response, checkout test-session result, commit SHA, and rollback instructions.
- Outreach copy and 10-buyer target list are ready; no message is sent without separate approval.

**Fail**
- Any route, validation, checkout, security, or rollback check fails; or test evidence is incomplete.

**Target URL:** `https://knockoutforever.com` (production URL remains unchanged until separate release approval).

## Ticket 1 — evidence and current blocker

Read-only inspection confirms the following:

- Repository `main` contains `src/index.js`, `wrangler.jsonc`, one existing D1 migration, and focused crawler-pricing tests. The latest repository commit observed on `main` is `ca56dffd72a420359079c7d8c34d1a8cb61b0cb8`, dated 2026-10-01.
- Repository `wrangler.jsonc` declares Worker `wealth-worker`, `workers_dev: true`, and preview environment values; it does not declare the deployed `AUDIT_DB`, `HYPERDRIVE`, or production secret bindings observed in Cloudflare.
- Cloudflare account `fd6f05d3bbca4cc5f175ca4f7154552b` has `wealth-worker` version 24 (created 2026-09-10), with `AUDIT_DB`, `HYPERDRIVE`, and secret bindings `INTERNAL_GRANT_KEY`, `UNIT_API_TOKEN`, `UNIT_API_TOKEN_PROD`, and `VAULT_TOKEN`. The Worker has no custom route in the account's script listing.
- The same account has `wealth-worker-commerce` version 57 (created 2026-10-01), with `WEALTH_WORKER_GRANT_TOKEN` and preview-related plain-text bindings. It owns `checkout.knockoutforever.com/*`.
- The public apex route `knockoutforever.com/*` is assigned to `knockout-homepage`, not to the repository's `wealth-worker` script.
- The Cloudflare connector exposes deployment/version metadata and binding names, but its raw Worker-script download response is not available to this execution. Therefore the actual deployed source for the homepage and checkout Workers cannot be compared with repository files yet.
- Repository source also contains an unused hard-coded vault token constant and calls `hardwareVault()` / `HARDWARE_CATALOG` in code paths whose definitions are not present in the inspected file. These are repository findings, not proof of a production defect because source parity has not been established.
- The repository has no root `test` script; its package scripts expose `dev`, `deploy`, and `check`. Existing focused test file is `tests/crawler-pricing.test.js`.

**Blocking capability:** Obtain the actual deployed source bundle for `knockout-homepage`, `wealth-worker-commerce`, and (if relevant) `wealth-worker`, or establish a source-control link/commit identity for each. Until then, no code change can safely be represented as a repair to production source.

**Next action:** Builder continues read-only reconciliation through an available source export or a Cloudflare source-download path that returns the script bundle. Do not deploy, change routes, touch D1/KV/R2, or perform Stripe live-mode writes while blocked.

## Release boundary

- This branch is not a production release.
- No production Worker upload, route/DNS change, D1/KV/R2 mutation, Stripe live-mode write, live charge, or production cutover is authorized by this ticket approval.
- Any production cutover requires a separate approval after a release packet contains the exact diff, successful independent smoke-test evidence, and rollback step.
- Work outside these three tickets is rejected during the freeze.
