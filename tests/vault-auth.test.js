import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const env = { VAULT_TOKEN: "test-only-vault-secret", ALLOWED_ORIGIN: "https://knockoutforever.com" };
const origin = "https://knockoutforever.com";

test("health route remains public and healthy", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/health`), env);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).ok, true);
});

test("existing public dashboard and JSON routes remain available", async () => {
  for (const path of ["/", "/overview", "/treasury", "/departments", "/insights"]) {
    const response = await worker.fetch(new Request(`${origin}${path}`), env);
    assert.equal(response.status, 200, `HTML route failed: ${path}`);
    assert.match(response.headers.get("content-type"), /text\/html/);
  }
  for (const path of ["/api/summary", "/api/departments", "/api/tga", "/routes"]) {
    const response = await worker.fetch(new Request(`${origin}${path}`), env);
    assert.equal(response.status, 200, `API route failed: ${path}`);
  }
});

test("hardware catalog rejects unauthenticated requests", async () => {
  const response = await worker.fetch(new Request(`${origin}/routes?catalog=hardware`), env);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).code, "VAULT_UNAUTHORIZED");
});

test("vault login page never puts a credential in the URL", async () => {
  const response = await worker.fetch(new Request(`${origin}/?vault=hardware&token=should-not-be-used`), env);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /method: "POST"/);
  assert.match(html, /api\/vault\/session/);
  assert.doesNotMatch(html, /should-not-be-used/);
});

test("vault session rejects oversized bodies", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: "x".repeat(5000) }),
  }), env);
  assert.equal(response.status, 413);
  assert.equal((await response.json()).code, "PAYLOAD_TOO_LARGE");
});

test("vault session rejects an incorrect credential", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: "incorrect" }),
  }), env);
  assert.equal(response.status, 401);
});

test("vault session rejects cross-origin browser requests", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://attacker.example" },
    body: JSON.stringify({ token: env.VAULT_TOKEN }),
  }), env);
  assert.equal(response.status, 403);
  assert.equal((await response.json()).code, "ORIGIN_NOT_ALLOWED");
});

test("valid credential creates a secure, short-lived session", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: env.VAULT_TOKEN }),
  }), env);
  assert.equal(response.status, 200);
  const cookie = response.headers.get("set-cookie");
  assert.ok(cookie);
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /Secure/);
  assert.match(cookie, /SameSite=Strict/);
  assert.match(cookie, /Max-Age=900/);
});

test("signed session unlocks the catalog and hardware viewer", async () => {
  const login = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: env.VAULT_TOKEN }),
  }), env);
  const cookie = login.headers.get("set-cookie").split(";")[0];

  const catalog = await worker.fetch(new Request(`${origin}/routes?catalog=hardware`, {
    headers: { cookie },
  }), env);
  assert.equal(catalog.status, 200);
  const catalogBody = await catalog.json();
  assert.equal(catalogBody.count, 5);
  assert.equal(catalogBody.unlocked, true);

  const viewer = await worker.fetch(new Request(`${origin}/?vault=hardware`, {
    headers: { cookie },
  }), env);
  assert.equal(viewer.status, 200);
  assert.match(await viewer.text(), /Token verified/);
});

test("tampered session cookies do not unlock the catalog", async () => {
  const response = await worker.fetch(new Request(`${origin}/routes?catalog=hardware`, {
    headers: { cookie: "vault_session=1999999999." + "0".repeat(64) },
  }), env);
  assert.equal(response.status, 401);
});

test("vault endpoints fail closed when the secret is missing", async () => {
  const response = await worker.fetch(new Request(`${origin}/api/vault/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token: "anything" }),
  }), {});
  assert.equal(response.status, 503);
});
