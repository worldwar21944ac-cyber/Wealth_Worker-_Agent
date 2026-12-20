import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const TOKEN = "unit-test-grant-token";
const env = { WEALTH_WORKER_GRANT_TOKEN: TOKEN, ALLOWED_ORIGIN: "*" };

test("hardware catalog rejects requests without a grant token", async () => {
  const response = await worker.fetch(new Request("https://example.test/routes?catalog=hardware"), env);
  assert.equal(response.status, 401);
  assert.equal((await response.json()).code, "VAULT_UNAUTHORIZED");
});

test("hardware catalog rejects an incorrect grant token", async () => {
  const response = await worker.fetch(
    new Request("https://example.test/routes?catalog=hardware", {
      headers: { "x-vault-token": "incorrect-token" },
    }),
    env,
  );
  assert.equal(response.status, 401);
});

test("hardware catalog rejects credentials in the query string", async () => {
  const response = await worker.fetch(
    new Request(`https://example.test/routes?catalog=hardware&token=${TOKEN}`),
    env,
  );
  assert.equal(response.status, 401);
});

test("hardware catalog accepts the existing grant-token header", async () => {
  const response = await worker.fetch(
    new Request("https://example.test/routes?catalog=hardware", {
      headers: { "x-vault-token": TOKEN },
    }),
    env,
  );
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(payload.count, 5);
  assert.equal(payload.assets.length, 5);
  assert.ok(payload.assets.every((asset) => asset.accessTier === "ENTERPRISE"));
  assert.equal(JSON.stringify(payload).includes(TOKEN), false);
});

test("vault form posts the token in the request body and returns the existing viewer", async () => {
  const response = await worker.fetch(
    new Request("https://example.test/?vault=hardware", {
      method: "POST",
      body: new URLSearchParams({ token: TOKEN }),
    }),
    env,
  );
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Vo L2 Solar Optical/);
  assert.equal(html.includes(TOKEN), false);
});

test("vault form rejects unsupported content types cleanly", async () => {
  const response = await worker.fetch(
    new Request("https://example.test/?vault=hardware", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "not-a-form",
    }),
    env,
  );
  assert.equal(response.status, 415);
  assert.equal((await response.json()).code, "INVALID_CONTENT_TYPE");
});

test("vault landing uses POST instead of putting the credential in the URL", async () => {
  const response = await worker.fetch(
    new Request("https://example.test/?vault=hardware"),
    env,
  );
  assert.equal(response.status, 401);
  const html = await response.text();
  assert.match(html, /method="POST"/);
  assert.match(html, /type="password"/);
  assert.equal(html.includes("token="), false);
});
