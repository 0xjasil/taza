"use client";

import { useEffect } from "react";

const PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function ImageFallback() {
  useEffect(() => {
    const errorHandler = (event: Event) => {
      const target = event.target as HTMLImageElement | null;
      if (!target || target.tagName !== "IMG") return;
      if (target.dataset.fallbackApplied) return;
      target.dataset.fallbackApplied = "1";
      target.src = PLACEHOLDER;
    };
    document.addEventListener("error", errorHandler, true);

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-bg]").forEach((el) => {
        const url = (el as HTMLElement).dataset.bg;
        if (url) {
          (el as HTMLElement).style.backgroundImage = `url(${url})`;
          el.classList.add("bg-loaded");
        }
      });
      return () => document.removeEventListener("error", errorHandler, true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const url = el.dataset.bg;
          if (url) {
            el.style.backgroundImage = `url(${url})`;
            el.classList.add("bg-loaded");
          }
          observer.unobserve(el);
        });
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );

    document.querySelectorAll("[data-bg]").forEach((el) => observer.observe(el));

    return () => {
      document.removeEventListener("error", errorHandler, true);
      observer.disconnect();
    };
  }, []);
  return null;
}
