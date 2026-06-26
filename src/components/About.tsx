"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";

const STATS = [
  { value: 18, suffix: "+", label: "Years in Business" },
  { value: 240, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 0, suffix: "", label: "Lost-Time Incidents" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-image-wrap", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.1,
        ease: "power3.inOut",
      });

      gsap.from(".about-image", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        scale: 1.18,
        ease: "none",
      });

      gsap.from(".about-copy > *", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.1,
      });

      gsap.from(".stat-card", {
        scrollTrigger: { trigger: ".stats-grid", start: "top 85%" },
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
      });

      document.querySelectorAll<HTMLElement>(".stat-number").forEach((el) => {
        const target = Number(el.dataset.value);
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.6,
            ease: "power1.out",
            snap: { textContent: 1 },
            scrollTrigger: { trigger: ".stats-grid", start: "top 85%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-paper px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className="about-image-wrap relative aspect-4/5 w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/still-foundation.jpg"
            alt="A Strata Build Co. custom home mid-construction, timber framing and brick rising against a sunset sky"
            fill
            className="about-image object-cover"
          />
        </div>

        <div>
          <div className="about-copy">
            <p className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent">
              About Strata
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Every project starts with the same footing
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70">
              Strata Build Co. is a family-run construction company based in
              the Carolina sandhills. For nearly two decades we&apos;ve paired
              old-school craftsmanship with modern project management — so
              every footing, frame, and finish carries the same standard,
              whether it&apos;s a custom home or a commercial build-out.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70">
              We keep crews small, communication constant, and timelines
              honest — because the foundation of a good build is trust, not
              just concrete.
            </p>
          </div>

          <div className="stats-grid mt-12 grid grid-cols-2 gap-8 border-t border-ink/10 pt-10 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                  <span className="stat-number" data-value={stat.value}>
                    0
                  </span>
                  {stat.suffix}
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.08em] text-ink/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
