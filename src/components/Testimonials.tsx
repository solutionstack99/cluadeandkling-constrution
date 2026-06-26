"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Strata kept us in the loop every step of the way. The foundation went in on a Tuesday and by spring we were hosting Thanksgiving in our new dining room.",
    name: "Maria & Tom R.",
    role: "Homeowners",
  },
  {
    quote:
      "We've used Strata for three commercial build-outs. Same crew quality, same attention to detail, every time.",
    name: "David Chen",
    role: "Property Developer",
  },
  {
    quote:
      "Permitting alone would've taken us months on our own. Strata's team had it handled before we'd even picked out countertops.",
    name: "Angela P.",
    role: "Homeowner",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-paper-dim px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent">
          From the Job Site
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
          What clients say after we leave
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="testimonial-card flex flex-col gap-6 rounded-2xl bg-paper p-8"
            >
              <Quote className="h-7 w-7 text-accent" strokeWidth={1.5} />
              <p className="flex-1 text-base leading-relaxed text-ink/75">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-tight text-ink">
                  {t.name}
                </p>
                <p className="text-xs uppercase tracking-[0.08em] text-ink/50">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
