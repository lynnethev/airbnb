import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "info",
    title: "Information",
    children: "This is an informational callout message.",
    hideIcon: false,
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["info", "success", "warning", "error"] },
    title: { control: "text" },
    hideIcon: { control: "boolean" },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: { variant: "info", title: "Info", children: "This is an informational message." },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};

export const Success: Story = {
  args: { variant: "success", title: "Success", children: "Your changes have been saved successfully." },
};

export const Warning: Story = {
  args: { variant: "warning", title: "Warning", children: "Please review before proceeding." },
};

export const Error: Story = {
  args: { variant: "error", title: "Error", children: "Something went wrong. Please try again." },
};

export const WithoutIcon: Story = {
  args: { variant: "info", title: "Note", children: "A callout without an icon.", hideIcon: true },
};

export const WithoutTitle: Story = {
  args: { variant: "info", children: "A callout with just body text and no title." },
};

/** All variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 400 }}>
      <Callout variant="info" title="Info">This is an informational message.</Callout>
      <Callout variant="success" title="Success">Your changes have been saved.</Callout>
      <Callout variant="warning" title="Warning">Please review before proceeding.</Callout>
      <Callout variant="error" title="Error">Something went wrong.</Callout>
    </div>
  ),
};
