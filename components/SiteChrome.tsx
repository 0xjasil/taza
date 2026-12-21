"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  FOOTER_DRINK_LINKS,
  FOOTER_FOOD_LINKS,
  FOOTER_LINKS,
  LOCATIONS,
  MORE_LINKS,
  NAV_LINKS,
  STORE,
} from "@/lib/content";
import { ChevronDown, ChevronRight, CloseIcon } from "./Icons";

function homeHref(pathname: string, hash: string) {
  return pathname === "/" ? hash : `/${hash}`;
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [moreOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-solid" : ""}`}>
        <div className="nav-inner">
          <a href={homeHref(pathname, "#top")} className="nav-logo" aria-label="Taza Mandi home">
            <img
              src="/images/logo-taza-white.png"
              alt="Taza Mandi"
              loading="eager"
              decoding="async"
              className={`logo-img logo-white${scrolled ? "" : " is-visible"}`}
              aria-hidden={scrolled}
            />
            <img
              src="/images/logo-taza-gold.png"
              alt=""
              loading="eager"
              decoding="async"
              className={`logo-img logo-gold${scrolled ? " is-visible" : ""}`}
              aria-hidden={!scrolled}
            />
          </a>

          <div className="nav-right">
            <nav className="nav-pill" aria-label="Primary navigation">
              <ul className="nav-list">
                {NAV_LINKS.map((link) => {
                  const isActive = link.href === pathname;
                  return (
                    <li key={link.label}>
                      <a
                        className={`nav-link${isActive ? " is-active" : ""}`}
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <div className="more-wrap" ref={moreRef}>
                    <button
                      type="button"
                      className="nav-link more-btn"
                      aria-haspopup="true"
                      aria-expanded={moreOpen}
                      onClick={() => setMoreOpen((open) => !open)}
                    >
                      More
                      <ChevronDown className="more-caret" />
                    </button>
                    {moreOpen && (
                      <div className="more-menu" role="menu">
                        {MORE_LINKS.map((link) => (
                          <a key={link.label} href={link.href} role="menuitem" onClick={() => setMoreOpen(false)}>
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              </ul>
            </nav>

            <a className="nav-cta" href={homeHref(pathname, "#reserve")}>
              Reserve a Table
            </a>
          </div>

          <button type="button" className="mobile-menu-btn" aria-label="Open navigation menu" onClick={() => setMenuOpen(true)}>
            <span />
            <span />
            <span />
          </button>

          <a className="mobile-header-cta" href={homeHref(pathname, "#locations")}>
            Branches
          </a>
        </div>
      </header>

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="mobile-menu-head">
        <a href={homeHref(pathname, "#top")} className="mobile-logo" aria-label="Taza Mandi home" onClick={onClose}>
          <img src="/images/logo-taza-gold.png" alt="Taza Mandi" loading="eager" decoding="async" />
        </a>
        <button type="button" className="icon-btn" aria-label="Close navigation menu" onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {[...NAV_LINKS, ...MORE_LINKS].map((link) => (
          <a key={link.label} href={link.href} onClick={onClose}>
            {link.label}
            <ChevronRight />
          </a>
        ))}
      </nav>

      <div className="mobile-menu-info">
        {LOCATIONS.map((location) => (
          <div key={location.id}>
            <h4>{location.shortName}</h4>
            <p>
              {location.addressLines[0]}, {location.addressLines[1]}
            </p>
            <a href={location.phoneHref}>{location.phone}</a>
          </div>
        ))}
        <p className="mobile-menu-hours">Kottakkal: {STORE.hours} · Tirur: call for hours</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Info bar                                                            */
/* ------------------------------------------------------------------ */

export function InfoBar() {
  return (
    <div className="order-bar">
      <div className="order-inner">
        <div className="order-actions">
          {LOCATIONS.map((location) => (
            <a
              key={location.id}
              className="branch-call"
              href={location.phoneHref}
              aria-label={`Call Taza Mandi ${location.shortName} at ${location.phone}`}
            >
              <span className="branch-call-label">{location.shortName}</span>
              <span className="branch-call-phone">{location.phone}</span>
            </a>
          ))}
        </div>
        <p className="order-note">
          <span className="order-note-title">Two branches on SH 71</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export function Footer() {
  const pathname = usePathname();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const panels = [
    { id: "food", label: "Food", links: FOOTER_FOOD_LINKS },
    { id: "drinks", label: "Drinks", links: FOOTER_DRINK_LINKS },
  ];

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-logo">
            <a href={homeHref(pathname, "#top")} aria-label="Taza Mandi home">
              <img src="/images/logo-taza-gold.png" alt="Taza Mandi" />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="footer-nav">
            <ul className="footer-links">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <p className="footer-contact-label">Visit us</p>
            {LOCATIONS.map((location) => (
              <div key={location.id} className="footer-branch">
                <p className="footer-branch-name">{location.shortName}</p>
                <address>
                  {location.addressLines[0]}
                  <br />
                  {location.addressLines[1]}
                </address>
                <a href={location.phoneHref}>{location.phone}</a>
                <p>{location.hours ?? "Call for hours"}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-accordions">
          {panels.map((panel) => {
            const isOpen = openPanel === panel.id;
            return (
              <div key={panel.id} className={`footer-acc${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className="footer-acc-btn"
                  aria-expanded={isOpen}
                  aria-controls={`footer-panel-${panel.id}`}
                  onClick={() => setOpenPanel(isOpen ? null : panel.id)}
                >
                  <span>{panel.label}</span>
                  <ChevronDown />
                </button>
                <div id={`footer-panel-${panel.id}`} className="footer-acc-panel" hidden={!isOpen}>
                  {panel.links.map((link) => (
                    <a key={link.label} href={link.href} onClick={() => setOpenPanel(null)}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Taza Mandi. All rights reserved.</p>
          <p className="footer-note">SH 71 · Kottakkal &amp; Tirur</p>
        </div>
      </div>
    </footer>
  );
}
