"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect } from "react";

// Server HTML stays visible. Only [data-reveal] elements still below the viewport are hidden, then
// fade in once when reached, so nothing already on screen flashes after hydration.
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elementsBelowViewport = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const stopObservers = elementsBelowViewport.map((element) => {
      element.style.opacity = "0";
      return inView(element, () => {
        animate(
          element,
          { opacity: [0, 1], transform: ["translateY(12px)", "none"] },
          { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
        );
      });
    });
    return () => {
      for (const stopObserver of stopObservers) stopObserver();
      for (const element of elementsBelowViewport) element.style.opacity = "";
    };
  }, []);

  return null;
}
