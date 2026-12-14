import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Users, PiggyBank, Coins, Calculator, Heart, Car, Briefcase, Building2, Globe, TrendingUp, Home, Scale, Fuel, Wine, Landmark, FileText, AlertCircle, CheckCircle2, Pin } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/tax-guide")({
  head: () => ({
    meta: [
      { title: "BUDGET 2026 TAX GUIDE | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Complete South African tax reference guide for 2026/27 - rates, thresholds, deductions, and levies",
      },
      { property: "og:title", content: "BUDGET 2026 TAX GUIDE | Wealth Journey Solutions" },
      { property: "og:description", content: "SARS tax pocket guide for individuals, employers and business owners" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TaxGuidePage,
});

const zones = [
  { id: 'zone-a', label: 'A: Individuals & Trusts', color: 'blue' },
  { id: 'zone-b', label: 'B: Retirement & Lump Sums', color: 'green' },
  { id: 'zone-c', label: 'C: Investment Income & Exemptions', color: 'purple' },
  { id: 'zone-d', label: 'D: Deductions', color: 'orange' },
  { id: 'zone-e', label: 'E: Allowances & Fringe Benefits', color: 'red' },
  { id: 'zone-f', label: 'F: Business Taxes', color: 'indigo' },
  { id: 'zone-g', label: 'G: Capital Gains, Dividends & Withholding', color: 'pink' },
  { id: 'zone-h', label: 'H: Other Taxes, Interest Rates & Budget Highlights', color: 'gray' },
];

function TaxGuidePage() {
  const [activeZone, setActiveZone] = useState('zone-a');

  useEffect(() => {
    const handleScroll = () => {
      const sections = zones.map(z => document.getElementById(z.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveZone(zones[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToZone = (zoneId: string) => {
    const element = document.getElementById(zoneId);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,167,96,0.08),transparent_70%)]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/services" className="eyebrow inline-flex items-center gap-2 text-brass-light hover:text-brass transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>
          <h1 className="mt-5 text-4xl font-bold md:text-5xl">BUDGET 2026 TAX GUIDE</h1>
          <p className="mt-4 text-lg text-paper/80">(SARS, "At Your Service")</p>
          <p className="mt-4 max-w-3xl text-base text-paper/90">
            This SARS tax pocket guide summarises the most important information relating to taxes, duties, and levies for 2026/27.
          </p>
        </div>
      </section>

      {/* Sticky Navigation */}
      <section className="sticky top-16 z-40 border-b border-line bg-paper shadow-sm">
        <div className="mx-auto max-w-7xl overflow-x-auto px-6">
          <div className="flex gap-1 py-2">
            {zones.map((zone) => (
              <button
                key={zone.id}
                onClick={() => scrollToZone(zone.id)}
                className={`whitespace-nowrap rounded px-3 py-2 text-xs font-medium transition-all ${
                  activeZone === zone.id
                    ? 'bg-ink text-paper'
                    : 'text-ink/60 hover:bg-paper-2 hover:text-ink'
                }`}
              >
                {zone.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12">
        
        {/* ZONE A: INDIVIDUALS & TRUSTS */}
        <section id="zone-a" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Users className="h-8 w-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-ink">Zone A: Individuals & Trusts</h2>
          </div>

          {/* SECTION A1 */}
          <div className="mb-10 rounded-lg border border-blue-200 bg-blue-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-blue-900">INCOME TAX: INDIVIDUALS AND TRUSTS</h3>
            <p className="mb-4 text-sm text-ink">Tax rates from 1 March 2026 to 28 February 2027:</p>
            
            <div className="mb-6 overflow-x-auto">
              <p className="mb-2 text-sm font-semibold text-ink">Individuals and Special Trusts</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="border border-blue-700 p-3 text-left text-sm">Taxable Income (R)</th>
                    <th className="border border-blue-700 p-3 text-left text-sm">Rate of Tax</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">1 – 245 100</td>
                    <td className="border border-line p-3 text-sm">18% of taxable income</td>
                  </tr>
                  <tr className="bg-blue-50/50">
                    <td className="border border-line p-3 text-sm">245 101 – 383 100</td>
                    <td className="border border-line p-3 text-sm">44 118 + 26% of taxable income above 245 100</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">383 101 – 530 200</td>
                    <td className="border border-line p-3 text-sm">79 998 + 31% of taxable income above 383 100</td>
                  </tr>
                  <tr className="bg-blue-50/50">
                    <td className="border border-line p-3 text-sm">530 201 – 695 800</td>
                    <td className="border border-line p-3 text-sm">125 599 + 36% of taxable income above 530 200</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">695 801 – 887 000</td>
                    <td className="border border-line p-3 text-sm">185 215 + 39% of taxable income above 695 800</td>
                  </tr>
                  <tr className="bg-blue-50/50">
                    <td className="border border-line p-3 text-sm">887 001 – 1 878 600</td>
                    <td className="border border-line p-3 text-sm">259 783 + 41% of taxable income above 887 000</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">1 878 601 and above</td>
                    <td className="border border-line p-3 text-sm">666 339 + 45% of taxable income above 1 878 600</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mb-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-blue-200 bg-white p-4">
                <h4 className="mb-3 text-sm font-bold text-blue-900">Rebates for individuals</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Primary:</span>
                    <span className="font-semibold">R17 820</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Secondary (persons 65 years and older):</span>
                    <span className="font-semibold">R9 765</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tertiary (persons 75 years and older):</span>
                    <span className="font-semibold">R3 249</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-blue-200 bg-white p-4">
                <h4 className="mb-3 text-sm font-bold text-blue-900">Tax Threshold by Age</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Below age 65:</span>
                    <span className="font-semibold">R99 000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Age 65 to below 75:</span>
                    <span className="font-semibold">R153 250</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Age 75 and above:</span>
                    <span className="font-semibold">R171 300</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border-2 border-blue-400 bg-blue-100 p-4">
              <p className="text-sm font-semibold text-ink">Trusts (other than Special Trusts) rate of tax = 45%</p>
            </div>
          </div>

          {/* SECTION A2 */}
          <div className="rounded-lg border border-blue-200 bg-blue-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-blue-900">Provisional Tax</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink">
              A provisional taxpayer is any person who earns income that is not remuneration, an allowance, or advance payable by the person's principal; or who earns income by way of remuneration from an unregistered employer. An individual is not required to pay provisional tax if he or she does not carry on any business, and the individual's taxable income:
            </p>

            <div className="mb-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-blue-300 bg-white p-4">
                <CheckCircle2 className="mb-2 h-5 w-5 text-blue-600" />
                <p className="text-sm text-ink">will not exceed the tax threshold for the tax year; or</p>
              </div>
              <div className="rounded-lg border border-blue-300 bg-white p-4">
                <CheckCircle2 className="mb-2 h-5 w-5 text-blue-600" />
                <p className="text-sm text-ink">from interest, dividends, foreign dividends, rental from the letting of fixed property, and remuneration from an unregistered employer, will be R30 000 or less for the tax year.</p>
              </div>
            </div>

            <p className="mb-3 text-sm text-ink">Provisional taxpayers must submit an estimation of total taxable income for the year of assessment.</p>
            
            <div className="rounded-lg border-2 border-blue-400 bg-blue-100 p-3">
              <p className="text-sm font-semibold text-ink">Deceased estates are not provisional taxpayers.</p>
            </div>
          </div>
        </section>

        {/* ZONE B: RETIREMENT & LUMP SUMS */}
        <section id="zone-b" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <PiggyBank className="h-8 w-8 text-green-600" />
            <h2 className="text-3xl font-bold text-ink">Zone B: Retirement & Lump Sums</h2>
          </div>

          {/* SECTION B1 */}
          <div className="mb-10 rounded-lg border border-green-200 bg-green-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-green-900">Retirement Fund Lump Sum Withdrawal Benefits</h3>
            
            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-green-900 text-white">
                    <th className="border border-green-700 p-3 text-left text-sm">Taxable Income (R)</th>
                    <th className="border border-green-700 p-3 text-left text-sm">Rate of Tax</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">1 – 27 500</td>
                    <td className="border border-line p-3 text-sm">0% of taxable income</td>
                  </tr>
                  <tr className="bg-green-50/50">
                    <td className="border border-line p-3 text-sm">27 501 – 726 000</td>
                    <td className="border border-line p-3 text-sm">18% of taxable income above 27 500</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">726 001 – 1 089 000</td>
                    <td className="border border-line p-3 text-sm">125 730 + 27% of taxable income above 726 000</td>
                  </tr>
                  <tr className="bg-green-50/50">
                    <td className="border border-line p-3 text-sm">1 089 001 and above</td>
                    <td className="border border-line p-3 text-sm">223 740 + 36% of taxable income above 1 089 000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-ink">
              Retirement fund lump sum withdrawal benefits consist of lump-sums from a pension, pension preservation, provident, provident preservation, or retirement annuity fund upon withdrawal (including assignment in terms of a divorce order).
            </p>

            <p className="mb-3 text-sm font-semibold text-ink">Tax on a specific retirement fund lump sum withdrawal benefit (lump sum X) is equal to:</p>
            
            <div className="mb-3 rounded-lg border border-green-300 bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">1</div>
                <p className="text-sm text-ink">The tax determined by applying the tax table to the aggregate of lump-sum X, plus all other retirement fund lump sum withdrawal benefits accruing from March 2009, all retirement fund lump sum benefits accruing from October 2007, and all severance benefits accruing from March 2011;</p>
              </div>
            </div>

            <div className="mb-3 flex justify-center">
              <div className="rounded-full bg-green-600 p-2">
                <p className="text-sm font-bold text-white">less:</p>
              </div>
            </div>

            <div className="rounded-lg border border-green-300 bg-white p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">2</div>
                <p className="text-sm text-ink">The tax determined by applying the tax table to the aggregate of all retirement fund lump sum withdrawal benefits accruing before lump-sum X from March 2009; all retirement fund lump sum benefits accruing from October 2007; and all severance benefits accruing from March 2011.</p>
              </div>
            </div>
          </div>

          {/* SECTION B2 */}
          <div className="rounded-lg border border-green-200 bg-green-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-green-900">Retirement Fund Lump Sum Benefits or Severance Benefits</h3>
            
            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-green-900 text-white">
                    <th className="border border-green-700 p-3 text-left text-sm">Taxable Income (R)</th>
                    <th className="border border-green-700 p-3 text-left text-sm">Rate of Tax</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">1 – 550 000</td>
                    <td className="border border-line p-3 text-sm">0% of taxable income</td>
                  </tr>
                  <tr className="bg-green-50/50">
                    <td className="border border-line p-3 text-sm">550 001 – 770 000</td>
                    <td className="border border-line p-3 text-sm">18% of taxable income above 550 000</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">770 001 – 1 155 000</td>
                    <td className="border border-line p-3 text-sm">39 600 + 27% of taxable income above 770 000</td>
                  </tr>
                  <tr className="bg-green-50/50">
                    <td className="border border-line p-3 text-sm">1 155 001 and above</td>
                    <td className="border border-line p-3 text-sm">143 550 + 36% of taxable income above 1 155 000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-ink">
              Retirement fund lump sum benefits consist of lump-sums from a pension, pension preservation, provident, provident preservation, or retirement annuity fund on death, retirement, or termination of employment due to reaching the age of 55, sickness, accident, injury, incapacity, redundancy, or termination of the employer's trade.
            </p>

            <p className="mb-4 text-sm leading-relaxed text-ink">
              Severance benefits consist of lump-sums from or by arrangement with an employer because of relinquishment, termination, loss, repudiation, cancellation, or variation of a person's office or employment.
            </p>

            <p className="mb-3 text-sm font-semibold text-ink">Tax on a specific retirement fund lump sum benefit or a severance benefit (lump sum or severance benefit Y) is equal to:</p>
            
            <div className="mb-3 rounded-lg border border-green-300 bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">1</div>
                <p className="text-sm text-ink">The tax determined by applying the tax table to the aggregate of amount Y, plus all other retirement fund lump sum benefits accruing from October 2007, all retirement fund lump sum withdrawal benefits accruing from March 2009, and all other severance benefits accruing from March 2011;</p>
              </div>
            </div>

            <div className="mb-3 flex justify-center">
              <div className="rounded-full bg-green-600 p-2">
                <p className="text-sm font-bold text-white">less:</p>
              </div>
            </div>

            <div className="rounded-lg border border-green-300 bg-white p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">2</div>
                <p className="text-sm text-ink">The tax determined by applying the tax table to the aggregate of all retirement fund lump sum benefits accruing before lump-sum Y from October 2007; all retirement fund lump sum withdrawal benefits accruing from March 2009; and all severance benefits accruing before severance benefit Y from March 2011.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ZONE C: INVESTMENT INCOME & EXEMPTIONS */}
        <section id="zone-c" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Coins className="h-8 w-8 text-purple-600" />
            <h2 className="text-3xl font-bold text-ink">Zone C: Investment Income & Exemptions</h2>
          </div>

          {/* SECTION C1 - with emphasis */}
          <div className="mb-6 rounded-lg border-2 border-purple-300 bg-purple-50/50 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Pin className="h-5 w-5 text-purple-600" />
              <h3 className="text-xl font-bold text-purple-900">Tax-Free Investments</h3>
            </div>
            <p className="mb-2 text-sm leading-relaxed text-ink">
              Investments in tax free investment financial instruments or policies by individuals, deceased estates, and insolvent estates of individuals are limited to <span className="font-bold underline decoration-purple-400 decoration-2">R46 000</span> per tax year.
            </p>
            <p className="text-sm leading-relaxed text-ink">
              Amounts received by or accrued on tax free investments are exempt from income tax (including tax on capital gains).
            </p>
          </div>

          {/* SECTION C2 */}
          <div className="mb-6 rounded-lg border border-purple-200 bg-purple-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-purple-900">Dividends</h3>
            <p className="text-sm leading-relaxed text-ink">
              Dividends received by individuals from South African companies are generally exempt from income tax, but dividends tax, at a rate of 20%, must be withheld by the entities paying the dividends to the individuals. Dividends received by South African–resident individuals from REITs (listed and regulated property-owning companies) are subject to income tax, and non-residents in receipt of those dividends are subject only to dividends tax.
            </p>
          </div>

          {/* SECTION C3 */}
          <div className="mb-6 rounded-lg border border-purple-200 bg-purple-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-purple-900">Foreign Dividends</h3>
            <p className="text-sm leading-relaxed text-ink">
              Most foreign dividends received from foreign companies by individuals (if the shareholding amounts to less than 10% in the foreign company) are taxable at a maximum effective rate of 20%. No deductions are allowed for expenditure to produce foreign dividends.
            </p>
          </div>

          {/* SECTION C4 */}
          <div className="rounded-lg border border-purple-200 bg-purple-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-purple-900">Interest Exemptions</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink">
              An exemption from income tax applies to interest from a South African source, earned by any natural person under 65 years of age or by an estate of a deceased person, up to R23 800 per annum. For persons who are 65 years and older, this exemption applies to interest of up to R34 500 per annum.
            </p>
            <p className="text-sm leading-relaxed text-ink">
              Also exempt from income tax is interest earned by non-residents who are not physically present in South Africa for more than 183 days during the 12-month period before the interest accrues or is received. Moreover, the exemption applies only if the interest-bearing debt is not effectively connected to a permanent establishment (such as a fixed place of business) in South Africa.
            </p>
          </div>
        </section>

        {/* ZONE D: DEDUCTIONS */}
        <section id="zone-d" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Calculator className="h-8 w-8 text-orange-600" />
            <h2 className="text-3xl font-bold text-ink">Zone D: Deductions</h2>
          </div>

          {/* SECTION D1 */}
          <div className="mb-6 rounded-lg border border-orange-200 bg-orange-50/30 p-6">
            <h3 className="mb-3 text-lg font-bold italic text-orange-900">Retirement Fund Contributions</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink">
              Amounts contributed to pension, provident, and retirement annuity funds during a year of assessment are deductible by members of those funds. Amounts contributed by employers and taxed as fringe benefits are treated as contributions by the individual employees.
            </p>
            <p className="text-sm leading-relaxed text-ink">
              The deduction is limited to 27.5% of the greater of the amount of remuneration for employees' tax, or taxable income (both exclude retirement fund lump sums and severance benefits). The deduction is further limited to the lower of R430 000 or 27.5% of taxable income, before the inclusion of a taxable capital gain. Any contributions exceeding the limitations are carried forward to the immediately following year of assessment, and are deemed to be contributed in that following year. The amounts carried forward are reduced by contributions set off against retirement fund lump sums and retirement annuities.
            </p>
          </div>

          {/* SECTION D2 */}
          <div className="mb-6 rounded-lg border border-orange-200 bg-orange-50/30 p-6">
            <h3 className="mb-3 text-lg font-bold italic text-orange-900">Medical and Disability Expenses</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink">
              In determining tax payable, individuals can deduct a rebate based on monthly contributions to medical schemes. The rebate can be used only by the individual who paid the contributions, up to R376 for each of the first two persons covered by those medical schemes, and R254 for each additional dependant. This rebate is referred to as a medical scheme fees tax credit.
            </p>
            <p className="mb-3 text-sm leading-relaxed text-ink">A further rebate that is available for medical expenses is the additional medical expenses tax credit. In the case of:</p>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-orange-300 bg-white p-4">
                <p className="text-sm leading-relaxed text-ink">An individual who is 65 years and older, or an individual, his or her spouse, or his or her child, who is a person with a disability, the individual is allowed a medical expenses tax credit to the value of 33.3% of the sum of qualifying medical expenses paid by the individual, and the amount by which the medical-scheme contributions paid by the individual exceeds three times the medical scheme fees tax credits for the tax year; or</p>
              </div>
              <div className="rounded-lg border border-orange-300 bg-white p-4">
                <p className="text-sm leading-relaxed text-ink">Any other individual, who is allowed a medical expenses tax credit to the value of 25% of the sum of the qualifying medical expenses paid by the individual, and the amount by which the medical scheme contributions paid by the individual exceeds four times the medical scheme fees tax credits for the tax year, limited to the amount that exceeds 7.5% of taxable income (excluding retirement fund lump sums and severance benefits).</p>
              </div>
            </div>
          </div>

          {/* SECTION D3 */}
          <div className="rounded-lg border border-orange-200 bg-orange-50/30 p-6">
            <h3 className="mb-3 text-lg font-bold italic text-orange-900">Donations</h3>
            <p className="text-sm leading-relaxed text-ink">
              Deductions for donations to certain public benefit organisations are limited to 10% of taxable income (excluding retirement fund lump sums and severance benefits). The amount of donations exceeding 10% of the taxable income is treated as a donation to qualifying public benefit organisations in the following tax year.
            </p>
          </div>
        </section>

        {/* ZONE E: ALLOWANCES & FRINGE BENEFITS */}
        <section id="zone-e" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Car className="h-8 w-8 text-red-600" />
            <h2 className="text-3xl font-bold text-ink">Zone E: Allowances & Fringe Benefits</h2>
          </div>

          {/* SECTION E1a */}
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-red-900">Subsistence Allowances and Advances</h3>
            <p className="mb-3 text-sm leading-relaxed text-ink">
              If the recipient of a subsistence allowance or advance is obliged to spend at least one night away from his or her usual place of residence because of business, and the accommodation to which that allowance or advance relates is in the Republic of South Africa, and the allowance or advance is granted to pay for:
            </p>
            
            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-red-300 bg-white p-3">
                <p className="text-sm text-ink">Meals and incidental costs, an amount of R595 is deemed to have been expended per day; or</p>
              </div>
              <div className="rounded-lg border border-red-300 bg-white p-3">
                <p className="text-sm text-ink">Incidental costs only, an amount of R184 is deemed to have been expended per day.</p>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-ink">
              If the accommodation to which that allowance or advance relates is outside the Republic of South Africa, a specific amount per country is deemed to have been expended. Details of these amounts are published on the SARS website (www.sars.gov.za), under the Legal Counsel {`>`} Secondary Legislation {`>`} Income Tax Notices webpages.
            </p>

            <p className="text-sm leading-relaxed text-ink">
              If the recipient of the subsistence allowance or advance must spend a part of a day away from his or her usual place of work or employment on official business, a reimbursement or advance for expenditure actually incurred by the recipient is exempt. This exemption applies if the recipient is allowed by his or her principal to incur expenditure on meals and other incidental costs for that part of the day, and the amount of the reimbursement does not exceed R184.
            </p>
          </div>

          {/* SECTION E1b */}
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-red-900">Travelling Allowance</h3>
            <p className="mb-4 text-sm text-ink">Rates per kilometre, which can be used to determine the allowable deduction for business travel against an allowance or advance where actual costs are not claimed, are determined using the following table.</p>
            
            <div className="mb-6 overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="bg-red-900 text-white">
                    <th className="border border-red-700 p-2 text-left">Value of the Vehicle (Including VAT) (R)</th>
                    <th className="border border-red-700 p-2 text-right">Fixed Cost (R p.a.)</th>
                    <th className="border border-red-700 p-2 text-right">Fuel Cost (c/km)</th>
                    <th className="border border-red-700 p-2 text-right">Maintenance Cost (c/km)</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-2">0 – 115 000</td>
                    <td className="border border-line p-2 text-right">38 344</td>
                    <td className="border border-line p-2 text-right">132.9</td>
                    <td className="border border-line p-2 text-right">49.1</td>
                  </tr>
                  <tr className="bg-red-50/50">
                    <td className="border border-line p-2">115 001 – 230 000</td>
                    <td className="border border-line p-2 text-right">68 487</td>
                    <td className="border border-line p-2 text-right">148.4</td>
                    <td className="border border-line p-2 text-right">61.4</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-2">230 001 – 345 000</td>
                    <td className="border border-line p-2 text-right">98 689</td>
                    <td className="border border-line p-2 text-right">161.2</td>
                    <td className="border border-line p-2 text-right">67.8</td>
                  </tr>
                  <tr className="bg-red-50/50">
                    <td className="border border-line p-2">345 001 – 460 000</td>
                    <td className="border border-line p-2 text-right">125 393</td>
                    <td className="border border-line p-2 text-right">173.4</td>
                    <td className="border border-line p-2 text-right">74.0</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-2">460 001 – 575 000</td>
                    <td className="border border-line p-2 text-right">152 097</td>
                    <td className="border border-line p-2 text-right">185.5</td>
                    <td className="border border-line p-2 text-right">86.9</td>
                  </tr>
                  <tr className="bg-red-50/50">
                    <td className="border border-line p-2">575 001 – 690 000</td>
                    <td className="border border-line p-2 text-right">180 078</td>
                    <td className="border border-line p-2 text-right">212.8</td>
                    <td className="border border-line p-2 text-right">102.0</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-2">690 001 – 805 000</td>
                    <td className="border border-line p-2 text-right">208 106</td>
                    <td className="border border-line p-2 text-right">216.5</td>
                    <td className="border border-line p-2 text-right">114.5</td>
                  </tr>
                  <tr className="bg-red-50/50">
                    <td className="border border-line p-2">805 001 – 920 000</td>
                    <td className="border border-line p-2 text-right">237 679</td>
                    <td className="border border-line p-2 text-right">220.1</td>
                    <td className="border border-line p-2 text-right">126.9</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-2">exceeding 920 000</td>
                    <td className="border border-line p-2 text-right">237 679</td>
                    <td className="border border-line p-2 text-right">220.1</td>
                    <td className="border border-line p-2 text-right">126.9</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mb-4 rounded-lg border-2 border-red-400 bg-red-100 p-4">
              <p className="mb-2 text-sm font-bold text-red-900">Note:</p>
              <ul className="space-y-2 text-sm text-ink">
                <li>• 80% of the travelling allowance must be included in the employee's remuneration to calculate PAYE. The percentage is reduced to 20% if the employer is satisfied that at least 80% of the use of the motor vehicle for the tax year will be for business.</li>
                <li>• No fuel cost is allowed if the employee has not borne the full cost of fuel used in the vehicle, and no maintenance cost can be claimed if the employee has not borne the full cost of maintaining the vehicle (e.g. if the vehicle is covered by a maintenance plan).</li>
                <li>• The fixed cost must be reduced proportionally (pro rata) if the vehicle is used for business for less than a full year.</li>
                <li>• The actual distance travelled during a tax year, and the distance travelled for business, proven by a logbook, are used to determine the costs that are allowed against a travelling allowance.</li>
              </ul>
            </div>

            <p className="mb-3 text-sm leading-relaxed text-ink">
              Alternatively, if an allowance or advance is based on the actual distance travelled by the employee for business, no tax is payable on an allowance paid by an employer to an employee, up to R4.95 per kilometre, regardless of the value of the vehicle.
            </p>

            <p className="text-sm leading-relaxed text-ink">
              However, this alternative is not available if the employer paid the employee other compensation in the form of an allowance or reimbursement (other than for parking or toll fees) regarding the vehicle.
            </p>
          </div>

          {/* SECTION E2 */}
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-red-900">Other Deductions</h3>
            <p className="text-sm leading-relaxed text-ink">
              Other than the deductions set out above, an individual can claim deductions only against employment income or allowances in limited specified situations, e.g. bad debt in respect of salary.
            </p>
          </div>

          {/* SECTION E3 */}
          <div className="rounded-lg border border-red-200 bg-red-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-red-900">Fringe Benefits</h3>
            
            {/* E3a */}
            <div className="mb-6">
              <h4 className="mb-3 text-lg font-bold italic text-red-800">Employer-Owned Vehicles</h4>
              <ul className="space-y-3 text-sm text-ink">
                <li>• The taxable value is 3.5% of the cash cost, including VAT, of each vehicle per month.</li>
                <li>• If the vehicle is:
                  <ul className="ml-6 mt-2 space-y-2">
                    <li>» Under a maintenance plan when the employer acquired it, the taxable value is 3.25% of the determined value; or</li>
                    <li>» Acquired by the employer under an operating lease, the taxable value is the cost incurred by the employer under the operating lease plus the cost of fuel.</li>
                  </ul>
                </li>
                <li>• 80% of the fringe benefit must be included in the employee's remuneration to calculate PAYE. The percentage is reduced to 20% if the employer is satisfied that at least 80% of the use of the motor vehicle for the tax year will be for business.</li>
                <li>• On assessment, the fringe benefit for the tax year is reduced by the ratio of the distance travelled for business, proven by a logbook, divided by the actual distance travelled during the tax year.</li>
                <li>• On assessment, there is further relief for the cost of the licence, insurance, maintenance, and fuel for private travel — if the full cost was borne by the employee, and if the distance travelled for private purposes is proven by a logbook.</li>
              </ul>
            </div>

            {/* E3b */}
            <div className="mb-6">
              <h4 className="mb-3 text-lg font-bold italic text-red-800">Interest-Free or Low-Interest Loans</h4>
              <p className="text-sm text-ink">The difference between interest charged at the official rate and the actual amount of interest charged must be included in gross income.</p>
            </div>

            {/* E3c */}
            <div>
              <h4 className="mb-3 text-lg font-bold italic text-red-800">Residential Accommodation</h4>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                The value of the fringe benefit to be included in gross income must be the lower of the benefit calculated by applying a prescribed formula, or the cost to the employer if the employer does not have full ownership of the accommodation.
              </p>
              <p className="text-sm leading-relaxed text-ink">
                The formula will apply if the accommodation is owned by the employee, but it does not apply to holiday accommodation hired by the employer from non-associated institutions.
              </p>
            </div>
          </div>
        </section>

        {/* ZONE F: BUSINESS TAXES */}
        <section id="zone-f" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Briefcase className="h-8 w-8 text-indigo-600" />
            <h2 className="text-3xl font-bold text-ink">Zone F: Business Taxes</h2>
          </div>

          {/* SECTION F1 */}
          <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-indigo-900">INCOME TAX: COMPANIES</h3>
            <p className="mb-4 text-sm text-ink">The tax rate for companies applies to years of assessment that end on any date from 1 April 2026 to 31 March 2027.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-900 text-white">
                    <th className="border border-indigo-700 p-3 text-left text-sm">Type</th>
                    <th className="border border-indigo-700 p-3 text-left text-sm">Rate of Tax</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">Companies</td>
                    <td className="border border-line p-3 text-sm">27% of taxable income</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION F2 */}
          <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-indigo-900">INCOME TAX: SMALL BUSINESS CORPORATIONS</h3>
            <p className="mb-4 text-sm text-ink">The tax rates for Small Business Corporations apply to years of assessment that end on any date from 1 April 2026 to 31 March 2027.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-900 text-white">
                    <th className="border border-indigo-700 p-3 text-left text-sm">Taxable Income (R)</th>
                    <th className="border border-indigo-700 p-3 text-left text-sm">Rate of Tax (R)</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">1 – 99 000</td>
                    <td className="border border-line p-3 text-sm">0% of taxable income</td>
                  </tr>
                  <tr className="bg-indigo-50/50">
                    <td className="border border-line p-3 text-sm">99 001 – 365 000</td>
                    <td className="border border-line p-3 text-sm">7% of taxable income above 99 000</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">365 001 – 550 000</td>
                    <td className="border border-line p-3 text-sm">18 620 + 21% of taxable income above 365 000</td>
                  </tr>
                  <tr className="bg-indigo-50/50">
                    <td className="border border-line p-3 text-sm">550 001 and above</td>
                    <td className="border border-line p-3 text-sm">57 470 + 27% of the amount above 550 000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION F3 */}
          <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-indigo-900">TURNOVER TAX FOR MICRO BUSINESSES</h3>
            <p className="mb-4 text-sm text-ink">Turnover Tax applies to individuals from 1 March 2026 to 28 February 2027 and to years assessment of companies that end on any date from 1 April 2026 to 31 March 2027.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-900 text-white">
                    <th className="border border-indigo-700 p-3 text-left text-sm">Taxable Turnover (R)</th>
                    <th className="border border-indigo-700 p-3 text-left text-sm">Rate of Tax (R)</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">1 – 600 000</td>
                    <td className="border border-line p-3 text-sm">0% of taxable turnover</td>
                  </tr>
                  <tr className="bg-indigo-50/50">
                    <td className="border border-line p-3 text-sm">600 001 – 950 000</td>
                    <td className="border border-line p-3 text-sm">1% of taxable turnover above 600 000</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">950 001 – 1 400 000</td>
                    <td className="border border-line p-3 text-sm">3 500 + 2% of taxable turnover above 950 000</td>
                  </tr>
                  <tr className="bg-indigo-50/50">
                    <td className="border border-line p-3 text-sm">1 400 001 and above</td>
                    <td className="border border-line p-3 text-sm">12 500 + 3% of taxable turnover above 1 400 000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION F4 */}
          <div className="rounded-lg border border-indigo-200 bg-indigo-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-indigo-900">RESIDENCE BASIS OF TAXATION</h3>
            <p className="text-sm leading-relaxed text-ink">
              Residents are taxed on their worldwide income, subject to certain exclusions. The general principle is that foreign taxes on foreign-sourced income are allowed as a credit against South African tax payable. This is applicable to individuals, companies, close corporations, trusts, and estates.
            </p>
          </div>
        </section>

        {/* ZONE G: CAPITAL GAINS, DIVIDENDS & WITHHOLDING */}
        <section id="zone-g" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-pink-600" />
            <h2 className="text-3xl font-bold text-ink">Zone G: Capital Gains, Dividends & Withholding</h2>
          </div>

          {/* SECTION G1 - with emphasis */}
          <div className="mb-6 rounded-lg border-2 border-pink-300 bg-pink-50/50 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Pin className="h-5 w-5 text-pink-600" />
              <h3 className="text-xl font-bold text-pink-900">TAXATION OF CAPITAL GAINS</h3>
            </div>
            <p className="mb-4 text-sm text-ink">Capital gains on the disposal of assets are included in taxable income.</p>
            
            <div className="mb-6 grid gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-pink-300 bg-white p-4 text-center">
                <p className="mb-2 text-xs text-ink/70">Individuals and special trusts</p>
                <div className="inline-flex items-center justify-center rounded-full bg-pink-600 px-4 py-2">
                  <span className="text-xl font-bold text-white">18%</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-ink">Maximum Effective Rate of Tax</p>
              </div>
              <div className="rounded-lg border border-pink-300 bg-white p-4 text-center">
                <p className="mb-2 text-xs text-ink/70">Companies</p>
                <div className="inline-flex items-center justify-center rounded-full bg-pink-600 px-4 py-2">
                  <span className="text-xl font-bold text-white">21.6%</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-ink">Maximum Effective Rate of Tax</p>
              </div>
              <div className="rounded-lg border border-pink-300 bg-white p-4 text-center">
                <p className="mb-2 text-xs text-ink/70">Other trusts</p>
                <div className="inline-flex items-center justify-center rounded-full bg-pink-600 px-4 py-2">
                  <span className="text-xl font-bold text-white">36%</span>
                </div>
                <p className="mt-2 text-xs font-semibold text-ink">Maximum Effective Rate of Tax</p>
              </div>
            </div>

            <p className="mb-3 text-sm font-semibold text-ink">Events that trigger a disposal include a sale, donation, exchange, loss, death, and emigration. The following are some of the specific exclusions:</p>
            
            <ul className="space-y-2 text-sm text-ink">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>R3 000 000 gain or loss on the disposal of a primary residence;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>Most personal-use assets;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>Retirement benefits;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>Payments under original long-term insurance policies;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>Annual exclusion of R50 000 capital gain, or capital loss, granted to individuals and special trusts;</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>Small business exclusion from capital gains of R2.7 million for individuals (who are at least 55 years old) when a small business with a market value not exceeding R15 million is disposed of; and</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <span>The annual exclusion for individuals is increased to R440 000 in the year of death.</span>
              </li>
            </ul>
          </div>

          {/* SECTION G2 */}
          <div className="mb-6 rounded-lg border border-pink-200 bg-pink-50/30 p-6">
            <h3 className="mb-3 text-xl font-bold text-pink-900">DIVIDENDS TAX</h3>
            <p className="text-sm leading-relaxed text-ink">
              Dividends tax is a final tax with a rate of 20%, imposed on dividends paid by resident companies, and by non-resident companies on shares listed on the Johannesburg Stock Exchange or other South African–licensed exchanges. Dividends are tax-exempt if the beneficial owner of the dividend is a South African company, retirement fund, or other exempt person. Non-resident beneficial owners of dividends can benefit from reduced tax rates in limited circumstances. Dividends tax must be withheld by companies that pay the taxable dividends, or by regulated intermediaries in the case of dividends on listed shares. The tax on dividends in kind (other than in cash) is payable and is borne by the company that declares and pays the dividend.
            </p>
          </div>

          {/* SECTION G3 */}
          <div className="rounded-lg border border-pink-200 bg-pink-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-pink-900">OTHER WITHHOLDING TAXES</h3>
            <p className="mb-4 text-sm italic text-ink">In limited circumstances, the applicable tax rate may be reduced in terms of a tax treaty with the country of residence of a non-resident.</p>
            
            <div className="mb-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-pink-300 bg-white p-4">
                <div className="mb-2 inline-flex items-center justify-center rounded-full bg-pink-600 px-3 py-1">
                  <span className="text-sm font-bold text-white">15%</span>
                </div>
                <p className="mb-2 text-sm font-bold text-ink">Royalties</p>
                <p className="text-xs text-ink/80">A final tax at a rate of 15% is imposed on the gross amount of royalties from a South African source payable to non-residents.</p>
              </div>
              <div className="rounded-lg border border-pink-300 bg-white p-4">
                <div className="mb-2 inline-flex items-center justify-center rounded-full bg-pink-600 px-3 py-1">
                  <span className="text-sm font-bold text-white">15%</span>
                </div>
                <p className="mb-2 text-sm font-bold text-ink">Interest</p>
                <p className="text-xs text-ink/80">A final tax at a rate of 15% is imposed on interest from a South African source, payable to non-residents. Interest is exempt if it is payable by any sphere of the South African government or bank, or if the debt is listed on a recognised exchange.</p>
              </div>
              <div className="rounded-lg border border-pink-300 bg-white p-4">
                <div className="mb-2 inline-flex items-center justify-center rounded-full bg-pink-600 px-3 py-1">
                  <span className="text-sm font-bold text-white">15%</span>
                </div>
                <p className="mb-2 text-sm font-bold text-ink">Foreign Entertainers and Sportspersons</p>
                <p className="text-xs text-ink/80">A final tax at a rate of 15% is imposed on gross amounts payable to non-residents for activities that they exercise in South Africa as entertainers or sportspersons.</p>
              </div>
            </div>

            <div className="rounded-lg border-2 border-pink-400 bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <Pin className="h-5 w-5 text-pink-600" />
                <p className="text-sm font-bold text-ink">Disposal of Immovable Property</p>
              </div>
              <p className="mb-3 text-sm text-ink">
                A provisional tax is withheld on behalf of non-resident sellers of immovable property in South Africa, to be set off against the normal tax liability of the non-residents. The tax to be withheld from payments to the non-residents is at a rate of 7.5% for a non-resident individual, 10% for a non-resident company, and 15% for a non-resident trust that is selling the immovable property.
              </p>
              <div className="flex gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1">
                  <span className="text-xs font-semibold text-pink-900">Individual: 7.5%</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1">
                  <span className="text-xs font-semibold text-pink-900">Company: 10%</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1">
                  <span className="text-xs font-semibold text-pink-900">Trust: 15%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ZONE H: OTHER TAXES, INTEREST RATES & BUDGET HIGHLIGHTS */}
        <section id="zone-h" className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <Landmark className="h-8 w-8 text-gray-600" />
            <h2 className="text-3xl font-bold text-ink">Zone H: Other Taxes, Interest Rates & Budget Highlights</h2>
          </div>

          {/* SECTION H1 */}
          <div className="mb-10 rounded-lg border border-gray-200 bg-gray-50/30 p-6">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">OTHER TAXES, DUTIES, AND LEVIES</h3>
            
            {/* VAT */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 text-lg font-bold text-gray-900">Value-Added Tax (VAT)</h4>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                VAT is levied at the standard rate of 15% on the supply of goods and services by registered vendors.
              </p>
              <p className="text-sm leading-relaxed text-ink">
                A vendor that makes taxable supplies of more than R2.3 million per annum must register for VAT. A vendor that makes taxable supplies of more than R120 000, but not more than R2.3 million per annum, can apply for voluntary registration. Certain supplies are subject to a zero rate, or are exempt from VAT.
              </p>
            </div>

            {/* Transfer Duty - with emphasis */}
            <div className="mb-6 rounded-lg border-2 border-gray-300 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Pin className="h-5 w-5 text-gray-600" />
                <h4 className="text-lg font-bold text-gray-900">Transfer Duty</h4>
              </div>
              <p className="mb-4 text-sm text-ink">Transfer duty is payable at the following rates on property transactions that are not subject to VAT.</p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="border border-gray-700 p-3 text-left text-sm">Value of Property (R)</th>
                      <th className="border border-gray-700 p-3 text-left text-sm">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="bg-yellow-50/50">
                      <td className="border border-line p-3 text-sm font-semibold">1 – 1 210 000</td>
                      <td className="border border-line p-3 text-sm font-semibold underline decoration-yellow-400 decoration-2">0% of the value</td>
                    </tr>
                    <tr>
                      <td className="border border-line p-3 text-sm">1 210 001 – 1 663 800</td>
                      <td className="border border-line p-3 text-sm">3% of the value above R1 210 000</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-line p-3 text-sm">1 663 801 – 2 329 300</td>
                      <td className="border border-line p-3 text-sm">R13 614 + 6% of the value above R1 663 800</td>
                    </tr>
                    <tr>
                      <td className="border border-line p-3 text-sm">2 329 301 – 2 994 800</td>
                      <td className="border border-line p-3 text-sm">R53 544 + 8% of the value above R2 329 300</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="border border-line p-3 text-sm">2 994 801 – 13 310 000</td>
                      <td className="border border-line p-3 text-sm">R106 784 + 11% of the value above R2 994 800</td>
                    </tr>
                    <tr>
                      <td className="border border-line p-3 text-sm">13 310 001 and above</td>
                      <td className="border border-line p-3 text-sm">R1 241 456 + 13% of the value exceeding R13 310 000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Estate Duty - with emphasis */}
            <div className="mb-6 rounded-lg border-2 border-gray-300 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Pin className="h-5 w-5 text-gray-600" />
                <h4 className="text-lg font-bold text-gray-900">Estate Duty</h4>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                Estate duty is levied on the property of residents and the South African property of non-residents, less allowable deductions. The duty is levied on the dutiable value of an estate, at a rate of 20% on the first R30 million, and at a rate of 25% above R30 million.
              </p>
              <div className="mb-4 flex gap-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
                  <span className="text-xs font-semibold text-gray-900 underline decoration-yellow-400 decoration-2">20% (first R30m)</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1">
                  <span className="text-xs font-semibold text-gray-900 underline decoration-yellow-400 decoration-2">25% (above R30m)</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                A basic deduction of <span className="font-bold underline decoration-yellow-400 decoration-2">R3.5 million</span> is allowed in determining an estate's liability for estate duty, as well as deductions for <span className="font-semibold underline decoration-yellow-400 decoration-2">liabilities</span>, bequests to public benefit organisations, and property accruing to surviving spouses.
              </p>
            </div>

            {/* Donations Tax - with emphasis */}
            <div className="mb-6 rounded-lg border-2 border-gray-300 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <Pin className="h-5 w-5 text-gray-600" />
                <h4 className="text-lg font-bold text-gray-900">Donations Tax</h4>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                Donations tax is levied at a flat rate of <span className="font-bold underline decoration-yellow-400 decoration-2">20%</span> on the cumulative value of property donated since 1 March 2018, not exceeding R30 million; and at a rate of <span className="font-bold underline decoration-yellow-400 decoration-2">25%</span> on the cumulative value of property donated since 1 March 2018, exceeding R30 million.
              </p>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                <span className="font-semibold underline decoration-yellow-400 decoration-2">The first R150 000</span> of property donated during each tax year by a natural person is exempt from donations tax.
              </p>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                In the case of a taxpayer who is not a natural person, the exempt donations are limited to casual gifts not exceeding R20 000 in total per tax year.
              </p>
              <p className="text-sm leading-relaxed text-ink">
                Dispositions between spouses, where the recipient is a tax resident; donations between companies forming part of a South African group of companies; and donations to certain public benefit organisations are exempt from donations tax.
              </p>
            </div>

            {/* Securities Transfer Tax */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 text-lg font-bold text-gray-900">Securities Transfer Tax</h4>
              <p className="text-sm leading-relaxed text-ink">
                Securities transfer tax is imposed at a rate of 0.25% on the transfer of listed or unlisted securities. Securities consist of shares in companies, or of members' interests in close corporations.
              </p>
            </div>

            {/* Skills Development Levy */}
            <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 text-lg font-bold text-gray-900">Skills Development Levy (SDL)</h4>
              <p className="text-sm leading-relaxed text-ink">
                SDL is payable by employers at a rate of 1% of the total remuneration paid to employees. Employers that pay annual remuneration of less than R500 000 are exempt from paying the SDL.
              </p>
            </div>

            {/* Unemployment Insurance */}
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 text-lg font-bold text-gray-900">Unemployment Insurance Contributions</h4>
              <p className="mb-3 text-sm leading-relaxed text-ink">
                Unemployment insurance contributions are payable monthly by employers, based on a contribution of 1% by employers and 1% by employees, based on the employees' remuneration below a certain amount.
              </p>
              <p className="text-sm leading-relaxed text-ink">
                Employers that are not registered for PAYE or SDL must pay the contributions to the Unemployment Insurance Commissioner.
              </p>
            </div>
          </div>

          {/* SECTION H2 */}
          <div className="mb-10 rounded-lg border border-gray-200 bg-gray-50/30 p-6">
            <h3 className="mb-4 text-xl font-bold text-gray-900">SARS INTEREST RATES</h3>
            
            <div className="mb-4 overflow-x-auto">
              <p className="mb-2 text-sm font-semibold text-ink">Rate of Interest (from 1 December 2025)</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border border-gray-700 p-3 text-left text-sm">Rate of Interest (from 1 December 2025)</th>
                    <th className="border border-gray-700 p-3 text-left text-sm">Rate</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">Fringe benefits — interest-free or low-interest loan in rand (official rate)</td>
                    <td className="border border-line p-3 text-sm">7.75% p.a.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto">
              <p className="mb-2 text-sm font-semibold text-ink">Rates of Interest (from 1 March 2026)</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border border-gray-700 p-3 text-left text-sm">Rates of Interest (from 1 March 2026)</th>
                    <th className="border border-gray-700 p-3 text-left text-sm">Rate</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr>
                    <td className="border border-line p-3 text-sm">Late or underpayment of tax</td>
                    <td className="border border-line p-3 text-sm">10.25% p.a.</td>
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="border border-line p-3 text-sm">Refund of overpayment of provisional tax</td>
                    <td className="border border-line p-3 text-sm">6.25% p.a.</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">Refund of tax on successful appeal or where the appeal was conceded by SARS</td>
                    <td className="border border-line p-3 text-sm">10.25% p.a.</td>
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="border border-line p-3 text-sm">Refund of VAT after prescribed period</td>
                    <td className="border border-line p-3 text-sm">10.25% p.a.</td>
                  </tr>
                  <tr>
                    <td className="border border-line p-3 text-sm">Late payment of VAT</td>
                    <td className="border border-line p-3 text-sm">10.25% p.a.</td>
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="border border-line p-3 text-sm">Customs and excise</td>
                    <td className="border border-line p-3 text-sm">10.25% p.a.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION H3 */}
          <div className="rounded-lg border border-gray-200 bg-gray-50/30 p-6">
            <h3 className="mb-6 text-xl font-bold text-gray-900">BUDGET Highlights</h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Users className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Personal Income Tax bracket and rebate adjustments to compensate individuals for the effect of inflation.</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <FileText className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase of VAT compulsory registration threshold to <span className="font-bold">R2.3 million</span></p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <PiggyBank className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase in Tax Free Saving Contributions limit to <span className="font-bold">R46 000</span> per annum</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Wine className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase of <span className="font-bold">3.4%</span> in excise duties on alcoholic beverages and tobacco products.</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Fuel className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase in the general Fuel Levy on petrol by <span className="font-bold">9 cents</span> per litre, and on diesel by <span className="font-bold">8 cents</span> per litre.</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Car className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase in the Road Accident Fund Levy on both petrol and diesel by <span className="font-bold">7 cents</span> per litre.</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Building2 className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Increase in the Carbon Tax on Fuel by <span className="font-bold">5 cents</span> per litre for petrol, and by <span className="font-bold">6 cents</span> per litre for diesel.</p>
                </div>
              </div>

              <div className="flex gap-3 rounded-lg border border-gray-200 bg-white p-4">
                <Coins className="h-6 w-6 shrink-0 text-gray-600" />
                <div>
                  <p className="text-sm text-ink">Further consultation on a national online gambling tax during 2026.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <section className="border-t border-line bg-gray-100 py-8 text-center">
        <p className="text-sm font-semibold text-ink">SARS | At Your Service</p>
      </section>
    </>
  );
}
