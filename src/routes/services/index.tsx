import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | Delberg Attorneys" },
      {
        name: "description",
        content:
          "Ten practice areas covering property law and conveyancing, debt collections, litigation, commercial, corporate and competition law, estates and mediation.",
      },
      { property: "og:title", content: "Services | Delberg Attorneys" },
      {
        property: "og:description",
        content:
          "19 attorneys and 7 conveyancers who specialise in a wide range of practice areas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow">What we do</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Services</h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            19 Attorneys and 7 Conveyancers who specialise in a wide range of practice areas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {PRACTICE_AREAS.map((area) => (
            <Link
              key={area.slug}
              to="/services/$slug"
              params={{ slug: area.slug }}
              className="group bg-card p-8 transition-colors hover:bg-paper-2"
            >
              <h2 className="text-xl font-bold text-ink">{area.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.blurb}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brass">
                Learn More
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
