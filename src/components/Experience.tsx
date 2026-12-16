const jobs = [
  {
    company: "WorkAxle",
    role: "Full-Stack Engineer",
    period: "Sep 2024 - Mar 2026",
    location: "Montreal, QC",
    description:
      "Enterprise workforce management platform: scheduling, time tracking, payroll and compliance for large clients.",
    tech: ["Ruby on Rails", "TypeScript", "NestJS", "gRPC", "GraphQL", "PostgreSQL", "Auth0", "Docker", "Kubernetes", "GitHub Actions", "Claude Code"],
    highlights: [
      "Owned permissions for an enterprise HR platform, controlling what each manager sees across a 5-level org chart, customizable per client.",
      "Built the team's AI-assisted development setup: wrote the 54 coding rules adopted as the official standard for AI code reviews.",
      "Automated QA with browser tests that attach a video for every acceptance criterion to the ticket before manual testing.",
      "Ended a CI crisis that was blocking every team: traced 709 failed test runs to a single database bug and stabilized the pipeline.",
      "Designed the service that lets enterprise clients sync users from their identity provider, with 17 design documents and QA test plans.",
      "Led security hardening for SOC 2 compliance: stronger password rules, brute-force protection and removal of default credentials.",
    ],
    preview: { src: "/images/workaxle-preview.png", width: 1440, height: 900 },
  },
  {
    company: "Lexop",
    role: "Full-Stack Engineer / Tech Lead",
    period: "Jun 2020 - Apr 2024",
    location: "Montreal, QC",
    description:
      "B2B fintech SaaS that collects past-due payments through email campaigns and branded payment portals.",
    tech: ["Ruby on Rails", "React", "PostgreSQL", "Sidekiq", "CircleCI", "Docker", "Kubernetes", "GitHub Copilot"],
    highlights: [
      "Led the team's first AI tooling initiative: rolled out GitHub Copilot and JetBrains AI and mentored the 5 developers who rotated through my team, sparking wider use of AI.",
      "Integrated 7 payment processors and standardized how they plug in, cutting each new integration from months to weeks.",
      "Redesigned the customer payment portal into a clean API supporting 10+ payment providers, and wrote the company's first architecture documentation.",
      "Led two production payment incidents to same-day fixes, including reprocessing payments after a processor silently shortened a field limit.",
      "Made the test suite independent of outside payment APIs by simulating 6 processors, so their outages no longer broke our builds.",
      "Built a one-command deploy tool for 4 environments, and seed data that gave new developers a working setup on day one.",
    ],
    preview: { src: "/images/lexop-preview.png", width: 1440, height: 490 },
  },
  {
    company: "Vericatch",
    role: "Full-Stack Engineer",
    period: "Mar 2018 - Nov 2018",
    location: "Vancouver, BC",
    description:
      "Fisheries management SaaS for catch reporting and government compliance.",
    tech: ["Ruby on Rails", "PostgreSQL"],
    highlights: [
      "Built 3 commercial apps: 1 in production for 7 years, 2 developed and sold.",
      "Reviewed code for a team of 4 Rails developers and shared interviewing and onboarding.",
    ],
    preview: { src: "/images/vericatch-preview.png", width: 1006, height: 944 },
  },
  {
    company: "PatrickClery.com",
    role: "Freelance Full-Stack Engineer",
    period: "Jun 2006 - Nov 2012",
    location: "North America",
    description:
      "Freelance web development for small businesses.",
    tech: ["Ruby on Rails"],
    highlights: [
      "Built subscription sites with paywalls and a hotel staff scheduling prototype in Ruby on Rails.",
    ],
    preview: null,
  },
  {
    company: "Beano Publishing LLC",
    role: "Full-Stack Engineer",
    period: "Jan 2004 - May 2005",
    location: "Hollywood, FL",
    description:
      "SEO-focused web development company with 100+ popular websites.",
    tech: ["Ruby on Rails", "PHP"],
    highlights: [
      "Built tools that predicted profitable domain names and collected data from 50+ websites.",
      "Adopted Rails while it was still in beta (2004).",
    ],
    preview: null,
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="mt-16 border-t border-rule pt-10">
      <h2 id="experience-heading" className="font-serif text-4xl font-medium tracking-tight">
        Experience
      </h2>
      <div className="mt-2 divide-y divide-rule">
        {jobs.map((job) => (
          <article
            key={job.company}
            className="py-8 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-x-10"
          >
            {/* The date rail is the page's repeated motif: it is what makes the layout read as a CV. */}
            <p className="text-sm leading-6 text-muted tabular-nums md:pt-1.5">
              <span className="font-medium text-ink">{job.period}</span>
              <span className="md:hidden">, </span>
              <span className="md:block">{job.location}</span>
            </p>
            <div className="mt-1 md:mt-0">
              <h3 className="font-serif text-2xl font-semibold leading-tight">
                {job.company}
              </h3>
              <p className="mt-1 font-medium">{job.role}</p>
              <div className="mt-3 flow-root">
                {/* Floated so the bullets reclaim the full column once they pass the screenshot. */}
                {job.preview && (
                  <img
                    src={job.preview.src}
                    width={job.preview.width}
                    height={job.preview.height}
                    alt={`${job.company} product screenshot`}
                    className="no-print float-right mb-4 ml-8 mt-1 hidden h-auto w-52 rounded-sm border border-rule lg:block"
                    loading="lazy"
                  />
                )}
                <p className="leading-relaxed text-muted">{job.description}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Tech:</span>{" "}
                  {job.tech.join(", ")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
