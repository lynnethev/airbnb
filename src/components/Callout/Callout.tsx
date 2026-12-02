import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "info" | "success" | "warning" | "error";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Variant — determines icon and color */
  variant?: CalloutVariant;
  /** Title text shown bold at the top */
  title?: string;
  /** Whether to show the icon */
  hideIcon?: boolean;
  children?: ReactNode;
}

/**
 * A callout draws attention to important information.
 *
 * Each variant carries a different meaning:
 * - info: neutral information
 * - success: a positive outcome
 * - warning: something to be careful about
 * - error: something that went wrong
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "info", title, hideIcon = false, className, children, ...rest },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className].filter(Boolean).join(" ");

  const icons: Record<CalloutVariant, ReactNode> = {
    info: (
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 9v5M10 6.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    success: (
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6.5 10.5l2.5 2.5 5-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    warning: (
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
        <path d="M10 2.5l8 14H2l8-14z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 8.5v3M10 13.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    error: (
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden focusable="false">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  };

  return (
    <div ref={ref} className={classes} role="alert" data-testid="ds-callout" {...rest}>
      {!hideIcon && (
        <span className="ds-callout__icon" aria-hidden>
          {icons[variant]}
        </span>
      )}
      <div className="ds-callout__content">
        {title && <div className="ds-callout__title">{title}</div>}
        <div className="ds-callout__body">{children}</div>
      </div>
    </div>
  );
});
