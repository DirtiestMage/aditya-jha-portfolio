import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { About, Skills } from "@/components/site/About";
import { Contact, Footer } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Learning } from "@/components/site/Learning";
import { BuildingAndJourney, Projects } from "@/components/site/Projects";
import { Process, Services } from "@/components/site/Services";

import "./styles.css";

function PortfolioApp() {
  return (
    <StrictMode>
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
    </StrictMode>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error('The portfolio root element "#root" was not found.');
}

createRoot(root).render(<PortfolioApp />);
