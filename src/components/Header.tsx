"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "@/lib/gsap";
import { Menu, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    ScrollTrigger.create({
      start: "top top",
      end: 99999,
      toggleClass: { targets: headerRef.current, className: "is-scrolled" },
    });
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-300 [&.is-scrolled]:bg-paper [&.is-scrolled]:shadow-[0_1px_0_0_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <a
          href="#top"
          className="font-display text-xl font-semibold uppercase tracking-[0.15em] text-paper in-[.is-scrolled]:text-ink"
        >
          Strata<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-sm font-medium uppercase tracking-[0.12em] text-paper/85 transition-colors hover:text-accent-soft in-[.is-scrolled]:text-ink/80 in-[.is-scrolled]:hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href="tel:+15550102847"
            className="flex items-center gap-2 font-display text-sm font-medium uppercase tracking-widest text-paper in-[.is-scrolled]:text-ink"
          >
            <Phone className="h-4 w-4 text-accent" strokeWidth={2} />
            (555) 010-2847
          </a>
          <a
            href="#contact"
            className="rounded-full bg-accent px-5 py-2.5 font-display text-sm font-medium uppercase tracking-widest text-paper transition-colors hover:bg-accent-soft"
          >
            Get a Quote
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="text-paper lg:hidden in-[.is-scrolled]:text-ink"
        >
          {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {menuOpen && (
        <div className="bg-ink px-6 py-8 lg:hidden">
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-lg font-medium uppercase tracking-widest text-paper"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-accent px-5 py-3 text-center font-display text-sm font-medium uppercase tracking-widest text-paper"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
