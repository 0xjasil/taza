"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function IntroPreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("taza-intro-played")) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      sessionStorage.setItem("taza-intro-played", "1");
      return;
    }

    setActive(true);

    // Wait for the overlay to render so refs are attached.
    const startTimer = window.setTimeout(() => {
      if (!overlayRef.current) return;
      document.body.style.overflow = "hidden";

      const ctx = gsap.context(() => {
        gsap.set(welcomeRef.current, { opacity: 0, scale: 0.6, y: 20 });
        gsap.set(logoRef.current, { opacity: 0, scale: 0.4 });
        gsap.set(glowRef.current, { opacity: 0, scale: 0.6 });

        const finish = () => {
          sessionStorage.setItem("taza-intro-played", "1");
          document.body.style.overflow = "";
          setActive(false);
          window.dispatchEvent(new Event("taza:intro:done"));
        };

        const tl = gsap.timeline({ onComplete: finish });

        tl.to(welcomeRef.current, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" })
          .to(glowRef.current, { opacity: 0.85, scale: 1.25, duration: 0.7, ease: "power2.out" }, 0.3)
          .to(logoRef.current, { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, 0.3)
          .to(overlayRef.current, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.5");

        const fallback = window.setTimeout(() => {
          tl.kill();
          finish();
        }, 4000);

        tl.eventCallback("onComplete", () => {
          window.clearTimeout(fallback);
        });
      }, overlayRef);

      // store ctx for cleanup
      (overlayRef as any)._ctx = ctx;
    }, 50);

    return () => {
      window.clearTimeout(startTimer);
      const ctx = (overlayRef as any)?._ctx;
      if (ctx) ctx.revert();
      document.body.style.overflow = "";
    };
  }, []);

  if (!active) return null;

  return (
    <div ref={overlayRef} className="intro-preloader" role="dialog" aria-label="Taza Mandi intro" aria-modal="true">
      <div ref={glowRef} className="intro-glow" aria-hidden="true" />
      <p ref={welcomeRef} className="intro-welcome">Welcome to</p>
      <img ref={logoRef} src="/images/logo-taza-gold.png" alt="Taza Mandi" loading="eager" decoding="async" className="intro-logo" />
    </div>
  );
}
