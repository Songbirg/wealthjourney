import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NEWS } from "@/lib/site";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News | Delberg Attorneys" },
      {
        name: "description",
        content:
          "Legal insight and news from Delberg Attorneys: property, conveyancing, family law, commercial disputes and estate planning in South Africa.",
      },
      { property: "og:title", content: "News | Delberg Attorneys" },
      {
        property: "og:description",
        content:
          "Legal insight and news from Delberg Attorneys, Menlyn, Pretoria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsPage,
});

function formatDate(iso: string) {
  if (!iso) return "";
  const parts = iso.split("-").map(Number);
  const year = parts[0] ?? 1970;
  const month = parts[1] ?? 1;
  const day = parts[2] ?? 1;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function NewsPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">Latest insight</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">News</h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="divide-y divide-line border-y border-line">
          {NEWS.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group block py-7"
            >
              <p className="text-xs tracking-widest uppercase text-brass">{formatDate(item.date)}</p>
              <h2 className="mt-2 text-xl font-bold text-ink transition-colors group-hover:text-brass">
                {item.title}
              </h2>
              {item.excerpt && (
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.excerpt}</p>
              )}
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-ink/60 group-hover:text-brass">
                Read More <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
