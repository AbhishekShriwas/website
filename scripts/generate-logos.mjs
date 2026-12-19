// Generates the static brand files in /public/logo and the favicon (src/app/icon.svg).
// Run with: npm run generate:logos
import fs from "node:fs";
import path from "node:path";

const GOLD = "#C5A46D";
const FOREST = "#123B2B";
const WHITE = "#FFFFFF";

const mark = (primary, accent) => `
  <circle cx="32" cy="32" r="29" stroke="${primary}" stroke-width="2.2"/>
  <path d="M32 3c-9 8-13.5 17.7-13.5 29S23 53 32 61" stroke="${primary}" stroke-width="1.2" opacity=".35"/>
  <path d="M32 3c9 8 13.5 17.7 13.5 29S41 53 32 61" stroke="${primary}" stroke-width="1.2" opacity=".35"/>
  <path d="M5.5 22h53M5.5 42h53" stroke="${primary}" stroke-width="1.2" opacity=".22"/>
  <path d="M32 44V25" stroke="${primary}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M32 31.5c-8.6.3-13.6-4.6-14-12.8 8.2-.4 13.6 4.4 14 12.8Z" fill="${accent}"/>
  <path d="M32 26.5c.3-9.2 6-15 15.6-15.3-.2 9.4-6.2 15.3-15.6 15.3Z" fill="${accent}"/>
  <path d="M32 44c0 4.6-4.3 6.6-10.5 8.6M32 44c0 4.6 4.3 6.6 10.5 8.6M32 44v11.5" stroke="${primary}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="21" cy="52.8" r="2.4" fill="${accent}"/>
  <circle cx="43" cy="52.8" r="2.4" fill="${accent}"/>
  <circle cx="32" cy="56.5" r="2.4" fill="${accent}"/>`;

const icon = (primary, accent, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <title>Global Roots Agro Venture</title>${bg ? `\n  <rect width="64" height="64" rx="14" fill="${bg}"/>\n  <g transform="translate(6 6) scale(.8125)">${mark(primary, accent)}</g>` : mark(primary, accent)}
</svg>
`;

const horizontal = (textColor) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 72" fill="none">
  <title>Global Roots Agro Venture</title>
  <g transform="translate(4 4)">${mark(textColor, GOLD)}</g>
  <text x="84" y="36" font-family="'Playfair Display', Georgia, 'Times New Roman', serif" font-size="25" font-weight="600" letter-spacing="3.6" fill="${textColor}">GLOBAL ROOTS</text>
  <text x="85" y="56" font-family="Manrope, 'Helvetica Neue', Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="5.6" fill="${GOLD}">AGRO VENTURE</text>
</svg>
`;

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/logo");
fs.mkdirSync(out, { recursive: true });

const files = {
  "global-roots-logo-horizontal.svg": horizontal(FOREST),
  "global-roots-logo-horizontal-light.svg": horizontal(WHITE),
  "global-roots-icon.svg": icon(FOREST, GOLD),
  "global-roots-icon-light.svg": icon(WHITE, GOLD),
  "global-roots-icon-app.svg": icon(WHITE, GOLD, FOREST),
};
for (const [name, svg] of Object.entries(files)) fs.writeFileSync(path.join(out, name), svg);
fs.writeFileSync(path.join(root, "src/app/icon.svg"), icon(WHITE, GOLD, FOREST));
console.log("Wrote", Object.keys(files).length, "logo files + favicon");
