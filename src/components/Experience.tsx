import { Briefcase } from "lucide-react";

const jobs = [
  {
    company: "WorkAxle",
    role: "Full-Stack Engineer",
    period: "Sep 2024 - Present",
    location: "Montreal, QC",
    description:
      "Workforce management platform using AI and IoT to remove complexity from scheduling and compliance.",
    highlights: [
      "Owned permissions for an enterprise HR platform, controlling what each manager sees across a 5-level org chart, customizable per client.",
      "Led application security hardening for SOC 2 compliance (Ruby, TypeScript, Auth0), enforcing modern password policies, brute force protection, and eliminating legacy default credentials",
      "Designed and built Permit.io ReBAC integration (Ruby, Docker, Sidekiq), mapping 9 domain resources into a relationship-based authorization model with feature-flagged sync pipeline",
      "Built supervisor delegation backend end-to-end (Ruby, gRPC, Protobuf), delivering CRUD operations, access-level filtering, and delegated-tag support across 8 stories",
      "Enhanced importLocations GraphQL API across 3 microservices (Ruby, TypeScript, gRPC), adding association support and actionable error messages for enterprise branch imports",
      "Implemented invitation audit logging (Ruby, PostgreSQL, RSpec), delivering full onboarding traceability with 49 TDD-driven tests across 3 invitation types",
      "Ended a CI crisis that was blocking every team: traced 709 failed test runs to a single database bug and stabilized the pipeline.",
    ],
    preview: "/images/workaxle-preview.png",
  },
  {
    company: "Lexop",
    role: "Full-Stack Engineer / Tech Lead",
    period: "Jun 2020 - Apr 2024",
    location: "Montreal, QC",
    description:
      "B2B SaaS for past-due payment collection via email campaigns and branded payment portals.",
    highlights: [
      "Built analytics dashboard analyzing 1M+ records in under 1s",
      "Led team of 5 engineers with code reviews and pair programming",
      "Split payments API from Rails monolith, scaling team from 3 to 15 engineers",
      "Integrated 7 payment processors and standardized how they plug in, cutting each new integration from months to weeks.",
      "Presented 50+ live coding demos that became the engineering handbook",
    ],
    preview: "/images/lexop-preview.png",
  },
  {
    company: "Vericatch",
    role: "Full-Stack Engineer",
    period: "Mar 2018 - Nov 2018",
    location: "Vancouver, BC",
    description:
      "Fisheries management SaaS for accurate catch reporting to government bodies.",
    highlights: [
      "Modeled fishing industry supply-chain in PostgreSQL",
      "Built real-time SPA with Turbolinks and WebSockets",
    ],
    preview: "/images/vericatch-preview.png",
  },
  {
    company: "PatrickClery.com",
    role: "Freelance Full-Stack Engineer",
    period: "Jun 2006 - Nov 2012",
    location: "North America",
    description: "Freelance web development for small businesses.",
    highlights: [
      "Subscription sites with paywalls in Ruby on Rails",
      "Hotel staff HRMS prototype with scheduling system",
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
    highlights: [
      "Used Ruby on Rails when it was beta software",
      "Beta tested official PostgreSQL library in production with 100K+ users",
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
