import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import { bhiyaPrices } from "@/lib/bhiya-info";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Property Maintenance Services | Bhiya" },
      {
        name: "description",
        content:
          "Explore Bhiya's garden care, painting, cleaning, drain unblocking and bakkie transport services in Mbombela and White River.",
      },
      { property: "og:title", content: "Property Maintenance Services | Bhiya" },
      {
        property: "og:description",
        content:
          "Garden care, painting, cleaning, drain unblocking and transport from Bhiya Maintenance Services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteShell activePath="/services">
      <section className="page-wrap">
        <div className="page-intro">
          <p className="eyebrow">Bhiya Maintenance Services</p>
          <h1 className="page-title">
            The jobs that keep a place <span className="script-accent">working well.</span>
          </h1>
          <p className="page-lede">
            Tell us what needs doing. We’ll provide an upfront quote for your approval before
            the work begins.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-tile">
            <h2>Yard & garden care</h2>
            <p>Grass cutting, garden clean-ups, bush trimming and tree cutting.</p>
            <Link to="/yard-care">Yard care details</Link>
          </article>
          <article className="service-tile">
            <h2>Painting</h2>
            <p>Painting for houses, roofs and gates.</p>
            <Link to="/contact">Ask for a painting quote</Link>
          </article>
          <article className="service-tile">
            <h2>Drain unblocking</h2>
            <p>Practical plumbing help when a drain needs attention.</p>
            <Link to="/contact">From R{bhiyaPrices.drainUnblockingFrom} · contact us</Link>
          </article>
          <article className="service-tile">
            <h2>Move-in / move-out cleaning</h2>
            <p>Deep cleaning, floors, cupboards, windows and appliance cleaning.</p>
            <Link to="/cleaning">Cleaning details</Link>
          </article>
          <article className="service-tile">
            <h2>Bakkie hire & transport</h2>
            <p>Furniture removals, building materials, garden waste and rubble.</p>
            <p className="service-tile__extra">Deliveries, pick-ups and general transport.</p>
          </article>
          <article className="service-tile">
            <h2>Wardrobe organisation</h2>
            <p>Wardrobe organisation is available for R{bhiyaPrices.wardrobeOrganisation}.</p>
            <Link to="/cleaning">Pair it with a cleaning enquiry</Link>
          </article>
        </div>
      </section>

      <section className="quote-strip">
        <div className="quote-strip__copy">
          <h2>Know the price before we start.</h2>
          <p>No surprise charges. You approve the quote first.</p>
        </div>
        <Button asChild size="lg" className="site-button">
          <Link to="/contact">Get a quote</Link>
        </Button>
      </section>
    </SiteShell>
  );
}