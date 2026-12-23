// Next's static export on Windows writes segment prefetch files as nested folders
// (__next.work/__PAGE__.txt) but the browser asks for __next.work.__PAGE__.txt.
// Copy them to the dotted names. Finds nothing to do on Linux or once Next fixes it.
import { copyFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

let copied = 0;
for (const entry of readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
  const parts = relative("out", join(entry.parentPath, entry.name)).split(sep);
  const start = parts.findIndex((p) => p.startsWith("__next."));
  if (start < 0 || start === parts.length - 1) continue;
  copyFileSync(join("out", ...parts), join("out", ...parts.slice(0, start), parts.slice(start).join(".")));
  copied++;
}
console.log(`flatten-rsc: ${copied} prefetch files`);
