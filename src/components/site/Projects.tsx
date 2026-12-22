import { ArrowUpRight, Github, Maximize2 } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { building, journey, profile, projects, type Project } from "@/data/site";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";
import { ButtonLink, Reveal, Section, SectionHeading, Tag } from "./primitives";

/** Repository link, or an honest placeholder while the repo is not public. */
function RepoLink({ project }: { project: Project }) {
  if (project.credit) {
    return (
      <a
        href={project.credit.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-brand"
      >
        <Github className="size-4" aria-hidden="true" />
        {project.credit.label}
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    );
  }
  if (project.repoUrl) {
    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-brand"
      >
        <Github className="size-4" aria-hidden="true" />
        View on GitHub
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
      <Github className="size-4" aria-hidden="true" />
      Repository link coming soon
    </span>
  );
}

function CaseStudy({ project, number }: { project: Project; number: string }) {
  return (
    <DialogContent className="max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto rounded-2xl border-border bg-card p-0">
      <div className="p-6 sm:p-9">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-brand">Case study {number}</span>
          <span className="h-px w-6 bg-border" aria-hidden="true" />
          {project.category}
        </p>
        <DialogTitle className="mt-4 font-display text-3xl font-normal leading-tight sm:text-4xl">
          {project.title}
        </DialogTitle>
        <DialogDescription className="mt-4 text-base leading-relaxed text-foreground/75">
          {project.overview}
        </DialogDescription>

        <div className="mt-7">
          <ProjectVisual kind={project.visual} />
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <h4 className="eyebrow">What it involved</h4>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
              {project.details.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="eyebrow">What I learned</h4>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
              {project.learnings.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {project.credit ? (
          <p className="mt-8 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground/80">
            <span className="font-medium text-foreground">Credit. </span>
            {project.credit.text}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
          <RepoLink project={project} />
        </div>
      </div>
    </DialogContent>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const featured = index === 0;
  return (
    <Reveal delay={(index % 2) * 80} className={cn(featured && "md:col-span-2")}>
      <article
        className={cn(
          "group flex h-full flex-col gap-6 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-6",
          featured && "md:grid md:grid-cols-2 md:items-center md:gap-10 md:p-8",
        )}
      >
        <ProjectVisual kind={project.visual} />

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="eyebrow">
              <span className="text-brand">{number}</span> · {project.category}
            </p>
            {project.badge ? (
              <span className="rounded-full border border-brand px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-brand">
                {project.badge}
              </span>
            ) : null}
          </div>
          <h3 className={cn("mt-4 font-display leading-tight", featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl")}>
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-foreground/75">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-7">
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors duration-300 hover:bg-brand"
                  aria-label={`View project: ${project.title}`}
                >
                  View Project
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                </button>
              </DialogTrigger>
              <CaseStudy project={project} number={number} />
            </Dialog>
            <RepoLink project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" tone="cream">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="03"
          label="Projects"
          title="Small projects, built to understand."
          intro="Games, experiments and explorations. Each one taught me something specific — open a project to read what."
        />
        <Reveal>
          <ButtonLink href={profile.github} variant="outline" external>
            <Github className="size-4" aria-hidden="true" />
            github.com/{profile.githubHandle}
          </ButtonLink>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}

/** "What I'm building" + the technical journey timeline. */
export function BuildingAndJourney() {
  return (
    <Section id="building" tone="white">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading index="04" label="What I'm building" title="On the workbench right now." />
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {building.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 70} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-6">
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-foreground/75">{item.text}</p>
                  </div>
                  <span className="mt-1 flex shrink-0 items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-foreground/80">
                    <span className="size-1.5 animate-pulse rounded-full bg-brand motion-reduce:animate-none" aria-hidden="true" />
                    {item.tag}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-brand">05</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              Technical journey
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight md:text-5xl">The path so far.</h2>
          </Reveal>
          <ol className="mt-10">
            {journey.map((step, i) => {
              const last = i === journey.length - 1;
              return (
                <li key={step.title} className="relative pb-8 pl-10 last:pb-0">
                  {!last ? <span className="absolute left-[7px] top-4 h-full w-px bg-border" aria-hidden="true" /> : null}
                  <span
                    className={cn(
                      "absolute left-0 top-1.5 size-[15px] rounded-full border",
                      last ? "border-brand bg-brand" : "border-foreground bg-card",
                    )}
                    aria-hidden="true"
                  />
                  <Reveal delay={i * 50}>
                    {step.when ? <p className="eyebrow mb-1">{step.when}</p> : null}
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/75">{step.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
