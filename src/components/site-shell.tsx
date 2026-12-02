import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { bhiyaContact } from "@/lib/bhiya-info";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/yard-care", label: "Yard care" },
  { to: "/cleaning", label: "Cleaning" },
  { to: "/contact", label: "Contact" },
] as const;

type SitePath = (typeof navigation)[number]["to"];

export function SiteShell({
  children,
  activePath,
}: {
  children: ReactNode;
  activePath: SitePath;
}) {
  return (
    <div className="site-frame">
      <header className="site-header">
        <div className="site-header__top">
          <Link to="/" className="wordmark" aria-label="Bhiya Maintenance Services home">
            <span className="wordmark__name">BHIYA</span>
            <span className="wordmark__detail">Maintenance Services (Pty) Ltd</span>
          </Link>
          <Button asChild size="sm" className="header-cta">
            <Link to="/contact">Request a quote</Link>
          </Button>
        </div>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="site-nav__link"
              aria-current={activePath === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="site-footer__main">
          <div>
            <p className="site-footer__brand">BHIYA</p>
            <p className="site-footer__tagline">We fix it all.</p>
            <p className="site-footer__area">{bhiyaContact.serviceArea}</p>
          </div>
          <div className="site-footer__contact">
            <a href={bhiyaContact.whatsappHref}>WhatsApp {bhiyaContact.whatsappLabel}</a>
            <a href={bhiyaContact.phoneHref}>Call {bhiyaContact.phoneLabel}</a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Bhiya Maintenance Services</span>
          <Link to="/contact">Get an upfront quote</Link>
        </div>
      </footer>
    </div>
  );
}