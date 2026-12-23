import assert from "node:assert/strict";
import { test } from "node:test";
import { CACHE_TTL_MS, CAPACITY, REFILL_MS, handle, initialState } from "./playground.ts";
import { validateContact } from "./validate.ts";

const projects = [{ id: "a", title: "A", status: "Live", stack: ["Next.js"] }];
const get = (path: string) => ({ method: "GET" as const, path });
const post = (body: string) => ({ method: "POST" as const, path: "/api/contact", body });

test("bucket allows a burst, then 429 with retry-after, then refills", () => {
  let state = initialState(0);
  for (let i = 0; i < CAPACITY; i++) {
    const out = handle(get("/api/projects"), state, 0, projects);
    assert.equal(out.response.status, 200);
    state = out.state;
  }
  const limited = handle(get("/api/projects"), state, 0, projects);
  assert.equal(limited.response.status, 429);
  assert.equal(limited.response.headers["retry-after"], "2");
  assert.equal(handle(get("/api/projects"), limited.state, REFILL_MS, projects).response.status, 200);
});

test("cache misses, hits, then expires; errors are not cached", () => {
  const first = handle(get("/api/projects/a"), initialState(0), 0, projects);
  assert.equal(first.response.headers["x-cache"], "MISS");
  const second = handle(get("/api/projects/a"), first.state, 1000, projects);
  assert.equal(second.response.headers["x-cache"], "HIT");
  assert.equal(handle(get("/api/projects/a"), second.state, CACHE_TTL_MS, projects).response.headers["x-cache"], "MISS");

  const missing = handle(get("/api/projects/zzz"), initialState(0), 0, projects);
  assert.equal(missing.response.status, 404);
  assert.deepEqual(missing.state.cache, {});
});

test("filtering, routing and contact validation", () => {
  const run = (req: Parameters<typeof handle>[0]) => handle(req, initialState(0), 0, projects).response;
  assert.equal((run(get("/api/projects?stack=next.js")).body as { total: number }).total, 1);
  assert.equal((run(get("/api/projects?stack=cobol")).body as { total: number }).total, 0);
  assert.equal(run(get("/nope")).status, 404);
  assert.equal(run(get("/api/contact")).status, 405);
  assert.equal(run(post("{oops")).status, 400);
  assert.equal(run(post("null")).status, 422);
  assert.equal(run(post(JSON.stringify({ name: "Ada", email: "ada@example.com", message: "Hello there, Sajan." }))).status, 201);
  assert.deepEqual(Object.keys(validateContact({ name: " ", email: "a@b", message: "hi" })), ["name", "email", "message"]);
});
