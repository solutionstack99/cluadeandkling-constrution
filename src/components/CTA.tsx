"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".cta-content > *", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.1,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-accent px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="cta-content mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl">
          Ready to break ground?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-paper/90">
          Tell us about your project and we&apos;ll schedule a free on-site
          consultation within 48 hours.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@strata-build.co"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-display text-sm font-medium uppercase tracking-widest text-paper transition-colors hover:bg-ink-soft"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="tel:+15550102847"
            className="inline-flex items-center gap-2 rounded-full border border-paper/50 px-7 py-3.5 font-display text-sm font-medium uppercase tracking-widest text-paper transition-colors hover:border-paper hover:bg-paper/10"
          >
            (555) 010-2847
          </a>
        </div>
      </div>
    </section>
  );
}
