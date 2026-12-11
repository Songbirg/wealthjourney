import { createFileRoute } from "@tanstack/react-router";
import { TEAM } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Wealth Journey Solutions" },
      {
        name: "description",
        content:
          "Founded in 2019 by financial planner Donald Dama, Wealth Journey Solutions provides independent financial planning as part of MRN Group.",
      },
      { property: "og:title", content: "About Us | Wealth Journey Solutions" },
      {
        property: "og:description",
        content:
          "Independent financial planning focused on protecting what you've built.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">About Wealth Journey Solutions</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Protecting What You've Built</h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            Independent financial planning and intermediary services, founded in 2019 as part of MRN Group.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-14">
        <section className="mb-14">
          <h2 className="eyebrow mb-6 border-b border-line pb-3">Our Story</h2>
          <div className="prose prose-lg max-w-none text-ink/80">
            <p className="mb-4">
              Most people don't lose their wealth because of bad investments. They lose it because of overlooked details—a beneficiary nomination that was never updated, a will that was never signed, or a short-term insurance policy with a gap that only becomes visible when a claim is declined.
            </p>
            <p className="mb-4">
              Wealth Journey Solutions (Pty) Ltd (WJS) is a South African financial planning and intermediary firm operating as part of MRN Group, a broad-based black-owned investment holding company. Founded in 2019 by financial planner and broker Donald Dama, we are based in the Johannesburg area, Gauteng.
            </p>
            <p className="mb-4">
              We provide independent, client-focused financial planning without the pressure of corporate sales targets standing between us and our clients' best interests. We are contracted to Momentum, Discovery, Liberty, Old Mutual, Capital Legacy, Allen Grey, Santam, and 1Life—giving us the flexibility to recommend what's truly best for your circumstances.
            </p>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="eyebrow mb-6 border-b border-line pb-3">Our Focus</h2>
          <div className="prose prose-lg max-w-none text-ink/80">
            <p className="mb-4">
              Our focus is deliberate: estate planning, retirement solutions and short-term insurance. These areas are more connected than many people realise. A retirement plan needs a solid estate plan behind it, while the wealth you build needs the right protection to preserve it along the way.
            </p>
            <p className="mb-4">
              We identify the financial blind spots we see repeatedly: outdated wills and beneficiary nominations, retirement plans that haven't been stress-tested against inflation, and insurance policies that no longer reflect a client's circumstances.
            </p>
            <p>
              If you're unsure where your financial plan may have gaps—or you're not sure you have a plan at all—that's exactly the conversation we have every week.
            </p>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="eyebrow mb-6 border-b border-line pb-3">About the Founder</h2>
          <div className="grid gap-8">
            {TEAM.map((member) => (
              <article key={member.name} className="border-l-2 border-brass pl-5">
                <h3 className="text-2xl font-bold text-ink">{member.name}</h3>
                <p className="text-sm uppercase tracking-widest text-brass mt-1">{member.role}</p>
                <p className="mt-4 text-base leading-relaxed text-ink/75">{member.bio}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <h2 className="eyebrow mb-6 border-b border-line pb-3">Part of MRN Group</h2>
          <div className="prose prose-lg max-w-none text-ink/80">
            <p className="mb-4">
              Wealth Journey Solutions operates as part of MRN Group, a broad-based black-owned investment holding company. MRN Group includes subsidiaries such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Tendai ICT</li>
              <li>MRN Civil & Construction</li>
              <li>MRN Occupational Health & Safety</li>
              <li>Astute IOT</li>
              <li>MVB Consulting</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
