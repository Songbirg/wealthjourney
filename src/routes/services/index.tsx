import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Users, Briefcase } from "lucide-react";
import { PRACTICE_AREAS } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | Wealth Journey Solutions" },
      {
        name: "description",
        content:
          "Personal Financial Planning and Business Assurance solutions covering estate planning, critical illness, life insurance, business risk, and employee benefits.",
      },
      { property: "og:title", content: "Services | Wealth Journey Solutions" },
      {
        property: "og:description",
        content:
          "Independent financial planning for individuals and businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const personalServices = PRACTICE_AREAS.filter(area => area.category === 'personal');
  const businessServices = PRACTICE_AREAS.filter(area => area.category === 'business');

  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">What we do</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Services</h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            Comprehensive financial planning solutions for individuals and businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        {/* Personal Financial Planning */}
        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brass/10">
              <Users className="h-6 w-6 text-brass" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-ink md:text-3xl">Personal Financial Planning</h2>
              <p className="text-sm text-ink/60">Protecting your financial journey at every life stage</p>
            </div>
          </div>
          
          <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            {personalServices.map((area) => (
              <Link
                key={area.slug}
                to="/services/$slug"
                params={{ slug: area.slug }}
                className="group bg-card p-8 transition-colors hover:bg-paper-2"
              >
                <h3 className="text-xl font-bold text-ink">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brass">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Business Assurance */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brass/10">
              <Briefcase className="h-6 w-6 text-brass" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-ink md:text-3xl">Business Assurance</h2>
              <p className="text-sm text-ink/60">Protecting your business and your people</p>
            </div>
          </div>
          
          <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            {businessServices.map((area) => (
              <Link
                key={area.slug}
                to="/services/$slug"
                params={{ slug: area.slug }}
                className="group bg-card p-8 transition-colors hover:bg-paper-2"
              >
                <h3 className="text-xl font-bold text-ink">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.blurb}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brass">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
