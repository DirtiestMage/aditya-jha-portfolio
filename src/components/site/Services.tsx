import { ArrowRight, Check } from "lucide-react";

import { demos, pricing, processSteps, services, type DemoKind } from "@/data/site";
import { cn } from "@/lib/utils";
import { ButtonLink, Reveal, Section, SectionHeading } from "./primitives";

/** A tiny wireframe of a business website, drawn in code. */
function DemoPreview({ kind, headline, cta }: { kind: DemoKind; headline: string; cta: string }) {
  return (
    <div
      role="img"
      aria-label={`Concept layout of a ${kind} website with the headline "${headline}"`}
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-1.5 rounded-full bg-border" />
          <span className="size-1.5 rounded-full bg-border" />
          <span className="size-1.5 rounded-full bg-border" />
          <span className="ml-2 h-3 flex-1 rounded-full bg-secondary" />
        </div>
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="h-2 w-10 rounded-full bg-foreground" />
          <span className="flex gap-2">
            <span className="h-1.5 w-6 rounded-full bg-border" />
            <span className="h-1.5 w-6 rounded-full bg-border" />
            <span className="h-1.5 w-6 rounded-full bg-border" />
          </span>
        </div>

        {kind === "cafe" ? (
          <div className="grid grid-cols-[1fr_0.8fr] gap-3 bg-secondary p-4">
            <div>
              <p className="font-display text-base leading-tight">{headline}</p>
              <span className="mt-3 inline-block rounded-full bg-brand px-2.5 py-1 text-[0.55rem] font-medium text-brand-foreground">{cta}</span>
            </div>
            <div className="aspect-square rounded-full border border-border bg-card" />
          </div>
        ) : null}

        {kind === "clinic" ? (
          <div className="p-4 text-center">
            <p className="font-display text-base leading-tight">{headline}</p>
            <span className="mt-3 inline-block rounded-full bg-foreground px-2.5 py-1 text-[0.55rem] font-medium text-background">{cta}</span>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((n) => (
                <div key={n} className="rounded-md border border-border p-2">
                  <span className="mx-auto block size-3 rounded-full bg-brand/70" />
                  <span className="mx-auto mt-1.5 block h-1 w-8 rounded-full bg-border" />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {kind === "salon" ? (
          <div className="bg-foreground p-4 text-background">
            <p className="font-display text-base italic leading-tight">{headline}</p>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-background px-2.5 py-1 text-[0.55rem] font-medium text-foreground">{cta}</span>
              <span className="flex gap-1.5">
                <span className="size-5 rounded-md bg-background/20" />
                <span className="size-5 rounded-md bg-background/20" />
                <span className="size-5 rounded-md bg-brand" />
              </span>
            </div>
          </div>
        ) : null}

        <div className="space-y-1.5 px-4 py-3">
          <span className="block h-1.5 w-3/4 rounded-full bg-secondary" />
          <span className="block h-1.5 w-1/2 rounded-full bg-secondary" />
        </div>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <Section id="services" tone="ivory">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <div>
          <SectionHeading
            index="06"
            label="Freelance web development"
            title={<>Need a website for <em className="text-brand">your business?</em></>}
            intro={services.intro}
          />
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-foreground/80">
              <span className="eyebrow mb-2 block text-brand">Where I'm at</span>
              {services.note}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={services.primaryCta.href}>
                {services.primaryCta.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={services.secondaryCta.href} variant="outline">
                {services.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="eyebrow">What I can build</p>
          <ul className="mt-5 border-t border-border">
            {services.list.map((service, i) => (
              <li key={service} className="flex items-baseline gap-5 border-b border-border py-3.5">
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{service}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* What you can expect */}
      <ul className="mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.promises.map((promise, i) => (
          <li key={promise.title}>
            <Reveal delay={(i % 3) * 70} className="border-t border-foreground pt-5">
              <h3 className="font-medium">{promise.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{promise.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Pricing */}
      <div id="pricing" className="mt-24 scroll-mt-24">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h3 className="font-display text-3xl md:text-4xl">Introductory pricing</h3>
          <p className="max-w-sm text-sm text-foreground/75">{pricing.note}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pricing.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80}>
              <article
                className={cn(
                  "flex h-full flex-col rounded-2xl border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift md:p-8",
                  plan.featured ? "border-foreground" : "border-border",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="eyebrow text-foreground">{plan.name}</h4>
                  {plan.featured ? (
                    <span className="rounded-full bg-brand px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-brand-foreground">
                      Fits most small businesses
                    </span>
                  ) : null}
                </div>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl tracking-tight">{plan.price}</span>
                  <span className="font-mono text-xs text-muted-foreground">{plan.suffix}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75">{plan.description}</p>
                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <ButtonLink href="#enquiry" variant={plan.featured ? "dark" : "outline"} className="w-full">
                    Enquire about this
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Demo previews */}
      <div className="mt-24">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h3 className="font-display text-3xl md:text-4xl">The kind of sites I can make</h3>
          <p className="max-w-sm text-sm text-foreground/75">
            Concept layouts only — these are illustrations, not client projects. Live demos will be added here.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo, i) => (
            <Reveal key={demo.kind} delay={i * 80}>
              <figure className="rounded-2xl border border-border bg-secondary p-4">
                <DemoPreview kind={demo.kind} headline={demo.headline} cta={demo.cta} />
                <figcaption className="flex items-center justify-between gap-3 px-1 pt-4">
                  <span className="font-medium">{demo.type}</span>
                  <span className="eyebrow">Concept</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="process" tone="cream">
      <SectionHeading
        index="07"
        label="My development process"
        title="From first conversation to a live website."
      />
      <ol className="mt-14 grid gap-0 lg:grid-cols-5 lg:gap-6">
        {processSteps.map((step, i) => (
          <li key={step.title} className="relative pb-10 pl-14 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-16">
            {/* connecting line: vertical on mobile, horizontal on desktop */}
            {i < processSteps.length - 1 ? (
              <span
                className="absolute left-5 top-10 h-full w-px bg-border lg:left-10 lg:top-5 lg:h-px lg:w-[calc(100%+1.5rem)]"
                aria-hidden="true"
              />
            ) : null}
            <span
              className={cn(
                "absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border font-mono text-xs",
                i === processSteps.length - 1
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-foreground bg-card text-foreground",
              )}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <Reveal delay={i * 90}>
              <h3 className="font-display text-2xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
