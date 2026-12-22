import { createFileRoute } from "@tanstack/react-router";

import { About, Skills } from "@/components/site/About";
import { Contact, Footer } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Learning } from "@/components/site/Learning";
import { BuildingAndJourney, Projects } from "@/components/site/Projects";
import { Process, Services } from "@/components/site/Services";
import { profile } from "@/data/site";

const title = "Aditya Jha — Developer Portfolio & Websites for Small Businesses";
const description =
  "Aditya Jha is a Computer Science student at IIIT Kalyani exploring software engineering, cybersecurity and AI — and building modern, affordable websites for small businesses.";

// Structured data so search engines understand who this site is about.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  email: `mailto:${profile.email}`,
  url: profile.github,
  sameAs: [profile.github, profile.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.institute },
  knowsAbout: ["Software engineering", "Cybersecurity", "Artificial intelligence", "Web development"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <BuildingAndJourney />
        <Services />
        <Process />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
