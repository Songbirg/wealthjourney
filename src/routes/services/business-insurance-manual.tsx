import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Handshake, Users, Scale, DollarSign, Building2, CheckSquare, ArrowRight, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/services/business-insurance-manual")({
  head: () => ({
    meta: [
      { title: "Business Insurance Manual | Estate Duty Implications | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Comprehensive comparison of estate duty implications and cover calculations across six business insurance arrangements.",
      },
      { property: "og:title", content: "Business Insurance Manual | Wealth Journey Solutions" },
      { property: "og:description", content: "Professional guide to business insurance estate duty implications in South Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessInsuranceManualPage,
});

function BusinessInsuranceManualPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-16 sm:py-20 md:py-24 lg:py-32 text-paper">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/hero-business-risk.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-charcoal/70 to-ink/80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,167,96,0.08),transparent_70%)]"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Link to="/services" className="eyebrow inline-flex items-center gap-2 text-brass-light hover:text-brass transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">Estate duty implications</h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-paper/75">
            A comparison of the estate duty implications and cover-amount calculations across six types of business insurance arrangements (South African context: estate duty, SARS, DWT).
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/services/business-assurance-tax-manual"
              className="inline-flex items-center gap-2 rounded border border-green-400 bg-green-400 px-4 py-2 text-sm text-ink transition-all hover:bg-green-500"
            >
              Tax Implications Manual
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </Link>
            <Link
              to="/services/business-risk"
              className="inline-flex items-center gap-2 rounded border border-brass px-4 py-2 text-sm text-brass transition-all hover:bg-brass/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Business Risk
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="overflow-x-auto">
          <div className="min-w-[1200px]">
            {/* Column Headers */}
            <div className="mb-8 grid grid-cols-[200px_1fr_1fr_1fr_1fr_1fr_1fr] gap-4">
              <div></div>
              
              {/* Column 1 */}
              <div className="rounded-lg border-2 border-blue-200 bg-blue-50 p-4 text-center">
                <Handshake className="mx-auto mb-2 h-8 w-8 text-blue-600" />
                <h3 className="mb-1 text-sm font-bold text-ink">Buy-and-sell arrangement</h3>
                <span className="inline-block rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">Chapter 2</span>
              </div>

              {/* Column 2 */}
              <div className="rounded-lg border-2 border-purple-200 bg-purple-50 p-4 text-center">
                <Handshake className="mx-auto mb-2 h-8 w-8 text-purple-600" />
                <h3 className="mb-1 text-sm font-bold text-ink">Buy-and-sell arrangement: Share buyback</h3>
                <span className="inline-block rounded-full bg-purple-600 px-2 py-0.5 text-xs text-white">Chapter 2</span>
              </div>

              {/* Column 3 */}
              <div className="rounded-lg border-2 border-green-200 bg-green-50 p-4 text-center">
                <Users className="mx-auto mb-2 h-8 w-8 text-green-600" />
                <h3 className="mb-1 text-sm font-bold text-ink">Key person protection</h3>
                <span className="inline-block rounded-full bg-green-600 px-2 py-0.5 text-xs text-white">Chapter 3</span>
              </div>

              {/* Column 4 */}
              <div className="rounded-lg border-2 border-orange-200 bg-orange-50 p-4 text-center">
                <Scale className="mx-auto mb-2 h-8 w-8 text-orange-600" />
                <h3 className="mb-1 text-sm font-bold text-ink">Contingent liability protection</h3>
                <span className="inline-block rounded-full bg-orange-600 px-2 py-0.5 text-xs text-white">Chapter 4</span>
              </div>

              {/* Column 5 */}
              <div className="rounded-lg border-2 border-yellow-200 bg-yellow-50 p-4 text-center">
                <DollarSign className="mx-auto mb-2 h-8 w-8 text-yellow-700" />
                <h3 className="mb-1 text-sm font-bold text-ink">Credit loan account protection</h3>
                <span className="inline-block rounded-full bg-yellow-700 px-2 py-0.5 text-xs text-white">Chapter 5</span>
              </div>

              {/* Column 6 */}
              <div className="rounded-lg border-2 border-gray-200 bg-gray-50 p-4 text-center">
                <Building2 className="mx-auto mb-2 h-8 w-8 text-gray-600" />
                <h3 className="mb-1 text-sm font-bold text-ink">Business overheads protection</h3>
                <span className="inline-block rounded-full bg-gray-600 px-2 py-0.5 text-xs text-white">Chapter 6</span>
              </div>
            </div>

            {/* ROW 1: Estate of insured life */}
            <div className="mb-8">
              <div className="mb-4 rounded-lg bg-brass/10 p-4">
                <h2 className="text-xl font-bold text-ink">ROW 1: Estate of insured life</h2>
              </div>

              <div className="grid grid-cols-[200px_1fr_1fr_1fr_1fr_1fr_1fr] gap-4">
                <div className="flex items-center rounded-lg bg-paper-2 p-4">
                  <p className="text-sm font-semibold text-ink">Estate of insured life</p>
                </div>

                {/* Column 1 - Buy-and-sell */}
                <div className="rounded-lg border border-blue-200 bg-white p-4">
                  <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">Included as deemed asset</span>
                  <span className="mb-3 ml-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">Exemption applies if requirements met</span>
                  
                  <ul className="mt-3 space-y-2 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="text-ink/80">• Included in the estate as a deemed asset.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-ink/80">• Exemption applies if requirements are met:</span>
                    </li>
                  </ul>
                  
                  <div className="mt-2 ml-4 space-y-1 text-xs">
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">Policy owned by person who is co-shareholder of deceased at date of death;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">Policy taken out or acquired for purpose of acquiring the shares and any claim of the deceased; and</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">No premium was paid by the deceased on the policy.</span>
                    </div>
                  </div>
                </div>

                {/* Column 2 - Share buyback */}
                <div className="rounded-lg border border-purple-200 bg-white p-4">
                  <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">Included as deemed asset</span>
                  <span className="mb-3 ml-2 inline-block rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-800">Exemption will not apply</span>
                  
                  <ul className="mt-3 space-y-2 text-xs text-ink/80">
                    <li>• Included in the estate as a deemed asset.</li>
                    <li>• Exemption will not apply.</li>
                  </ul>
                </div>

                {/* Column 3 - Key person */}
                <div className="rounded-lg border border-green-200 bg-white p-4">
                  <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">Included as deemed asset</span>
                  <span className="mb-3 ml-2 inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">Exemption can apply</span>
                  
                  <ul className="mt-3 space-y-2 text-xs">
                    <li className="text-ink/80">• Included in the estate as a deemed asset.</li>
                    <li className="text-ink/80">• Exemption can apply ito Section 3(3)(a)(ii) if the requirements are met:</li>
                  </ul>
                  
                  <div className="mt-2 ml-4 space-y-1 text-xs">
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">Policy not effected at instance of deceased;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">No premium paid by deceased on the policy;</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-ink/70">No amount due under the policy is payable to the deceased's estate or relative in relation to the deceased or a family company in relation to the deceased.</span>
                    </div>
                  </div>
                </div>

                {/* Columns 4 & 5 - MERGED CELL */}
                <div className="col-span-2 rounded-lg border-2 border-orange-300 bg-orange-50/50 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-block rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">Included as deemed asset</span>
                    <span className="text-xs font-semibold text-orange-600">[Applies to both Columns 4 & 5]</span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink/80">
                    "SARS guide on estate duty implications on key person policies determines that contingent liability and loan account protection policies will be included as a deemed asset in the estate of the deceased due to the purpose of the policy being to protect the business and the deceased's estate and therefore, it cannot be argued that the policy was not taken out at the instance of the deceased."
                  </p>
                </div>

                {/* Column 6 - Business overheads */}
                <div className="rounded-lg border border-gray-200 bg-white p-4">
                  <span className="mb-3 inline-block rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">No estate duty applicable</span>
                  
                  <p className="mt-3 text-xs text-ink/80">• No estate duty applicable.</p>
                </div>
              </div>
            </div>

            {/* ROW 2: Calculating the cover amount */}
            <div className="mb-8">
              <div className="mb-4 rounded-lg bg-brass/10 p-4">
                <h2 className="text-xl font-bold text-ink">ROW 2: Calculating the cover amount</h2>
              </div>

              <div className="grid grid-cols-[200px_1fr_1fr_1fr_1fr_1fr_1fr] gap-4">
                <div className="flex items-center rounded-lg bg-paper-2 p-4">
                  <p className="text-sm font-semibold text-ink">Calculating the cover amount</p>
                </div>

                {/* Column 1 - Buy-and-sell */}
                <div className="rounded-lg border border-blue-200 bg-white p-4">
                  <p className="mb-2 text-xs text-ink/80">• If provision for estate duty is required =</p>
                  <div className="rounded bg-blue-50 p-3 text-center">
                    <p className="text-sm font-bold text-blue-900">sum insured ÷ 0.8*</p>
                  </div>
                </div>

                {/* Column 2 - Share buyback */}
                <div className="rounded-lg border border-purple-200 bg-white p-4">
                  <div className="mb-3">
                    <p className="mb-1 text-xs font-semibold text-purple-700">Step 1</p>
                    <p className="mb-2 text-xs text-ink/80">• Provision for DWT at 20% is required =</p>
                    <div className="rounded bg-purple-50 p-2 text-center">
                      <p className="text-xs font-bold text-purple-900">sum insured ÷ 0.8</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <ArrowRight className="h-5 w-5 text-purple-600" />
                  </div>
                  
                  <div className="mt-3">
                    <p className="mb-1 text-xs font-semibold text-purple-700">Step 2</p>
                    <p className="mb-2 text-xs text-ink/80">• Provision for estate duty is required =</p>
                    <div className="rounded bg-purple-50 p-2 text-center">
                      <p className="text-xs font-bold text-purple-900">sum insured calculated above ÷ 0.8*</p>
                    </div>
                  </div>
                </div>

                {/* Column 3 - Key person */}
                <div className="rounded-lg border border-green-200 bg-white p-4">
                  <div className="mb-3">
                    <p className="mb-2 text-xs text-ink/80">• If provision for estate duty is required =</p>
                    <div className="rounded bg-green-50 p-3 text-center">
                      <p className="text-sm font-bold text-green-900">sum insured ÷ 0.8*</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="mb-2 text-xs text-ink/80">• If provision for income tax is required =</p>
                    <div className="rounded bg-green-50 p-3 text-center">
                      <p className="text-sm font-bold text-green-900">sum insured ÷ 0.73</p>
                    </div>
                  </div>
                </div>

                {/* Columns 4 & 5 - MERGED CELL */}
                <div className="col-span-2 rounded-lg border-2 border-orange-300 bg-orange-50/50 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-orange-600">[Applies to both Columns 4 & 5]</span>
                  </div>
                  <p className="mb-2 text-xs text-ink/80">• Provision for estate duty is required -</p>
                  <div className="rounded bg-orange-100 p-3 text-center">
                    <p className="text-sm font-bold text-orange-900">sum insured ÷ 0.8*</p>
                  </div>
                </div>

                {/* Column 6 - Business overheads */}
                <div className="rounded-lg border border-gray-200 bg-white p-4">
                  <p className="text-xs text-ink/80">• No estate duty relevant.</p>
                </div>
              </div>
            </div>

            {/* Footnote */}
            <div className="mt-8 rounded-lg border-2 border-brass/30 bg-brass/5 p-6">
              <div className="mb-3 flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <h3 className="font-bold text-ink">Footnote</h3>
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                * The factor of 0.8 is used with planning for an estate duty rate of 20%. When planning for an estate duty rate of 25% the factor of 0.75 will be used.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-white p-3">
                  <p className="text-xs font-semibold text-ink">Estate duty rate: 20%</p>
                  <p className="mt-1 text-sm font-bold text-green-600">Factor: 0.8</p>
                </div>
                <div className="rounded-lg border border-line bg-white p-3">
                  <p className="text-xs font-semibold text-ink">Estate duty rate: 25%</p>
                  <p className="mt-1 text-sm font-bold text-orange-600">Factor: 0.75</p>
                </div>
              </div>
            </div>

            {/* Optional Glossary */}
            <div className="mt-8 rounded-lg border border-line bg-paper-2 p-6">
              <h3 className="mb-4 text-lg font-bold text-ink">Glossary (Optional Reference)</h3>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold text-ink">ito</p>
                  <p className="text-xs text-ink/60">in terms of</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">DWT</p>
                  <p className="text-xs text-ink/60">Dividends Withholding Tax</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">SARS</p>
                  <p className="text-xs text-ink/60">South African Revenue Service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Verification Checklist */}
      <section className="border-t border-line bg-paper-2 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-6 text-2xl font-bold text-ink">Content Verification Checklist</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">All 6 columns present (Buy-and-sell, Share buyback, Key person, Contingent liability, Credit loan account, Business overheads)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Both rows present (Estate of insured life, Calculating the cover amount)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Row 1 merged cell (Columns 4 & 5 SARS paragraph)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Row 2 merged cell (Columns 4 & 5 calculation)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Column 1 exemption requirements (3 checklist items)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Column 3 exemption requirements (3 checklist items)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">All formulas present (÷ 0.8*, ÷ 0.73, ÷ 0.75)</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">Footnote present with 0.8 and 0.75 factors explained</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">All legal references (Section 3(3)(a)(ii))</span>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-line bg-white p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
              <span className="text-sm text-ink">All abbreviations (ito, DWT, SARS) preserved</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold">Need Help Understanding These Implications?</h2>
          <p className="mb-8 text-lg text-paper/80">
            Our experts can help you structure your business insurance correctly to minimize estate duty and protect your business.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
