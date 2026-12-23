// In-browser simulation of a small API: token-bucket rate limit, read cache, handler.
// Pure (no clock, no DOM) so it can be tested; latency numbers are made up and labelled as such.
import { validateContact } from "./validate.ts";

export const CAPACITY = 5;
export const REFILL_MS = 2000;
export const CACHE_TTL_MS = 30_000;

export type Bucket = { tokens: number; at: number };
export type ApiState = { bucket: Bucket; cache: Record<string, number> };
export type ApiProject = { id: string; title: string; status: string; stack: string[] };
export type Stage = "limiter" | "cache" | "handler";

export type ApiResponse = {
  status: number;
  headers: Record<string, string>;
  body: unknown;
  latencyMs: number;
  stages: Stage[];
};

export const initialState = (now: number): ApiState => ({ bucket: { tokens: CAPACITY, at: now }, cache: {} });

export function refill(bucket: Bucket, now: number): Bucket {
  const gained = Math.max(0, now - bucket.at) / REFILL_MS;
  return { tokens: Math.min(CAPACITY, bucket.tokens + gained), at: now };
}

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7);

function route(method: string, path: string, body: string, projects: ApiProject[]): { status: number; body: unknown } {
  let url: URL;
  try {
    url = new URL(path, "https://api.local");
  } catch {
    return { status: 400, body: { error: "Malformed path" } };
  }
  const [root, resource, id, extra] = url.pathname.split("/").filter(Boolean);
  if (root !== "api" || extra) return { status: 404, body: { error: "Route not found" } };

  if (resource === "projects") {
    if (method !== "GET") return { status: 405, body: { error: "Use GET" } };
    if (id) {
      const found = projects.find((p) => p.id === id);
      return found ? { status: 200, body: found } : { status: 404, body: { error: `No project "${id}"` } };
    }
    const stack = url.searchParams.get("stack")?.toLowerCase();
    const data = stack ? projects.filter((p) => p.stack.some((s) => s.toLowerCase() === stack)) : projects;
    return { status: 200, body: { total: data.length, data: data.slice(0, 5).map(({ id, title, status }) => ({ id, title, status })) } };
  }

  if (resource === "contact" && !id) {
    if (method !== "POST") return { status: 405, body: { error: "Use POST" } };
    let parsed: unknown;
    try {
      parsed = JSON.parse(body);
    } catch {
      return { status: 400, body: { error: "Body is not valid JSON" } };
    }
    const errors = validateContact(parsed);
    return Object.keys(errors).length
      ? { status: 422, body: { error: "Validation failed", fields: errors } }
      : { status: 201, body: { ok: true, note: "Simulated. Use the form below to send a real message." } };
  }

  return { status: 404, body: { error: "Route not found" } };
}

export function handle(
  request: { method: "GET" | "POST"; path: string; body?: string },
  state: ApiState,
  now: number,
  projects: ApiProject[],
): { response: ApiResponse; state: ApiState } {
  const { method, path, body = "" } = request;
  const bucket = refill(state.bucket, now);
  const limits = (tokens: number) => ({ "x-ratelimit-limit": String(CAPACITY), "x-ratelimit-remaining": String(Math.floor(tokens)) });

  if (bucket.tokens < 1) {
    const retryAfter = Math.ceil(((1 - bucket.tokens) * REFILL_MS) / 1000);
    return {
      response: {
        status: 429,
        headers: { ...limits(bucket.tokens), "retry-after": String(retryAfter) },
        body: { error: "Too many requests", retryAfterSeconds: retryAfter },
        latencyMs: 1,
        stages: ["limiter"],
      },
      state: { ...state, bucket },
    };
  }

  const next: Bucket = { tokens: bucket.tokens - 1, at: now };
  const key = `${method} ${path}`;
  const storedAt = state.cache[key];
  const hit = method === "GET" && storedAt !== undefined && now - storedAt < CACHE_TTL_MS;
  const result = route(method, path, body, projects);
  const cacheable = method === "GET" && result.status === 200;

  return {
    response: {
      status: result.status,
      headers: { ...limits(next.tokens), ...(method === "GET" ? { "x-cache": hit ? "HIT" : "MISS" } : {}) },
      body: result.body,
      latencyMs: hit ? 3 + (hash(key) % 4) : 38 + (hash(key) % 60),
      stages: hit ? ["limiter", "cache"] : method === "GET" ? ["limiter", "cache", "handler"] : ["limiter", "handler"],
    },
    state: { bucket: next, cache: cacheable && !hit ? { ...state.cache, [key]: now } : state.cache },
  };
}
