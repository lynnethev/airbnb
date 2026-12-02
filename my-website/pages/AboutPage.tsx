import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import "./AboutPage.css";

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="page">
      <Navigation
        variant="navbar"
        brand={
          <a href="/" className="nav-logo" aria-label="airbnb">
            <img src="/images/airbnb-logo.png" alt="airbnb" className="nav-logo__img" />
          </a>
        }
        items={[
          { id: "home", label: "Home", href: "/" },
          { id: "about", label: "About", href: "/about" },
        ]}
        actions={
          <div className="nav-actions">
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
        activeId="about"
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

      <main className="about__main">
        <Text as="h1" variant="title" weight="semibold">
          About airbnb
        </Text>
        <div className="about__content">
          <Text as="p" variant="body-lg">
            airbnb helps you find quiet, affordable getaways just a short
            trip from the city. We believe everyone deserves a break — a small
            stay in a peaceful place, without the stress of long travel or
            high prices.
          </Text>
          <Text as="p" variant="body-md" tone="secondary">
            Browse our curated list of weekend-friendly stays, from coastal
            towns to mountain villages. Each listing is hand-picked for
            comfort, character, and value.
          </Text>
        </div>
      </main>

      <footer className="page__footer">
        <Text as="p" variant="body-sm" tone="secondary">
          © 2026 The GUEST
        </Text>
      </footer>
    </div>
  );
}
