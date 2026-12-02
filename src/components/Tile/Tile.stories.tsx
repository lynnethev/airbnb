/* @ds-generated 1ca81258cb91ba3a — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tile (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Tile } from "./Tile";

const meta = {
  title: "Components/Tile",
  component: Tile,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "Tile — a surface that holds content. Includes base, clickable, selectable, expandable, property type, and sleep area variants." } },
  },
  args: { children: "16 semantic tokens", details: "Role tokens that point to primitives. Components reference only this tier.", variant: "base", disabled: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["base", "clickable", "selectable", "expandable", "property", "sleepArea"] },
    disabled: { control: "boolean" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: { variant: "base" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Clickable: Story = {
  args: { variant: "clickable", children: "Click me" },
};

export const Selectable: Story = {
  args: { variant: "selectable", children: "Select me" },
};

export const Expandable: Story = {
  args: { variant: "expandable" },
};

export const PropertyType: Story = {
  name: "Property Type",
  args: {
    variant: "property",
    title: "House",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V10.5z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
};

export const SleepArea: Story = {
  name: "Sleep Area",
  args: {
    variant: "sleepArea",
    title: "Bedroom 1",
    subtitle: "1 queen bed",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 18V7a2 2 0 012-2h14a2 2 0 012 2v11" />
        <path d="M3 14h18v4H3z" />
        <path d="M7 14V10a2 2 0 012-2h6a2 2 0 012 2v4" />
      </svg>
    ),
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Selected: Story = { args: { variant: "selectable", defaultSelected: true, children: "Selected tile" } };

/** All variants side by side for Figma comparison */
export const AllVariants: Story = {
  parameters: { controls: { disable: true }, layout: "padded" },
  render: () => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
      <Tile variant="base">Base tile</Tile>
      <Tile variant="clickable">Clickable</Tile>
      <Tile variant="selectable">Selectable</Tile>
      <Tile variant="expandable" details="Expanded content goes here.">Expandable</Tile>
      <Tile
        variant="property"
        title="Apartment"
        icon={
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="4" y="2" width="16" height="20" rx="1" />
            <path d="M9 22v-4h6v4" />
            <path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
          </svg>
        }
      />
      <Tile
        variant="sleepArea"
        title="Bedroom 1"
        subtitle="1 queen bed"
        icon={
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 18V7a2 2 0 012-2h14a2 2 0 012 2v11" />
            <path d="M3 14h18v4H3z" />
            <path d="M7 14V10a2 2 0 012-2h6a2 2 0 012 2v4" />
          </svg>
        }
      />
    </div>
  ),
};

/* Figma 의 State variant(hover, active, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작과 어긋나지 않도록 story 로 고정하지 않는다. */
