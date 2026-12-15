const contacts = [
  { label: "patrick@patrickclery.com", href: "mailto:patrick@patrickclery.com", external: false },
  { label: "linkedin.com/in/patrickclery", href: "https://www.linkedin.com/in/patrickclery/", external: true },
  { label: "github.com/patrickclery", href: "https://github.com/patrickclery", external: true },
];

const sections = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

export function Hero() {
  return (
    <header className="pt-14 sm:pt-20">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-6xl font-medium leading-none tracking-tight sm:text-7xl">
            Patrick Clery
          </h1>
          <p className="mt-4 text-lg font-medium">
            Full-Stack Tech Lead <span aria-hidden="true" className="text-muted">/</span>{" "}
            <span className="font-normal text-muted">Montreal, Canada</span>
          </p>
        </div>
        <address className="not-italic">
          <ul className="sm:text-right">
            {contacts.map((contact) => (
              <li key={contact.href}>
                <a
                  href={contact.href}
                  {...(contact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link inline-flex min-h-11 items-center sm:min-h-8"
                >
                  {contact.label}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>

      <div className="mt-10 border-t-2 border-ink pt-8">
        <p className="max-w-3xl font-serif text-3xl italic leading-tight sm:text-4xl">
          I&rsquo;ve led AI adoption at every step of shipping production
          software, across multiple companies.
        </p>
        <div className="mt-6">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Anyone can vibe code a feature. Getting it through review,
            testing, QA and release is a different skill, and I&rsquo;ve been
            through that cycle thousands of times. I still write the features
            myself, so the AI setup I build for a team is one I&rsquo;ve
            already had to ship with.
          </p>
          <div className="no-print mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-sm bg-ink px-5 font-semibold text-paper transition-colors duration-150 hover:bg-accent active:translate-y-px"
            >
              Download resume (PDF)
            </a>
            <nav aria-label="Sections">
              <ul className="flex flex-wrap gap-x-6">
                {sections.map((section) => (
                  <li key={section.href}>
                    <a href={section.href} className="link inline-flex min-h-11 items-center">
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
