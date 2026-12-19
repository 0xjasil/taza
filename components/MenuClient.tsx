"use client";

import { LOCATIONS, MENU_CATEGORIES, MENU_POPULAR, STORE } from "@/lib/content";
import { ChevronRight } from "./Icons";
import { Footer, Header, InfoBar } from "./SiteChrome";

function Price({ value }: { value: number }) {
  return <>₹{value}</>;
}

export default function MenuClient() {
  return (
    <>
      <Header />

      <main id="main">
        <section className="menu-hero" aria-labelledby="menu-title">
          <img className="menu-hero-media" src="/images/rewards.jpg" alt="" aria-hidden="true" />
          <div className="menu-hero-scrim" aria-hidden="true" />
          <div className="menu-hero-inner">
            <p className="menu-hero-eyebrow">Taza Mandi · Kottakkal &amp; Tirur</p>
            <h1 className="menu-hero-title" id="menu-title">
              Our Menu
            </h1>
            <p className="menu-hero-text">
              Mandi, Al-Faham, fragrant rice, and fresh drinks. Cooked to order and served hot at both branches.
            </p>
          </div>
        </section>

        <InfoBar />

        <section className="section menu-popular" aria-labelledby="popular-title">
          <div className="container">
            <div className="section-head">
              <h2 className="h2" id="popular-title">
                Most ordered
              </h2>
              <a className="btn btn-outline-dark btn-sm" href={STORE.phoneHref}>
                Call to reserve
                <ChevronRight />
              </a>
            </div>

            <div className="featured-rail-wrap">
              <div className="featured-rail" role="list" aria-label="Most ordered dishes">
                {MENU_POPULAR.map((item) => (
                  <article key={item.name} className="menu-card menu-card-photo" role="listitem">
                    <span className="menu-card-img">
                      <img src={item.image} alt={item.name} loading="lazy" width={240} height={240} />
                    </span>
                    <span className="menu-card-name">{item.name}</span>
                    {item.price !== null && (
                      <span className="menu-card-price">
                        <Price value={item.price} />
                      </span>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <nav className="menu-tabs-wrap" aria-label="Menu categories">
          <div className="container">
            <div className="menu-tabs">
              {MENU_CATEGORIES.map((category) => (
                <a key={category.id} className="menu-tab" href={`#${category.id}`}>
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="menu-main">
          <div className="container">
            {MENU_CATEGORIES.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="menu-section"
                aria-labelledby={`${category.id}-title`}
              >
                <div className="menu-section-head">
                  <h2 className="h2" id={`${category.id}-title`}>
                    {category.title}
                  </h2>
                  <p className="menu-section-note">{category.note}</p>
                </div>

                <ul className="menu-grid">
                  {category.items.map((item) => (
                    <li key={item.name} className="menu-item">
                      <div className="menu-item-head">
                        <h3 className="menu-item-name">
                          {item.name}
                          {item.tag && <span className="menu-item-tag">{item.tag}</span>}
                        </h3>
                        {item.price !== undefined && (
                          <span className="menu-item-price">
                            <Price value={item.price} />
                          </span>
                        )}
                      </div>
                      <p className="menu-item-desc">{item.description}</p>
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
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <p className="menu-note">
              Prices shown are from our online menu and may change. Mandi plate prices vary by portion and branch. Call
              your nearest branch for today&apos;s prices.
            </p>
          </div>
        </div>

        <section className="amber-band" aria-labelledby="menu-cta-title">
          <div className="amber-band-inner">
            <div className="amber-copy">
              <h2 className="h2" id="menu-cta-title">
                Come hungry
              </h2>
              <div className="amber-body">
                <div className="amber-text">
                  <p>
                    Dine in with family and friends at Kottakkal or Tirur. Call ahead and we will keep your table
                    ready.
                  </p>
                </div>
                <div className="section-action menu-cta-actions">
                  {LOCATIONS.map((location) => (
                    <a key={location.id} className="btn btn-dark" href={location.phoneHref}>
                      Call {location.shortName} · {location.phone}
                      <ChevronRight />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
