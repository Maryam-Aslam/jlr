"use client";
import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Gentle upward reveal for every element with [data-reveal] inside `scope`.
 * Elements are visible by default; GSAP only animates them in once JS runs.
 * Does nothing when the visitor prefers reduced motion.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = scope.current!.querySelectorAll("[data-reveal]");
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.09,
        clearProps: "transform,opacity",
      });
    });
    return () => mm.revert();
  }, [scope]);
}
