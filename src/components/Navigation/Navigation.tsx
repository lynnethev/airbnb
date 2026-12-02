import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationVariant = "navbar" | "menu";

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  active?: boolean;
  children?: NavItem[];
}

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Variant — navbar or side menu */
  variant?: NavigationVariant;
  /** Brand/logo element */
  brand?: ReactNode;
  /** Navigation items */
  items?: NavItem[];
  /** Actions on the right side (e.g. login button, avatar) */
  actions?: ReactNode;
  /** Currently active item id */
  activeId?: string;
  /** Called when a nav item is clicked */
  onNavigate?: (id: string) => void;
  children?: ReactNode;
}

/**
 * Navigation — a bar or menu for moving between pages/sections.
 *
 * - navbar: horizontal top navigation bar
 * - menu: vertical side navigation menu
 */
export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "navbar", brand, items = [], actions, activeId, onNavigate, className, children, ...rest },
  ref,
) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const classes = ["ds-navigation", `ds-navigation--${variant}`, className].filter(Boolean).join(" ");

  const handleItemClick = (item: NavItem) => {
    onNavigate?.(item.id);
  };

  if (variant === "menu") {
    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" aria-label="Side navigation" {...rest}>
        {brand && <div className="ds-navigation__brand">{brand}</div>}
        <ul className="ds-navigation__list" role="menubar" aria-orientation="vertical">
          {items.map((item) => {
            const isActive = item.active || item.id === activeId;
            return (
              <li key={item.id} role="none">
                {item.href ? (
                  <a
                    href={item.href}
                    className={`ds-navigation__link ${isActive ? "ds-navigation__link--active" : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleItemClick(item)}
                  >
                    {item.icon && <span className="ds-navigation__icon" aria-hidden>{item.icon}</span>}
                    <span className="ds-navigation__label">{item.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className={`ds-navigation__link ${isActive ? "ds-navigation__link--active" : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleItemClick(item)}
                  >
                    {item.icon && <span className="ds-navigation__icon" aria-hidden>{item.icon}</span>}
                    <span className="ds-navigation__label">{item.label}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        {children}
      </nav>
    );
  }

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" aria-label="Main navigation" {...rest}>
      <div className="ds-navigation__inner">
        {brand && <div className="ds-navigation__brand">{brand}</div>}
        <button
          type="button"
          className="ds-navigation__hamburger"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden focusable="false">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <ul className={`ds-navigation__list ${mobileOpen ? "ds-navigation__list--open" : ""}`} role="menubar">
          {items.map((item) => {
            const isActive = item.active || item.id === activeId;
            return (
              <li key={item.id} role="none">
                {item.href ? (
                  <a
                    href={item.href}
                    className={`ds-navigation__link ${isActive ? "ds-navigation__link--active" : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleItemClick(item)}
                  >
                    {item.icon && <span className="ds-navigation__icon" aria-hidden>{item.icon}</span>}
                    <span className="ds-navigation__label">{item.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className={`ds-navigation__link ${isActive ? "ds-navigation__link--active" : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleItemClick(item)}
                  >
                    {item.icon && <span className="ds-navigation__icon" aria-hidden>{item.icon}</span>}
                    <span className="ds-navigation__label">{item.label}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        {actions && <div className="ds-navigation__actions">{actions}</div>}
      </div>
      {children}
    </nav>
  );
});
