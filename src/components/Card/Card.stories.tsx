/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content. Matches Figma card layouts with image, horizontal, compact, and default variants." } },
  },
  args: { children: "Card content" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "image", "horizontal", "compact"] },
    clickable: { control: "boolean" },
    image: { control: "text" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card style={{ width: 320 }}>
      <div style={{ fontWeight: 590, fontSize: 16 }}>Cozy apartment in downtown</div>
      <div style={{ color: "#717171", fontSize: 14 }}>Entire home · 2 beds · 1 bath</div>
      <div style={{ fontWeight: 510, fontSize: 14 }}>$120 / night</div>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const ImageCard: Story = {
  name: "With Image",
  render: () => (
    <Card variant="image" image="https://picsum.photos/seed/listing1/640/400" imageAlt="Cozy cabin" clickable style={{ width: 320 }}>
      <div style={{ fontWeight: 590, fontSize: 16 }}>Mountain cabin retreat</div>
      <div style={{ color: "#717171", fontSize: 14 }}>Cabin · 3 beds · 2 baths</div>
      <div style={{ fontWeight: 510, fontSize: 14 }}>$185 / night</div>
      <div style={{ fontSize: 13, color: "#717171" }}>★ 4.92 · Superhost</div>
    </Card>
  ),
};

export const HorizontalCard: Story = {
  name: "Horizontal",
  render: () => (
    <Card variant="horizontal" image="https://picsum.photos/seed/listing2/640/400" imageAlt="Beach house" clickable style={{ width: 480 }}>
      <div style={{ fontWeight: 590, fontSize: 16 }}>Beachfront bungalow</div>
      <div style={{ color: "#717171", fontSize: 14 }}>Entire home · 1 bed · 1 bath</div>
      <div style={{ fontWeight: 510, fontSize: 14 }}>$95 / night</div>
      <div style={{ fontSize: 13, color: "#717171" }}>★ 4.78</div>
    </Card>
  ),
};

export const CompactCard: Story = {
  name: "Compact",
  render: () => (
    <Card variant="compact" style={{ width: 280 }}>
      <div style={{ fontWeight: 590, fontSize: 14 }}>Studio loft</div>
      <div style={{ color: "#717171", fontSize: 13 }}>1 bed · $75 / night</div>
    </Card>
  ),
};

export const ClickableCard: Story = {
  name: "Clickable",
  render: () => (
    <Card variant="image" image="https://picsum.photos/seed/listing3/640/400" imageAlt="Lake house" clickable style={{ width: 320 }}>
      <div style={{ fontWeight: 590, fontSize: 16 }}>Lakeside cottage</div>
      <div style={{ color: "#717171", fontSize: 14 }}>Entire home · 4 beds · 2 baths</div>
      <div style={{ fontWeight: 510, fontSize: 14 }}>$210 / night</div>
    </Card>
  ),
};

/** All variants side by side for Figma comparison */
export const Matrix: Story = {
  parameters: { controls: { disable: true }, layout: "padded" },
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Default</p>
        <Card style={{ width: 280 }}>
          <div style={{ fontWeight: 590, fontSize: 14 }}>Default card</div>
          <div style={{ color: "#717171", fontSize: 13 }}>Content area</div>
        </Card>
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Image</p>
        <Card variant="image" image="https://picsum.photos/seed/m1/640/400" imageAlt="Demo" style={{ width: 280 }}>
          <div style={{ fontWeight: 590, fontSize: 14 }}>Image card</div>
          <div style={{ color: "#717171", fontSize: 13 }}>With image header</div>
        </Card>
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Compact</p>
        <Card variant="compact" style={{ width: 280 }}>
          <div style={{ fontWeight: 590, fontSize: 14 }}>Compact card</div>
          <div style={{ color: "#717171", fontSize: 13 }}>Tighter spacing</div>
        </Card>
      </div>
    </div>
  ),
};
