import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Handshake, Users, Scale, DollarSign, Building2, CheckSquare, Receipt, Coins, TrendingUp, Percent, AlertCircle, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services/business-assurance-tax-manual")({
  head: () => ({
    meta: [
      { title: "Business Assurance Tax Manual | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Comprehensive comparison of income tax, CGT, and other tax implications across six business assurance arrangements.",
      },
      { property: "og:title", content: "Business Assurance Tax Manual | Wealth Journey Solutions" },
      { property: "og:description", content: "Professional guide to business assurance tax implications in South Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessAssuranceTaxManualPage,
});

function BusinessAssuranceTaxManualPage() {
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
          <h1 className="mt-4 sm:mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">Business Assurance Tax Implications</h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-paper/75">
            A comparison of the tax implications (income tax, capital gains tax, and other taxes) across six types of business assurance arrangements (South African context: Income Tax Act, CGT, SARS).
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/services/business-insurance-manual"
              className="inline-flex items-center gap-2 rounded border border-brass bg-brass px-4 py-2 text-sm text-ink transition-all hover:bg-brass-light"
            >
              <Shield className="h-4 w-4" />
              Estate Duty Manual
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

      {/* Column Headers Reference (Sticky) */}
      <section className="sticky top-16 z-30 border-b border-line bg-paper-2 py-4">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid grid-cols-6 gap-2 text-center">
            <div className="rounded bg-blue-50 p-2">
              <p className="text-xs font-semibold text-blue-900">Buy-and-sell</p>
              <span className="text-[10px] text-blue-600">Ch. 2</span>
            </div>
            <div className="rounded bg-purple-50 p-2">
              <p className="text-xs font-semibold text-purple-900">Share buyback</p>
              <span className="text-[10px] text-purple-600">Ch. 2</span>
            </div>
            <div className="rounded bg-green-50 p-2">
              <p className="text-xs font-semibold text-green-900">Key person</p>
              <span className="text-[10px] text-green-600">Ch. 3</span>
            </div>
            <div className="rounded bg-orange-50 p-2">
              <p className="text-xs font-semibold text-orange-900">Contingent liability</p>
              <span className="text-[10px] text-orange-600">Ch. 4</span>
            </div>
            <div className="rounded bg-yellow-50 p-2">
              <p className="text-xs font-semibold text-yellow-900">Credit loan</p>
              <span className="text-[10px] text-yellow-700">Ch. 5</span>
            </div>
            <div className="rounded bg-gray-50 p-2">
              <p className="text-xs font-semibold text-gray-900">Business overheads</p>
              <span className="text-[10px] text-gray-600">Ch. 6</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 py-16">
        {/* TABLE 1: Income Tax Implications */}
        <section className="mb-16">
          <div className="mb-8 rounded-lg bg-gradient-to-r from-green-50 to-green-100 p-6">
            <div className="flex items-center gap-3">
              <Receipt className="h-8 w-8 text-green-600" />
              <h2 className="text-2xl font-bold text-ink">TABLE 1: Business Assurance: Income tax implications</h2>
            </div>
          </div>

          {/* Column Headers */}
          <div className="mb-6 grid grid-cols-[150px_1fr_1fr_1fr_1fr_1fr_1fr] gap-3">
            <div></div>
            <div className="rounded-lg border-2 border-blue-200 bg-blue-50 p-3 text-center">
              <Handshake className="mx-auto mb-1 h-6 w-6 text-blue-600" />
              <h3 className="mb-1 text-xs font-bold text-ink">Buy-and-sell arrangement</h3>
              <span className="inline-block rounded-full bg-blue-600 px-2 py-0.5 text-[10px] text-white">Chapter 2</span>
            </div>
            <div className="rounded-lg border-2 border-purple-200 bg-purple-50 p-3 text-center">
              <Handshake className="mx-auto mb-1 h-6 w-6 text-purple-600" />
              <h3 className="mb-1 text-xs font-bold text-ink">Buy-and-sell arrangement: Share buyback</h3>
              <span className="inline-block rounded-full bg-purple-600 px-2 py-0.5 text-[10px] text-white">Chapter 2</span>
            </div>
            <div className="rounded-lg border-2 border-green-200 bg-green-50 p-3 text-center">
              <Users className="mx-auto mb-1 h-6 w-6 text-green-600" />
              <h3 className="mb-1 text-xs font-bold text-ink">Key person protection</h3>
              <span className="inline-block rounded-full bg-green-600 px-2 py-0.5 text-[10px] text-white">Chapter 3</span>
            </div>
            <div className="rounded-lg border-2 border-orange-200 bg-orange-50 p-3 text-center">
              <Scale className="mx-auto mb-1 h-6 w-6 text-orange-600" />
              <h3 className="mb-1 text-xs font-bold text-ink">Contingent liability protection</h3>
              <span className="inline-block rounded-full bg-orange-600 px-2 py-0.5 text-[10px] text-white">Chapter 4</span>
            </div>
            <div className="rounded-lg border-2 border-yellow-200 bg-yellow-50 p-3 text-center">
              <DollarSign className="mx-auto mb-1 h-6 w-6 text-yellow-700" />
              <h3 className="mb-1 text-xs font-bold text-ink">Credit loan account protection</h3>
              <span className="inline-block rounded-full bg-yellow-700 px-2 py-0.5 text-[10px] text-white">Chapter 5</span>
            </div>
            <div className="rounded-lg border-2 border-gray-200 bg-gray-50 p-3 text-center">
              <Building2 className="mx-auto mb-1 h-6 w-6 text-gray-600" />
              <h3 className="mb-1 text-xs font-bold text-ink">Business overheads protection</h3>
              <span className="inline-block rounded-full bg-gray-600 px-2 py-0.5 text-[10px] text-white">Chapter 6</span>
            </div>
          </div>

          {/* ROW 1: Policy premium */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-green-50 p-3">
              <Receipt className="h-5 w-5 text-green-600" />
              <h3 className="text-sm font-bold text-ink">ROW 1: Policy premium</h3>
            </div>

            <div className="grid grid-cols-[150px_1fr_1fr_1fr_1fr_1fr_1fr] gap-3">
              <div className="flex items-center rounded-lg bg-paper-2 p-3">
                <p className="text-xs font-semibold text-ink">Policy premium</p>
              </div>

              {/* C1 */}
              <div className="rounded-lg border border-blue-200 bg-white p-3">
                <div className="mb-2">
                  <span className="inline-block rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-800">not tax deductible</span>
                </div>
                <ul className="space-y-1 text-[11px] text-ink/80">
                  <li>• If paid by policyholder it is not tax deductible.</li>
                  <li>• If the business pays the premium on behalf of policyholder, it is either included in the gross income of the policyholder and tax deductible for the business, or written off against an existing credit loan account with no tax consequence.</li>
                </ul>
              </div>

              {/* C2 */}
              <div className="rounded-lg border border-purple-200 bg-white p-3">
                <div className="mb-2">
                  <span className="inline-block rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-800">Not tax deductible</span>
                </div>
                <p className="text-[11px] text-ink/80">"The premium paid by the business is not tax deductible"</p>
              </div>

              {/* C3 */}
              <div className="rounded-lg border border-green-200 bg-white p-3">
                <div className="mb-2">
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Tax deductible under Section 11(w)(ii)</span>
                </div>
                <p className="mb-2 text-[11px] text-ink/80">"Tax deductible under Section 11(w)(ii) if requirements are met:"</p>
                <div className="space-y-1">
                  {[
                    "Policy purpose to protect employer against loss due to death, disability or illness of employee;",
                    "It is a pure risk policy;",
                    "The policy is owned by the premium payer;",
                    "The policyholder opted for the application of Section 11(w)(ii)."
                  ].map((req, i) => (
                    <div key={i} className="flex items-start gap-1">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-green-600" />
                      <span className="text-[10px] text-ink/70">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* C4 + C5 MERGED */}
              <div className="col-span-2 rounded-lg border-2 border-orange-300 bg-orange-50/50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-800">Not tax deductible</span>
                  <span className="text-[10px] font-semibold text-orange-600">[C4 + C5]</span>
                </div>
                <p className="text-[11px] text-ink/80">"Not tax deductible as it is for capital protection or provision and not against a loss."</p>
              </div>

              {/* C6 */}
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <div className="mb-2">
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Tax deductible under Section 11(w)(ii)</span>
                </div>
                <p className="mb-2 text-[11px] text-ink/80">"Tax deductible under Section 11(w)(ii) if requirements are met:"</p>
                <div className="space-y-1">
                  {[
                    "Policy purpose to protect employer against loss due to death, disability or illness of employee;",
                    "It is a pure risk policy;",
                    "The policy is owned by the premium payer;",
                    "The policyholder opted for the application of Section 11(w)(ii)."
                  ].map((req, i) => (
                    <div key={i} className="flex items-start gap-1">
                      <CheckSquare className="mt-0.5 h-3 w-3 shrink-0 text-gray-600" />
                      <span className="text-[10px] text-ink/70">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2: On proceeds */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-green-50 p-3">
              <Coins className="h-5 w-5 text-green-600" />
              <h3 className="text-sm font-bold text-ink">ROW 2: On proceeds</h3>
            </div>

            <div className="grid grid-cols-[150px_1fr_1fr_1fr_1fr_1fr_1fr] gap-3">
              <div className="flex items-center rounded-lg bg-paper-2 p-3">
                <p className="text-xs font-semibold text-ink">On proceeds</p>
              </div>

              {/* C1 */}
              <div className="rounded-lg border border-blue-200 bg-white p-3">
                <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-800">No income tax payable</span>
                <p className="mt-2 text-[11px] text-ink/80">"No income tax payable on proceeds."</p>
              </div>

              {/* C2 */}
              <div className="rounded-lg border border-purple-200 bg-white p-3">
                <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-800">No income tax payable</span>
                <p className="mt-2 text-[11px] text-ink/80">"No income tax payable on proceeds."</p>
              </div>

              {/* C3 */}
              <div className="rounded-lg border border-green-200 bg-white p-3">
                <div className="mb-2 flex flex-wrap gap-1">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">Included in gross income</span>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Exemption applies</span>
                </div>
                <ul className="space-y-1 text-[11px] text-ink/80">
                  <li>• Included in gross income of the business.</li>
                  <li>• Exemption applies in terms of Section 10(1)(gH) if premiums were not tax deductible under Section 11(w)(ii).</li>
                </ul>
              </div>

              {/* C4 - NOT MERGED */}
              <div className="rounded-lg border border-orange-200 bg-white p-3">
                <div className="mb-2 flex flex-wrap gap-1">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">Included in gross income</span>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Exemption applies</span>
                </div>
                <ul className="space-y-1 text-[11px] text-ink/80">
                  <li>• Included in gross income of the business.</li>
                  <li>• Exemption applies in terms of Section 10(1)(gH) as premiums were not tax deductible under Section 11(w)(ii).</li>
                </ul>
              </div>

              {/* C5 - NOT MERGED */}
              <div className="rounded-lg border border-yellow-200 bg-white p-3">
                <div className="mb-2 flex flex-wrap gap-1">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">Included in gross income</span>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Exemption applies</span>
                </div>
                <ul className="space-y-1 text-[11px] text-ink/80">
                  <li>• Included in gross income of the business.</li>
                  <li>• Exemption applies in terms of Section 10(1)(gH) as premiums were not tax deductible under Section 11(w)(ii).</li>
                </ul>
              </div>

              {/* C6 */}
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <div className="mb-2 flex flex-wrap gap-1">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">Included in the gross income</span>
                  <span className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">Exemption applies</span>
                </div>
                <ul className="space-y-1 text-[11px] text-ink/80">
                  <li>• Included in the gross income of the business.</li>
                  <li>• Exemption applies in terms of Section 10(1)(gH) if premiums were not tax deductible under Section 11(w)(ii).</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ROW 3: CGT on policies */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-green-50 p-3">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <h3 className="text-sm font-bold text-ink">ROW 3: CGT on policies</h3>
            </div>

            <div className="rounded-lg border-2 border-blue-300 bg-blue-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">excluded for capital gains tax purposes</span>
                <span className="text-xs font-semibold text-blue-600">[All 6 columns]</span>
              </div>
              <p className="text-sm font-medium text-ink">"Pure risk policies are excluded for capital gains tax purposes."</p>
            </div>
          </div>
        </section>

        {/* TABLE 2: CGT Implications */}
        <section className="mb-16">
          <div className="mb-8 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-ink">TABLE 2: Business Assurance: Capital gains tax (CGT) implications</h2>
            </div>
          </div>

          {/* ROW 1: Policy proceeds */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-blue-50 p-3">
              <Shield className="h-5 w-5 text-blue-600" />
              <h3 className="text-sm font-bold text-ink">ROW 1: Policy proceeds</h3>
            </div>

            <div className="rounded-lg border-2 border-blue-300 bg-blue-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">excluded for CGT purposes</span>
                <span className="text-xs font-semibold text-blue-600">[All 6 columns]</span>
              </div>
              <p className="text-sm font-medium text-ink">"Pure risk policies are excluded for CGT purposes."</p>
            </div>
          </div>

          {/* ROW 2: Other CGT implications */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-blue-50 p-3">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <h3 className="text-sm font-bold text-ink">ROW 2: Other CGT implications</h3>
            </div>

            <div className="grid grid-cols-[150px_repeat(6,1fr)] gap-3">
              <div className="flex items-center rounded-lg bg-paper-2 p-3">
                <p className="text-xs font-semibold text-ink">Other CGT implications</p>
              </div>

              {/* C1 */}
              <div className="rounded-lg border border-blue-200 bg-white p-3">
                <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">CGT will be payable</span>
                <ul className="mt-2 space-y-1 text-[11px] text-ink/80">
                  <li>• The sale of shares will be a deemed disposal for CGT purposes.</li>
                  <li>• If a gain is realised due to the sale of shares, the estate will be liable for CGT.</li>
                </ul>
              </div>

              {/* C2 */}
              <div className="rounded-lg border border-purple-200 bg-white p-3">
                <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">CGT will be payable</span>
                <p className="mt-2 text-[11px] text-ink/80">"Where the purchase price is accounted for as a return of CTC (therefore the necessary resolution was passed and the balance sheet allowed for this option), CGT will be payable."</p>
              </div>

              {/* C3 + C4 + C5 + C6 MERGED */}
              <div className="col-span-4 rounded-lg border-2 border-green-300 bg-green-50/50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-800">No CGT implications</span>
                  <span className="text-[10px] font-semibold text-green-600">[C3 + C4 + C5 + C6]</span>
                </div>
                <p className="text-sm font-medium text-ink">"No CGT implications."</p>
              </div>
            </div>
          </div>
        </section>

        {/* TABLE 3: Other Tax Implications */}
        <section className="mb-16">
          <div className="mb-8 rounded-lg bg-gradient-to-r from-orange-50 to-orange-100 p-6">
            <div className="flex items-center gap-3">
              <Percent className="h-8 w-8 text-orange-600" />
              <h2 className="text-2xl font-bold text-ink">TABLE 3: Business Assurance: Other tax implications</h2>
            </div>
          </div>

          {/* ROW 1: Other tax implications */}
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2 rounded-lg bg-orange-50 p-3">
              <Percent className="h-5 w-5 text-orange-600" />
              <h3 className="text-sm font-bold text-ink">ROW 1: Other tax implications</h3>
            </div>

            <div className="grid grid-cols-[150px_repeat(6,1fr)] gap-3">
              <div className="flex items-center rounded-lg bg-paper-2 p-3">
                <p className="text-xs font-semibold text-ink">Other tax implications</p>
              </div>

              {/* C1 */}
              <div className="rounded-lg border border-blue-200 bg-white p-3">
                <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">Donations tax can be relevant</span>
                <ul className="mt-2 space-y-1 text-[11px] text-ink/80">
                  <li>• Donations tax can be relevant where a buyer pays an inflated purchase price for the business interest. This will be in instances where deliberate overinsurance took place.</li>
                  <li className="flex items-center gap-1 text-blue-600">
                    <AlertCircle className="h-3 w-3" />
                    <span>(See FAQ section for a more detailed discussion)</span>
                  </li>
                </ul>
              </div>

              {/* C2 */}
              <div className="rounded-lg border border-purple-200 bg-white p-3">
                <span className="mb-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">subject to dividends withholding tax at 20%</span>
                <p className="mt-2 text-[11px] text-ink/80">"Where the purchase price is not seen as the return of CTC, the purchase price will be a deemed dividend in terms of the Income Tax Act and it will be subject to dividends withholding tax at 20%."</p>
              </div>

              {/* C3 + C4 + C5 + C6 MERGED */}
              <div className="col-span-4 rounded-lg border-2 border-gray-300 bg-gray-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-800">No other taxes applicable</span>
                  <span className="text-[10px] font-semibold text-gray-600">[C3 + C4 + C5 + C6]</span>
                </div>
                <p className="text-sm font-medium text-ink">"No other taxes applicable."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Connectors Note */}
        <section className="mb-8 rounded-lg border border-line bg-paper-2 p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-ink">
            <AlertCircle className="h-5 w-5 text-brass" />
            Key Relationships
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-4">
              <p className="mb-2 text-xs font-semibold text-ink">Share Buyback (C2) CGT-Tax Link:</p>
              <p className="text-xs text-ink/70">If purchase price is accounted for as return of CTC → CGT payable (Table 2). If not → deemed dividend subject to 20% withholding tax (Table 3).</p>
            </div>
            <div className="rounded-lg border border-line bg-white p-4">
              <p className="mb-2 text-xs font-semibold text-ink">Section 11(w)(ii) Flow:</p>
              <p className="text-xs text-ink/70">If premiums ARE tax deductible (Table 1) → Proceeds included in gross income. If premiums NOT tax deductible → Exemption applies per Section 10(1)(gH).</p>
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <section className="border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold">Need Expert Tax Planning for Your Business Insurance?</h2>
          <p className="mb-8 text-lg text-paper/80">
            Our specialists can help you structure your business assurance to optimize tax efficiency and compliance.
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
