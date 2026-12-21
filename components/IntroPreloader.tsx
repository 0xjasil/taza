"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const INTRO_KEY = "taza-intro-played";

function introPlayed() {
  try {
    return !!sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
}

function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage can be blocked; the intro simply runs again */
  }
}

export default function IntroPreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (introPlayed()) return;

    const reducedMotion =
      "matchMedia" in window && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      markIntroPlayed();
      return;
    }

    setActive(true);

    let done = false;
    const prevBodyOverflow = document.body.style.overflow;

    // Wait for the overlay to render so refs are attached.
    const startTimer = window.setTimeout(() => {
      if (!overlayRef.current) return;
      document.body.style.overflow = "hidden";

      const ctx = gsap.context(() => {
        gsap.set(welcomeRef.current, { opacity: 0, scale: 0.6, y: 20 });
        gsap.set(logoRef.current, { opacity: 0, scale: 0.4 });
        gsap.set(glowRef.current, { opacity: 0, scale: 0.6 });

        let fallback = 0;

        const finish = () => {
          if (done) return;
          done = true;
          window.clearTimeout(fallback);
          markIntroPlayed();
          document.body.style.overflow = prevBodyOverflow;
          setActive(false);
          window.dispatchEvent(new Event("taza:intro:done"));
        };

        const tl = gsap.timeline();

        tl.to(welcomeRef.current, { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" })
          .to(glowRef.current, { opacity: 0.85, scale: 1.25, duration: 0.7, ease: "power2.out" }, 0.3)
          .to(logoRef.current, { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, 0.3)
          .to(overlayRef.current, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.5");

        tl.eventCallback("onComplete", finish);

        // Safety net if the animation is paused (for example in a background tab).
        fallback = window.setTimeout(() => {
          tl.kill();
          finish();
        }, 4000);
      }, overlayRef);

      // store ctx for cleanup
      (overlayRef as any)._ctx = ctx;
    }, 50);

    return () => {
      window.clearTimeout(startTimer);
      const ctx = (overlayRef as any)?._ctx;
      if (ctx) ctx.revert();
      document.body.style.overflow = prevBodyOverflow;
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
