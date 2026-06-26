"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from(".hero-video-wrap", {
        scale: 1.15,
        duration: 1.8,
        ease: "power3.out",
      })
        .from(
          ".hero-overlay",
          { opacity: 0, duration: 1 },
          0
        )
        .from(
          ".hero-eyebrow",
          { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" },
          0.6
        )
        .from(
          ".hero-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
          },
          0.75
        )
        .from(
          ".hero-sub",
          { y: 16, opacity: 0, duration: 0.7, ease: "power2.out" },
          1.2
        )
        .from(
          ".hero-cta",
          { y: 16, opacity: 0, duration: 0.6, ease: "power2.out", stagger: 0.1 },
          1.35
        )
        .from(
          ".hero-scroll-cue",
          { opacity: 0, duration: 0.6 },
          1.5
        );

      gsap.to(".hero-scroll-cue-icon", {
        y: 8,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex h-screen min-h-[640px] w-full items-center overflow-hidden bg-ink"
    >
      <div className="hero-video-wrap absolute inset-0 h-full w-full">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
        >
          <source
            src="https://res.cloudinary.com/dbwktkxoe/video/upload/q_auto,f_webm/v1782489797/construction-animation-video_zjfbxq.webm"
            type="video/webm"
          />
          <source
            src="https://res.cloudinary.com/dbwktkxoe/video/upload/q_auto,f_mp4/v1782489797/construction-animation-video_zjfbxq.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="hero-overlay absolute inset-0 bg-linear-to-b from-ink/70 via-ink/35 to-ink/80" />
      <div className="hero-overlay absolute inset-0 bg-linear-to-r from-ink/60 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12">
        <p className="hero-eyebrow mb-5 font-display text-sm font-medium uppercase tracking-[0.3em] text-accent-soft">
          Strata Build Co. &mdash; Custom Construction
        </p>

        <h1 className="max-w-3xl font-display text-[13vw] font-semibold uppercase leading-[0.95] tracking-tight text-paper sm:text-[8vw] lg:text-[5.2vw]">
          <span className="block overflow-hidden">
            <span className="hero-line block">Built from the</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-accent">ground up</span>
          </span>
        </h1>

        <p className="hero-sub mt-7 max-w-xl text-lg leading-relaxed text-paper/80">
          Custom homes and commercial spaces, engineered with precision and
          built by a crew who treats your address like their own.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="hero-cta inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-display text-sm font-medium uppercase tracking-widest text-paper transition-colors hover:bg-accent-soft"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#projects"
            className="hero-cta inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 font-display text-sm font-medium uppercase tracking-widest text-paper transition-colors hover:border-paper hover:bg-paper/10"
          >
            View Our Work
          </a>
        </div>
      </div>

      <div className="hero-scroll-cue absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-paper/70">
        <span className="font-display text-xs uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ArrowDown className="hero-scroll-cue-icon h-4 w-4" />
      </div>
    </section>
  );
}
