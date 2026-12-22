import { useEffect, useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, profile } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Close the mobile menu first, then scroll to the chosen section. */
  function goTo(href: string) {
    setMenuOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", href);
    }, 320);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background transition-colors duration-300",
        scrolled ? "border-border" : "border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.18em]">
          <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
          {profile.wordmark}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm text-foreground/75 transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-1.5 rounded-full border border-foreground/25 px-4 py-2 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background md:inline-flex"
        >
          Let's talk
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex w-full flex-col border-border bg-background p-6 sm:max-w-sm"
            onCloseAutoFocus={(event) => event.preventDefault()}
          >
            <SheetTitle className="font-mono text-sm font-medium tracking-[0.18em]">
              {profile.wordmark}
            </SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
            <nav aria-label="Mobile" className="mt-10">
              <ul className="divide-y divide-border border-y border-border">
                {navLinks.map((link, i) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        goTo(link.href);
                      }}
                      className="flex items-baseline gap-4 py-4 font-display text-3xl transition-colors hover:text-brand"
                    >
                      <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-3 pt-8">
              <p className="eyebrow">Get in touch</p>
              <a href={`mailto:${profile.email}`} className="block text-sm underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
