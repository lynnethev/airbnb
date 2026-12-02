import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "../Button";
import { Text } from "./Text";
import type { TextAs, TextVariant, TextTone, TextWeight } from "./Text";

const tags: TextAs[] = ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6"];
const variants: TextVariant[] = ["micro", "body-xs", "body-sm", "body", "body-md", "body-lg", "header", "title"];
const tones: TextTone[] = ["default", "secondary"];
const weights: TextWeight[] = ["regular", "medium", "semibold"];
const rootRef = createRef<HTMLElement>();
const keyboardClick = fn();

const meta = {
  title: "Foundation/Typography",
  component: Text,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { children: "Starter text" },
  argTypes: {
    as: { control: "select", options: tags },
    variant: { control: "select", options: variants },
    tone: { control: "inline-radio", options: tones },
    weight: { control: "inline-radio", options: weights },
    underlined: { control: "boolean" },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Reads the tokens with a separate probe and compares them with the real component's CSS. */
async function checkTypography(element: HTMLElement, variant: TextVariant, tone: TextTone) {
  const doc = element.ownerDocument;
  const probe = doc.createElement("span");
  const size = {
    micro: "--text-micro",
    "body-xs": "--text-body-xs",
    "body-sm": "--text-body-sm",
    body: "--text-body",
    "body-md": "--text-body-md",
    "body-lg": "--text-body-lg",
    header: "--text-header",
    title: "--text-title",
  }[variant];
  const weight = variant === "micro" || variant === "header" || variant === "title" ? "semibold" : "regular";
  probe.style.fontFamily = "var(--font-sans)";
  probe.style.fontSize = `var(${size})`;
  probe.style.fontWeight = `var(--font-weight-${weight})`;
  probe.style.lineHeight = variant === "micro" ? "var(--leading-micro)" : variant === "body-lg" ? "var(--leading-relaxed)" : "var(--leading-normal)";
  probe.style.color = `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    const actual = doc.defaultView!.getComputedStyle(element);
    const expected = doc.defaultView!.getComputedStyle(probe);
    await expect(doc.defaultView!.getComputedStyle(doc.body).backgroundColor).toBe(expected.backgroundColor);
    for (const property of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "color"] as const) {
      await expect(actual[property]).toBe(expected[property]);
    }
    await expect(parseFloat(actual.marginTop)).toBe(0);
    await expect(parseFloat(actual.marginBottom)).toBe(0);
    await expect(element).not.toHaveAttribute("tabindex");
  } finally { probe.remove(); }
}

export const Default: Story = {
  render: (args) => <Text {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByTestId("ds-text");
    await expect(element.tagName.toLowerCase()).toBe(args.as ?? "span");
    await expect(element).toHaveTextContent(String(args.children));
    await expect(rootRef.current).toBe(element);
    await checkTypography(element, args.variant ?? "body", args.tone ?? "default");
  },
};

export const Micro: Story = {
  args: { variant: "micro", children: "Micro text (10pt Semibold)" },
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("ds-text");
    await checkTypography(element, "micro", "default");
  },
};

export const BodySizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      <Text variant="body-xs">Body XS (12px)</Text>
      <Text variant="body-sm">Body SM (13px)</Text>
      <Text variant="body">Body (14px) - Default</Text>
      <Text variant="body-md">Body MD (16px)</Text>
      <Text variant="body-lg">Body LG (18px)</Text>
    </div>
  ),
};

export const Headers: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      <Text as="h1" variant="header">Header (22px Semibold)</Text>
      <Text as="h2" variant="title">Title (22px Semibold)</Text>
    </div>
  ),
};

export const Weights: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      <Text weight="regular">Regular weight (400)</Text>
      <Text weight="medium">Medium weight (510)</Text>
      <Text weight="semibold">Semibold weight (590)</Text>
    </div>
  ),
};

export const Underlined: Story = {
  args: { underlined: true, children: "This text is underlined" },
};

export const SecondaryTone: Story = {
  args: { tone: "secondary", children: "Secondary text color" },
};

/** Full matrix: 8 variants × 2 tones */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 2)" }}>
      {variants.flatMap((variant) => tones.map((tone) => (
        <Text key={`${variant}-${tone}`} variant={variant} tone={tone}>
          {variant} / {tone}
        </Text>
      )))}
    </div>
  ),
};

/** Checks that static Text does not get in the way when Tab moves between buttons. */
export const KeyboardFlow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <Button onClick={keyboardClick}>Previous action</Button>
      <Text>Static text</Text>
      <Button onClick={keyboardClick}>Next action</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [before, after] = canvas.getAllByRole("button");
    keyboardClick.mockClear();
    await userEvent.click(before!);
    await userEvent.click(after!);
    await expect(keyboardClick).toHaveBeenCalledTimes(2);
    before!.focus();
    await userEvent.tab();
    await expect(after).toHaveFocus();
    await expect(canvas.getByTestId("ds-text")).not.toHaveAttribute("tabindex");
    await userEvent.tab({ shift: true });
    await expect(before).toHaveFocus();
  },
};
