import { GraduationCap, Github, ArrowUpRight } from "lucide-react";

import { about, interests, opportunities, profile, skillGroups, skillLevels, type SkillLevel } from "@/data/site";
import { Reveal, Section, SectionHeading, Tag } from "./primitives";

export function About() {
  return (
    <Section id="about" tone="white">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <div>
          <SectionHeading index="01" label="About" title={<>Curious about how things work <em>under the hood.</em></>} />
          <Reveal className="mt-10 space-y-5 text-base leading-relaxed text-foreground/75 md:text-lg" delay={80}>
            <p className="text-foreground">{about.lead}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <blockquote className="mt-10 border-l-2 border-brand pl-6">
              <p className="eyebrow">My learning philosophy</p>
              <p className="mt-3 font-display text-2xl italic leading-snug md:text-3xl">"{about.philosophy}"</p>
            </blockquote>
          </Reveal>
        </div>

        <div className="space-y-6 lg:pt-16">
          <Reveal>
            <article className="rounded-2xl border border-border bg-background p-7 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow">Education</p>
              </div>
              <h3 className="mt-6 font-display text-2xl leading-tight md:text-3xl">{profile.institute}</h3>
              <p className="mt-3 text-foreground/80">{profile.degree}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-sm">
                <div>
                  <dt className="eyebrow">Area of interest</dt>
                  <dd className="mt-1.5 font-medium">{profile.focus}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Location</dt>
                  <dd className="mt-1.5 font-medium">{profile.location}</dd>
                </div>
              </dl>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className="rounded-2xl border border-border p-7 md:p-8">
              <p className="eyebrow">Interests</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li key={interest}>
                    <Tag className="font-sans text-xs">{interest}</Tag>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-foreground/75">{opportunities}</p>
            </article>
          </Reveal>

          <Reveal delay={140}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border p-5 transition-colors duration-300 hover:border-foreground"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Github className="size-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">Code on GitHub</span>
                  <span className="block truncate font-mono text-xs text-muted-foreground">github.com/{profile.githubHandle}</span>
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

const levelDot: Record<SkillLevel, string> = {
  used: "bg-foreground",
  familiar: "border border-foreground bg-transparent",
  learning: "bg-brand",
};

export function Skills() {
  const levels = Object.keys(skillLevels) as SkillLevel[];
  return (
    <Section id="skills" tone="ivory">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="02"
          label="Technical skills"
          title="The tools I work with."
          intro="No percentages or star ratings — just an honest note on how I've used each one."
        />
        <Reveal>
          <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
            {levels.map((level) => (
              <li key={level} className="flex items-center gap-2 font-mono text-xs text-foreground/80">
                <span className={`size-2 rounded-full ${levelDot[level]}`} aria-hidden="true" />
                {skillLevels[level]}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 70}>
            <article className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft md:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl">{group.title}</h3>
                <span className="eyebrow">0{i + 1}</span>
              </div>
              <ul className="mt-5 divide-y divide-border">
                {group.items.map((item) => (
                  <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-3.5">
                    <div className="min-w-0">
                      <p className="font-medium">{item.name}</p>
                      {item.note ? <p className="mt-0.5 text-sm text-muted-foreground">{item.note}</p> : null}
                    </div>
                    <span className="mt-0.5 flex shrink-0 items-center gap-2 font-mono text-[0.68rem] text-foreground/80">
                      <span className={`size-2 rounded-full ${levelDot[item.level]}`} aria-hidden="true" />
                      {skillLevels[item.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
