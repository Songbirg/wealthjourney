import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { CONTACT, PRACTICE_AREAS } from "@/lib/site";

export function SiteFooter() {

  return (
    <footer className="bg-ink-deep text-paper/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="text-paper">
            <div className="text-3xl font-bold tracking-tight">WJS</div>
            <div className="text-xs tracking-widest uppercase text-brass-light mt-1">Wealth Journey Solutions</div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Independent financial planning and intermediary services.
          </p>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-brass-light">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-brass-light">
                Services
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brass-light">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brass-light">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Our Services</h3>
          <ul className="space-y-2 text-sm">
            {PRACTICE_AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: area.slug }}
                  className="hover:text-brass-light"
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>{CONTACT.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href={CONTACT.phoneHref} className="hover:text-brass-light">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-brass-light">
                WhatsApp: {CONTACT.whatsapp}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-brass-light">
                {CONTACT.email}
              </a>
            </li>
          </ul>

          <div className="mt-6">
            <h4 className="eyebrow mb-2">Contracted Providers</h4>
            <p className="text-xs leading-relaxed">
              Momentum, Discovery, Liberty, Old Mutual, Capital Legacy, Allan Gray, Santam, 1Life
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-5 text-xs text-paper/50">
          <span>
            Copyright © {new Date().getFullYear()} Wealth Journey Solutions (Pty) Ltd | All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
}
