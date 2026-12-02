import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "image" | "horizontal" | "compact";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Variant — card layout type */
  variant?: CardVariant;
  /** Image URL for image cards */
  image?: string;
  /** Image alt text */
  imageAlt?: string;
  /** Whether the card is clickable */
  clickable?: boolean;
  children?: ReactNode;
}

/**
 * A surface that groups related content.
 *
 * Variants:
 * - default: basic card with padding
 * - image: card with a top image
 * - horizontal: card with image on the left, content on the right
 * - compact: reduced padding card
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "default", image, imageAlt = "", clickable = false, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    clickable && "ds-card--clickable",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" tabIndex={clickable ? 0 : undefined} {...rest}>
      {(variant === "image" || variant === "horizontal") && image && (
        <div className="ds-card__image-wrapper">
          <img src={image} alt={imageAlt} className="ds-card__image" />
        </div>
      )}
      <div className="ds-card__body">
        {children}
      </div>
    </div>
  );
});
