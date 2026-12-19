// Post-build fix for the static export (run automatically by `npm run build`).
//
// This Next.js version writes nested prefetch segments as
//   out/terms/__next.terms/__PAGE__.txt
// but the browser requests them flattened as
//   out/terms/__next.terms.__PAGE__.txt
// Static hosts then answer 404 and Next falls back to a full page load. Writing a flattened
// copy next to each nested file makes client-side navigation and prefetching work.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(import.meta.dirname, "..", "out");
if (!fs.existsSync(out)) process.exit(0);

let copied = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      for (const file of fs.readdirSync(full, { withFileTypes: true })) {
        if (!file.isFile() || !file.name.endsWith(".txt")) continue;
        const flat = path.join(dir, `${entry.name}.${file.name}`);
        if (!fs.existsSync(flat)) {
          fs.copyFileSync(path.join(full, file.name), flat);
          copied++;
        }
      }
    }
    walk(full);
  }
}
walk(out);
console.log(`fix-export-prefetch: wrote ${copied} flattened prefetch file(s)`);
