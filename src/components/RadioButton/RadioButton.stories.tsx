/* @ds-generated 6051faf7272ce1d3 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: RadioButton (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { RadioButton } from "./RadioButton";

const meta = {
  title: "Components/RadioButton",
  component: RadioButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "A radio button for choosing one option from a set. Matches Figma radio button styles with horizontal and vertical orientations." } },
  },
  args: { label: "Stack to generate", items: [{"value":"css","label":"Plain CSS"},{"value":"css-modules","label":"CSS Modules"},{"value":"tailwind","label":"Tailwind"},{"value":"shadcn","label":"shadcn/ui"}], defaultSelected: "css", orientation: "horizontal" },
  argTypes: {
    label: { control: "text" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: "horizontal" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-radiobutton")).toBeInTheDocument();
  },
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

export const SingleRadio: Story = {
  name: "Single",
  args: { label: "Accept terms", items: undefined },
};

export const DisabledGroup: Story = {
  args: { disabled: true, orientation: "vertical" },
};

export const WithDisabledOption: Story = {
  args: {
    orientation: "vertical",
    items: [
      { value: "css", label: "Plain CSS" },
      { value: "css-modules", label: "CSS Modules", disabled: true },
      { value: "tailwind", label: "Tailwind" },
      { value: "shadcn", label: "shadcn/ui" },
    ],
  },
};

/** All states side by side for Figma comparison */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Horizontal</p>
        <RadioButton
          label="Choose framework"
          orientation="horizontal"
          items={[
            { value: "react", label: "React" },
            { value: "vue", label: "Vue" },
            { value: "svelte", label: "Svelte" },
          ]}
          defaultSelected="react"
        />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 8 }}>Vertical</p>
        <RadioButton
          label="Choose framework"
          orientation="vertical"
          items={[
            { value: "react", label: "React" },
            { value: "vue", label: "Vue" },
            { value: "svelte", label: "Svelte" },
          ]}
          defaultSelected="react"
        />
      </div>
    </div>
  ),
};

/* Figma 의 State variant(hover, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
