"use client";

import { useState } from "react";
import { MENU_CATEGORIES } from "@/lib/content";
import { Footer, Header } from "./SiteChrome";

function Price({ value }: { value: number }) {
  return <>₹{value}</>;
}

export default function MenuClient() {
  const [active, setActive] = useState<string>("all");
  const filtered =
    active === "all"
      ? MENU_CATEGORIES.flatMap((category) =>
          category.items.map((item) => ({ item, category }))
        )
      : MENU_CATEGORIES.find((category) => category.id === active)!.items.map((item) => ({
          item,
          category: MENU_CATEGORIES.find((c) => c.id === active)!,
        }));

  return (
    <>
      <Header />

      <main id="main">
        <section className="menu-hero" aria-labelledby="menu-title">
          <img className="menu-hero-media" src="/images/rewards.jpg" alt="" aria-hidden="true" loading="eager" fetchPriority="high" decoding="async" width={1920} height={1080} />
          <div className="menu-hero-scrim" aria-hidden="true" />
          <div className="menu-hero-inner">
            <p className="menu-hero-eyebrow">Taza Mandi</p>
            <h1 className="menu-hero-title" id="menu-title">
              Our Menu
            </h1>
            <p className="menu-hero-text">
              Mandi, Kuzhi Mandi, Al-Faham, and fragrant rice. Cooked to order and served hot.
            </p>
          </div>
        </section>

        <nav className="menu-tabs-wrap" aria-label="Menu categories">
          <div className="container">
            <div className="menu-tabs">
              <button
                type="button"
                className={`menu-tab${active === "all" ? " is-active" : ""}`}
                onClick={() => setActive("all")}
              >
                All
              </button>
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`menu-tab${active === category.id ? " is-active" : ""}`}
                  onClick={() => setActive(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="menu-main">
          <div className="container">
            <ul className="menu-grid">
              {filtered.map(({ item, category }) => (
                <li key={item.name} className="menu-item">
                  {item.image && (
                    <span className="menu-item-img">
                                             <img src={item.image} alt={item.name} loading="lazy" decoding="async" width={320} height={240} />
                    </span>
                  )}
                  <div className="menu-item-body">
                    <h3 className="menu-item-name">{item.name}</h3>
                    <p className="menu-item-category">{category.title}</p>
                    {item.price !== undefined && (
                      <span className="menu-item-price">
                        <Price value={item.price} />
                      </span>
                    )}
                    {item.variants && (
                      <ul className="menu-item-variants" aria-label={`${item.name} portions`}>
                        {item.variants.map((variant) => (
                          <li key={variant.label}>
                            <span>{variant.label}</span>
                            <strong>
                              <Price value={variant.price} />
                            </strong>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
