# SHIP LIST — Wealth Worker / KnockoutForever

**Freeze window:** 7 days from approval  
**Selected repository:** `worldwar21944ac-cyber/Wealth_Worker-_Agent`  
**Production target:** `https://knockoutforever.com`  
**Execution branch:** `ship/core-engine-freeze`  
**Scope rule:** Exactly three active tickets. No fourth ticket, parallel prototype, new schema, migration, side-system, or unrelated feature is authorized during this freeze.

## Active tickets

### TICKET 1 — Core Engine
**Status:** IN PROGRESS  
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

## Release boundary

- This branch is not a production release.
- No production Worker upload, route/DNS change, D1/KV/R2 mutation, Stripe live-mode write, live charge, or production cutover is authorized by this ticket approval.
- Any production cutover requires a separate approval after a release packet contains the exact diff, successful independent smoke-test evidence, and rollback step.
- Work outside these three tickets is rejected during the freeze.
