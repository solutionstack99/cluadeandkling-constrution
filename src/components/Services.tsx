"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ClipboardCheck, HardHat, Hammer, Ruler } from "lucide-react";

const SERVICES = [
  {
    icon: HardHat,
    title: "New Construction",
    description:
      "Ground-up custom homes and commercial builds, engineered for your site and your vision.",
  },
  {
    icon: Hammer,
    title: "Renovations & Additions",
    description:
      "Seamless additions, remodels, and structural upgrades that respect the original architecture.",
  },
  {
    icon: Ruler,
    title: "Concrete & Foundations",
    description:
      "Engineered footings and foundations, poured and inspected to hold steady for decades.",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    description:
      "One point of contact from permitting to final walkthrough — on schedule, on budget.",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
      });

      gsap.from(".services-heading-line", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-paper px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent">
            What We Do
          </p>
          <h2 className="mt-4 overflow-hidden">
            <span className="services-heading-line block font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Built for every stage of the job
            </span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="service-card group flex flex-col gap-5 bg-paper p-8 transition-colors hover:bg-ink"
            >
              <service.icon
                className="h-9 w-9 text-accent transition-colors group-hover:text-accent-soft"
                strokeWidth={1.5}
              />
              <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-ink transition-colors group-hover:text-paper">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink/65 transition-colors group-hover:text-paper/70">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
