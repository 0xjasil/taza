"use client";

import { useEffect, useState, type ReactNode } from "react";
import featuredJson from "@/lib/featured.json";
import { CATERING_CARDS, DRINKS, GALLERY, HIGHLIGHTS, LOCATIONS, STORE } from "@/lib/content";
import { ChevronDown, ChevronLeft, ChevronRight, CloseIcon } from "./Icons";
import { Footer, Header, InfoBar } from "./SiteChrome";

type FeaturedItem = { name: string; image: string };
const FEATURED = featuredJson as FeaturedItem[];

/* ------------------------------------------------------------------ */
/* Hero + info bar                                                     */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="hero" id="top" aria-label="Taza Mandi">
      <img className="hero-media" src="/video/poster.jpg" alt="" aria-hidden="true" loading="eager" fetchPriority="high" decoding="async" width={1920} height={1080} />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <h1 className="hero-eyebrow">Authentic Mandi Restaurant</h1>
          <p className="hero-title">
            The True Essence of Mandi Delights Kottakkal | Tirur
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured rail                                                       */
/* ------------------------------------------------------------------ */

function FeaturedSection() {
  return (
    <section className="section featured-section" id="featured" aria-labelledby="featured-title">
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="featured-title">
            Guest favourites
          </h2>
          <a className="btn btn-outline-dark btn-sm" href={STORE.phoneHref}>
            Call to reserve
            <ChevronRight />
          </a>
        </div>

        <div className="featured-rail-wrap">
          <div className="featured-rail" role="list" aria-label="Guest favourite dishes">
            {FEATURED.map((item) => (
              <article key={item.name} className="menu-card" role="listitem">
                <span className="menu-card-img">
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" width={240} height={240} />
                </span>
                <span className="menu-card-name">{item.name}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable content sections                                           */
/* ------------------------------------------------------------------ */

function CoverSection({
  id,
  image,
  heading,
  body,
  action,
  align = "right",
}: {
  id?: string;
  image: string;
  heading: string;
  body: string;
  action: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <section className="cover-section" id={id} aria-label={heading}>
      <img className="cover-bg" src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" width={1920} height={1080} />
      <div className="cover-scrim" aria-hidden="true" />
      <div className="cover-inner">
        <div className={`cover-panel align-${align}`}>
          <h2 className="h2">{heading}</h2>
          <div className="cover-body">
            <p>{body}</p>
            <div className="section-action">{action}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SplitSection({
  id,
  image,
  alt,
  heading,
  body,
  action,
  reversed = false,
}: {
  id?: string;
  image: string;
  alt: string;
  heading: string;
  body: string;
  action: ReactNode;
  reversed?: boolean;
}) {
  return (
    <section className="split-section" id={id} aria-label={heading}>
      <div className="container">
        <div className={`split-inner${reversed ? " reversed" : ""}`}>
          <div className="split-media">
            <img src={image} alt={alt} loading="lazy" decoding="async" width={800} height={600} />
          </div>
          <div className="split-copy">
            <div className="split-copy-inner">
              <h2 className="h2">{heading}</h2>
              <div className="split-text">
                <p>{body}</p>
                <div className="section-action">{action}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AmberBand({
  id,
  heading,
  body,
  action,
}: {
  id?: string;
  heading: string;
  body: ReactNode;
  action: ReactNode;
}) {
  return (
    <section className="amber-band" id={id} aria-label={heading}>
      <div className="amber-band-inner">
        <div className="amber-copy">
          <h2 className="h2">{heading}</h2>
          <div className="amber-body">
            <div className="amber-text">{body}</div>
            <div className="section-action">{action}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Drinks + dining cards                                               */
/* ------------------------------------------------------------------ */

function DrinksCards() {
  return (
    <section className="cards-section drinks-cards" id="drinks" aria-label="Beverages">
      <div className="container">
        <ul className="cards-grid">
          {DRINKS.map((drink) => (
            <li key={drink.src} className="img-card">
              <div className="card-media">
                <img src={drink.src} alt={drink.alt} loading="lazy" decoding="async" width={400} height={300} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CateringCards() {
  return (
    <section className="cards-section" id="catering-cards" aria-label="Dining highlights">
      <div className="container">
        <ul className="cards-grid">
          {CATERING_CARDS.map((card) => (
            <li key={card.title} className="img-card catering-card">
              <div className="card-media">
                <img src={card.image} alt={card.title} loading="lazy" decoding="async" width={400} height={300} />
              </div>
              <div className="card-copy">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

function GallerySection({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-head">
          <h2 className="h2" id="gallery-title">
            Around the table
          </h2>
        </div>
      </div>
      <div className="gallery-grid">
        {GALLERY.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="gallery-item"
            aria-label={`View: ${image.alt}`}
            onClick={() => onOpen(index)}
          >
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width={400} height={300} />
          </button>
        ))}
      </div>
    </section>
  );
}

function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const image = GALLERY[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Image gallery: ${image.alt}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="lightbox-close" aria-label="Close gallery" onClick={onClose}>
        <CloseIcon />
      </button>
      <button type="button" className="lightbox-nav prev" aria-label="Previous image" onClick={onPrev}>
        <ChevronLeft />
      </button>
      <img className="lightbox-img" src={image.src} alt={image.alt} loading="eager" decoding="async" width={1200} height={900} />
      <button type="button" className="lightbox-nav next" aria-label="Next image" onClick={onNext}>
        <ChevronRight />
      </button>
      <p className="lightbox-count" aria-live="polite">
        {index + 1} / {GALLERY.length}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Find your way                                                       */
/* ------------------------------------------------------------------ */

function FindWay() {
  return (
    <section className="find-way" aria-label="Find your way to Taza Mandi">
      <div className="find-way-inner">
        <h2 className="h2">Find your way to Taza Mandi</h2>
        <div className="find-way-addresses">
          {LOCATIONS.map((location) => (
            <div key={location.id} className="find-way-branch">
              <p className="find-way-branch-name">{location.shortName}</p>
              <p>
                <span aria-hidden="true">📍</span> {location.addressLines.join(", ")}
              </p>
              <p>
                <span aria-hidden="true">📞</span> <a href={location.phoneHref}>{location.phone}</a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Good to know                                                        */
/* ------------------------------------------------------------------ */

function HighlightsSection() {
  return (
    <section className="reviews-section" id="highlights" aria-labelledby="highlights-title">
      <div className="container">
        <div className="gallery-head">
          <h2 className="h2" id="highlights-title">
            Good to know
          </h2>
        </div>
      </div>
      <div className="reviews-viewport">
        <div className="reviews-track highlights-track">
          {HIGHLIGHTS.map((item) => (
            <article key={item.title} className="review-card highlight-card">
              <div className="highlight-top">
                <p className="highlight-kicker">{item.kicker}</p>
                <h3 className="highlight-title">{item.title}</h3>
              </div>
              <p className="review-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Visit banner                                                        */
/* ------------------------------------------------------------------ */

function VisitSection() {
  return (
    <section className="rewards-section" id="visit" aria-label="Visit Taza Mandi">
      <div className="rewards-media">
        <img
          src="/images/rewards.jpg"
          alt="A generous spread of rice, curries, and grilled dishes"
          loading="lazy"
        />
      </div>
      <div className="rewards-copy-wrap">
        <div className="amber-copy rewards-copy">
          <h2 className="h2">Visit Taza Mandi</h2>
          <div className="amber-body">
            <div className="amber-text">
              <p>
                Find us on SH 71 in Kottakkal or Tirur for Mandi, grills, and all-you-can-eat dining. Call ahead to
                reserve your table.
              </p>
            </div>
            <div className="section-action">
              <a className="btn btn-dark" href="#locations">
                View both branches
                <ChevronRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reach us                                                            */
/* ------------------------------------------------------------------ */

function ConnectSection() {
  return (
    <section className="section connect-section" id="connect" aria-labelledby="connect-title">
      <div className="container">
        <div className="connect-head">
          <h2 className="h2" id="connect-title">
            Reach Taza Mandi
          </h2>
        </div>
        <ul className="connect-grid">
          {LOCATIONS.map((location) => (
            <li key={location.id}>
              <div className="connect-card">
                <p className="connect-meta">
                  <strong>{location.shortName}</strong> · {location.addressLines.join(", ")}
                </p>
                <a className="btn btn-amber connect-btn" href={location.phoneHref}>
                  Call {location.phone}
                  <ChevronRight />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "What is Taza Mandi known for?",
    answer: (
      <>
        <p>Taza Mandi is an authentic Mandi restaurant serving a variety of chicken, beef, and Al-Faham preparations.</p>
        <ul>
          <li>
            <a href="/menu#mandi">
              <strong>Chicken</strong>
            </a>
            : A range of chicken preparations, from Mandi rice plates to grilled favourites.
          </li>
          <li>
            <a href="/menu#mandi">
              <strong>Beef</strong>
            </a>
            : A range of beef preparations seasoned with warm Mandi spices.
          </li>
          <li>
            <a href="/menu#mandi">
              <strong>Al-Faham</strong>
            </a>
            : Flame-grilled chicken with a bold, savoury finish.
          </li>
          <li>
            <a href="/menu#drinks">
              <strong>Drinks</strong>
            </a>
            : Juices, lassi, and mocktails to complete your meal.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "What service options do you offer?",
    answer: (
      <>
        <p>
          <strong>Kottakkal:</strong> Reservations required · All you can eat · Happy-hour food.
        </p>
        <p>
          <strong>Tirur:</strong> All you can eat · Private dining room.
        </p>
        <p>
          To reserve a table at Kottakkal, call <a href={STORE.phoneHref}>{STORE.phone}</a>. For Tirur, call{" "}
          <a href={LOCATIONS[1].phoneHref}>{LOCATIONS[1].phone}</a>.
        </p>
      </>
    ),
  },
  {
    question: "Where are your branches located?",
    answer: (
      <>
        <p>
          <strong>Kottakkal:</strong> {STORE.address}.{" "}
          <a href={STORE.mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
          .
        </p>
        <p>
          <strong>Tirur:</strong> {LOCATIONS[1].addressLines.join(", ")}.{" "}
          <a href={LOCATIONS[1].mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </a>
          .
        </p>
      </>
    ),
  },
  {
    question: "What are your hours?",
    answer: (
      <p>
        Taza Mandi Kottakkal is open and closes at 11 PM. Call <a href={STORE.phoneHref}>{STORE.phone}</a> to check
        today&apos;s opening time. For Tirur hours, call <a href={LOCATIONS[1].phoneHref}>{LOCATIONS[1].phone}</a>.
      </p>
    ),
  },
  {
    question: "What is the price per person?",
    answer: (
      <p>
        Guests report a price per person of ₹1–200, ₹200–400, or ₹400–600. This range was reported by 24 people.
      </p>
    ),
  },
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-wrap">
          <h2 className="h2" id="faq-title">
            Frequently asked questions
          </h2>
          <div className="faq-list">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className={`faq-item${isOpen ? " open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown />
                  </button>
                  <div id={`faq-panel-${index}`} className="faq-a" hidden={!isOpen}>
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Location                                                            */
/* ------------------------------------------------------------------ */

function LocationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const location = LOCATIONS[activeIndex];

  const selectLocation = (index: number) => {
    setActiveIndex((index + LOCATIONS.length) % LOCATIONS.length);
  };

  return (
    <section className="locations-section" id="locations" aria-labelledby="locations-title">
      <div className="container">
        <div className="locations-head">
          <h2 className="h2" id="locations-title">
            Our locations
          </h2>
          <div className="loc-nav">
            <button
              type="button"
              className="loc-nav-btn"
              aria-label="View previous restaurant location"
              onClick={() => selectLocation(activeIndex - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="loc-nav-btn"
              aria-label="View next restaurant location"
              onClick={() => selectLocation(activeIndex + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="loc-pills" role="tablist" aria-labelledby="locations-title">
          {LOCATIONS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`location-tab-${item.id}`}
              aria-selected={index === activeIndex}
              aria-controls={`location-panel-${item.id}`}
              className={`loc-pill${index === activeIndex ? " active" : ""}`}
              onClick={() => selectLocation(index)}
            >
              {item.shortName}
            </button>
          ))}
        </div>

        <article
          className="loc-card"
          role="tabpanel"
          id={`location-panel-${location.id}`}
          aria-labelledby={`location-tab-${location.id}`}
        >
          <div className="loc-map">
            <iframe
              key={location.id}
              title={location.mapAlt}
              src={location.mapEmbed}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="loc-body">
            <div className="loc-header">
              <div className="loc-left">
                <div className="loc-heading">
                  <span className="loc-brand">Taza Mandi</span>
                  <h3 className="loc-city">{location.name}</h3>
                </div>
                <ul className="loc-meta">
                  <li className="loc-meta-col">
                    <h4 className="loc-meta-label">Address</h4>
                    <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
                      <address>
                        <span>{location.addressLines[0]}</span>
                        <span>{location.addressLines[1]}</span>
                      </address>
                    </a>
                  </li>
                  <li className="loc-meta-col">
                    <h4 className="loc-meta-label">Contact</h4>
                    <div className="loc-contact-links">
                      <a href={location.phoneHref}>
                        <span className="sr-only">Call </span>
                        {location.phone}
                      </a>
                    </div>
                  </li>
                  <li className="loc-meta-col">
                    <h4 className="loc-meta-label">Service options</h4>
                    <p>{location.serviceOptions}</p>
                  </li>
                </ul>
              </div>
              <a
                className="loc-directions"
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
              </a>
            </div>
            <hr className="loc-divider" />
            <div className="loc-hours">
              <div className="loc-hours-row">
                <div className="loc-hours-status">
                  <span>Hours</span>
                  <span>{location.hours ?? "Call for hours"}</span>
                </div>
                <a className="btn btn-amber loc-order-btn" href={location.phoneHref}>
                  Call {location.phone}
                  <ChevronRight />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HomeClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const locked = lightboxIndex !== null;
    document.body.classList.toggle("no-scroll", locked);
    return () => document.body.classList.remove("no-scroll");
  }, [lightboxIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxIndex !== null) setLightboxIndex(null);
        return;
      }
      if (lightboxIndex !== null) {
        if (event.key === "ArrowRight") {
          setLightboxIndex((current) => (current === null ? null : (current + 1) % GALLERY.length));
        }
        if (event.key === "ArrowLeft") {
          setLightboxIndex((current) =>
            current === null ? null : (current - 1 + GALLERY.length) % GALLERY.length,
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  return (
    <>
      <Header />

      <main id="main">
        <Hero />
        <InfoBar />

        <FeaturedSection />

        <CoverSection
          image="/images/bg-locations.jpg"
          heading="A table made for sharing"
          body="Taza Mandi brings the warmth of Mandi dining to Kottakkal and Tirur. Our kitchen serves authentic Mandi with chicken, beef, and Al-Faham preparations, cooked with care and brought to the table for everyone to share."
          align="right"
          action={
            <a className="btn btn-amber" href="#locations">
              Find our location
              <ChevronRight />
            </a>
          }
        />

        <SplitSection
          image="/images/signature.jpg"
          alt="Signature Mandi and curry dishes served with rice"
          heading="Signature Mandi. True to tradition."
          body="Our menu is built around Mandi favourites — fragrant rice, tender chicken and beef, and flame-grilled Al-Faham. Each plate is prepared with authentic spices and served with the sides that make every bite complete."
          action={
            <a className="btn btn-white" href="/menu">
              See the full menu
              <ChevronRight />
            </a>
          }
        />

        <AmberBand
          heading="Coolers that complete the meal"
          body="Pair your Mandi with fresh juices, sweet lassi, or a house mocktail."
          action={
            <a className="btn btn-dark" href="#drinks">
              Explore drinks
              <ChevronRight />
            </a>
          }
        />

        <DrinksCards />

        <SplitSection
          reversed
          image="/images/order.jpg"
          alt="A generous spread of rice, curries, and grilled dishes"
          heading="All you can eat, at your pace"
          body="Bring your appetite. Taza Mandi offers all-you-can-eat dining at both branches, along with happy-hour food at Kottakkal and a private dining room at Tirur. Reservations are required at Kottakkal, so call ahead and we will have your table ready."
          action={
            <a className="btn btn-white" href={STORE.phoneHref}>
              Call to book
              <ChevronRight />
            </a>
          }
        />

        <GallerySection onOpen={setLightboxIndex} />

        <AmberBand
          id="events"
          heading="Gatherings & groups"
          body={
            <>
              <p>Bring everyone to the table.</p>
              <p>
                Birthdays, family get-togethers, and group meals are easy at Taza Mandi. With all-you-can-eat dining
                and a menu of chicken, beef, and Al-Faham favourites, we make every visit feel like an occasion. Call
                ahead to plan your group visit.
              </p>
            </>
          }
          action={
            <a className="btn btn-dark" href={STORE.phoneHref}>
              Call {STORE.phone}
              <ChevronRight />
            </a>
          }
        />

        <CateringCards />

        <SplitSection
          id="reserve"
          image="/images/reserve.jpg"
          alt="Tables set for guests in the dining room"
          heading="Your table awaits"
          body="Reservations are required at Taza Mandi Kottakkal, so plan ahead and call us to book. Tell us your party size and time, and we will have your table ready on SH 71. Planning a private gathering? Ask about the private dining room at our Tirur branch."
          action={
            <a className="btn btn-white" href={STORE.phoneHref}>
              Call {STORE.phone}
              <ChevronRight />
            </a>
          }
        />

        <CoverSection
          id="story"
          image="/images/story.jpg"
          heading="Rooted in Malabar"
          body="Taza Mandi is an authentic Mandi restaurant serving Kottakkal, Tirur, and nearby. We focus on what we do best: a variety of chicken, beef, and Al-Faham preparations, served with warm hospitality. Find us on SH 71 for an all-you-can-eat meal with family and friends."
          align="left"
          action={
            <a className="btn btn-amber" href="#locations">
              Visit us
              <ChevronRight />
            </a>
          }
        />

        <FindWay />
        <HighlightsSection />
        <VisitSection />
        <ConnectSection />
        <FaqSection />
        <LocationsSection />
      </main>

      <Footer />

      {lightboxIndex !== null && (
        <Lightbox
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + GALLERY.length) % GALLERY.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % GALLERY.length)}
        />
      )}
    </>
  );
}
