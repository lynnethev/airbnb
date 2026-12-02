import { useState, useEffect, useCallback } from "react";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { Button } from "@/components/Button";
import { Chips } from "@/components/Chips";
import { imageUrl } from "@/assets/images";
import { isSaved, toggleWishlist } from "../utils/wishlist";
import "./HomePage.css";

/* ── Data ── */
const serviceTabs = ["All", "Homes", "Hotels", "Experiences", "Services"];

const reservations = [
  {
    id: "1",
    label: "Tiny house, tiny farm",
    status: "CANCELED",
    code: "XMPQKAPZ6D",
    image: imageUrl("reservation-tiny-house"),
    checkIn: "2026-12-10",
    checkOut: "2026-12-14",
    guests: 2,
    totalPrice: 432,
    cancellationPolicy: "Free cancellation before Dec 5. After that, 50% of the first night is charged.",
  },
  {
    id: "2",
    label: "Beachfront bungalow",
    status: "CONFIRMED",
    code: "ABC123XYZ",
    image: imageUrl("reservation-beachfront"),
    checkIn: "2026-12-20",
    checkOut: "2026-12-25",
    guests: 4,
    totalPrice: 875,
    cancellationPolicy: "Free cancellation before Dec 13. After that, the first night is non-refundable.",
  },
  {
    id: "3",
    label: "Mountain cabin retreat",
    status: "PENDING",
    code: "DEF456UVW",
    image: imageUrl("reservation-mountain"),
    checkIn: "2027-01-05",
    checkOut: "2027-01-09",
    guests: 3,
    totalPrice: 612,
    cancellationPolicy: "Free cancellation before Dec 29. After that, 50% of the total is charged.",
  },
  {
    id: "4",
    label: "City loft apartment",
    status: "CONFIRMED",
    code: "GHI789RST",
    image: imageUrl("reservation-city-loft"),
    checkIn: "2027-01-15",
    checkOut: "2027-01-18",
    guests: 2,
    totalPrice: 345,
    cancellationPolicy: "Free cancellation before Jan 8. After that, the first night is non-refundable.",
  },
];

const stayChips = ["All", "Hotel", "Motel", "Guesthouse", "Resort"];

const stays = [
  { id: "1", location: "Gangneung", region: "Gangwon-do", category: "Hotel", dates: "Nov 28 – 30", price: 89, rating: 4.92, image: imageUrl("stay-gangneung") },
  { id: "2", location: "Jeonju", region: "North Jeolla", category: "Motel", dates: "Dec 5 – 7", price: 64, rating: 4.85, image: imageUrl("stay-jeonju") },
  { id: "3", location: "Busan", region: "South Gyeongsang", category: "Hotel", dates: "Dec 12 – 14", price: 95, rating: 4.88, image: imageUrl("stay-busan") },
  { id: "4", location: "Jeju", region: "Jeju Island", category: "Guesthouse", dates: "Dec 19 – 21", price: 120, rating: 4.90, image: imageUrl("stay-jeju") },
  { id: "5", location: "Seoul", region: "Gangnam", category: "Hotel", dates: "Dec 26 – 28", price: 75, rating: 4.87, image: imageUrl("stay-seoul") },
  { id: "6", location: "Incheon", region: "Incheon", category: "Motel", dates: "Jan 2 – 4", price: 68, rating: 4.83, image: imageUrl("stay-incheon") },
  { id: "7", location: "Gyeongju", region: "North Gyeongsang", category: "Guesthouse", dates: "Jan 9 – 11", price: 72, rating: 4.86, image: imageUrl("stay-gyeongju") },
  { id: "8", location: "Sokcho", region: "Gangwon-do", category: "Resort", dates: "Jan 16 – 18", price: 85, rating: 4.89, image: imageUrl("stay-sokcho") },
  { id: "9", location: "Andong", region: "North Gyeongsang", category: "Resort", dates: "Jan 23 – 25", price: 58, rating: 4.84, image: imageUrl("stay-andong") },
  { id: "10", location: "Mokpo", region: "South Jeolla", category: "Guesthouse", dates: "Jan 30 – Feb 1", price: 62, rating: 4.82, image: imageUrl("stay-mokpo") },
  { id: "11", location: "Chuncheon", region: "Gangwon-do", category: "Resort", dates: "Feb 6 – 8", price: 70, rating: 4.85, image: imageUrl("stay-chuncheon") },
  { id: "12", location: "Daegu", region: "Daegu", category: "Motel", dates: "Feb 13 – 15", price: 66, rating: 4.81, image: imageUrl("stay-daegu") },
];

const inspirationTabs = ["All", "Beach", "Mountain", "City", "Countryside", "Island", "Desert", "Forest"];

const inspirationPlaces = [
  "Paris", "London", "Tokyo", "New York", "Rome", "Barcelona",
  "Sydney", "Dubai", "Bangkok", "Istanbul", "Lisbon", "Amsterdam",
  "Seoul", "Berlin", "Vienna", "Prague", "Florence", "Venice",
];

const footerSections = [
  { title: "Support", links: ["Help Center", "AirCover", "Safety information", "Cancellation options", "Report a neighborhood concern"] },
  { title: "Hosting", links: ["Airbnb your home", "AirCover for Hosts", "Hosting resources", "Community forum", "Hosting responsibly"] },
  { title: "Airbnb", links: ["2026 Summer Release", "Newsroom", "New features", "Careers", "Investors", "Gift cards"] },
];

export default function HomePage() {
  const [activeService, setActiveService] = useState("All");
  const [activeStayChip, setActiveStayChip] = useState("All");
  const [activeInspiration, setActiveInspiration] = useState("All");
  const [showMore, setShowMore] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<(typeof reservations)[number] | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [wishlistVersion, setWishlistVersion] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleHeartClick = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
    setWishlistVersion((v) => v + 1); // force re-render
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const displayedPlaces = showMore ? inspirationPlaces : inspirationPlaces.slice(0, 17);

  const filteredStays = activeStayChip === "All"
    ? stays
    : stays.filter(s => s.category === activeStayChip);

  return (
    <div className="page">
      {/* ── Sticky Navigation ── */}
      <div className={`nav-wrapper${isScrolled ? " nav-wrapper--scrolled" : ""}`}>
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
              <button className="nav-login-btn" onClick={toggleMenu} aria-label="Open menu">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          }
          activeId="home"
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

      <main className="home__main">
        {/* ── Hero (scrolls away) ── */}
        <section className="hero">
          <h1 className="hero__title">
            Start Your Trip with airbnb
          </h1>

          {/* Service tabs */}
          <div className="hero__service-tabs">
            {serviceTabs.map((tab) => (
              <button
                key={tab}
                className={`hero__service-tab ${activeService === tab ? "hero__service-tab--active" : ""}`}
                onClick={() => setActiveService(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className={`hero__search-bar${isScrolled ? " hero__search-bar--shrunk" : ""}`}>
            <div className="hero__search-field">
              <label className="hero__search-label">Where</label>
              <input className="hero__search-input" placeholder="Search destinations" />
            </div>
            <span className="hero__search-divider" />
            <div className="hero__search-field">
              <label className="hero__search-label">Check in</label>
              <input className="hero__search-input" placeholder="Add dates" readOnly />
            </div>
            <span className="hero__search-divider" />
            <div className="hero__search-field">
              <label className="hero__search-label">Check out</label>
              <input className="hero__search-input" placeholder="Add dates" readOnly />
            </div>
            <span className="hero__search-divider" />
            <div className="hero__search-field hero__search-field--guests">
              <label className="hero__search-label">Who</label>
              <input className="hero__search-input" placeholder="Add guests" readOnly />
            </div>
            <button className="hero__search-btn">
              <svg viewBox="0 0 16 16" width="18" height="18" fill="none" aria-hidden>
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="2"/>
                <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </section>

        {/* ── Your Reservations ── */}
        <section className="reservations">
          <Text as="h2" variant="header" weight="semibold">
            Your reservations
          </Text>
          <div className="reservations__row">
            {reservations.map((r) => (
              <button key={r.id} className="reservation-card" onClick={() => setSelectedReservation(r)}>
                <img src={r.image} alt={r.label} className="reservation-card__img" />
                <div className="reservation-card__body">
                  {r.status && (
                    <span className={`reservation-card__status reservation-card__status--${r.status.toLowerCase()}`}>
                      {r.status}
                    </span>
                  )}
                  <Text as="span" variant="body" weight="semibold">{r.label}</Text>
                  <Text as="span" variant="body-xs" tone="secondary">
                    Reservation code: {r.code}
                  </Text>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Stay in Seoul ── */}
        <section className="stays-section">
          <Text as="h2" variant="header" weight="semibold">
            Stay in Korea
          </Text>

          <div className="stays-section__chips">
            {stayChips.map((chip) => (
              <Chips
                key={chip}
                selected={activeStayChip === chip}
                onClick={() => setActiveStayChip(chip)}
              >
                {chip}
              </Chips>
            ))}
          </div>

          <div className="stays-grid">
            {filteredStays.map((stay) => (
              <a key={stay.id} href={`/stay?id=${stay.id}`} className="stay-card">
                <div className="stay-card__img-wrap">
                  <img src={stay.image} alt={stay.location} className="stay-card__img" />
                  <button
                    className="stay-card__heart"
                    aria-label="Save to wishlist"
                    onClick={(e) => handleHeartClick(e, stay.id)}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
                      <path
                        d="M12 21s-7.5-4.35-10-9.5C.5 7.5 3 4 6.5 4c2 0 3.5 1 4.5 2.5C12 5 13.5 4 15.5 4 19 4 21.5 7.5 20 11.5 17.5 16.65 12 21 12 21z"
                        stroke="white"
                        strokeWidth="1.5"
                        fill={isSaved(stay.id) ? "#FF385C" : "rgba(0,0,0,0.4)"}
                      />
                    </svg>
                  </button>
                </div>
                <div className="stay-card__info">
                  <div className="stay-card__top">
                    <Text as="span" variant="body" weight="semibold">{stay.location}</Text>
                    <span className="stay-card__rating">
                      ★ {stay.rating}
                    </span>
                  </div>
                  <Text as="p" variant="body-sm" tone="secondary">{stay.region}</Text>
                  <Text as="p" variant="body-sm" tone="secondary">{stay.dates}</Text>
                  <p className="stay-card__price">
                    <span className="stay-card__price-amount">${stay.price}</span>/night
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── Inspiration ── */}
        <section className="inspiration">
          <Text as="h2" variant="header" weight="semibold">
            Inspiration for future getaways
          </Text>

          <div className="inspiration__tabs">
            {inspirationTabs.map((tab) => (
              <button
                key={tab}
                className={`inspiration__tab ${activeInspiration === tab ? "inspiration__tab--active" : ""}`}
                onClick={() => setActiveInspiration(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="inspiration__grid">
            {displayedPlaces.map((place) => (
              <a key={place} href="/" className="inspiration__link">
                <Text as="span" variant="body" weight="semibold">{place}</Text>
              </a>
            ))}
          </div>

          {!showMore && (
            <button className="inspiration__show-more" onClick={() => setShowMore(true)}>
              Show more
            </button>
          )}
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="site-footer">
        <div className="site-footer__columns">
          {footerSections.map((section) => (
            <div key={section.title} className="site-footer__col">
              <h3 className="site-footer__col-title">
                {section.title}
              </h3>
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
            <Text as="span" variant="body-sm" tone="secondary">
              © 2026 airbnb
            </Text>
            <a href="/" className="site-footer__bottom-link">Privacy</a>
            <a href="/" className="site-footer__bottom-link">Terms</a>
            <a href="/" className="site-footer__bottom-link">Sitemap</a>
          </div>
          <div className="site-footer__bottom-right">
            <button className="site-footer__globe">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M1.5 8h13M8 1.5c-2 2.5-2 9.5 0 13M8 1.5c2 2.5 2 9.5 0 13" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              </svg>
              English (US)
            </button>
            <button className="site-footer__currency">$ USD</button>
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

      {/* ── Reservation Detail Modal ── */}
      {selectedReservation && (
        <div className="modal-overlay" onClick={() => setSelectedReservation(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedReservation(null)} aria-label="Close">
              ×
            </button>

            <img
              src={selectedReservation.image}
              alt={selectedReservation.label}
              className="modal-img"
            />

            <div className="modal-content">
              <div className="modal-header">
                <Text as="h3" variant="header" weight="semibold">
                  {selectedReservation.label}
                </Text>
                <span className={`modal-status modal-status--${selectedReservation.status.toLowerCase()}`}>
                  {selectedReservation.status}
                </span>
              </div>

              <div className="modal-details">
                <div className="modal-detail-row">
                  <span className="modal-detail-label">Reservation code</span>
                  <span className="modal-detail-value">{selectedReservation.code}</span>
                </div>
                <div className="modal-detail-row">
                  <span className="modal-detail-label">Check-in</span>
                  <span className="modal-detail-value">
                    {new Date(selectedReservation.checkIn).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="modal-detail-row">
                  <span className="modal-detail-label">Check-out</span>
                  <span className="modal-detail-value">
                    {new Date(selectedReservation.checkOut).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="modal-detail-row">
                  <span className="modal-detail-label">Guests</span>
                  <span className="modal-detail-value">{selectedReservation.guests} guest{selectedReservation.guests !== 1 ? "s" : ""}</span>
                </div>
                <div className="modal-detail-row">
                  <span className="modal-detail-label">Total price</span>
                  <span className="modal-detail-value modal-detail-value--price">${selectedReservation.totalPrice}</span>
                </div>
              </div>

              <div className="modal-cancellation">
                <span className="modal-cancellation-label">Cancellation policy</span>
                <p className="modal-cancellation-text">{selectedReservation.cancellationPolicy}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
