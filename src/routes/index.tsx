import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import { VideoBand } from "@/components/video-band";
import { bhiyaPrices } from "@/lib/bhiya-info";
import { bhiyaVideos } from "@/lib/bhiya-media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhiya Maintenance Services | Mbombela & White River" },
      {
        name: "description",
        content:
          "Property maintenance, garden care, cleaning and transport in Mbombela, White River and nearby communities.",
      },
      { property: "og:title", content: "Bhiya Maintenance Services | Mbombela & White River" },
      {
        property: "og:description",
        content:
          "Upfront quotes for home maintenance, garden care, cleaning and transport in Mbombela and White River.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteShell activePath="/">
      <VideoBand
        source={bhiyaVideos.yardCare}
        eyebrow="Mbombela · White River · surrounding areas"
        title="Bhiya keeps your place"
        accent="in good hands."
        description="Garden care, painting, cleaning and practical maintenance—with your price agreed before work begins."
        headingLevel="h1"
        variant="hero"
      />

      <section className="page-wrap home-intro">
        <div>
          <p className="eyebrow">A local team for the jobs on your list</p>
          <h2 className="section-heading">One call for home and property care.</h2>
          <p className="body-copy">
            From an overgrown yard to a move-out clean or a bakkie for a delivery, Bhiya
            Maintenance Services helps take care of the work around your place.
          </p>
        </div>
        <div className="home-intro__note">
          <p>“What we quote is what you pay.”</p>
          <span className="body-copy">Upfront quotes. No hidden fees.</span>
        </div>
      </section>

      <section className="service-section" aria-labelledby="home-services-heading">
        <div className="service-section__inner">
          <div className="service-section__intro">
            <p className="eyebrow">What we can help with</p>
            <h2 className="section-heading" id="home-services-heading">
              A practical fix for every corner.
            </h2>
          </div>
          <div className="service-grid">
            <article className="service-tile">
              <h3>Yard care</h3>
              <p>Grass cutting, garden clean-ups, bush trimming and tree cutting.</p>
              <Link to="/yard-care">Grass cutting from R{bhiyaPrices.grassCuttingPerYard} per yard</Link>
            </article>
            <article className="service-tile">
              <h3>Move-in / move-out cleaning</h3>
              <p>Deep cleaning for kitchens, bathrooms, bedrooms and living areas.</p>
              <Link to="/cleaning">Cleaning from R{bhiyaPrices.moveCleaningFrom.toLocaleString("en-ZA")}</Link>
            </article>
            <article className="service-tile">
              <h3>Painting & plumbing</h3>
              <p>House, roof and gate painting, plus drain unblocking.</p>
              <Link to="/services">Drain unblocking from R{bhiyaPrices.drainUnblockingFrom}</Link>
            </article>
            <article className="service-tile">
              <h3>Bakkie hire & transport</h3>
              <p>Pick-ups, deliveries, furniture, building supplies and garden waste.</p>
              <Link to="/services">See transport services</Link>
            </article>
          </div>
        </div>
      </section>

      <VideoBand
        source={bhiyaVideos.painting}
        eyebrow="Painting · homes, roofs and gates"
        title="A fresh coat brings"
        accent="a fresh start."
        description="Tell us what needs attention. We’ll confirm the price with you before the work starts."
        variant="feature"
      />

      <section className="quote-strip">
        <div className="quote-strip__copy">
          <h2>Clear quote. Your approval. Then we get to work.</h2>
          <p>Serving Mbombela, White River and surrounding areas.</p>
        </div>
        <Button asChild size="lg" className="site-button">
          <Link to="/contact">Contact Bhiya</Link>
        </Button>
      </section>
    </SiteShell>
  );
}
