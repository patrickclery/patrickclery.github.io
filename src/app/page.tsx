import { Hero } from "../components/Hero";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Education } from "../components/Education";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-6 sm:px-10">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-paper focus:px-4 focus:py-3 link"
      >
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <Experience />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
