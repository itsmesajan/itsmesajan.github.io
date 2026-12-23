export type ArchNode = { name: string; note: string };
export type ArchStage = { label: string; nodes: ArchNode[] };

export type CaseStudy = {
  id: string;
  summary: string;
  layers: { Frontend: string; Backend: string; Database: string; Infra: string };
  flow: ArchStage[];
  backend: string[];
  frontend: string[];
  impact: string[];
};

// Only claims that can be checked in the code. Add traffic or latency numbers once they are measured.
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "kurakani",
    summary: "A multi-tenant AI front desk that answers only from a property's own information.",
    layers: {
      Frontend: "React widget in Shadow DOM, Next.js admin, Tailwind CSS",
      Backend: "Next.js route handlers and server actions, n8n, Claude API",
      Database: "MySQL (mysql2, hand-written SQL)",
      Infra: "Single Node server on cPanel, SMTP email",
    },
    flow: [
      { label: "Client", nodes: [{ name: "widget.js", note: "one script tag on any hotel site" }] },
      { label: "API", nodes: [{ name: "/api/chat", note: "validate · rate limit · origin check" }] },
      {
        label: "Answer",
        nodes: [
          { name: "Shortcuts", note: "greeting · strict FAQ match · room availability" },
          { name: "n8n → Claude", note: "only when no shortcut fits" },
        ],
      },
      {
        label: "Data & people",
        nodes: [
          { name: "MySQL", note: "properties, FAQs, chats, bookings" },
          { name: "Staff inbox", note: "email alert when the AI is unsure" },
        ],
      },
    ],
    backend: [
      "Greetings, clear FAQ matches and date questions are answered without an AI call, which cuts cost and wait time.",
      "Chat memory is the last 3 exchanges read from the database, never from the browser, so nobody can forge what the bot said.",
      "Chat is rate limited per session and per IP, with a wide IP limit because hotel Wi-Fi shares one address.",
      "Sign-in compares a dummy bcrypt hash for unknown accounts so response time does not reveal which emails exist.",
    ],
    frontend: [
      "The widget is bundled into one file and isolated in a Shadow DOM, so the host site's CSS cannot break it.",
      "Staff replies typed in the inbox reach the guest in the same chat window.",
      "Embedding takes one script tag with the property id; name, logo and colour load from the API.",
    ],
    impact: [
      "One deployment serves many properties, each with its own data and staff.",
      "Unsure answers go to a person instead of a guess.",
      "Unit tests cover chat rules, availability, booking and webhook logic. Currently at pilot stage.",
    ],
  },
  {
    id: "casadeyra",
    summary: "An apartment booking site that runs on the team's property-management API without a second database.",
    layers: {
      Frontend: "Next.js, TypeScript, Tailwind CSS, Leaflet",
      Backend: "Typed API layer over a PMS REST API (built by teammates)",
      Database: "Owned by the PMS; Next.js data cache in front",
      Infra: "Next.js server, HMAC-signed webhook",
    },
    flow: [
      { label: "Client", nodes: [{ name: "Guest browser", note: "search · map · booking flow" }] },
      { label: "Edge / app", nodes: [{ name: "Next.js", note: "ISR pages, cached fetch tagged by endpoint" }] },
      { label: "Service", nodes: [{ name: "PMS REST API", note: "rooms, prices, leads, bookings" }] },
      { label: "Data", nodes: [{ name: "PMS database", note: "single source of truth" }] },
    ],
    backend: [
      "One module is the only door to the API: responses cached for an hour, tagged by endpoint and de-duplicated per render.",
      "The API allows 60 requests a minute, so a 429 waits for Retry-After and retries instead of failing the build.",
      "A failed fetch throws rather than returning nothing, which keeps the last good page online.",
      "The webhook verifies an HMAC signature in constant time, fails closed without a secret and refreshes only the changed tags.",
    ],
    frontend: [
      "Property search with filters and a Leaflet map.",
      "Card details are designed to be tokenised in the browser, so only a token would reach the backend. No provider is connected yet.",
      "Guest and host journeys share one component set.",
    ],
    impact: [
      "22 page routes across guest and host sections.",
      "Staff changes in the PMS can appear without a redeploy. In development, not yet launched.",
    ],
  },
  {
    id: "bloom-hospitality",
    summary: "A CMS-driven site designed to stay up and keep building when the CMS does not.",
    layers: {
      Frontend: "Next.js App Router, Tailwind CSS v4",
      Backend: "Typed, validated data layer over a headless PHP CMS",
      Database: "CMS database, committed JSON snapshot as fallback",
      Infra: "Static pages with hourly revalidation and webhook refresh",
    },
    flow: [
      { label: "Client", nodes: [{ name: "Visitor", note: "static HTML" }] },
      { label: "App", nodes: [{ name: "Next.js pages", note: "call getArticle(), never fetch()" }] },
      { label: "Data layer", nodes: [{ name: "Zod mapping", note: "validate · normalise · never throw" }] },
      {
        label: "Source",
        nodes: [
          { name: "PHP CMS", note: "live content" },
          { name: "Snapshot", note: "used when the CMS is unreachable" },
        ],
      },
    ],
    backend: [
      "Each content module has one small file that validates the response and maps it to a clean model.",
      "If the CMS is down or unset, pages render from the snapshot. An empty answer is respected, so deleted content stays deleted.",
      "A signed webhook refreshes content immediately; otherwise pages revalidate hourly.",
    ],
    frontend: [
      "New CMS articles become pages at /<slug> and appear in the sitemap without a deploy.",
      "An under-construction switch in the CMS gates the site while listed pages stay open.",
    ],
    impact: [
      "Local work and production builds never depend on the CMS being available.",
      "The client edits copy, services, clients and SEO fields without a developer.",
    ],
  },
];
