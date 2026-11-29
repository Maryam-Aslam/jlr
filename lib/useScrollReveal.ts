"use client";
import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Staggered upward reveal for [data-reveal] elements as they scroll into view.
 * Elements are visible without JS; skipped entirely for prefers-reduced-motion.
 */
export function useScrollReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scope.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = scope.current!.querySelectorAll<HTMLElement>("[data-reveal]");
      gsap.set(items, { y: 24, opacity: 0 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
            clearProps: "transform,opacity",
          }),
      });
    });
    return () => mm.revert();
  }, [scope]);
}