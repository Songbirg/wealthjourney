import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, Shield, Target, PiggyBank, Award, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services/investment-planning")({
  head: () => ({
    meta: [
      { title: "Investment Planning | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Tax-efficient investment structures and inflation-beating strategies for building long-term wealth.",
      },
      { property: "og:title", content: "Investment Planning | Wealth Journey Solutions" },
      { property: "og:description", content: "Smart investment strategies for high earners and families building long-term wealth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InvestmentPlanningPage,
});

function InvestmentPlanningPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-24 text-paper md:py-32">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/retirement-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-charcoal/70 to-ink/80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,167,96,0.08),transparent_70%)]"></div>
        </div>
        
        <div className="mx-auto max-w-6xl px-6">
          <Link to="/services" className="eyebrow inline-flex items-center gap-2 text-brass-light hover:text-brass transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Investment Planning
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-paper/90">
            Tax-efficient investment structures and inflation-beating strategies for building long-term wealth.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative border-b border-line py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/img/intro-section-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/90 to-paper/95"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-xl leading-relaxed text-ink/80 md:text-2xl font-medium">
            Investment planning is about choosing the most tax-efficient structures and implementing inflation-beating investment strategies.
          </p>
          <p className="mt-4 text-lg text-ink/60">
            We help high earners and families build wealth through smart investment vehicles that offer tax benefits, creditor protection, and long-term growth.
          </p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">Why Structured Investment Planning?</h2>
          <p className="mt-4 text-lg text-ink/70">Tax-efficient wealth building with built-in protections</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Tax Efficiency</h3>
            <p className="text-sm text-ink/70">Tax capped at 30% for high earners according to legislation. Payouts generally received net of tax.</p>
          </div>

          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Creditor Protection</h3>
            <p className="text-sm text-ink/70">Investments protected from creditors. Even if insolvent, trustee has no claim on proceeds when beneficiary is nominated.</p>
          </div>

          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Compounding Growth</h3>
            <p className="text-sm text-ink/70">Power of compounding interest builds wealth over time. Available as once-off or recurring investments.</p>
          </div>

          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Executor Fee Savings</h3>
            <p className="text-sm text-ink/70">Beneficiary nomination means executor doesn't handle these funds, saving 3.5% + VAT executor's fee.</p>
          </div>

          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <Target className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Flexible Surety</h3>
            <p className="text-sm text-ink/70">Investments accepted by financiers as surety, providing leverage for other financial opportunities.</p>
          </div>

          <div className="group rounded-lg border border-line bg-card p-6 transition-all hover:border-green-300 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <PiggyBank className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-ink">Special Opportunities</h3>
            <p className="text-sm text-ink/70">Access to special investment vehicles (tranches) available for limited time, often delivering above-average returns.</p>
          </div>
        </div>
      </section>

      {/* Investment Goals */}
      <section className="border-y border-line bg-paper-2 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Common Investment Goals We Help With</h2>
            <p className="mt-3 text-lg text-ink/70">Strategic wealth building for every life stage</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Education Funding</h3>
                <p className="text-sm text-ink/70">Build a dedicated fund for children's education with tax-efficient growth.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Early Home Loan Settlement</h3>
                <p className="text-sm text-ink/70">Strategies to pay off your home loan earlier than the original loan term.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Retirement Capital Accumulation</h3>
                <p className="text-sm text-ink/70">Long-term wealth building to ensure comfortable retirement.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Tax-Efficient Wealth Building</h3>
                <p className="text-sm text-ink/70">Maximize after-tax returns through smart structure selection.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Estate Liquidity Planning</h3>
                <p className="text-sm text-ink/70">Ensure your estate has liquid funds to settle costs without selling assets.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-6">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <div>
                <h3 className="mb-1 font-bold text-ink">Creditor Protection</h3>
                <p className="text-sm text-ink/70">Safeguard wealth from business risks and potential creditors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Investment Policies */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-ink md:text-4xl">Why Investment Policies Over Direct Investments?</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border-2 border-green-200 bg-green-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-ink">Investment Policies</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Tax capped at 30% (beneficial for high earners)</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Protected from creditors</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Beneficiary nominations bypass estate administration</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Save 3.5% + VAT executor's fee</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Can be used as surety with financiers</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span>Access to exclusive investment tranches</span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-card p-8">
            <h3 className="mb-4 text-xl font-bold text-ink">Direct Investments</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Subject to full marginal tax rates (up to 45%)</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Vulnerable to creditor claims</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Go through estate administration process</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Subject to executor's fees</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Limited use as surety</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-ink/60">
                <span className="mt-0.5">•</span>
                <span>Standard market access only</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-lg border-2 border-brass/30 bg-brass/5 p-6">
          <p className="text-center font-medium text-ink">
            <strong>Key Advantage:</strong> Payouts are generally received net of tax, making these structures particularly attractive for high earners looking to maximize after-tax returns.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/next-step-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-charcoal/75 to-ink/85"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Build Tax-Efficient Wealth?</h2>
          <p className="mb-8 text-lg text-paper/80">
            Let's discuss investment strategies tailored to your financial goals and circumstances.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Book Your Consultation
          </Link>

          <p className="mt-8 text-xs text-paper/50">
            Investment planning advice is tailored to individual circumstances and is not a guarantee of returns.
          </p>
        </div>
      </section>
    </>
  );
}
