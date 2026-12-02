import { Navigation } from "@/components/Navigation";
import { Text } from "@/components/Text";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import "./StayDetailsPage.css";

export default function StayDetailsPage() {
  const handleReserve = () => {
    alert("Thanks! This is a demo — no booking was made.");
  };

  return (
    <div className="page">
      <Navigation
        variant="navbar"
        brand={<a href="/" className="brand-link">Weekend Stays</a>}
        items={[
          { id: "home", label: "Home", href: "/" },
          { id: "about", label: "About", href: "/about" },
        ]}
        activeId="home"
      />

      <main className="stay-detail__main">
        <div className="stay-detail__image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&h=600&fit=crop"
            alt="A quiet stay in Gangneung"
            className="stay-detail__image"
          />
        </div>

        <div className="stay-detail__content">
          <div className="stay-detail__info">
            <Text as="h1" variant="title" weight="semibold">
              Gangneung, Korea
            </Text>
            <Text as="p" variant="body-lg" tone="secondary">
              A cozy weekend retreat near the ocean. Relax in a quiet neighborhood
              just two hours from the city.
            </Text>
            <div className="stay-detail__meta">
              <Text as="span" variant="body-md" weight="semibold">
                $89 night
              </Text>
              <Text as="span" variant="body-md">
                ★ 4.92 · 28 reviews
              </Text>
            </div>
          </div>

          <div className="stay-detail__action">
            <Button variant="primary" size="l" onClick={handleReserve}>
              Reserve
            </Button>
          </div>
        </div>
      </main>

      <footer className="page__footer">
        <Text as="p" variant="body-sm" tone="secondary">
          © 2026 Weekend Stays
        </Text>
      </footer>
    </div>
  );
}
