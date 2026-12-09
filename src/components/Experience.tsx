import { Briefcase } from "lucide-react";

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
    preview: "/images/workaxle-preview.png",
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
      "Led the team's first AI tooling initiative: rolled out GitHub Copilot and JetBrains AI and coached the 5 developers who rotated through my team, sparking wider use of AI.",
      "Integrated 7 payment processors and standardized how they plug in, cutting each new integration from months to weeks.",
      "Redesigned the customer payment portal into a clean API supporting 10+ payment providers, and wrote the company's first architecture documentation.",
      "Led two production payment incidents to same-day fixes, including reprocessing payments after a processor silently shortened a field limit.",
      "Made the test suite independent of outside payment APIs by simulating 6 processors, so their outages no longer broke our builds.",
      "Built a one-command deploy tool for 4 environments, and seed data that gave new developers a working setup on day one.",
    ],
    preview: "/images/lexop-preview.png",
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
    preview: "/images/vericatch-preview.png",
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
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-bold tracking-tight sm:text-4xl">
          Experience
        </h2>
        <div className="mt-12 space-y-12">
          {jobs.map((job) => (
            <article
              key={job.company}
              className="relative pl-8 border-l-2 border-[var(--color-border)]"
            >
              <div className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-surface)] border-2 border-[var(--color-accent-warm)]">
                <Briefcase className="w-3 h-3 text-[var(--color-accent-warm)]" />
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-[family-name:var(--font-archivo)] text-xl font-bold">
                  {job.company}
                </h3>
                <span className="text-sm text-[var(--color-text-muted)]">
                  {job.role}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 text-sm text-[var(--color-text-muted)]">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <div className={job.preview ? "flex flex-col sm:flex-row gap-6" : ""}>
                <div className="flex-1">
                  <p className="mt-3 text-[var(--color-text-muted)] leading-relaxed max-w-2xl">
                    {job.description}
                  </p>
                  {job.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {job.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-sm text-[var(--color-text-muted)] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-accent-warm)]"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2 py-1 rounded bg-[var(--color-bg)] text-[var(--color-text-muted)] border border-[var(--color-border)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {job.preview && (
                  <div className="mt-3 sm:mt-0 sm:w-64 flex-shrink-0">
                    <div className="rounded-lg overflow-hidden border border-[var(--color-border)]">
                      <img
                        src={job.preview}
                        alt={`${job.company} product screenshot`}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
