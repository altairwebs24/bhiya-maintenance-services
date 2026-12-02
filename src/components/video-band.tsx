import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

type VideoBandProps = {
  source: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  headingLevel?: "h1" | "h2";
  variant?: "hero" | "feature";
};

export function VideoBand({
  source,
  eyebrow,
  title,
  accent,
  description,
  headingLevel = "h2",
  variant = "feature",
}: VideoBandProps) {
  const Heading = headingLevel;

  return (
    <section className={`video-band video-band--${variant}`}>
      <video
        className="video-band__video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={source} type="video/mp4" />
      </video>
      <div className="video-band__wash" aria-hidden="true" />
      <div className="video-band__content">
        <p className="eyebrow">{eyebrow}</p>
        <Heading className="video-band__title">
          {title} <span className="script-accent">{accent}</span>
        </Heading>
        <p className="video-band__description">{description}</p>
        <Button asChild size="lg" className="site-button">
          <Link to="/contact">Talk to Bhiya</Link>
        </Button>
      </div>
    </section>
  );
}