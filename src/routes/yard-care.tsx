import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import { bhiyaPrices } from "@/lib/bhiya-info";

export const Route = createFileRoute("/yard-care")({
  head: () => ({
    meta: [
      { title: "Garden & Yard Care | Bhiya Maintenance Services" },
      {
        name: "description",
        content:
          "Grass cutting, garden clean-ups, bush trimming, tree cutting and painting in Mbombela, White River and nearby areas.",
      },
      { property: "og:title", content: "Garden & Yard Care | Bhiya Maintenance Services" },
      {
        property: "og:description",
        content:
          "Book grass cutting, garden clean-ups, bush trimming and painting with Bhiya Maintenance Services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: YardCarePage,
});

function YardCarePage() {
  return (
    <SiteShell activePath="/yard-care">
      <section className="page-wrap">
        <div className="page-intro">
          <p className="eyebrow">Outdoor care</p>
          <h1 className="page-title">
            Bring the yard back to <span className="script-accent">its best.</span>
          </h1>
          <p className="page-lede">
            From regular grass cutting to a full garden clean-up, Bhiya helps keep outdoor
            spaces tidy and cared for.
          </p>
        </div>

        <div className="detail-layout">
          <div className="detail-block">
            <h2>Yard services</h2>
            <ul>
              <li>Grass cutting</li>
              <li>Garden clean-up and bush trimming</li>
              <li>Tree cutting — ask for a quote</li>
              <li>Painting for houses, roofs and gates</li>
            </ul>
            <p className="body-copy">
              You approve the price first. Get in touch to describe the job and arrange a
              quote.
            </p>
          </div>

          <aside className="detail-block">
            <h2>Prices shown in the service guide</h2>
            <div className="price-list">
              <div className="price-row">
                <span>Grass cutting</span>
                <strong>From R{bhiyaPrices.grassCuttingPerYard} / yard</strong>
              </div>
              <div className="price-row">
                <span>Garden clean-up</span>
                <strong>R{bhiyaPrices.gardenCleanupFullJob} full job</strong>
              </div>
              <div className="price-row">
                <span>Tree cutting</span>
                <strong>Ask for a quote</strong>
              </div>
            </div>
            <p className="body-copy">
              Final pricing is confirmed with you before the work starts.
            </p>
          </aside>
        </div>
      </section>

      <section className="quote-strip">
        <div className="quote-strip__copy">
          <h2>Ready to get the yard sorted?</h2>
          <p>Serving Mbombela, White River and surrounding areas.</p>
        </div>
        <Button asChild size="lg" className="site-button">
          <Link to="/contact">Ask Bhiya</Link>
        </Button>
      </section>
    </SiteShell>
  );
}