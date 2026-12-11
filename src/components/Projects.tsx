"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const projects = [
  {
    name: "awesomer",
    description:
      "Trending open-source tools from curated awesome lists, ranked by real GitHub stars. Updated daily.",
    tech: ["HTML", "Automation", "Open Source"],
    url: "https://patrickclery.com/awesomer/",
    highlight: "Trending GitHub repos, organized by awesome-list",
    preview: "/images/awesomer-preview.png",
    animated: "/images/awesomer-demo.gif",
    demo: false,
    live: true,
  },
  {
    name: "DiscoFlip",
    description:
      "Why type in albums one at a time? Take a photo of the spines, let AI read every one, and import them all into your Discogs library.",
    tech: ["Next.js", "TypeScript", "Claude Vision", "SQLite"],
    url: "https://patrickclery.com/discoflip/",
    highlight: "Add a whole stack of CDs to Discogs with one photo.",
    preview: "/images/discoflip-preview.svg",
    demo: true,
  },
  {
    name: "plyrix",
    description:
      "Why rely on lyrics services that track your metadata? LRCLIB publishes its whole lyrics database as a free download, so you can host it yourself.",
    tech: ["Python", "CLI", "Homelab", "Self-Hosted"],
    url: "https://patrickclery.com/plyrix/",
    highlight: "Self-hosted lyrics. No cloud required.",
    preview: "/images/plyrix-preview.svg",
  },
  {
    name: "ruly",
    description:
      "CLI tool for managing AI assistant rules and configurations. Define, organize, and share the rules that shape how AI assistants behave in your codebase.",
    tech: ["Ruby", "CLI", "AI Tooling"],
    url: "https://patrickclery.com/ruly/",
    highlight: "Compose the rules each task needs from one shared rules repo.",
    preview: "/images/ruly-preview.png",
    animated: "/images/ruly-demo.gif",
    demo: true,
  },
];

export function Projects() {
  // Animated previews play only while their card is hovered; swapping src restarts the GIF.
  const [hovered, setHovered] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Fetch the GIFs into the HTTP cache as the section nears the viewport, so the first hover
  // starts at the opening frame. Visitors who can't hover or prefer reduced motion never see them.
  useEffect(() => {
    const section = sectionRef.current;
    const canPlay = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    if (!section || !canPlay) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        for (const project of projects) {
          if (project.animated) {
            fetch(project.animated)
              .then((response) => response.blob())
              .catch(() => {});
          }
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="mt-16 border-t border-rule pt-10"
    >
      <h2 id="projects-heading" className="font-serif text-4xl font-medium tracking-tight">
        Projects
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Personal projects built by directing AI coding agents (Claude Code)
        through specs, phased plans, review and verification.
      </p>
      <div className="mt-4 divide-y divide-rule">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            // Touch has no hover: a tap would otherwise leave the row playing after returning from the new tab.
            onPointerEnter={(event: PointerEvent) => {
              if (
                event.pointerType !== "touch" &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ) {
                setHovered(project.name);
              }
            }}
            onPointerLeave={() => setHovered(null)}
            className="group block py-8 active:opacity-80 sm:grid sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-x-8"
          >
            <img
              src={
                hovered === project.name && "animated" in project
                  ? project.animated
                  : project.preview
              }
              width={1280}
              height={720}
              alt={`${project.name} preview`}
              className="no-print aspect-[16/9] w-full rounded-sm border border-rule object-cover object-top"
              loading="lazy"
            />
            <div className="mt-4 sm:mt-0">
              <h3 className="font-serif text-2xl font-semibold leading-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-150 group-hover:decoration-accent">
                {project.name}
              </h3>
              <p className="mt-1 font-serif text-lg italic leading-snug text-muted">
                {project.highlight}
              </p>
              <p className="mt-3 leading-relaxed">{project.description}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">Tech:</span>{" "}
                {project.tech.join(", ")}
              </p>
              <p className="link mt-3 inline-block text-sm group-hover:text-ink group-hover:decoration-2">
                {project.url.replace("https://", "").replace(/\/$/, "")}
                {project.demo && ", with an interactive demo"}
                {project.live && ", live and updated daily"}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
