function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.51 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H3.56V20.5H6.94V8.5ZM5.25 7.06A1.94 1.94 0 1 0 5.25 3.18A1.94 1.94 0 1 0 5.25 7.06ZM20.44 20.5H17.06V14.94C17.06 13.6 16.6 12.69 15.4 12.69C14.49 12.69 13.97 13.3 13.73 13.89C13.65 14.08 13.63 14.35 13.63 14.62V20.5H10.25C10.25 20.5 10.3 9.65 10.25 8.5H13.63V9.99C14.08 9.31 14.87 8.31 16.58 8.31C18.71 8.31 20.44 9.74 20.44 12.81V20.5Z" />
    </svg>
  );
}

const SERVICE_LINKS = [
  "New Construction",
  "Renovations & Additions",
  "Concrete & Foundations",
  "Project Management",
];

const COMPANY_LINKS = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-16 text-paper lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-semibold uppercase tracking-[0.15em]">
              Strata<span className="text-accent">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              Custom homes and commercial spaces, built from the ground up by
              a crew that treats your address like their own.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="Facebook" className="text-paper/60 transition-colors hover:text-accent">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram" className="text-paper/60 transition-colors hover:text-accent">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-paper/60 transition-colors hover:text-accent">
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-medium uppercase tracking-[0.15em] text-paper/50">
              Services
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service} className="text-sm text-paper/75">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-medium uppercase tracking-[0.15em] text-paper/50">
              Company
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-paper/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-medium uppercase tracking-[0.15em] text-paper/50">
              Contact
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-paper/75">
              <li>
                <a href="tel:+15550102847" className="transition-colors hover:text-accent">
                  (555) 010-2847
                </a>
              </li>
              <li>
                <a href="mailto:hello@strata-build.co" className="transition-colors hover:text-accent">
                  hello@strata-build.co
                </a>
              </li>
              <li className="text-paper/60">
                1200 Foundry Rd, Suite 4
                <br />
                Pinehurst, NC 28374
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Strata Build Co. All rights reserved.</p>
          <p>Licensed &amp; Insured General Contractor</p>
        </div>
      </div>
    </footer>
  );
}
