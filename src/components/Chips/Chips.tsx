import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chips.css";

export type ChipVariant = "default" | "map";
export type ChipSize = "sm" | "md";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant — default chip or map chip */
  variant?: ChipVariant;
  /** Figma: Size */
  size?: ChipSize;
  /** Figma: Selected state */
  selected?: boolean;
  /** Optional icon before the label */
  icon?: ReactNode;
  /** Whether the chip can be deselected (shows X button) */
  removable?: boolean;
  onRemove?: () => void;
  children?: ReactNode;
}

/**
 * Chips are compact elements that represent an input, attribute, or action.
 *
 * - Default chips: for filters, tags, selections
 * - Map chips: for map UI controls (e.g., price filters on a map view)
 */
export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { variant = "default", size = "md", selected = false, icon, removable = false, onRemove, className, children, type = "button", onClick, ...rest },
  ref,
) {
  const classes = [
    "ds-chips",
    `ds-chips--${variant}`,
    `ds-chips--${size}`,
    selected && "ds-chips--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-chips"
      aria-pressed={selected}
      onClick={onClick}
      {...rest}
    >
      {icon && <span className="ds-chips__icon" aria-hidden>{icon}</span>}
      <span className="ds-chips__label">{children}</span>
      {removable && (
        <span
          className="ds-chips__remove"
          role="img"
          aria-label="Remove"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
        >
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden focusable="false">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      )}
    </button>
  );
});
