export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-ink py-10">
      <p className="font-serif text-2xl">
        Hiring, or want to talk shop?{" "}
        <a href="mailto:patrick@patrickclery.com" className="link inline-flex min-h-11 items-center">
          patrick@patrickclery.com
        </a>
      </p>
      <ul className="no-print mt-4 flex flex-wrap gap-x-6">
        <li>
          <a
            href="https://www.linkedin.com/in/patrickclery/"
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://github.com/patrickclery"
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex min-h-11 items-center"
          >
            Resume (PDF)
          </a>
        </li>
      </ul>
    </footer>
  );
}
