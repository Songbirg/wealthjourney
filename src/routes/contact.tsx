import { createFileRoute } from "@tanstack/react-router";
import { FNAForm } from "@/components/FNAForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Client Information Form | Wealth Journey Solutions" },
      {
        name: "description",
        content:
          "Complete your Financial Needs Analysis or Will drafting information form. Your input helps us provide tailor-made solutions.",
      },
      { property: "og:title", content: "Client Information Form | Wealth Journey Solutions" },
      {
        property: "og:description",
        content:
          "FNA and Will drafting client information form for Wealth Journey Solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return <FNAForm />;
}
