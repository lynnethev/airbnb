import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const sampleItems = [
  { id: "home", label: "Home", href: "#" },
  { id: "stays", label: "Stays", href: "#" },
  { id: "experiences", label: "Experiences", href: "#" },
  { id: "aircover", label: "Aircover", href: "#" },
];

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "listings", label: "Listings", icon: <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { id: "bookings", label: "Bookings", icon: <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 1v4M11 1v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { id: "settings", label: "Settings", icon: <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    variant: "navbar",
    items: sampleItems,
    brand: "staybnb",
    activeId: "home",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["navbar", "menu"] },
    activeId: { control: "text" },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Navbar: Story = {
  args: { variant: "navbar" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};

export const NavbarWithActions: Story = {
  args: {
    variant: "navbar",
    actions: (
      <div style={{ display: "flex", gap: 8 }}>
        <button style={{ padding: "8px 16px", border: "1px solid #DDDDDD", borderRadius: "20px", background: "white", cursor: "pointer" }}>Sign up</button>
        <button style={{ padding: "8px 16px", border: "1px solid #DDDDDD", borderRadius: "20px", background: "white", cursor: "pointer" }}>Log in</button>
      </div>
    ),
  },
};

export const SideMenu: Story = {
  args: {
    variant: "menu",
    items: menuItems,
    activeId: "dashboard",
  },
  parameters: {
    layout: "fullscreen",
  },
  decorators: [(Story) => (
    <div style={{ display: "flex", minHeight: "400px" }}>
      <Story />
      <div style={{ flex: 1, padding: 24, background: "#F7F7F7" }}>
        <h2>Main content area</h2>
      </div>
    </div>
  )],
};

export const WithActiveItem: Story = {
  args: {
    variant: "navbar",
    activeId: "experiences",
  },
};

/** All variants side by side */
export const Matrix: Story = {
  parameters: { controls: { disable: true }, layout: "fullscreen" },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <Navigation variant="navbar" items={sampleItems} brand="staybnb" activeId="home" />
      <div style={{ display: "flex", minHeight: 300 }}>
        <Navigation variant="menu" items={menuItems} brand="Host" activeId="dashboard" />
        <div style={{ flex: 1, padding: 24, background: "#F7F7F7" }}>
          <p>Content area</p>
        </div>
      </div>
    </div>
  ),
};
