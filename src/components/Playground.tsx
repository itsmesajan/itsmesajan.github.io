"use client";

import { useEffect, useState } from "react";
import { CAPACITY, REFILL_MS, handle, initialState, refill, type ApiProject, type ApiResponse, type Stage } from "@/lib/playground";

type Method = "GET" | "POST";
const body = (email: string) => JSON.stringify({ name: "Recruiter", email, message: "We have a role you might like." }, null, 2);
const PRESETS: { label: string; method: Method; path: string; body?: string }[] = [
  { label: "List Next.js projects", method: "GET", path: "/api/projects?stack=Next.js" },
  { label: "One project", method: "GET", path: "/api/projects/kurakani" },
  { label: "Valid contact", method: "POST", path: "/api/contact", body: body("you@company.com") },
  { label: "Invalid contact", method: "POST", path: "/api/contact", body: body("not-an-email") },
  { label: "Unknown route", method: "GET", path: "/api/secrets" },
];
const STAGES: { id: Stage; name: string }[] = [
  { id: "limiter", name: "Rate limiter" },
  { id: "cache", name: "Cache" },
  { id: "handler", name: "Handler" },
];

type Entry = { id: number; line: string; response: ApiResponse };

const tone = (status: number) => (status < 300 ? "text-ok" : status === 429 ? "text-warn" : "text-bad");

export function Playground({ projects }: { projects: ApiProject[] }) {
  const [method, setMethod] = useState<Method>("GET");
  const [path, setPath] = useState(PRESETS[0].path);
  const [payload, setPayload] = useState(PRESETS[2].body!);
  const [api, setApi] = useState(() => initialState(0));
  const [log, setLog] = useState<Entry[]>([]);
  const [now, setNow] = useState(0);

  const tokens = refill(api.bucket, Math.max(now, api.bucket.at)).tokens;
  const full = tokens >= CAPACITY;

  useEffect(() => {
    if (full) return;
    const tick = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(tick);
  }, [full]);

  const send = (times: number) => {
    const at = Date.now();
    let state = api;
    const entries: Entry[] = [];
    for (let i = 0; i < times; i++) {
      const out = handle({ method, path, body: payload }, state, at, projects);
      state = out.state;
      entries.unshift({ id: (log[0]?.id ?? 0) + i + 1, line: `${method} ${path}`, response: out.response });
    }
    setApi(state);
    setNow(at);
    setLog([...entries, ...log].slice(0, 8));
  };

  const last = log[0]?.response;

  return (
    <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
      <form
        className="min-w-0 bg-bg p-4 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          send(1);
        }}
      >
        <p className="label">Request</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = p.method === method && p.path === path && (!p.body || p.body === payload);
            return (
              <button
                key={p.label}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMethod(p.method);
                  setPath(p.path);
                  if (p.body) setPayload(p.body);
                }}
                className={`border px-2.5 py-1.5 font-mono text-xs ${active ? "border-accent text-accent-text" : "border-line text-muted hover:border-accent"}`}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex">
          <label htmlFor="pg-method" className="sr-only">Method</label>
          <select id="pg-method" value={method} onChange={(e) => setMethod(e.target.value as Method)} className="field w-auto border-r-0 font-mono text-sm">
            <option>GET</option>
            <option>POST</option>
          </select>
          <label htmlFor="pg-path" className="sr-only">Path</label>
          <input id="pg-path" value={path} onChange={(e) => setPath(e.target.value)} spellCheck={false} className="field min-w-0 font-mono text-sm" />
        </div>

        {method === "POST" && (
          <>
            <label htmlFor="pg-body" className="label mt-4 block">JSON body</label>
            <textarea id="pg-body" rows={6} value={payload} onChange={(e) => setPayload(e.target.value)} spellCheck={false} className="field mt-2 font-mono text-xs" />
          </>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" className="btn btn-primary">Send request</button>
          <button type="button" onClick={() => send(8)} className="btn">Burst ×8</button>
        </div>

        <div className="mt-6">
          <p className="label" id="pg-bucket">Token bucket · {Math.floor(tokens)}/{CAPACITY} · +1 every {REFILL_MS / 1000}s</p>
          <div role="meter" aria-labelledby="pg-bucket" aria-valuemin={0} aria-valuemax={CAPACITY} aria-valuenow={Math.floor(tokens)} className="mt-2 flex gap-1">
            {Array.from({ length: CAPACITY }, (_, i) => (
              <span key={i} className="h-3 flex-1 border border-line">
                <span className="block h-full bg-accent" style={{ width: `${Math.max(0, Math.min(1, tokens - i)) * 100}%` }} />
              </span>
            ))}
          </div>
        </div>
      </form>

      <div className="min-w-0 bg-surface p-4 sm:p-6">
        <p className="label">Response</p>
        <ol aria-label="Stages this request reached" className="mt-3 flex items-center gap-1.5 font-mono text-xs">
          {STAGES.map((s, i) => {
            const reached = last?.stages.includes(s.id);
            return (
              <li key={s.id} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true" className="text-muted">→</span>}
                <span className={`border px-2 py-1 ${reached ? "border-accent text-accent-text" : "border-line text-muted"}`}>
                  {s.name}
                  <span className="sr-only">{reached ? " (reached)" : " (skipped)"}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <p role="status" className="mt-4 font-mono text-sm">
          {last ? (
            <>
              <span className={tone(last.status)}>{last.status}</span> · {last.latencyMs} ms (simulated)
            </>
          ) : (
            <span className="text-muted">Send a request. Repeat it to see the cache, or burst to hit the limit.</span>
          )}
        </p>

        {last && (
          <pre tabIndex={0} aria-label="Response headers and body" className="mt-3 max-h-64 overflow-auto border border-line bg-bg p-3 font-mono text-xs leading-relaxed">
            {Object.entries(last.headers).map(([k, v]) => `${k}: ${v}\n`).join("")}
            {"\n"}
            {JSON.stringify(last.body, null, 2)}
          </pre>
        )}

        {log.length > 0 && (
          <ul aria-label="Recent requests" className="mt-4 space-y-1 font-mono text-xs text-muted">
            {log.map((entry) => (
              <li key={entry.id} className="flex gap-2">
                <span className={tone(entry.response.status)}>{entry.response.status}</span>
                <span className="min-w-0 flex-1 truncate">{entry.line}</span>
                <span>{entry.response.headers["x-cache"] ?? ""}</span>
                <span className="w-12 text-right">{entry.response.latencyMs}ms</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
