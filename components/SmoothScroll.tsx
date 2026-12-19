"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let lenis: any = null;
    let rafId = 0;

    const init = () => {
      if (cancelled) return;
      if (typeof (window as any).Lenis === "undefined") return;
      // Exact initialization requested:
      lenis = new (window as any).Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
      });
      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    };

    const loadScript = () => {
      if ((window as any).Lenis) {
        init();
        return;
      }
      const script = document.createElement("script");
      script.src = "https://unpkg.com/lenis@1.1.13/dist/lenis.min.js";
      script.async = true;
      script.onload = () => {
        if (!cancelled) init();
      };
      document.head.appendChild(script);
    };

    const start = () => {
      if (sessionStorage.getItem("taza-intro-played")) {
        loadScript();
      } else {
        const handler = () => {
          window.removeEventListener("taza:intro:done", handler);
          loadScript();
        };
        window.addEventListener("taza:intro:done", handler);
      }
    };

    start();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis && typeof lenis.destroy === "function") lenis.destroy();
    };
  }, []);

  return null;
}
