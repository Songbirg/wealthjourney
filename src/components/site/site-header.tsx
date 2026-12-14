import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Phone, Mail, X } from "lucide-react";
import { CONTACT, NAV, PRACTICE_AREAS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper">
      <div className="hidden border-b border-paper/10 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide text-paper/70">
          <span className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-brass" />
            <a className="hover:text-paper" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <span className="mx-2 text-paper/40">|</span>
            <a className="hover:text-paper" href={`mailto:${CONTACT.emailDonald}`}>
              {CONTACT.emailDonald}
            </a>
          </span>
          <span className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-brass" />
            <a className="hover:text-paper" href={CONTACT.phoneHref}>
              {CONTACT.phone}
            </a>
            <span className="mx-2 text-paper/40">/</span>
            <a className="hover:text-paper" href={CONTACT.mobileHref}>
              {CONTACT.mobile}
            </a>
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 md:gap-3" aria-label="Wealth Journey Solutions home">
          <div className="bg-white rounded-full p-1 md:p-1.5 shadow-xl">
            <img 
              src="/wjs-logo.png" 
              alt="WJS Logo" 
              className="h-10 w-10 md:h-14 md:w-14 object-contain"
            />
          </div>
          <div className="text-paper">
            <div className="text-base md:text-2xl font-bold tracking-tight leading-tight">
              <span className="text-paper">WEALTH JOURNEY</span>
              <span className="text-paper/60 font-light hidden sm:inline"> SOLUTIONS</span>
              <span className="text-paper/60 font-light sm:hidden"> SOL.</span>
            </div>
            <div className="text-[0.5rem] md:text-[0.6rem] tracking-widest uppercase text-brass-light">
              Your Journey, Your Business
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  to={item.href}
                  className="py-2 text-sm font-medium tracking-wide text-paper/85 transition-colors hover:text-brass-light"
                >
                  {item.label}
                </Link>
                {servicesOpen && (
                  <div className="absolute left-1/2 top-full w-[30rem] -translate-x-1/2 border border-line bg-paper p-2 shadow-xl">
                    <div className="grid grid-cols-2 gap-1">
                      {PRACTICE_AREAS.map((area) => (
                        <Link
                          key={area.slug}
                          to="/services/$slug"
                          params={{ slug: area.slug }}
                          className="px-3 py-2 text-sm text-ink/80 transition-colors hover:bg-paper-2 hover:text-ink"
                        >
                          {area.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : "external" in item && item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="py-2 text-sm font-medium tracking-wide text-paper/85 transition-colors hover:text-brass-light"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="py-2 text-sm font-medium tracking-wide text-paper/85 transition-colors hover:text-brass-light"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 border border-paper/25 px-3 py-2 text-xs font-semibold tracking-widest uppercase lg:hidden"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Menu
        </button>
      </div>

      {open && (
        <div className="border-t border-paper/10 lg:hidden">
          <nav className="mx-auto max-w-7xl px-6 py-4" aria-label="Mobile">
            {NAV.map((item) =>
              "external" in item && item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block border-b border-paper/10 py-3 text-sm tracking-wide text-paper/85"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block border-b border-paper/10 py-3 text-sm tracking-wide text-paper/85"
                >
                  {item.label}
                </Link>
              ),
            )}
            <p className="eyebrow mt-5 mb-2">Practice Areas</p>
            <div className="grid gap-1">
              {PRACTICE_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  to="/services/$slug"
                  params={{ slug: area.slug }}
                  className="py-1.5 text-sm text-paper/70"
                >
                  {area.title}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
