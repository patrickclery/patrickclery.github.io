const contacts = [
  { label: "patrick.clery@gmail.com", href: "mailto:patrick.clery@gmail.com", external: false },
  { label: "linkedin.com/in/patrickclery", href: "https://www.linkedin.com/in/patrickclery/", external: true },
  { label: "github.com/patrickclery", href: "https://github.com/patrickclery", external: true },
];

const sections = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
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
            Full-Stack Engineer <span aria-hidden="true" className="text-muted">/</span>{" "}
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

      <div className="mt-10 border-t-2 border-ink pt-8 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-x-10">
        <p className="font-serif text-xl italic leading-snug text-muted md:pt-1">
          I write the rules. Claude writes the code.
        </p>
        <div className="mt-4 md:mt-0">
          <p className="max-w-2xl font-serif text-2xl leading-snug">
            Been building for the web since Rails was in beta and PostgreSQL
            was the underdog. Twenty years of startups later, I build with
            Claude. I find what slows a team down and build the tool that
            fixes it.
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
