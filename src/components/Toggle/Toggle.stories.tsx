/* @ds-generated aad3dce564c2c88b — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Toggle (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Toggle } from "./Toggle";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: { description: { component: "On/off switch. Matches Figma toggle with labels, sizes, and checked/unchecked states." } },
  },
  args: { label: "AI descriptions", size: "md", onClick: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    checked: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "Instant Book" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-toggle"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Sm: Story = {
  args: { size: "sm", label: "Compact toggle" },
};

export const Md: Story = {
  args: { size: "md", label: "Medium toggle" },
};

export const Checked: Story = {
  args: { defaultChecked: true, label: "Notifications on" },
};

export const Disabled: Story = {
  args: { disabled: true, label: "Unavailable setting" },
};

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true, label: "Locked on" },
};

export const NoLabel: Story = {
  args: { "aria-label": "Toggle dark mode" },
};

/** All states side by side for Figma comparison */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Toggle label="Off (sm)" size="sm" />
      <Toggle label="On (sm)" size="sm" defaultChecked />
      <Toggle label="Off (md)" size="md" />
      <Toggle label="On (md)" size="md" defaultChecked />
      <Toggle label="Disabled off" disabled />
      <Toggle label="Disabled on" disabled defaultChecked />
    </div>
  ),
};

/* Figma 의 State variant(hover, focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
