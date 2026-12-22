import { ArrowDown, ArrowUpRight } from "lucide-react";

import { hero, profile } from "@/data/site";
import { ButtonLink } from "./primitives";

/** The "build → break → understand → improve" loop drawn as a small technical figure. */
function LoopFigure() {
  const nodes = [
    { x: 200, y: 62, label: "build", anchor: "middle" as const, dy: -18, dx: 0 },
    { x: 338, y: 200, label: "break", anchor: "start" as const, dy: 4, dx: 16 },
    { x: 200, y: 338, label: "understand", anchor: "middle" as const, dy: 30, dx: 0 },
    { x: 62, y: 200, label: "improve", anchor: "end" as const, dy: 4, dx: -16 },
  ];
  return (
    <svg
      viewBox="-40 0 480 400"
      role="img"
      aria-label="Diagram of a loop with four steps: build, break, understand, improve"
      className="h-auto w-full"
    >
      <circle cx="200" cy="200" r="138" fill="none" stroke="var(--border)" strokeWidth="1" />
      <circle
        cx="200"
        cy="200"
        r="138"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="1.25"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />
      <circle cx="200" cy="200" r="92" fill="none" stroke="var(--border)" strokeWidth="1" />
      <line x1="200" y1="92" x2="200" y2="308" stroke="var(--border)" strokeWidth="1" />
      <line x1="92" y1="200" x2="308" y2="200" stroke="var(--border)" strokeWidth="1" />

      {/* A single marker travelling slowly around the loop. */}
      <g className="origin-center animate-[spin_28s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="62" r="5" fill="var(--brand)" />
      </g>

      {nodes.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="9" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.25" />
          <text
            x={node.x + node.dx}
            y={node.y + node.dy}
            textAnchor={node.anchor}
            fontFamily="var(--font-mono)"
            fontSize="13"
            fill="var(--foreground)"
          >
            {node.label}
          </text>
        </g>
      ))}

      <text x="200" y="196" textAnchor="middle" fontFamily="var(--font-display)" fontStyle="italic" fontSize="30" fill="var(--foreground)">
        repeat.
      </text>
      <text x="200" y="222" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--muted-foreground)">
        while (curious)
      </text>
    </svg>
  );
}

export function Hero() {
  const [first, second, third] = hero.headline;
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div className="container-page grid gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wide text-foreground/80">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            {profile.availability}
          </p>

          <h1 className="mt-8 font-display text-[clamp(2.6rem,7.2vw,5.5rem)] leading-[1.02] tracking-tight">
            <span className="block">{first}</span>
            <span className="block">{second}</span>
            <span className="block italic text-brand">{third}</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/75">{hero.intro}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={hero.primaryCta.href} variant="dark">
              {hero.primaryCta.label}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
            {hero.annotations.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-1.5 text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <span className="eyebrow">Fig. 01 — How I learn</span>
              <span className="eyebrow">loop.c</span>
            </div>
            <div className="bg-grid p-4 sm:p-6">
              <LoopFigure />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-border px-5 py-3 font-mono text-[0.7rem] text-muted-foreground">
              <span>in: curiosity</span>
              <span aria-hidden="true">→</span>
              <span>out: working things</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
