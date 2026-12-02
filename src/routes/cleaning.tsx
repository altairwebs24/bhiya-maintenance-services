import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import { bhiyaPrices } from "@/lib/bhiya-info";

export const Route = createFileRoute("/cleaning")({
  head: () => ({
    meta: [
      { title: "Move-in & Move-out Cleaning | Bhiya" },
      {
        name: "description",
        content:
          "Deep move-in and move-out cleaning for kitchens, bathrooms, bedrooms, living areas, cupboards, floors and appliances.",
      },
      { property: "og:title", content: "Move-in & Move-out Cleaning | Bhiya" },
      {
        property: "og:description",
        content:
          "Arrange move-in or move-out cleaning with Bhiya Maintenance Services in Mbombela and White River.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CleaningPage,
});

function CleaningPage() {
  return (
    <SiteShell activePath="/cleaning">
      <section className="page-wrap">
        <div className="page-intro">
          <p className="eyebrow">Move-in / move-out cleaning</p>
          <h1 className="page-title">
            A clean space for your <span className="script-accent">next chapter.</span>
          </h1>
          <p className="page-lede">
            Let Bhiya take care of the cleaning so you can focus on what matters.
          </p>
        </div>

        <div className="detail-layout">
          <div className="detail-block">
            <h2>What’s included</h2>
            <ul>
              <li>Deep cleaning of kitchens, bathrooms, bedrooms and living areas</li>
              <li>Dusting and surface cleaning</li>
              <li>Floor mopping and vacuuming</li>
              <li>Inside cupboards and drawers</li>
              <li>Interior windows and doors</li>
              <li>Fridge and oven cleaning</li>
              <li>Move-in preparation or move-out cleaning</li>
            </ul>
            <div className="detail-block detail-block--nested">
              <h3>Optional extra</h3>
              <p>Wardrobe organisation: R{bhiyaPrices.wardrobeOrganisation}.</p>
              <p>Eco-friendly products are available on request.</p>
            </div>
          </div>

          <aside className="detail-block">
            <h2>Pricing & payment</h2>
            <div className="price-list">
              <div className="price-row">
                <span>Move-in / move-out clean</span>
                <strong>From R{bhiyaPrices.moveCleaningFrom.toLocaleString("en-ZA")}</strong>
              </div>
              <div className="price-row">
                <span>Wardrobe organisation</span>
                <strong>R{bhiyaPrices.wardrobeOrganisation}</strong>
              </div>
            </div>
            <p className="body-copy">
              The cleaning guide lists a 50% deposit to start and the remaining 50% after the
              job is done. A quote is confirmed before work begins.
            </p>
            <Button asChild size="lg" className="site-button">
              <Link to="/contact">Ask about a clean</Link>
            </Button>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}