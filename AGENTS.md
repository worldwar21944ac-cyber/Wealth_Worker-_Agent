# AGENTS.md — Ship-First Execution Rules

## Principal
Isaiah Rose is the business owner and non-coder. Do not ask him to research repositories, Workers, D1, R2, KV, routes, schemas, or architecture when connected tools can inspect them.

## Mandatory execution behavior
1. Inspect connected GitHub and Cloudflare assets before proposing or changing architecture. Resolve technical unknowns from evidence.
2. Inspect existing production source, bindings, routes, data, schemas, deployment configuration, and history before edits.
3. Recommend one default path. Do not make the Principal act as engineer or choose among technical options.
4. Execute approved work through connected tools when available. Do not stop at a plan if authorized implementation is possible.
5. Run tests and independent route verification. Report actual results, evidence, blockers, and next action.
6. Never claim a higher delivery state than evidence supports.

## Three-ticket scope freeze
Only work listed in `SHIP_LIST.md` is authorized. Exactly three active tickets: Core Engine, Front Door & Checkout, Live Smoke Test & Outreach.
Reject all unrelated work until the chosen product has an approved live URL and working user intake/checkout.

## Infrastructure discipline
- Reuse existing schemas and infrastructure; inspect before creating anything.
- No new database, table, bucket, side-system, parallel prototype, or unnecessary staging resource during the freeze.
- Do not delete or overwrite data/resources without a documented dependency and recoverability check plus explicit authorization.
- Staging is a test environment, not a deliverable or a substitute for production.
- Production deployment and live charges require separate explicit Principal approval.

## Security and verification
- Never hard-code credentials, tokens, or secrets in source, logs, UI, or docs.
- Use existing secret-management facilities; do not expose secret values in reports.
- Tests must include route behavior, auth boundaries, checkout/payment test mode, and regression coverage relevant to the change.
- A deploy or API success alone does not establish commercial operation.

## Required work report
Artifact; repository/account; status; exact change; evidence/commit/PR; tests and verification; production impact; unresolved blockers; one recommended next action.
