import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { getStayById } from "../data/stays";
import { isSaved, toggleWishlist } from "../utils/wishlist";
import "./DetailPage.css";

/* ── Highlight icon SVGs (reusable) ── */
const highlightIcons = [
  <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden><path d="M16 2l4.12 8.34L29 11.76l-6.5 6.34L24.24 27 16 22.34 7.76 27l1.74-8.9L3 11.76l8.88-1.42L16 2z" fill="currentColor"/></svg>,
  <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden><path d="M16 3C9.37 3 4 8.37 4 15c0 8.28 10.35 13.69 11.25 14.14a1.5 1.5 0 001.5 0C17.65 28.69 28 23.28 28 15c0-6.63-5.37-12-12-12zm0 6a4 4 0 110 8 4 4 0 010-8z" fill="currentColor"/></svg>,
  <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden><path d="M6 6h20v20H6V6zm2 2v16h16V8H8zm2 2h5v5H10v-5zm7 0h5v5h-5v-5zm-7 7h5v5h-5v-5zm7 0h5v5h-5v-5z" fill="currentColor"/></svg>,
  <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden><path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm6.35 9.35l-7.5 7.5a1 1 0 01-1.41 0l-3.79-3.79a1 1 0 011.41-1.41L14.21 17l6.79-6.79a1 1 0 011.41 1.41z" fill="currentColor"/></svg>,
  <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden><circle cx="16" cy="10" r="5" fill="currentColor"/><path d="M16 18c-5 0-9 2.5-9 5.5V26h18v-2.5c0-3-4-5.5-9-5.5z" fill="currentColor"/></svg>,
];

/* ── Bedroom data ── */
const bedrooms = [
  { title: "Bedroom 1", bed: "1 queen bed", image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=500&h=300&fit=crop" },
  { title: "Bedroom 2", bed: "1 queen bed", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop" },
];

/* ── Inspiration data (same as HomePage) ── */
const inspirationTabs = ["All", "Beach", "Mountain", "City", "Countryside", "Island", "Desert", "Forest"];

const inspirationPlaces = [
  "Paris", "London", "Tokyo", "New York", "Rome", "Barcelona",
  "Sydney", "Dubai", "Bangkok", "Istanbul", "Lisbon", "Amsterdam",
  "Seoul", "Berlin", "Vienna", "Prague", "Florence", "Venice",
];

/* ── Footer data (same as HomePage) ── */
const footerSections = [
  { title: "Support", links: ["Help Center", "AirCover", "Safety information", "Cancellation options", "Report a neighborhood concern"] },
  { title: "Hosting", links: ["Airbnb your home", "AirCover for Hosts", "Hosting resources", "Community forum", "Hosting responsibly"] },
  { title: "Airbnb", links: ["2026 Summer Release", "Newsroom", "New features", "Careers", "Investors", "Gift cards"] },
];

export default function DetailPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  /* ── Read stay ID from URL query string ── */
  const stayId = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("id") || "1";
  }, []);

  const stay = useMemo(() => getStayById(stayId), [stayId]);

  /* ── Build gallery images from stay data ── */
  const galleryImages = useMemo(() => {
    const gallery: any[] | undefined = (stay as any).gallery;
    if (gallery && gallery.length > 0) {
      return gallery.map((item, i) => {
        // Handle both object format { src, alt, caption } and string format
        if (typeof item === "object" && item !== null) {
          return {
            src: item.src || "",
            alt: item.alt || item.caption || `${stay.title} photo ${i + 1}`,
            caption: item.caption || item.alt || `Photo ${i + 1}`,
          };
        }
        return {
          src: item || "",
          alt: `${stay.title} photo ${i + 1}`,
          caption: `Photo ${i + 1}`,
        };
      });
    }
    return [
      { src: stay.image, alt: stay.title, caption: "Cover" },
      { src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400&fit=crop", alt: "Living room view", caption: "Living room" },
      { src: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=500&h=400&fit=crop", alt: "Bedroom", caption: "Bedroom" },
      { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=400&fit=crop", alt: "Kitchen area", caption: "Kitchen" },
      { src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=500&h=400&fit=crop", alt: "Bathroom", caption: "Bathroom" },
    ];
  }, [stay]);

  /* ── Build highlights from stay data ── */
  const highlights = useMemo(() => stay.highlights.map((text: string, i: number) => ({
    icon: highlightIcons[i % highlightIcons.length],
    title: text,
    desc: `Enjoy this feature at this ${stay.category.toLowerCase()} in ${stay.location}.`,
  })), [stay]);

  const description = stay.description;

  const [checkIn, setCheckIn] = useState("2/6/2023");
  const [checkOut, setCheckOut] = useState("2/11/2023");
  const [guests, setGuests] = useState(1);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [activeInspiration, setActiveInspiration] = useState("All");
  const [showMorePlaces, setShowMorePlaces] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [savedState, setSavedState] = useState(() => isSaved(stayId));

  /* ── 3D Carousel state ── */
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const dragVelocity = useRef(0);
  const lastDragX = useRef(0);
  const lastDragTime = useRef(0);
  const carouselContainerRef = useRef<HTMLDivElement>(null);

  const angleStep = 360 / galleryImages.length;
  const radius = 380;

  const openCarousel = useCallback((index: number) => {
    setCarouselIndex(index);
    setDragOffset(0);
    setCarouselOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeCarousel = useCallback(() => {
    setCarouselOpen(false);
    setDragOffset(0);
    document.body.style.overflow = "";
  }, []);

  const snapToNearest = useCallback((offset: number, velocity: number) => {
    const momentumOffset = offset + velocity * 80;
    const currentIndex = Math.round(-momentumOffset / angleStep);
    const clampedIndex = ((currentIndex % galleryImages.length) + galleryImages.length) % galleryImages.length;
    setIsTransitioning(true);
    setCarouselIndex(clampedIndex);
    setDragOffset(0);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [angleStep, galleryImages.length]);

  const goToIndex = useCallback((idx: number) => {
    setIsTransitioning(true);
    setCarouselIndex(idx);
    setDragOffset(0);
    setTimeout(() => setIsTransitioning(false), 500);
  }, []);

  const goNext = useCallback(() => {
    setIsTransitioning(true);
    setCarouselIndex((prev) => (prev + 1) % galleryImages.length);
    setDragOffset(0);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [galleryImages.length]);

  const goPrev = useCallback(() => {
    setIsTransitioning(true);
    setCarouselIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    setDragOffset(0);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [galleryImages.length]);

  /* ── Mouse drag handlers ── */
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setIsTransitioning(false);
    dragStartX.current = e.clientX;
    dragStartOffset.current = dragOffset;
    dragVelocity.current = 0;
    lastDragX.current = e.clientX;
    lastDragTime.current = Date.now();
    e.preventDefault();
  }, [dragOffset]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    const now = Date.now();
    const dt = now - lastDragTime.current;
    if (dt > 0) {
      dragVelocity.current = (e.clientX - lastDragX.current) / dt;
    }
    lastDragX.current = e.clientX;
    lastDragTime.current = now;
    setDragOffset(dragStartOffset.current + deltaX * 0.2);
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    snapToNearest(dragOffset, dragVelocity.current);
  }, [isDragging, dragOffset, snapToNearest]);

  /* ── Touch swipe handlers ── */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setIsTransitioning(false);
    const touch = e.touches[0];
    if (!touch) return;
    dragStartX.current = touch.clientX;
    dragStartOffset.current = dragOffset;
    dragVelocity.current = 0;
    lastDragX.current = touch.clientX;
    lastDragTime.current = Date.now();
  }, [dragOffset]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    if (!touch) return;
    const deltaX = touch.clientX - dragStartX.current;
    const now = Date.now();
    const dt = now - lastDragTime.current;
    if (dt > 0) {
      dragVelocity.current = (touch.clientX - lastDragX.current) / dt;
    }
    lastDragX.current = touch.clientX;
    lastDragTime.current = now;
    setDragOffset(dragStartOffset.current + deltaX * 0.2);
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    snapToNearest(dragOffset, dragVelocity.current);
  }, [isDragging, dragOffset, snapToNearest]);

  /* ── Keyboard navigation ── */
  useEffect(() => {
    if (!carouselOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCarousel();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [carouselOpen, closeCarousel, goPrev, goNext]);

  const nights = 5;
  const originalPrice = Math.round(stay.price * 1.14);
  const pricePerNight = stay.price;
  const subtotal = originalPrice * nights;
  const discount = -300;
  const cleaningFee = 200;
  const serviceFee = 0;
  const total = subtotal + discount + cleaningFee + serviceFee;

  const displayedPlaces = showMorePlaces ? inspirationPlaces : inspirationPlaces.slice(0, 17);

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

      <main className="detail__main">
        {/* ── Back button ── */}
        <button className="detail__back-btn" onClick={() => window.history.back()}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>

        {/* ── Title row ── */}
        <div className="detail__header">
          <h1 className="detail__title">{stay.title}</h1>
          <div className="detail__header-actions">
            <button className="detail__action-btn">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                <path d="M4 8h8M8 4v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M12.5 5.5L14 4M3.5 10.5L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              </svg>
              Share
            </button>
            <button
              className="detail__action-btn"
              onClick={() => {
                toggleWishlist(stayId);
                setSavedState(isSaved(stayId));
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden>
                <path
                  d="M12 21s-7.5-4.35-10-9.5C.5 7.5 3 4 6.5 4c2 0 3.5 1 4.5 2.5C12 5 13.5 4 15.5 4 19 4 21.5 7.5 20 11.5 17.5 16.65 12 21 12 21z"
                  stroke={savedState ? "#FF385C" : "currentColor"}
                  strokeWidth="1.5"
                  fill={savedState ? "#FF385C" : "none"}
                />
              </svg>
              {savedState ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {/* ── Cover Image (click to open carousel) ── */}
        <div className="detail__cover-image" onClick={() => openCarousel(0)}>
          <img
            src={galleryImages[0]?.src || ""}
            alt={galleryImages[0]?.alt || ""}
            className="detail__cover-img"
          />
          <div className="detail__cover-overlay">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" aria-hidden>
              <rect x="3" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
              <rect x="14" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
              <rect x="3" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
              <rect x="14" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
            </svg>
            <span>Show all photos</span>
          </div>
        </div>

        {/* ── Description (same size as title) ── */}
        {stay.subtitle && (
          <h2 className="detail__description">{stay.subtitle}</h2>
        )}

        {/* ── Content grid (left column + sticky reservation card) ── */}
        <div className="detail__content-grid">
          <div className="detail__left">
            {/* ── Location and stay details ── */}
            <div className="detail__location-info">
              <p className="detail__location-text">
                {stay.region} · 4 guests · 2 bedrooms · 2 beds · 2 bathrooms
              </p>
              <div className="detail__rating-inline">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden>
                  <path d="M8 1l2 4 4.5.7-3.3 3.1.8 4.5L8 11.2 3.9 13.3l.8-4.5L1.5 5.7 6 5z"/>
                </svg>
                <span>{stay.rating}</span>
                <span className="detail__rating-dot">·</span>
                <span className="detail__review-count">487 Reviews</span>
              </div>
            </div>

            {/* ── Guest favourite box ── */}
            <div className="detail__guest-favourite">
              <div className="detail__gf-badge">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                  <path d="M8 1l2 4 4.5.7-3.3 3.1.8 4.5L8 11.2 3.9 13.3l.8-4.5L1.5 5.7 6 5z"/>
                </svg>
                Guest favourite
              </div>
              <p className="detail__gf-text">
                One of the most loved homes on Airbnb, according to guests
              </p>
              <div className="detail__gf-rating">
                <div className="detail__gf-stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden>
                      <path d="M8 1l2 4 4.5.7-3.3 3.1.8 4.5L8 11.2 3.9 13.3l.8-4.5L1.5 5.7 6 5z"/>
                    </svg>
                  ))}
                </div>
                <span className="detail__gf-rating-num">{stay.rating}</span>
                <span className="detail__gf-reviews">487 Reviews</span>
              </div>
            </div>

            <div className="detail__divider" />

            {/* ── Highlights ── */}
            <div className="detail__highlights">
              {highlights.map((h: any, i: number) => (
                <div key={i} className="detail__highlight">
                  <span className="detail__highlight-icon">{h.icon}</span>
                  <div className="detail__highlight-text">
                    <p className="detail__highlight-title">{h.title}</p>
                    <p className="detail__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="detail__divider" />

            {/* ── Translation notice ── */}
            <div className="detail__translation">
              <p className="detail__translation-text">
                Some info has been automatically translated.{" "}
                <button
                  className="detail__translation-link"
                  onClick={() => setShowOriginal(!showOriginal)}
                >
                  Show original
                </button>
              </p>
            </div>

            {/* ── About this place ── */}
            <div className="detail__description">
              <h3 className="detail__section-title">About this place</h3>
              <p className="detail__description-text">
                {showFullDesc ? description : description.slice(0, 300) + "..."}
              </p>
              {!showFullDesc && (
                <button className="detail__show-more" onClick={() => setShowFullDesc(true)}>
                  Show more
                </button>
              )}
            </div>

            <div className="detail__divider" />

            {/* ── Where you'll sleep ── */}
            <div className="detail__sleep">
              <h3 className="detail__section-title">Where you'll sleep</h3>
              <div className="detail__bedrooms">
                {bedrooms.map((room, i) => (
                  <div key={i} className="detail__bedroom-card">
                    <img src={room.image} alt={room.title} />
                    <div className="detail__bedroom-info">
                      <p className="detail__bedroom-title">{room.title}</p>
                      <p className="detail__bedroom-bed">{room.bed}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Reservation card (sticky) ── */}
          <div className="detail__right">
            <div className="booking-card">
              <div className="booking-card__price">
                <span className="booking-card__price-original">${originalPrice}</span>
                <span className="booking-card__price-current">${pricePerNight}</span>
                <span className="booking-card__price-night">/night</span>
              </div>

              <div className="booking-card__rating-row">
                <svg viewBox="0 0 16 16" width="10" height="10" fill="currentColor" aria-hidden>
                  <path d="M8 1l2 4 4.5.7-3.3 3.1.8 4.5L8 11.2 3.9 13.3l.8-4.5L1.5 5.7 6 5z"/>
                </svg>
                <span className="booking-card__rating-val">{stay.rating}</span>
                <span className="booking-card__rating-dot">·</span>
                <span className="booking-card__rating-reviews">337 reviews</span>
              </div>

              <div className="booking-card__form">
                <div className="booking-card__dates">
                  <div className="booking-card__date-field">
                    <label>CHECK-IN</label>
                    <input type="text" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                  </div>
                  <div className="booking-card__date-field">
                    <label>CHECKOUT</label>
                    <input type="text" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                  </div>
                </div>

                <div className="booking-card__guests">
                  <label>GUESTS</label>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              <a href="/booking" style={{ textDecoration: "none" }}>
                <button className="booking-card__reserve-btn">
                  Reserve
                </button>
              </a>

              <p className="booking-card__note">You won't be charged yet</p>

              <div className="booking-card__breakdown">
                <div className="booking-card__line">
                  <span className="booking-card__line-label">
                    <span className="booking-card__line-underline">${originalPrice} x {nights} nights</span>
                  </span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="booking-card__line booking-card__line--discount">
                  <span className="booking-card__line-label">
                    <span className="booking-card__line-underline">Long stay discount</span>
                  </span>
                  <span>${discount}</span>
                </div>
                <div className="booking-card__line">
                  <span className="booking-card__line-label">
                    <span className="booking-card__line-underline">Cleaning fee</span>
                  </span>
                  <span>${cleaningFee}</span>
                </div>
                <div className="booking-card__line">
                  <span className="booking-card__line-label">
                    <span className="booking-card__line-underline">Service fee</span>
                  </span>
                  <span>${serviceFee}</span>
                </div>
                <div className="booking-card__divider" />
                <div className="booking-card__line booking-card__line--total">
                  <span>Total</span>
                  <span>${total.toLocaleString()}</span>
                </div>
              </div>

              <div className="booking-card__report">
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden>
                  <path d="M2 14V2l5 2.5L14 2v12l-7-2.5L2 14z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
                </svg>
                <a href="/" className="booking-card__report-link">Report listing</a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Inspiration section (same as HomePage) ── */}
      <section className="inspiration">
        <h2 className="inspiration__title">Inspiration for future getaways</h2>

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
              <span className="inspiration__link-text">{place}</span>
            </a>
          ))}
        </div>

        {!showMorePlaces && (
          <button className="inspiration__show-more" onClick={() => setShowMorePlaces(true)}>
            Show more
          </button>
        )}
      </section>

      {/* ── Footer (same as HomePage) ── */}
      <footer className="site-footer">
        <div className="site-footer__inner">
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
              <span className="site-footer__copy">© 2026 The GUEST</span>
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
        </div>
      </footer>

      {/* ── 3D Carousel Modal ── */}
      {carouselOpen && (
        <div className="carousel3d-overlay" onClick={closeCarousel}>
          <div className="carousel3d-modal" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button className="carousel3d-close" onClick={closeCarousel} aria-label="Close carousel">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Counter */}
            <div className="carousel3d-counter">
              {carouselIndex + 1} / {galleryImages.length}
            </div>

            {/* 3D Viewport */}
            <div
              className="carousel3d-viewport"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                ref={carouselContainerRef}
                className={`carousel3d-scene${isTransitioning ? " carousel3d-scene--animating" : ""}`}
                style={{
                  transform: `rotateY(${-(carouselIndex * angleStep) + dragOffset}deg)`,
                  transition: isDragging ? "none" : undefined,
                }}
              >
                {galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`carousel3d-item${idx === carouselIndex ? " carousel3d-item--active" : ""}`}
                    style={{
                      transform: `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`,
                    }}
                  >
                    <img src={img.src} alt={img.alt} draggable={false} />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation arrows */}
            <button className="carousel3d-arrow carousel3d-arrow--prev" onClick={goPrev} aria-label="Previous image">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="carousel3d-arrow carousel3d-arrow--next" onClick={goNext} aria-label="Next image">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden>
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Dot indicators */}
            <div className="carousel3d-dots">
              {galleryImages.map((_, idx) => (
                <button
                  key={idx}
                  className={`carousel3d-dot ${idx === carouselIndex ? "carousel3d-dot--active" : ""}`}
                  onClick={() => goToIndex(idx)}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>

            {/* Caption */}
            <div className="carousel3d-caption">
              {galleryImages[carouselIndex]?.caption || galleryImages[carouselIndex]?.alt}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
