import { createFileRoute } from "@tanstack/react-router";

import { SiteShell } from "@/components/site-shell";
import { bhiyaContact } from "@/lib/bhiya-info";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Bhiya Maintenance Services | Mbombela" },
      {
        name: "description",
        content:
          "Call or WhatsApp Bhiya Maintenance Services for an upfront quote in Mbombela, White River and surrounding areas.",
      },
      { property: "og:title", content: "Contact Bhiya Maintenance Services | Mbombela" },
      {
        property: "og:description",
        content:
          "Contact Bhiya for maintenance, yard care, cleaning, painting and transport quotes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteShell activePath="/contact">
      <section className="page-wrap">
        <div className="page-intro">
          <p className="eyebrow">Let’s talk about the job</p>
          <h1 className="page-title">
            Get a quote, <span className="script-accent">no pressure.</span>
          </h1>
          <p className="page-lede">
            Tell Bhiya what needs doing. You’ll receive an upfront quote and approve the price
            before work begins.
          </p>
        </div>

        <div className="contact-grid">
          <section className="contact-block">
            <h2>WhatsApp</h2>
            <a href={bhiyaContact.whatsappHref}>{bhiyaContact.whatsappLabel}</a>
          </section>
          <section className="contact-block">
            <h2>Call</h2>
            <a href={bhiyaContact.phoneHref}>{bhiyaContact.phoneLabel}</a>
          </section>
          <section className="contact-block">
            <h2>Service area</h2>
            <p>{bhiyaContact.serviceArea}</p>
          </section>
        </div>

        <section className="detail-block contact-note">
          <h2>What happens next?</h2>
          <p>
            Share a few details about the work you need. Bhiya will discuss the job, provide a
            quote and wait for your approval before starting.
          </p>
        </section>
      </section>
    </SiteShell>
  );
}