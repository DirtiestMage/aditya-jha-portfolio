import { ArrowUpRight, NotebookPen } from "lucide-react";

import { exploring, journal } from "@/data/site";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Learning() {
  return (
    <Section id="learning" tone="white">
      <div className="grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <div>
          <SectionHeading
            index="08"
            label="Currently exploring"
            title="Currently Exploring"
            intro="What I'm spending my learning time on at the moment."
          />
          <ul className="mt-10 border-t border-border">
            {exploring.map((item, i) => (
              <li key={item.name} className="border-b border-border">
                <Reveal delay={i * 50} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-4">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-40 motion-reduce:animate-none" style={{ animationDuration: "2.4s", animationDelay: `${i * 0.3}s` }} />
                    <span className="relative inline-flex size-2 rounded-full bg-brand" />
                  </span>
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">{item.name}</span>
                  <span className="eyebrow">{item.area}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-16">
          <Reveal>
            <article className="rounded-2xl border border-border bg-background p-7 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card">
                  <NotebookPen className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">Learning journal</p>
              </div>
              <h3 className="mt-6 font-display text-3xl leading-tight">Notes on what I build and break.</h3>

              {journal.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-foreground/25 p-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-brand">No entries yet</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                    This is where I'll publish short technical write-ups — what I tried, what broke and what I
                    learned. The first entries are still being written.
                  </p>
                </div>
              ) : (
                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {journal.map((entry) => (
                    <li key={entry.url}>
                      <a href={entry.url} target="_blank" rel="noopener noreferrer" className="group block py-4">
                        <p className="eyebrow">{entry.date}</p>
                        <p className="mt-1.5 flex items-start justify-between gap-3 font-medium">
                          {entry.title}
                          <ArrowUpRight className="mt-1 size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </p>
                        <p className="mt-1 text-sm text-foreground/75">{entry.summary}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
