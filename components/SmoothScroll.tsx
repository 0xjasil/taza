"use client";

import { useEffect } from "react";

const LENIS_SRC = "https://unpkg.com/lenis@1.1.13/dist/lenis.min.js";
const INTRO_KEY = "taza-intro-played";

function introPlayed() {
  try {
    return !!sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("matchMedia" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let lenis: any = null;
    let rafId = 0;
    let script: HTMLScriptElement | null = null;
    let introHandler: (() => void) | null = null;
    let observer: MutationObserver | null = null;
    let anchorHandler: ((event: MouseEvent) => void) | null = null;

    const syncLock = () => {
      if (!lenis) return;
      if (document.body.classList.contains("no-scroll")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const onAnchorClick = (event: MouseEvent) => {
      if (!lenis) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (link.target && link.target !== "_self") return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash || url.hash.length < 2) return;

      let target: Element | null = null;
      try {
        target = document.querySelector(url.hash);
      } catch {
        target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      }
      if (!target) return;

      event.preventDefault();
      const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop || "0") || 0;
      lenis.scrollTo(target, { offset: -margin, duration: 1.2 });
      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
      }
    };

    const init = () => {
      if (cancelled) return;
      const LenisCtor = (window as any).Lenis;
      if (typeof LenisCtor === "undefined") return;

      lenis = new LenisCtor({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // Keep touch scrolling native so iOS/Android momentum works.
        syncTouch: false,
      });

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      // Stop Lenis while a modal, menu, or lightbox locks the page.
      observer = new MutationObserver(syncLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
      syncLock();

      anchorHandler = onAnchorClick;
      document.addEventListener("click", anchorHandler);
    };

    const loadScript = () => {
      if (cancelled) return;
      if ((window as any).Lenis) {
        init();
        return;
      }
      script = document.createElement("script");
      script.src = LENIS_SRC;
      script.async = true;
      script.onload = () => {
        if (!cancelled) init();
      };
      // If the CDN fails, native scrolling stays in place.
      document.head.appendChild(script);
    };

    const start = () => {
      if (introPlayed()) {
        loadScript();
      } else {
        introHandler = () => {
          if (introHandler) window.removeEventListener("taza:intro:done", introHandler);
          introHandler = null;
          loadScript();
        };
        window.addEventListener("taza:intro:done", introHandler);
      }
    };

    start();

    return () => {
      cancelled = true;
      if (introHandler) window.removeEventListener("taza:intro:done", introHandler);
      if (anchorHandler) document.removeEventListener("click", anchorHandler);
      if (observer) observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis && typeof lenis.destroy === "function") lenis.destroy();
      lenis = null;
    };
  }, []);

  return null;
}
