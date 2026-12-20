# SHIP LIST — Wealth Worker / KnockoutForever

**Freeze window:** 7 days from approval  
**Selected repository:** `worldwar21944ac-cyber/Wealth_Worker-_Agent`  
**Production target:** `https://knockoutforever.com`  
**Execution branch:** `ship/core-engine-freeze`  
**Scope rule:** Exactly three active tickets. No fourth ticket, parallel prototype, new schema, migration, side-system, or unrelated feature is authorized during this freeze.

## Active tickets

### TICKET 1 — Core Engine
**Status:** IMPLEMENTED IN BRANCH — TEST EXECUTION PENDING  
**Owner:** Builder  
**Objective:** Repair the existing protected hardware-catalog access flow using the deployed grant-token secret and existing catalog data. This ticket does not add a new payment system or database.

**Implemented**
- Removed the unused hard-coded vault credential and obsolete helper that referenced it.
- Reused the existing Cloudflare secret binding `WEALTH_WORKER_GRANT_TOKEN`, with the prior `VAULT_TOKEN` binding retained only as a compatibility fallback.
- Reconnected the protected catalog route to the existing `HARDWARE_SPEC` catalog and existing `vaultViewer()` page.
- Changed the browser access form to POST the credential in the request body instead of placing it in the URL.
- Kept API access through the existing `x-vault-token` header; query-string credentials are rejected.
- Added content-type validation for form submissions.
- Added focused automated tests and an `npm test` script.

**Pass**
- Existing catalog route returns 401 for missing or invalid credentials.
- Existing grant-token header returns the five existing catalog entries.
- Browser form sends credentials in the POST body, not the URL.
- Unsupported form content types return 415.
- No credential is hard-coded or returned in a response.
- Tests and static checks pass.

**Fail**
- Any test fails; the deployed binding changes; the existing catalog cannot be served; or a new schema/resource is required.

**Verification state:** Tests are committed but have not yet been executed. GitHub reports no check runs for the latest commit. Do not label this ticket Tested or Verified until execution evidence exists.

**Target URL:** `https://checkout.knockoutforever.com` (branch changes only; no deployment in this ticket).

### TICKET 2 — Front Door & Checkout
**Status:** QUEUED  
**Owner:** Builder  
**Objective:** Connect the public homepage/intake to the existing checkout Worker and Stripe integration. Reuse the existing Stripe account and existing infrastructure; no parallel payment system.

**Known starting point:** The deployed checkout Worker currently has no intake POST route or Stripe Checkout Session creation code. Ticket 2 must establish the existing Stripe test-mode path before any production request.

**Pass**
- A real user can submit the defined intake on the existing public front door.
- Checkout is created only in Stripe test mode until separate production approval.
- Success, cancel, and error paths return to the correct public URLs.
- No live-mode charge or write occurs.

**Fail**
- Existing Stripe test-mode account wiring cannot be verified; test checkout fails; or any live-mode mutation/charge would be required.

**Target URL:** `https://knockoutforever.com` → `https://checkout.knockoutforever.com`.

### TICKET 3 — Live Smoke Test & Outreach
**Status:** QUEUED  
**Owner:** Verifier / Packager  
**Objective:** Independently verify the complete user-input-to-test-checkout path and prepare the first 10-buyer outreach packet.

**Pass**
- Automated smoke test returns binary PASS against a preview/staging deployment.
- Evidence records request/response, test checkout-session result, commit SHA, and rollback instructions.
- Outreach copy and 10-buyer target list are ready; no message is sent without separate approval.

**Fail**
- Any route, validation, checkout, security, or rollback check fails; or test evidence is incomplete.

**Target URL:** `https://knockoutforever.com` (production remains unchanged until separate release approval).

## Ticket 1 — inspected evidence

- GitHub repository: `worldwar21944ac-cyber/Wealth_Worker-_Agent`; branch: `ship/core-engine-freeze`.
- Deployed `wealth-worker-commerce` source map matched the repository's original `src/index.js` exactly before the repair.
- Cloudflare route `checkout.knockoutforever.com/*` is assigned to `wealth-worker-commerce`.
- The commerce Worker has the existing secret binding `WEALTH_WORKER_GRANT_TOKEN`, plus `ALLOWED_ORIGIN` and `ENVIRONMENT=preview`. No D1 binding is attached to this Worker.
- The code previously checked `env.VAULT_TOKEN`, called undefined `hardwareVault()`, and returned undefined `HARDWARE_CATALOG`. The deployed commerce Worker did not have a `VAULT_TOKEN` binding. The separate `wealth-worker` script has `VAULT_TOKEN`, D1 `AUDIT_DB`, and Hyperdrive, but no custom route.
- The public apex route `knockoutforever.com/*` belongs to a separate Worker named `knockout-homepage`; its source is not in this repository.
- The checkout Worker currently contains no Stripe API call, no Checkout Session creation, and no intake POST endpoint. This is Ticket 2 work, not a reason to create a parallel engine in Ticket 1.
- Repository `wrangler.jsonc` does not declare the deployed commerce secret binding. Do not deploy from this config until the deployment configuration is reconciled.

## Ticket 1 — change record

- Core engine repair: commit `474e8f650497643ef691fb103ed74ae104360344`.
- Focused vault-access tests: commit `eb2cedf02216dac9a357faab4d2d4fe929ca2701`.
- Test runner script: commit `10b064ede65a5c4784eec4210b5677798df4b2e8`.
- The latest commit has no GitHub status checks. Tests have not been executed in this environment; this is an explicit verification blocker, not a passing result.

## Release boundary

- This branch is not a production release.
- No production Worker upload, route/DNS change, D1/KV/R2 mutation, Stripe live-mode write, live charge, or production cutover is authorized by Ticket 1 approval.
- Any production cutover requires separate explicit approval after a release packet contains the exact diff, successful independent smoke-test evidence, and rollback step.
- Work outside these three tickets is rejected during the freeze.
