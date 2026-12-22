import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";

import { buildEnquiryMailto, contact, enquiryOptions, navLinks, pricing, profile } from "@/data/site";
import { cn } from "@/lib/utils";
import { ButtonLink, Reveal, Section, SectionHeading, buttonBase } from "./primitives";

/** A row of choice chips. Only one can be selected at a time. */
function Choices({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="eyebrow">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : option)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors duration-200",
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground hover:border-foreground",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Project enquiry: collects a few details and opens a pre-written email draft. */
function Enquiry() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [plan, setPlan] = useState("");
  const [details, setDetails] = useState("");

  const href = buildEnquiryMailto({ name, businessType, plan, details });
  const inputClass =
    "mt-3 w-full rounded-xl border border-border bg-card px-4 py-3 text-base placeholder:text-muted-foreground/80 focus-visible:border-foreground";

  return (
    <div id="enquiry" className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-9">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          <p className="eyebrow text-brand">Project enquiry</p>
          <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">Tell me about your website.</h3>
          <p className="mt-4 leading-relaxed text-foreground/75">
            Fill in what you know and I'll receive it as an email. Nothing is stored on this site — the button
            simply opens a ready-written draft in your own email app.
          </p>
        </div>

        <div className="space-y-7">
          <div>
            <label htmlFor="enquiry-name" className="eyebrow">Your name</label>
            <input
              id="enquiry-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Priya from Corner Cafe"
              className={inputClass}
            />
          </div>
          <Choices legend="Type of business" options={enquiryOptions.businessTypes} value={businessType} onChange={setBusinessType} />
          <Choices legend="What you need" options={pricing.plans.map((p) => p.name)} value={plan} onChange={setPlan} />
          <div>
            <label htmlFor="enquiry-details" className="eyebrow">A few details (optional)</label>
            <textarea
              id="enquiry-details"
              rows={3}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              placeholder="What does your business do, and what should the website help with?"
              className={inputClass}
            />
          </div>
          <a href={href} className={cn(buttonBase, "w-full bg-brand text-brand-foreground hover:bg-foreground sm:w-auto")}>
            Open email draft
            <Send className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

const directLinks = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: Github, label: "GitHub", value: `github.com/${profile.githubHandle}`, href: profile.github, external: true },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/aditya-jha-548497376", href: profile.linkedin, external: true },
];

export function Contact() {
  return (
    <Section id="contact" tone="cream">
      <SectionHeading
        index="09"
        label="Contact"
        title={<>Have something in mind? <em className="text-brand">Let's talk.</em></>}
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {contact.intentions.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
              <p className="eyebrow">
                <span className="text-brand">0{i + 1}</span> · {item.title}
              </p>
              <p className="mt-5 font-display text-2xl leading-snug">{item.text}</p>
              <div className="mt-auto pt-8">
                <ButtonLink href={item.href} variant={i === 0 ? "primary" : "outline"} external={item.external} className="w-full">
                  {item.button}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <Enquiry />
      </Reveal>

      <Reveal className="mt-16">
        <p className="eyebrow">{profile.name} — direct links</p>
        <ul className="mt-5 grid border-t border-foreground md:grid-cols-3 md:gap-8">
          {directLinks.map((link) => (
            <li key={link.label} className="border-b border-border md:border-b-0">
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5"
              >
                <link.icon className="size-5" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="eyebrow block">{link.label}</span>
                  <span className="mt-1 block truncate font-medium underline-offset-4 group-hover:underline">{link.value}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-page py-14">
        <p className="font-display text-[clamp(2.5rem,9vw,7rem)] leading-none tracking-tight">
          Aditya <em className="text-brand">Jha</em>
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-background/20 pt-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-background/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-background">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-mono text-xs text-background/70">
            © {new Date().getFullYear()} {profile.name} · {profile.instituteShort} · Designed and built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
