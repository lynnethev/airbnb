/* @ds-generated a3b9136399559781 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: TextInput (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TextInput } from "./TextInput";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "Single-line text input. Matches Figma input states: Default, Hover, Focus, Filled, Disabled, and Invalid." } },
  },
  args: { label: "Token name", placeholder: "e.g. color-primary", helperText: "Use kebab-case", size: "md", invalid: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: "Enter a value" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const Sm: Story = {
  args: { size: "sm" },
};

export const Md: Story = {
  args: { size: "md" },
};

export const Lg: Story = {
  args: { size: "lg" },
};

export const Filled: Story = {
  args: { defaultValue: "color-primary-02", label: "Token name" },
};

export const Invalid: Story = {
  args: { invalid: true, helperText: "Token name is required", defaultValue: "" },
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: "Cannot edit" },
};

export const WithHelperText: Story = {
  args: { helperText: "Must be lowercase with hyphens" },
};

/** All states side by side for Figma comparison */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 320 }}>
      <TextInput label="Default" placeholder="Type something…" />
      <TextInput label="Filled" defaultValue="color-primary-02" />
      <TextInput label="Invalid" invalid helperText="This field is required" />
      <TextInput label="Disabled" disabled placeholder="Cannot edit" />
    </div>
  ),
};

/** Every Figma variant side by side, to compare with Figma — Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["sm","md","lg"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <TextInput {...args} size={size} />
        </div>
      ))}
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, invalid, readOnly)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
