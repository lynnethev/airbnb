import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Chips } from "./Chips";

const meta = {
  title: "Components/Chips",
  component: Chips,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "default",
    size: "md",
    selected: false,
    children: "Chip",
    removable: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "map"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    selected: { control: "boolean" },
    removable: { control: "boolean" },
  },
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "default", children: "Default Chip" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chips")).toBeInTheDocument();
  },
};

export const Selected: Story = {
  args: { selected: true, children: "Selected" },
};

export const Small: Story = {
  args: { size: "sm", children: "Small Chip" },
};

export const MapChip: Story = {
  args: { variant: "map", children: "$150" },
};

export const MapChipSelected: Story = {
  args: { variant: "map", selected: true, children: "$150" },
};

export const Removable: Story = {
  args: { removable: true, children: "Removable" },
};

export const WithIcon: Story = {
  args: {
    children: "Pool",
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
        <path d="M2 10c2-2 4 0 6-2s4 0 6-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M2 13c2-2 4 0 6-2s4 0 6-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
};

/** All variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Chips>Default</Chips>
        <Chips selected>Selected</Chips>
        <Chips size="sm">Small</Chips>
        <Chips disabled>Disabled</Chips>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Chips variant="map">$100</Chips>
        <Chips variant="map" selected>$150</Chips>
        <Chips variant="map">$200+</Chips>
      </div>
    </div>
  ),
};
