import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/* Small building blocks shared by every section of the page. */

const tones = {
  ivory: "bg-background",
  cream: "bg-secondary",
  white: "bg-card",
} as const;

/** A full-width page section with a consistent width and vertical rhythm. */
export function Section({
  id,
  tone = "ivory",
  className,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn(tones[tone], "border-t border-border py-20 md:py-28", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Numbered label + large serif title used at the top of each section. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span className="text-brand">{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-5 font-display text-4xl leading-[1.08] tracking-tight text-balance md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/75 md:text-lg">{intro}</p>
      ) : null}
    </Reveal>
  );
}

/** Fades its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const buttonVariants = {
  primary: "bg-brand text-brand-foreground hover:bg-foreground hover:text-background",
  dark: "bg-foreground text-background hover:bg-brand hover:text-brand-foreground",
  outline: "border border-foreground/25 text-foreground hover:border-foreground hover:bg-card",
} as const;

export const buttonBase =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0";

/** A link styled as a button. Use `external` for links that leave the site. */
export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={cn(buttonBase, buttonVariants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** Small monospace pill for technologies and metadata. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-background px-3 py-1 font-mono text-[0.7rem] text-foreground/80",
        className,
      )}
    >
      {children}
    </span>
  );
}
