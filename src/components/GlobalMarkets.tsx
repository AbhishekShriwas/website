"use client";

import { useState } from "react";
import mapData from "@/config/map-data.json";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type HubId = keyof typeof mapData.hubs;

const regions: { id: string; name: string; detail: string; hubs: HubId[] }[] = [
  {
    id: "africa",
    name: "Africa",
    detail: "West Africa, East Africa, Southern Africa and North Africa.",
    hubs: ["west-africa", "east-africa", "southern-africa", "north-africa"],
  },
  {
    id: "middle-east",
    name: "Middle East",
    detail: "UAE, Saudi Arabia, Oman, Qatar and other GCC markets.",
    hubs: ["middle-east"],
  },
  {
    id: "asia",
    name: "Asia",
    detail: "India, Bangladesh, Southeast Asia and other Asian markets.",
    hubs: ["south-asia", "southeast-asia"],
  },
  {
    id: "europe",
    name: "Europe",
    detail: "European commodity import and distribution markets.",
    hubs: ["europe"],
  },
  {
    id: "north-america",
    name: "North America",
    detail: "International agricultural trade opportunities.",
    hubs: ["north-america"],
  },
  {
    id: "south-america",
    name: "South America",
    detail: "Agricultural sourcing and trading opportunities.",
    hubs: ["south-america"],
  },
];

const routes: [HubId, HubId][] = [
  ["south-asia", "middle-east"],
  ["south-asia", "east-africa"],
  ["south-asia", "west-africa"],
  ["south-asia", "europe"],
  ["southeast-asia", "south-asia"],
  ["southeast-asia", "southern-africa"],
  ["middle-east", "north-africa"],
  ["middle-east", "europe"],
  ["europe", "north-america"],
  ["south-america", "west-africa"],
  ["south-america", "europe"],
  ["north-america", "south-america"],
];

function arc(a: HubId, b: HubId) {
  const p1 = mapData.hubs[a];
  const p2 = mapData.hubs[b];
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  return `M${p1.x} ${p1.y} Q${mx} ${my - dist * 0.32} ${p2.x} ${p2.y}`;
}

export function GlobalMarkets() {
  const [active, setActive] = useState<string | null>(null);
  const activeHubs = new Set(regions.find((r) => r.id === active)?.hubs ?? []);
  const [, , vbW, vbH] = mapData.viewBox.split(" ").map(Number); // aspect ratio of the map

  return (
    <section
      id="markets"
      aria-labelledby="markets-title"
      className="grain relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div
        aria-hidden
        className="absolute top-1/3 left-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-emerald/40 blur-[140px]"
      />
      <div className="container-x">
        <SectionHeading
          id="markets-title"
          eyebrow="Global Markets"
          tone="light"
          align="center"
          title={
            <>
              Connecting Agricultural Trade <span className="text-gold-light italic">Across Borders.</span>
            </>
          }
          intro="Our business focus is international. We welcome genuine commodity enquiries and commercial opportunities from buyers and suppliers across worldwide markets."
        />

        <Reveal className="relative mx-auto mt-14 max-w-6xl">
          <div className="relative w-full" style={{ aspectRatio: `${vbW} / ${vbH}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
            <img
              src="/images/world-dots.svg"
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full opacity-80"
              loading="lazy"
            />
            <svg
              viewBox={mapData.viewBox}
              className="absolute inset-0 h-full w-full overflow-visible"
              role="img"
              aria-label="World map showing trade routes between Africa, the Middle East, Asia, Europe, North America and South America"
            >
              <defs>
                <linearGradient id="route-grad" x1="0" x2="1">
                  <stop offset="0" stopColor="#C5A46D" stopOpacity=".15" />
                  <stop offset=".5" stopColor="#DCC293" stopOpacity="1" />
                  <stop offset="1" stopColor="#C5A46D" stopOpacity=".15" />
                </linearGradient>
              </defs>
              {routes.map(([a, b], i) => {
                const highlighted = activeHubs.has(a) || activeHubs.has(b);
                const dim = active && !highlighted;
                return (
                  <g key={`${a}-${b}`} className="transition-opacity duration-500" opacity={dim ? 0.15 : 1}>
                    <path
                      d={arc(a, b)}
                      fill="none"
                      stroke="url(#route-grad)"
                      strokeWidth={highlighted ? 0.5 : 0.32}
                      className="route-draw"
                      style={{ "--d": `${300 + i * 140}ms` } as React.CSSProperties}
                      pathLength={200}
                    />
                    <path
                      d={arc(a, b)}
                      fill="none"
                      stroke="#F1DDB4"
                      strokeWidth={highlighted ? 0.55 : 0.4}
                      strokeLinecap="round"
                      className="route"
                      opacity=".9"
                    />
                  </g>
                );
              })}
              {(Object.keys(mapData.hubs) as HubId[]).map((id, i) => {
                const { x, y } = mapData.hubs[id];
                const on = activeHubs.has(id);
                return (
                  <g key={id}>
                    <circle cx={x} cy={y} r={0.9} fill="#C5A46D" className="hub-pulse" style={{ "--d": `${i * 260}ms` } as React.CSSProperties} />
                    <circle cx={x} cy={y} r={on ? 1.5 : 0.95} fill={on ? "#F1DDB4" : "#C5A46D"} stroke="#0b211a" strokeWidth=".3" className="transition-all duration-300" />
                  </g>
                );
              })}
            </svg>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r, i) => (
            <Reveal as="li" key={r.id} delay={(i % 3) * 90}>
              <button
                type="button"
                onMouseEnter={() => setActive(r.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(r.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((v) => (v === r.id ? null : r.id))}
                aria-pressed={active === r.id}
                className={`glass group flex h-full w-full items-start gap-4 rounded-2xl p-5 text-left transition duration-300 ${
                  active === r.id ? "border-gold/60 bg-white/[0.1]" : "hover:border-gold/40"
                }`}
              >
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold shadow-[0_0_0_5px_rgb(197_164_109_/_0.18)]" />
                <span>
                  <span className="block font-serif text-xl text-white">{r.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/65">{r.detail}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-xs tracking-wide text-white/45">
          Highlighted regions represent our market focus for international enquiries and do not indicate offices or
          existing customer locations.
        </p>
      </div>
    </section>
  );
}
