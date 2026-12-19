// Generates the dotted world map used in the Global Markets section.
// Run with: npm run generate:map  (output is committed, so this is only needed
// if you want to change the map density, projection or highlighted regions).
import fs from "node:fs";
import path from "node:path";
import DottedMap from "dotted-map";

const HUBS = [
  { id: "north-america", lat: 34, lng: -96 },
  { id: "south-america", lat: -15, lng: -52 },
  { id: "europe", lat: 50, lng: 9 },
  { id: "north-africa", lat: 29, lng: 6 },
  { id: "west-africa", lat: 9, lng: -2 },
  { id: "east-africa", lat: 0, lng: 37 },
  { id: "southern-africa", lat: -26, lng: 27 },
  { id: "middle-east", lat: 24, lng: 50 },
  { id: "south-asia", lat: 22, lng: 79 },
  { id: "southeast-asia", lat: 10, lng: 106 },
];

const map = new DottedMap({ height: 72, grid: "diagonal", projection: { name: "robinson" } });

for (const hub of HUBS) {
  map.addPin({ lat: hub.lat, lng: hub.lng, data: hub.id, svgOptions: { color: "#C5A46D", radius: 0.5 } });
}

const svg = map.getSVG({ radius: 0.24, color: "#2E6B50", shape: "circle", backgroundColor: "transparent" });
const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];

const points = map.getPoints();
const hubs = Object.fromEntries(
  points.filter((p) => p.data).map((p) => [p.data, { x: +p.x.toFixed(2), y: +p.y.toFixed(2) }]),
);

// Strip the pins out of the static dots so the hubs can be animated separately in React.
const dotsOnly = new DottedMap({ height: 72, grid: "diagonal", projection: { name: "robinson" } }).getSVG({
  radius: 0.24,
  color: "#3C7A5C",
  shape: "circle",
  backgroundColor: "transparent",
});

// Compact the thousands of <circle> elements into one path of zero-length
// segments with round caps (each renders as a dot). Drop the polar artefact rows.
const allDots = [...dotsOnly.matchAll(/cx="([\d.]+)" cy="([\d.]+)"/g)].map(([, x, y]) => [+x, +y]);
// Rows near the poles that are filled edge-to-edge are a projection artefact — drop them.
const rowCounts = new Map();
for (const [, y] of allDots) rowCounts.set(y, (rowCounts.get(y) ?? 0) + 1);
const width = Number(viewBox.split(" ")[2]);
const dots = allDots.filter(([, y]) => y > 8 || rowCounts.get(y) < width * 0.45);
// Tighten the viewBox to the remaining land so there is no empty band at the top.
const [vbX, , vbW, vbH] = viewBox.split(" ").map(Number);
const minY = Math.floor(Math.min(...dots.map(([, y]) => y)) - 1);
const croppedViewBox = `${vbX} ${minY} ${vbW} ${vbH - minY}`;
const d = dots.map(([x, y]) => `M${+x.toFixed(2)} ${+y.toFixed(2)}h0`).join("");
const compactSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${croppedViewBox}">` +
  `<path d="${d}" stroke="#3C7A5C" stroke-width="0.5" stroke-linecap="round" fill="none"/></svg>\n`;

const root = path.resolve(import.meta.dirname, "..");
fs.mkdirSync(path.join(root, "public/images"), { recursive: true });
fs.writeFileSync(path.join(root, "public/images/world-dots.svg"), compactSvg);
fs.writeFileSync(
  path.join(root, "src/config/map-data.json"),
  JSON.stringify({ viewBox: croppedViewBox, hubs }, null, 2) + "\n",
);
console.log("viewBox", croppedViewBox, "hubs", Object.keys(hubs).length);
