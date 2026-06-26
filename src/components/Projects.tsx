"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".project-main-image", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.2,
        ease: "power3.inOut",
      });

      gsap.from(".project-detail-image", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".project-image", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        scale: 1.18,
        ease: "none",
      });

      gsap.from(".project-copy > *", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 20,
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
      id="projects"
      ref={sectionRef}
      className="bg-paper px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent">
              Featured Project
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
              The Holden Beach Residence
            </h2>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-1.5 font-display text-sm font-medium uppercase tracking-widest text-ink/70 transition-colors hover:text-accent"
          >
            Start a project like this
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="project-main-image relative col-span-1 aspect-16/10 w-full overflow-hidden rounded-2xl lg:col-span-2">
            <Image
              src="/images/still-finished-home.jpg"
              alt="Completed Holden Beach Residence coastal new-build, white wraparound porches overlooking the pool"
              fill
              className="project-image object-cover"
            />
          </div>
          <div className="project-detail-image relative col-span-1 aspect-16/10 w-full overflow-hidden rounded-2xl lg:aspect-auto">
            <Image
              src="/images/still-entry-detail.jpg"
              alt="Interior living room of the Holden Beach Residence, with neutral modern furnishings and oak flooring"
              fill
              className="project-image object-cover"
            />
          </div>
        </div>

        <div className="project-copy mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-ink/50">
              Scope
            </p>
            <p className="mt-2 font-display text-lg font-medium text-ink">
              5,200 sq ft coastal new-build
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink/50">
              Timeline
            </p>
            <p className="mt-2 font-display text-lg font-medium text-ink">
              Foundation to move-in, 11 months
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-ink/50">
              Location
            </p>
            <p className="mt-2 font-display text-lg font-medium text-ink">
              Holden Beach, NC
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
