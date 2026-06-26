"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const ITEMS = [
  "New Construction",
  "Renovations & Additions",
  "Concrete & Foundations",
  "Project Management",
  "Commercial Build-Outs",
];

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current!;
      const width = track.scrollWidth / 2;

      gsap.to(track, {
        x: -width,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: trackRef }
  );

  const renderItems = () =>
    ITEMS.map((item, i) => (
      <span
        key={i}
        className="flex items-center gap-8 px-8 font-display text-2xl uppercase tracking-[0.05em] text-ink/80 sm:text-4xl"
      >
        {item}
        <span className="text-accent">&#9670;</span>
      </span>
    ));

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-paper py-7">
      <div ref={trackRef} className="marquee-track">
        {renderItems()}
        {renderItems()}
      </div>
    </div>
  );
}
