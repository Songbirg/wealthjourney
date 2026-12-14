import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT, NEWS, PRACTICE_AREAS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wealth Journey Solutions | Independent Financial Planning" },
      {
        name: "description",
        content:
          "Independent Financial Planning | Estate Planning, Critical Illness, Business Risk, Employee Benefits, Life Insurance. Protecting what you've built since 2019.",
      },
      { property: "og:title", content: "Wealth Journey Solutions (Pty) Ltd" },
      {
        property: "og:description",
        content:
          "South African financial planning and intermediary firm providing independent, client-focused financial planning without corporate sales pressure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const HERO_LINES = [
  "Independent Financial Planning",
  "Protecting What You've Built",
  "Founded 2019",
];

const ABOUT = [
  "What distinguishes us in our effort to guide clients through life's complex financial decisions:",
  "We offer the \"Begin with the end in mind\" insurance solution structuring concept, ensuring crafting of solutions which guarantee higher successful claims rate.",
  "This involves decoding insurance jargon so clients understand what they sign for, translation of technical definitions, exclusions and benefit claim triggers into plain language.",
];

const GOAL = [
  "A lower premium can sometimes reflect narrower definitions and reduction of benefit scope. Avoid false savings that weaken protection.",
  "Claims are assessed against contractual definitions and evidence requirements. We explain claim triggers and documentation before a crisis occurs.",
];

function HomePage() {
  const [scrollY, setScrollY] = useState(0);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Rotate through services every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServiceIndex((prevIndex) => (prevIndex + 1) % PRACTICE_AREAS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentService = PRACTICE_AREAS[currentServiceIndex];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper min-h-[80vh] md:h-screen flex items-center py-16 md:py-0">
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1920&h=1080&fit=crop&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">
          <p className="eyebrow text-brass-light">{HERO_LINES[2]}</p>
          <h1 
            className="mt-3 md:mt-5 max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight font-bold"
            style={{
              transform: `translateY(${scrollY * -0.1}px)`,
              opacity: 1 - scrollY / 500,
            }}
          >
            {HERO_LINES[0]}
          </h1>
          <div 
            className="mt-4 md:mt-6 max-w-xl"
            style={{
              transform: `translateY(${scrollY * -0.15}px)`,
              opacity: 1 - scrollY / 500,
            }}
          >
            <p className="text-lg md:text-xl text-paper/90 mb-2">{HERO_LINES[1]}</p>
            {/* Dynamic service rotation */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mt-4">
              <span className="text-brass-light text-xs sm:text-sm font-semibold">Specializing in:</span>
              <span 
                key={currentServiceIndex}
                className="text-base sm:text-lg font-semibold text-brass animate-fadeIn"
              >
                {currentService.title}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-paper/70 mt-2 animate-fadeIn" key={`desc-${currentServiceIndex}`}>
              {currentService.blurb}
            </p>
          </div>
          <div 
            className="mt-6 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
            style={{
              transform: `translateY(${scrollY * -0.2}px)`,
              opacity: 1 - scrollY / 500,
            }}
          >
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-brass px-6 md:px-8 py-3 md:py-3.5 text-xs font-semibold tracking-widest uppercase text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
            >
              Our Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-paper/30 px-6 md:px-8 py-3 md:py-3.5 text-xs font-semibold tracking-widest uppercase text-paper transition-all hover:border-brass hover:text-brass-light hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 overflow-hidden">
        {/* Subtle background person on the right */}
        <div className="absolute right-0 top-20 h-64 w-64 md:h-96 md:w-96 opacity-5 pointer-events-none hidden sm:block">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop&q=80" 
            alt="" 
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        
        <div className="relative grid gap-8 sm:gap-10 md:gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">What Distinguishes Us</p>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink leading-tight">
              "Begin with the end in mind" - Solutions that guarantee higher successful claims rate
            </h2>
            <Link
              to="/about"
              className="mt-6 md:mt-8 inline-flex items-center gap-2 border border-ink px-5 md:px-6 py-2.5 md:py-3 text-xs font-semibold tracking-widest uppercase text-ink transition-all hover:bg-paper-2 hover:scale-105"
            >
              Learn More About Us
            </Link>
          </div>
          <div className="space-y-3 sm:space-y-4 text-sm leading-relaxed text-ink/80 md:text-base">
            {ABOUT.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="pt-2 font-medium text-ink">
              We explain claim triggers and documentation before a crisis occurs.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center">
          <p className="eyebrow">Know What You Buy</p>
          <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-sm leading-relaxed text-ink/80 md:text-base">
            {GOAL.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="mb-8 md:mb-10">
          <p className="eyebrow">Our Services</p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink max-w-3xl">
            Core financial services to protect and grow your wealth
          </h2>
        </div>

        {/* Personal Financial Planning */}
        <div className="mb-10 md:mb-12">
          <h3 className="mb-4 md:mb-6 flex items-center gap-2 text-lg sm:text-xl font-bold text-ink">
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-brass/10">
              <span className="text-brass text-sm">👤</span>
            </div>
            Personal Financial Planning
          </h3>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.filter(area => area.category === 'personal').map((area, index) => (
              <Link
                key={area.slug}
                to="/services/$slug"
                params={{ slug: area.slug }}
                className="group bg-card border border-line p-5 sm:p-6 md:p-7 transition-all hover:border-brass hover:shadow-lg"
                style={{
                  animation: `slideIn 0.5s ease-out ${index * 0.1}s both`,
                }}
              >
                <h4 className="text-lg sm:text-xl font-bold text-ink group-hover:text-brass transition-colors">{area.title}</h4>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">{area.blurb}</p>
                <span className="mt-4 sm:mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brass">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Business Assurance */}
        <div>
          <h3 className="mb-4 md:mb-6 flex items-center gap-2 text-lg sm:text-xl font-bold text-ink">
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-brass/10">
              <span className="text-brass text-sm">💼</span>
            </div>
            Business Assurance
          </h3>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
            {PRACTICE_AREAS.filter(area => area.category === 'business').map((area, index) => (
              <Link
                key={area.slug}
                to="/services/$slug"
                params={{ slug: area.slug }}
                className="group bg-card border border-line p-5 sm:p-6 md:p-7 transition-all hover:border-brass hover:shadow-lg"
                style={{
                  animation: `slideIn 0.5s ease-out ${(index + 3) * 0.1}s both`,
                }}
              >
                <h4 className="text-lg sm:text-xl font-bold text-ink group-hover:text-brass transition-colors">{area.title}</h4>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">{area.blurb}</p>
                <span className="mt-4 sm:mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brass">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink text-paper relative overflow-hidden">
        {/* Background people image */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=80" 
            alt="" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/90 to-charcoal/90"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20">
          <div className="mb-8 md:mb-10">
            <p className="eyebrow">Insights</p>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold">Financial blind spots to watch for</h2>
          </div>

          <div className="grid gap-px overflow-hidden border border-paper/15 bg-paper/15 md:grid-cols-3">
            {NEWS.map((item) => (
              <div
                key={item.title}
                className="group bg-ink/95 backdrop-blur-sm p-5 sm:p-6 md:p-7 transition-all duration-300 hover:bg-charcoal hover:scale-105"
              >
                <h3 className="text-base sm:text-lg font-bold text-paper">{item.title}</h3>
                <p className="mt-2 sm:mt-3 line-clamp-4 text-xs sm:text-sm leading-relaxed text-paper/65">
                  {item.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="grid items-center gap-8 sm:gap-10 border border-line bg-card p-6 sm:p-8 md:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink">
              Start Your Wealth Journey Today
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed text-ink/75">
              If you're unsure where your financial plan may have gaps—or you're not sure you have a plan at all—that's exactly the conversation we have every week. Contact Wealth Journey Solutions to discuss your financial planning needs.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <a
              href={CONTACT.phoneHref}
              className="border border-line px-4 sm:px-6 py-3 sm:py-4 text-sm font-medium text-ink transition-colors hover:border-brass text-center"
            >
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="border border-line px-4 sm:px-6 py-3 sm:py-4 text-sm font-medium text-ink transition-colors hover:border-brass text-center break-all"
            >
              {CONTACT.email}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-ink px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold tracking-widest uppercase text-paper transition-colors hover:bg-charcoal"
            >
              Send an Enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in;
        }
      `}</style>
    </>
  );
}
