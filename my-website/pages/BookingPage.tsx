import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { Button } from "@/components/Button";
import { getStayById } from "../data/stays";
import "./BookingPage.css";

/* ── Footer data ── */
const footerSections = [
  {
    title: "Support",
    links: [
      "Help Center",
      "Get help with a safety issue",
      "AirCover",
      "Travel insurance",
      "Anti-discrimination",
      "Disability support",
      "Cancellation options",
      "Report neighborhood concern",
    ],
  },
  {
    title: "Hosting",
    links: [
      "Airbnb your home",
      "Airbnb your hotel",
      "Airbnb your experience",
      "Airbnb your service",
      "AirCover for Hosts",
      "Earnings Protection",
      "Hosting resources",
      "Community Center",
      "Hosting responsibly",
      "Airbnb-friendly apartments",
      "Join a free hosting class",
      "Find a co‑host",
      "Refer a host",
    ],
  },
  {
    title: "Airbnb",
    links: [
      "2026 Summer Release",
      "Newsroom",
      "Careers",
      "Investors",
      "Gift cards",
      "Airbnb.org emergency stays",
    ],
  },
];

export default function BookingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const [paymentMethod, setPaymentMethod] = useState("now");

  /* ── Read stay ID from URL query string ── */
  const stayId = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("id") || "1";
  }, []);

  const stay = useMemo(() => getStayById(stayId), [stayId]);

  /* ── Derived booking values ── */
  const nights = 2;
  const pricePerNight = stay.price as number;
  const subtotal = pricePerNight * nights;
  const total = subtotal;
  const reviewCount = 100 + (Number(stayId) * 37) % 400;

  /* ── Parse stay dates for display ── */
  const dateRange = (stay.dates as string) || "";

  /* ── Dynamic payment options ── */
  const paymentOptions = [
    {
      id: "now",
      title: `Pay $${total.toFixed(2)} now`,
      desc: "",
    },
    {
      id: "later",
      title: "Pay $0 now",
      desc: `$${total.toFixed(2)} charged on 13 Jan 2027. No extra fees.`,
      moreInfo: true,
    },
    {
      id: "klarna",
      title: "Pay in 3 payments with Klarna",
      desc: `3 payments of $${(total / 3).toFixed(2)} each (0% APR). 18+, T&C apply.`,
      moreInfo: true,
    },
  ];

  return (
    <div className="page">
      {/* ── Navigation ── */}
      <Navigation
        variant="navbar"
        brand={
          <a href="/" className="nav-logo" aria-label="airbnb">
            <img src="/images/airbnb-logo.png" alt="airbnb" className="nav-logo__img" />
          </a>
        }
        items={[]}
        actions={
          <div className="nav-actions">
            <div className="nav-search-pill">
              <button className="nav-search-pill__btn">Anywhere</button>
              <span className="nav-search-pill__divider" />
              <button className="nav-search-pill__btn">Any week</button>
              <span className="nav-search-pill__divider" />
              <button className="nav-search-pill__btn nav-search-pill__btn--guests">Add guests</button>
              <span className="nav-search-pill__icon">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden>
                  <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </div>
            <button className="nav-login-btn" onClick={toggleMenu}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="nav-avatar">
                <svg viewBox="0 0 16 16" width="24" height="24" fill="none" aria-hidden>
                  <circle cx="8" cy="8" r="7.5" stroke="currentColor"/>
                  <path d="M8 3a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3.5 13.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4" stroke="currentColor" strokeWidth="1.2" fill="none"/>
                </svg>
              </span>
            </button>
          </div>
        }
        activeId="home"
      />

      {/* ── Side Panel (opens when menu button clicked) ── */}
      {isMenuOpen && (
        <div className="side-panel-overlay" onClick={closeMenu}>
          <div className="side-panel" onClick={(e) => e.stopPropagation()}>
            <button className="side-panel__close" onClick={closeMenu} aria-label="Close menu">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <nav className="side-panel__nav">
              <a href="/profile" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M4 20c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
                Profile
              </a>
              <a href="/reservations" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Your Reservations
              </a>
              <a href="/wishlist" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <path d="M12 21s-7.5-4.35-10-9.5C.5 7.5 3 4 6.5 4c2 0 3.5 1 4.5 2.5C12 5 13.5 4 15.5 4 19 4 21.5 7.5 20 11.5 17.5 16.65 12 21 12 21z" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Wishlist
              </a>
              <a href="/messages" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
                Messages
              </a>
              <a href="/account" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
                Account Settings
              </a>
              <a href="/help" className="side-panel__link" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  <circle cx="12" cy="17" r="1" fill="currentColor"/>
                </svg>
                Help
              </a>
              <a href="/logout" className="side-panel__link side-panel__link--logout" onClick={() => { closeMenu(); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
                Log Out
              </a>
            </nav>
          </div>
        </div>
      )}

      <main className="booking__main">
        {/* ── Back button ── */}
        <button className="booking__back-btn" onClick={() => window.history.back()}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>

        {/* ── Title ── */}
        <h1 className="booking__title">Confirm and pay</h1>

        {/* ── Two-column layout ── */}
        <div className="booking__content-grid">
          {/* ── Left column ── */}
          <div className="booking__left">
            {/* ── Step 1: Choose when to pay ── */}
            <section className="booking__step">
              <h2 className="booking__step-title">
                1. Choose when to pay
              </h2>

              <div className="booking__payment-options">
                {paymentOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`booking__payment-option ${paymentMethod === opt.id ? "booking__payment-option--selected" : ""}`}
                  >
                    <div className="booking__payment-option-content">
                      <div className="booking__payment-option-label">
                        <Text as="span" variant="body-md" weight="semibold">{opt.title}</Text>
                      </div>
                      {opt.desc && (
                        <div className="booking__payment-option-desc">
                          <Text as="span" variant="body-sm" tone="secondary">{opt.desc}</Text>
                          {opt.moreInfo && (
                            <button className="booking__more-info">More info</button>
                          )}
                        </div>
                      )}
                    </div>
                    <input
                      type="radio"
                      name="payment-timing"
                      value={opt.id}
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="booking__radio"
                    />
                  </label>
                ))}
              </div>
            </section>

            {/* ── Next button ── */}
            <div className="booking__next-btn-wrap">
              <Button variant="secondary" size="l">
                Next
              </Button>
            </div>

            {/* ── Step 2: Add a payment method ── */}
            <section className="booking__step">
              <h2 className="booking__step-title">
                2. Add a payment method
              </h2>
            </section>

            {/* ── Step 3: Review your reservation ── */}
            <section className="booking__step">
              <h2 className="booking__step-title">
                3. Review your reservation
              </h2>
            </section>
          </div>

          {/* ── Right column: Reservation summary ── */}
          <div className="booking__right">
            <div className="summary-card">
              {/* Property header */}
              <div className="summary-card__header">
                <div className="summary-card__image-wrap">
                  <img
                    src={stay.image}
                    alt={stay.title}
                    className="summary-card__img"
                  />
                </div>
                <div className="summary-card__details">
                  <Text as="h3" variant="header" weight="semibold">{stay.title}</Text>
                  <Text as="p" variant="body-sm" tone="secondary">{stay.subtitle}</Text>
                  <div className="summary-card__rating-row">
                    <span className="summary-card__star">
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden>
                        <path d="M6 0l1.8 3.6L12 4.2 8.7 7.1l.9 4.2L6 9.3 2.4 11.3l.9-4.2L0 4.2l4.2-.6z" fill="currentColor"/>
                      </svg>
                      {stay.rating} ({reviewCount})
                    </span>
                    <span className="summary-card__guest-badge">
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden>
                        <path d="M6 0l1.5 3 3.3.5-2.4 2.3.6 3.2L6 7.5 3 9l.6-3.2L1.2 3.5l3.3-.5z" fill="currentColor"/>
                      </svg>
                      Guest favourite
                    </span>
                  </div>
                </div>
              </div>

              {/* Cancellation */}
              <div className="summary-card__cancellation">
                <span className="summary-card__cancel-title ds-text ds-text--body-sm ds-text--semibold">
                  Free cancellation
                </span>
                <div className="summary-card__cancel-desc">
                  <Text as="span" variant="body-sm" tone="secondary">
                    Cancel before 21 January for a full refund.{" "}
                    <button className="summary-card__link">Full policy</button>
                  </Text>
                </div>
              </div>

              <div className="summary-card__divider" />

              {/* Dates */}
              <div className="summary-card__row-with-action">
                <div className="summary-card__row-content">
                  <Text as="span" variant="body-sm" tone="secondary">Dates</Text>
                  <Text as="span" variant="body-md">{dateRange}</Text>
                </div>
                <button className="summary-card__change-btn">Change</button>
              </div>

              <div className="summary-card__divider" />

              {/* Guests */}
              <div className="summary-card__row-with-action">
                <div className="summary-card__row-content">
                  <Text as="span" variant="body-sm" tone="secondary">Guests</Text>
                  <Text as="span" variant="body-md">1 adult</Text>
                </div>
                <button className="summary-card__change-btn">Change</button>
              </div>

              <div className="summary-card__divider" />

              {/* Price details */}
              <div className="summary-card__pricing">
                <Text as="span" variant="body-sm" weight="semibold">Price details</Text>
                <div className="summary-card__price-line">
                  <span>{nights} nights x ${pricePerNight.toFixed(2)}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-card__divider" />
                <div className="summary-card__price-line summary-card__price-line--total">
                  <span>
                    Total{" "}
                    <button className="summary-card__currency-link">USD</button>
                  </span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className="summary-card__link summary-card__link--block">
                  Price breakdown
                </button>
              </div>
            </div>

            {/* Rare find badge */}
            <div className="summary-card__rare-find">
              <span className="summary-card__rare-find-icon">
                <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden>
                  <path d="M16 2l3.5 7 7.5 1.1-5.4 5.3 1.3 7.6L16 19.5 9.1 23l1.3-7.6L5 10.1l7.5-1.1z" fill="#FF385C" stroke="#FF385C" strokeWidth="1"/>
                </svg>
              </span>
              <Text as="span" variant="body-sm">
                Rare find! This place is usually booked
              </Text>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="site-footer">
        <div className="site-footer__columns">
          {footerSections.map((section) => (
            <div key={section.title} className="site-footer__col">
              <h3 className="site-footer__col-title">{section.title}</h3>
              <ul className="site-footer__links">
                {section.links.map((link) => (
                  <li key={link}><a href="/">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__bottom-left">
            <Text as="span" variant="body-sm" tone="secondary">© 2026 The GUEST</Text>
            <span className="site-footer__dot">·</span>
            <a href="/" className="site-footer__bottom-link">Privacy</a>
            <span className="site-footer__dot">·</span>
            <a href="/" className="site-footer__bottom-link">Terms</a>
            <span className="site-footer__dot">·</span>
            <a href="/" className="site-footer__bottom-link">Your Privacy Choices</a>
          </div>
          <div className="site-footer__bottom-right">
            <button className="site-footer__globe">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M1.5 8h13M8 1.5c-2 2.5-2 9.5 0 13M8 1.5c2 2.5 2 9.5 0 13" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              </svg>
              English (US)
            </button>
            <button className="site-footer__currency">₩ KRW</button>
            <div className="site-footer__social">
              <a href="/" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="/" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7.5v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="/" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
