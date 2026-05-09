// Iris page transition — clip-path circle expands from center on every route change
// Cinematic, restrained; never decorative

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";

export const PageTransition = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (!overlayRef.current) return;
    const tl = gsap.timeline();
    // Cover, then iris-out — each route change feels like a camera cut
    tl.set(overlayRef.current, { clipPath: "circle(0% at 50% 50%)" })
      .to(overlayRef.current, {
        clipPath: "circle(150% at 50% 50%)",
        duration: 0.5,
        ease: "expo.in",
      })
      .to(overlayRef.current, {
        clipPath: "circle(0% at 50% 50%)",
        duration: 0.7,
        ease: "expo.out",
        delay: 0.05,
      });
  }, [location.pathname]);

  return <div ref={overlayRef} className="iris-overlay" aria-hidden />;
};
