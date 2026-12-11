import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT, PRACTICE_AREAS, type ContentBlock } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const area = PRACTICE_AREAS.find((a) => a.slug === params.slug);
    const title = area ? `${area.title} | Delberg Attorneys` : "Practice Area | Delberg Attorneys";
    const description = area
      ? area.blurb
      : "Delberg Attorneys offers ten specialist practice areas from its Menlyn, Pretoria office.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  loader: ({ params }) => {
    const area = PRACTICE_AREAS.find((a) => a.slug === params.slug);
    if (!area) throw notFound();
    return { slug: params.slug };
  },
  component: PracticeAreaPage,
});

function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  const out: React.ReactNode[] = [];
  let items: string[] = [];

  const flush = (key: string) => {
    if (items.length) {
      out.push(
        <ul key={key} className="mb-8 grid gap-2 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/80">
              <span className="mt-2 h-1 w-1 shrink-0 bg-brass" />
              {item}
            </li>
          ))}
        </ul>,
      );
      items = [];
    }
  };

  blocks.forEach((block, i) => {
    if (block.type === "item") {
      items.push(block.text);
      return;
    }
    flush(`list-${i}`);
    if (block.type === "label") {
      out.push(
        <h2 key={`l-${i}`} className="mt-10 mb-4 text-2xl font-bold text-ink">
          {block.text}
        </h2>,
      );
    } else {
      out.push(
        <p key={`p-${i}`} className="mb-5 leading-relaxed text-ink/80">
          {block.text}
        </p>,
      );
    }
  });
  flush("list-end");
  return <>{out}</>;
}

function PracticeAreaPage() {
  const { slug } = Route.useParams();
  const area = PRACTICE_AREAS.find((a) => a.slug === slug);
  if (!area) return null;

  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <Link to="/services" className="eyebrow inline-flex items-center gap-2">
            <ArrowLeft className="h-3.5 w-3.5" />
            Services
          </Link>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">{area.title}</h1>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-14">
        <Blocks blocks={area.blocks} />

        {area.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-bold text-ink">FAQ's</h2>
            <Accordion type="single" collapsible className="border-t border-line">
              {area.faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="border-b border-line">
                  <AccordionTrigger className="text-left text-base font-semibold text-ink hover:text-brass">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-ink/75">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        {area.people.length > 0 && (
          <section className="mt-12 border-t border-line pt-8">
            <h2 className="eyebrow mb-5">Contact Our Professionals</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {area.people.map((person) => (
                <a
                  key={person.email}
                  href={`mailto:${person.email}`}
                  className="group flex items-center gap-3 border border-line bg-card p-4 transition-colors hover:border-brass"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brass" />
                  <span>
                    <span className="block text-sm font-semibold text-ink">{person.name}</span>
                    <span className="block text-xs text-muted-foreground group-hover:text-brass">
                      {person.email}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
          <Link
            to="/contact"
            className="inline-flex items-center bg-ink px-6 py-3 text-xs font-semibold tracking-widest uppercase text-paper transition-colors hover:bg-charcoal"
          >
            Contact Us
          </Link>
          <a
            href={CONTACT.calculator}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center border border-ink px-6 py-3 text-xs font-semibold tracking-widest uppercase text-ink transition-colors hover:bg-paper-2"
          >
            Bond Calculator
          </a>
        </div>
      </article>
    </>
  );
}
