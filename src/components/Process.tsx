"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const STEPS = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We start on-site, listening to your goals, your site, and your budget.",
  },
  {
    number: "02",
    title: "Design & Permitting",
    description:
      "Architectural plans, engineering, and permits — handled in-house.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Licensed crews and trusted subcontractors, managed daily by our team.",
  },
  {
    number: "04",
    title: "Handover",
    description:
      "A final walkthrough, warranty paperwork, and the keys to what we built.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".process-line-fill", {
        scrollTrigger: {
          trigger: ".process-steps",
          start: "top 70%",
          end: "bottom 75%",
          scrub: true,
        },
        scaleX: 0,
        ease: "none",
      });

      gsap.from(".process-step", {
        scrollTrigger: { trigger: ".process-steps", start: "top 75%" },
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.15,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-ink px-6 py-28 text-paper lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent-soft">
            How We Build
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Four steps, one point of contact
          </h2>
        </div>

        <div className="process-steps relative mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="absolute top-[15px] left-0 right-0 hidden h-px bg-paper/15 lg:block" />
          <div className="process-line-fill absolute top-[15px] left-0 right-0 hidden h-px origin-left bg-accent lg:block" />

          {STEPS.map((step) => (
            <div key={step.number} className="process-step relative">
              <div className="mb-6 flex h-8 w-8 items-center justify-center rounded-full bg-accent">
                <span className="h-2 w-2 rounded-full bg-paper" />
              </div>
              <span className="font-display text-sm text-accent-soft">
                {step.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
