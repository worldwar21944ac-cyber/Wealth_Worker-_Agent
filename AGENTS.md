# Agent Operating Instructions

## Authority and scope
- Treat `SHIP_LIST.md` as the complete and exclusive work queue. Exactly three active tickets are permitted.
- Work only on an open item in `SHIP_LIST.md`. Reject every unrelated feature, fourth ticket, parallel prototype, new schema, migration, side-system, or scope expansion during the freeze.
- The Principal is non-coder. Do not ask them to identify repositories, branches, Workers, databases, bindings, routes, or implementation details that connected tools can inspect.
- Resolve technical unknowns from connected GitHub, Cloudflare, and Stripe read access before asking a question.
- Recommend one default path. Ask the Principal only for a consequential business decision, production-impacting change, irreversible action, or material financial commitment.

## Required execution sequence
1. Inspect the existing source, recent commits, deployed Worker metadata, routes, bindings, secrets metadata, existing schemas, and relevant payment integration before editing.
2. Confirm that repository source corresponds to the deployed service. If it does not, stop code changes that could overwrite production behavior and document the exact mismatch.
3. Reuse existing schemas, bindings, Workers, and infrastructure. Do not create replacements or parallel implementations.
4. Implement only the approved ticket on a branch. Add or update focused tests.
5. Run tests and static checks. Obtain an independent diff review and preview smoke test before requesting release approval.
6. Report the artifact, repository/account, commit, result, verification evidence, unresolved issues, and next action.

## Security and payment boundaries
- Never hardcode, print, commit, or expose secrets, tokens, API keys, or customer data.
- Treat all production secrets as opaque. Verify only binding names and presence; never retrieve secret values.
- Stripe live-mode writes, live charges, refunds, transfers, production checkout activation, and production cutover require separate explicit approval.
- Use Stripe test mode for permitted checkout validation. Do not create a live charge.
- Do not change production Worker code, deployment, routes, DNS, D1, KV, R2, or account settings without separate explicit approval.

## Truth and reporting
- Classify each deliverable as Proposed, Implemented, Tested, Verified, Released, or Commercially operational.
- Never claim a higher status without direct evidence.
- Staging runs and documentation do not count as a real external user interaction or revenue.
- If access is missing, name the exact missing capability and its effect. Never imply a tool action succeeded when it did not.
