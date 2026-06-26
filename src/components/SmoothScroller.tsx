"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother } from "@/lib/gsap";

export default function SmoothScroller({
  children,
}: {
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current!,
      content: "#smooth-content",
      smooth: 1.3,
      effects: true,
      smoothTouch: 0.1,
      normalizeScroll: true,
    });

    return () => smoother.kill();
  }, []);

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
