import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import "./ReservationsPage.css";

/* ── Reservation data ── */
const reservations = [
  {
    id: "1",
    label: "Tiny house, tiny farm",
    status: "CANCELED",
    code: "XMPQKAPZ6D",
    image: "/images/reservation-tiny-house.png",
    location: "Gangneung, Gangwon-do",
    dates: "Nov 28 – 30, 2026",
    price: "$178 total",
  },
  {
    id: "2",
    label: "Beachfront bungalow",
    status: "CONFIRMED",
    code: "ABC123XYZ",
    image: "/images/reservation-beachfront.png",
    location: "Busan, South Gyeongsang",
    dates: "Dec 12 – 14, 2026",
    price: "$190 total",
  },
  {
    id: "3",
    label: "Mountain cabin retreat",
    status: "PENDING",
    code: "DEF456UVW",
    image: "/images/reservation-mountain.png",
    location: "Sokcho, Gangwon-do",
    dates: "Jan 16 – 18, 2027",
    price: "$170 total",
  },
  {
    id: "4",
    label: "City loft apartment",
    status: "CONFIRMED",
    code: "GHI789RST",
    image: "/images/reservation-city-loft.png",
    location: "Seoul, Gangnam",
    dates: "Dec 26 – 28, 2026",
    price: "$150 total",
  },
];

export default function ReservationsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const [selectedReservation, setSelectedReservation] = useState<(typeof reservations)[number] | null>(null);

  return (
    <div className="page">
      {/* ── Sticky Navigation ── */}
      <div className="nav-wrapper">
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
          activeId="reservations"
        />
      </div>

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

      <main className="reservations-page__main">
        {/* ── Back button ── */}
        <button className="reservations-page__back-btn" onClick={() => window.history.back()}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>

        {/* ── Title ── */}
        <h1 className="reservations-page__title">Your Reservations</h1>

        {/* ── Reservations Grid ── */}
        <div className="reservations-page__grid">
          {reservations.map((r) => (
            <div
              key={r.id}
              className="reservation-page__card"
              onClick={() => setSelectedReservation(r)}
            >
              <img src={r.image} alt={r.label} className="reservation-page__card-img" />
              <div className="reservation-page__card-body">
                <span className={`reservation-page__status reservation-page__status--${r.status.toLowerCase()}`}>
                  {r.status}
                </span>
                <h3 className="reservation-page__card-title">{r.label}</h3>
                <p className="reservation-page__card-location">{r.location}</p>
                <p className="reservation-page__card-dates">{r.dates}</p>
                <p className="reservation-page__card-price">{r.price}</p>
                <p className="reservation-page__card-code">Code: {r.code}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Reservation Detail Modal ── */}
        {selectedReservation && (
          <div className="reservation-modal-overlay" onClick={() => setSelectedReservation(null)}>
            <div className="reservation-modal" onClick={(e) => e.stopPropagation()}>
              <button className="reservation-modal__close" onClick={() => setSelectedReservation(null)}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <img src={selectedReservation.image} alt={selectedReservation.label} className="reservation-modal__img" />
              <div className="reservation-modal__content">
                <span className={`reservation-modal__status reservation-modal__status--${selectedReservation.status.toLowerCase()}`}>
                  {selectedReservation.status}
                </span>
                <h2 className="reservation-modal__title">{selectedReservation.label}</h2>
                <p className="reservation-modal__location">{selectedReservation.location}</p>
                <div className="reservation-modal__details">
                  <div className="reservation-modal__detail-row">
                    <span className="reservation-modal__detail-label">Check-in</span>
                    <span className="reservation-modal__detail-value">{selectedReservation.dates.split("–")[0]?.trim()}</span>
                  </div>
                  <div className="reservation-modal__detail-row">
                    <span className="reservation-modal__detail-label">Check-out</span>
                    <span className="reservation-modal__detail-value">{selectedReservation.dates.split("–")[1]?.split(",")[0]?.trim() + "," + selectedReservation.dates.split(",")[1]}</span>
                  </div>
                  <div className="reservation-modal__detail-row">
                    <span className="reservation-modal__detail-label">Total Price</span>
                    <span className="reservation-modal__detail-value">{selectedReservation.price}</span>
                  </div>
                  <div className="reservation-modal__detail-row">
                    <span className="reservation-modal__detail-label">Reservation Code</span>
                    <span className="reservation-modal__detail-value">{selectedReservation.code}</span>
                  </div>
                </div>
                <div className="reservation-modal__actions">
                  <button className="reservation-modal__btn reservation-modal__btn--primary">View Details</button>
                  <button className="reservation-modal__btn reservation-modal__btn--secondary">Cancel Reservation</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
