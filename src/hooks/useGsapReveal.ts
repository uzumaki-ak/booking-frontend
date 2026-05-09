// Reusable GSAP scroll-triggered reveal — picks up `.fade-line`, `.reveal`, `.reveal-image`
// inside the scoped ref and animates them on enter. Use once per page section.

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const useGsapReveal = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      // Word-level masked reveal for headings marked .split-word
      gsap.utils.toArray<HTMLElement>(".split-word").forEach((el) => {
        const spans = el.querySelectorAll<HTMLElement>("span");
        gsap.to(spans, {
          y: 0,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.04,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Line reveal — y/opacity, stagger when grouped
      gsap.utils.toArray<HTMLElement>(".fade-line").forEach((el) => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Generic content reveal
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Image clip-path reveal (cinematic mask)
      gsap.utils.toArray<HTMLElement>(".reveal-image").forEach((el) => {
        gsap.to(el, {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return ref;
};
