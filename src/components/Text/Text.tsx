import { forwardRef } from "react";
import type { ReactNode, Ref } from "react";
import "./Text.css";

export type TextAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TextVariant = "micro" | "body-xs" | "body-sm" | "body" | "body-md" | "body-lg" | "header" | "title";
export type TextTone = "default" | "secondary";
export type TextWeight = "regular" | "medium" | "semibold";

export interface TextProps {
  /** The text to show. Give headings meaningful text. */
  children: ReactNode;
  /** Meaning in the document (which HTML tag is used, such as a paragraph or a heading). Independent of the visual preset. */
  as?: TextAs;
  /** An approved combination of typography tokens. */
  variant?: TextVariant;
  /** Semantic color of the text. */
  tone?: TextTone;
  /** Font weight override. */
  weight?: TextWeight;
  /** Whether to underline the text. */
  underlined?: boolean;
  id?: string;
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
}

/** Single source for static text and native headings. Airbnb typography system. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { children, as = "span", variant = "body", tone = "default", weight, underlined = false, id, lang, dir },
  ref,
) {
  const Tag = as;
  const weightClass = weight ? `ds-text--${weight}` : "";
  const underlinedClass = underlined ? "ds-text--underlined" : "";
  
  return (
    <Tag ref={ref as Ref<HTMLParagraphElement>} id={id} lang={lang} dir={dir}
      className={`ds-text ds-text--${variant} ds-text--${tone} ${weightClass} ${underlinedClass}`.trim()}
      data-testid="ds-text">
      {children}
    </Tag>
  );
});
