import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smit Parmar — Full Stack Developer" },
      {
        name: "description",
        content:
          "Full Stack Developer building scalable enterprise applications with React, .NET, SPFx, and Microsoft Azure.",
      },
      { property: "og:title", content: "Smit Parmar — Full Stack Developer" },
      {
        property: "og:description",
        content: "Building scalable enterprise applications with React, .NET, and Azure.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="portfolio" id="top">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
