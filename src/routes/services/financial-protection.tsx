import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Heart, Briefcase, Home, TrendingUp, CheckCircle2, AlertCircle } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export const Route = createFileRoute("/services/financial-protection")({
  head: () => ({
    meta: [
      { title: "Financial Protection | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Protecting every stage of your financial journey—disability, critical illness, retirement, and estate planning.",
      },
      { property: "og:title", content: "Financial Protection | Wealth Journey Solutions" },
      { property: "og:description", content: "Four situations worth planning for to protect your financial future." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FinancialProtectionPage,
});

const stages = [
  {
    id: 1,
    title: "Disability Cover",
    subtitle: "Your ability to earn is your biggest asset",
    icon: Shield,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    bgImage: "/img/disability-bg.png",
    intro: "We insure the car and the house without thinking twice, but the income that pays for them often goes unprotected.",
    question: "If you couldn't work for six months, or never again, how would the bond, school fees and day-to-day costs be paid?",
    sections: [
      {
        heading: "Income Protection",
        content: "A monthly income if you can't work, temporarily or permanently, so the household budget keeps running."
      },
      {
        heading: "Lump Sum Disability",
        content: "A once-off payment if you're permanently disabled, to settle debt, adapt your home or vehicle, or invest for a future income."
      }
    ],
    note: "Most people need both: the monthly income replaces your salary; the lump sum covers the bigger once-off costs."
  },
  {
    id: 2,
    title: "Critical Illness Cover",
    subtitle: "Surviving a serious illness can be costly",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-50",
    bgImage: "/img/critical-illness-bg.webp",
    question: "If you were diagnosed tomorrow, how would you cover the costs your medical aid doesn't?",
    costs: [
      "Treatment shortfalls",
      "Specialists",
      "Travel and home care",
      "Spouse taking time off"
    ],
    comparison: {
      disability: "Pays when you can't work",
      critical: "Pays when you're diagnosed, whether or not you can still work"
    }
  },
  {
    id: 3,
    title: "Retirement Planning",
    subtitle: "What will replace your income one day?",
    icon: TrendingUp,
    color: "text-green-600",
    bgColor: "bg-green-50",
    bgImage: "/img/retirement-bg.jpg",
    intro: "Retirement could last 20 or 30 years. The earlier you plan, the less you need to save each month.",
    question: "At what age would you like to retire, and on what monthly income (in today's money)?",
    facts: [
      "Retirement could last 20 or 30 years",
      "The earlier you plan, the less you need to save each month",
      "27.5% of income tax-deductible",
      "R430,000 annual cap, up from R350,000"
    ],
    tools: [
      {
        name: "Retirement Annuity",
        description: "Tax-deductible contributions, tax-free growth inside the fund and protection from creditors (Excluded from death taxes)"
      },
      {
        name: "Two-Pot System",
        description: "One-third to a savings pot you can access once a tax year; two-thirds kept for retirement. Withdrawing now reduces income later."
      },
      {
        name: "Tax-Free Savings",
        description: "Up to R46,000 a year (R500,000 lifetime) with no tax on growth: a useful top-up."
      }
    ]
  },
  {
    id: 4,
    title: "Estate Planning",
    subtitle: "When you're no longer here",
    icon: Home,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    bgImage: "/img/estate-planning-bg.webp",
    intro: "Two things need to be in place for your family",
    needs: [
      {
        title: "Enough money to carry on",
        description: "Life cover to settle debts, keep the home and pay for the children's education."
      },
      {
        title: "A plan for your estate",
        description: "So the wealth you've built reaches your loved ones, not tax and costs. (One of the biggest wealth destructions when left to chance)"
      }
    ],
    costs: [
      {
        type: "Estate Duty",
        rate: "20% above R3.5 million"
      },
      {
        type: "Capital Gains Tax",
        rate: "SARS treats death as a sale of all your assets"
      },
      {
        type: "Executor's Fees",
        rate: "3.5% + VAT"
      }
    ],
    example: "On an estate of about R10 million (Includes life and savings policies): R1.3m estate duty alone, and your family needs the cash to pay it. SARS is first in line, before your loved ones, failing which, assets get sold.",
    solutions: [
      "An up-to-date will",
      "The right life cover in the right hands",
      "Using your marriage regime correctly",
      "Tax-free donations of R150,000 per person a year",
      "A properly structured trust, where it makes sense"
    ],
    question: "Do you have a current will? And when you picture your estate being handed over to heirs one day, what matters most to you?"
  }
];

function FinancialProtectionPage() {
  const [activeStage, setActiveStage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Intersection Observer for DYNAMIC scroll animations (up AND down)
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '-50px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Element is entering viewport - ANIMATE IN
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('is-hidden');
        } else {
          // Element is leaving viewport - ANIMATE OUT
          entry.target.classList.remove('is-visible');
          entry.target.classList.add('is-hidden');
        }
      });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeStage]);

  return (
    <>
      {/* Hero Section with Real People */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-24 text-paper md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/hero-financial-protection.jpg" 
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
          <h1 
            className={`mt-5 max-w-4xl text-5xl font-bold leading-tight transition-all duration-1000 md:text-6xl lg:text-7xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Protecting every stage of your financial journey
          </h1>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-paper/90">
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Shield className="h-5 w-5 text-brass" />
              <span>Disability</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Heart className="h-5 w-5 text-brass" />
              <span>Critical Illness</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <TrendingUp className="h-5 w-5 text-brass" />
              <span>Retirement</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Home className="h-5 w-5 text-brass" />
              <span>Estate Planning</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction with background image */}
      <section className="relative border-b border-line py-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img 
            src="/img/intro-section-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/90 to-paper/95"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6 text-center scroll-animate slide-up slow">
          <p className="text-xl leading-relaxed text-ink/80 md:text-2xl font-medium">
            We insure the car and the house without thinking twice, but the income that pays for them often goes unprotected. 
            Your ability to earn is your biggest asset.
          </p>
          <p className="mt-4 text-lg text-ink/60">
            By the end of our conversation, you'll know where you're protected and where there might be gaps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <span className="rounded-full bg-ink/5 px-4 py-2 font-medium text-ink">Single Professional</span>
            <span className="rounded-full bg-ink/5 px-4 py-2 font-medium text-ink">Married</span>
            <span className="rounded-full bg-ink/5 px-4 py-2 font-medium text-ink">Parenthood</span>
            <span className="rounded-full bg-ink/5 px-4 py-2 font-medium text-ink">Looming Retirement</span>
            <span className="rounded-full bg-ink/5 px-4 py-2 font-medium text-ink">Retired</span>
          </div>
        </div>
      </section>

      {/* Four Stages Navigation */}
      <section className="sticky top-16 z-40 border-b border-line bg-paper shadow-sm">
        <div className="mx-auto max-w-7xl overflow-x-auto px-6">
          <div className="flex gap-1 py-2">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                onClick={() => setActiveStage(index)}
                className={`flex items-center gap-2 whitespace-nowrap rounded px-4 py-2 text-sm font-medium transition-all ${
                  activeStage === index
                    ? 'bg-ink text-paper'
                    : 'text-ink/60 hover:bg-paper-2 hover:text-ink'
                }`}
              >
                <stage.icon className="h-4 w-4" />
                Stage {stage.id}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stage Content */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        {stages.map((stage, index) => (
          <section
            key={stage.id}
            id={`stage-${stage.id}`}
            className={`mb-20 transition-all duration-700 ${
              activeStage === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
            }`}
          >
            {/* Stage Header with Background Image */}
            <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-ink via-charcoal to-ink p-10 text-center text-paper">
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={stage.bgImage} 
                  alt="" 
                  className="h-full w-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-ink/70 via-charcoal/60 to-ink/70"></div>
              </div>
              
              <div className={`relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full ${stage.bgColor} backdrop-blur-sm`}>
                <stage.icon className={`h-10 w-10 ${stage.color}`} />
              </div>
              <div className="relative z-10 eyebrow mb-2 text-brass-light">Stage {stage.id}</div>
              <h2 className="relative z-10 text-4xl font-bold">{stage.title}</h2>
              <p className="relative z-10 mt-2 text-xl text-paper/90">{stage.subtitle}</p>
              {stage.intro && (
                <p className="relative z-10 mt-4 text-base text-paper/75 max-w-2xl mx-auto">{stage.intro}</p>
              )}
            </div>

            {/* Question Card */}
            <div className="scroll-animate fade-scale group mb-10 transform rounded-lg border-2 border-brass/20 bg-gradient-to-br from-brass/5 to-transparent p-8 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:border-brass/40 hover:shadow-xl">
              <div className="flex items-start gap-4">
                <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-brass">Question to Consider</p>
                  <p className="mt-2 text-lg leading-relaxed text-ink">{stage.question}</p>
                </div>
              </div>
            </div>

            {/* Stage 1: Disability */}
            {stage.id === 1 && stage.sections && (
              <div className="grid gap-6 md:grid-cols-2">
                {stage.sections.map((section, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-brass hover:shadow-xl`}
                  >
                    {/* Subtle icon background */}
                    <div className="absolute right-4 top-4 opacity-5">
                      <Shield className="h-20 w-20" />
                    </div>
                    <h3 className="relative mb-3 text-xl font-bold text-ink">{section.heading}</h3>
                    <p className="relative leading-relaxed text-ink/75">{section.content}</p>
                  </div>
                ))}
              </div>
            )}
            {stage.id === 1 && stage.note && (
              <div className="scroll-animate slide-up mt-6 rounded-lg bg-blue-50 p-6 text-center">
                <p className="font-medium text-ink">{stage.note}</p>
              </div>
            )}

            {/* Stage 2: Critical Illness */}
            {stage.id === 2 && (
              <>
                {stage.costs && (
                  <div className="mb-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                    {stage.costs.map((cost, idx) => (
                      <div
                        key={idx}
                        className={`scroll-animate slide-up fast delay-${idx + 1} rounded-lg border border-line bg-card p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg`}
                      >
                        <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-red-600" />
                        <p className="text-sm font-medium text-ink">{cost}</p>
                      </div>
                    ))}
                  </div>
                )}
                {stage.comparison && (
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="scroll-animate slide-left relative overflow-hidden rounded-lg border-2 border-blue-200 bg-blue-50 p-6 text-center">
                      <div className="absolute right-4 top-4 opacity-5">
                        <Shield className="h-16 w-16" />
                      </div>
                      <Shield className="relative mx-auto mb-3 h-8 w-8 text-blue-600" />
                      <h3 className="relative mb-2 text-lg font-bold text-ink">Disability Cover</h3>
                      <p className="relative text-ink/75">{stage.comparison.disability}</p>
                    </div>
                    <div className="scroll-animate slide-right relative overflow-hidden rounded-lg border-2 border-red-200 bg-red-50 p-6 text-center">
                      <div className="absolute right-4 top-4 opacity-5">
                        <Heart className="h-16 w-16" />
                      </div>
                      <Heart className="relative mx-auto mb-3 h-8 w-8 text-red-600" />
                      <h3 className="relative mb-2 text-lg font-bold text-ink">Critical Illness Cover</h3>
                      <p className="relative text-ink/75">{stage.comparison.critical}</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Stage 3: Retirement */}
            {stage.id === 3 && (
              <>
                {stage.facts && (
                  <div className="mb-8 grid gap-4 sm:grid-cols-2">
                    {stage.facts.map((fact, idx) => (
                      <div
                        key={idx}
                        className={`scroll-animate slide-up fast delay-${(idx % 4) + 1} flex items-start gap-3 rounded-lg border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-green-300`}
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                        <p className="text-sm text-ink/80">{fact}</p>
                      </div>
                    ))}
                  </div>
                )}
                {stage.tools && (
                  <div>
                    <h3 className="scroll-animate slide-up mb-4 text-2xl font-bold text-ink">Tools that make saving easier</h3>
                    <div className="space-y-4">
                      {stage.tools.map((tool, idx) => (
                        <div
                          key={idx}
                          className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:border-green-400 hover:shadow-lg`}
                        >
                          <div className="absolute right-4 top-4 opacity-5">
                            <TrendingUp className="h-16 w-16" />
                          </div>
                          <h4 className="relative mb-2 text-lg font-bold text-ink group-hover:text-green-600">{tool.name}</h4>
                          <p className="relative text-sm leading-relaxed text-ink/75">{tool.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Stage 4: Estate Planning */}
            {stage.id === 4 && (
              <>
                {stage.intro && (
                  <div className="scroll-animate slide-up mb-8 text-center">
                    <p className="text-xl font-medium text-ink">{stage.intro}</p>
                  </div>
                )}
                {stage.needs && (
                  <div className="mb-8 grid gap-6 md:grid-cols-2">
                    {stage.needs.map((need, idx) => (
                      <div
                        key={idx}
                        className={`scroll-animate ${idx === 0 ? 'slide-left' : 'slide-right'} relative overflow-hidden rounded-lg border-2 border-purple-200 bg-purple-50 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-purple-400 hover:shadow-xl`}
                      >
                        <div className="absolute right-4 top-4 opacity-5">
                          <Home className="h-20 w-20" />
                        </div>
                        <h3 className="relative mb-3 text-xl font-bold text-ink">{need.title}</h3>
                        <p className="relative leading-relaxed text-ink/75">{need.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="scroll-animate fade-scale mb-8 rounded-lg bg-red-50 p-6">
                  <h3 className="mb-4 text-xl font-bold text-ink">Death triggers several costs at once</h3>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {stage.costs?.map((cost, idx) => (
                      <div key={idx} className={`scroll-animate slide-up fast delay-${idx + 1} rounded-lg bg-white p-4`}>
                        <p className="mb-1 text-sm font-semibold text-red-600">{cost.type}</p>
                        <p className="text-sm text-ink/75">{cost.rate}</p>
                      </div>
                    ))}
                  </div>
                  {stage.example && (
                    <div className="scroll-animate slide-up mt-6 rounded-lg border-2 border-red-300 bg-white p-4">
                      <p className="text-sm font-medium text-ink">{stage.example}</p>
                    </div>
                  )}
                </div>

                {stage.solutions && (
                  <div>
                    <h3 className="scroll-animate slide-up mb-4 text-2xl font-bold text-ink">Much of this can be reduced legally</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {stage.solutions.map((solution, idx) => (
                        <div
                          key={idx}
                          className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} flex items-start gap-3 rounded-lg border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-md`}
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" />
                          <p className="text-sm font-medium text-ink">{solution}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {stage.id === 4 && stage.question && (
                  <div className="scroll-animate fade-scale mt-8 rounded-lg border-2 border-purple-300 bg-purple-50/50 p-6">
                    <p className="text-sm font-semibold uppercase tracking-widest text-purple-600 mb-2">One Last Question</p>
                    <p className="text-lg font-medium text-ink">{stage.question}</p>
                  </div>
                )}
              </>
            )}

            {/* Navigation Buttons */}
            <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
              <button
                onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
                disabled={activeStage === 0}
                className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Stage
              </button>
              <span className="text-sm text-ink/60">
                Stage {activeStage + 1} of {stages.length}
              </span>
              <button
                onClick={() => setActiveStage(Math.min(stages.length - 1, activeStage + 1))}
                disabled={activeStage === stages.length - 1}
                className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next Stage
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </button>
            </div>
          </section>
        ))}
      </div>

      {/* Next Steps with people background */}
      <section className="relative border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/next-step-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-charcoal/75 to-ink/85"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6">
          <h2 className="scroll-animate slide-up slow mb-6 text-center text-3xl font-bold">Next Step: Your Needs Analysis</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="scroll-animate slide-left rounded-lg bg-paper/10 p-6 backdrop-blur-sm transition-all hover:bg-paper/15">
              <h3 className="mb-2 font-bold text-brass-light">What you have</h3>
              <p className="text-sm text-paper/75">Your current cover, savings and assets</p>
            </div>
            <div className="scroll-animate fade-scale delay-1 rounded-lg bg-paper/10 p-6 backdrop-blur-sm transition-all hover:bg-paper/15">
              <h3 className="mb-2 font-bold text-brass-light">What you'd need</h3>
              <p className="text-sm text-paper/75">In each life stage</p>
            </div>
            <div className="scroll-animate slide-right delay-1 rounded-lg bg-paper/10 p-6 backdrop-blur-sm transition-all hover:bg-paper/15">
              <h3 className="mb-2 font-bold text-brass-light">Where the gaps are</h3>
              <p className="text-sm text-paper/75">Then we look at the options together</p>
            </div>
          </div>

          <div className="mt-10 rounded-lg border border-brass/30 bg-brass/10 p-6 backdrop-blur-sm">
            <h3 className="mb-3 font-bold text-brass-light">For next meeting to be meaningful, please provide:</h3>
            <ul className="space-y-2 text-sm text-paper/75">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                Employer benefit statement
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                Medical aid details
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                Policy schedules (or authorize document to obtain the information)
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                Your will and/or trust deed, if applicable
              </li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
            >
              Book Your Needs Analysis
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-paper/50">
            This presentation supports a needs-based conversation and is not financial advice. 
            Figures reflect the 2026 Budget, effective 1 March 2026.
          </p>
        </div>
      </section>

      {/* DYNAMIC SCROLL ANIMATIONS - IN AND OUT */}
      <style>{`
        /* Base state - hidden */
        .scroll-animate {
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Slide from bottom */
        .scroll-animate.slide-up {
          transform: translateY(60px);
        }

        .scroll-animate.slide-up.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .scroll-animate.slide-up.is-hidden {
          opacity: 0;
          transform: translateY(60px);
        }

        /* Slide from left */
        .scroll-animate.slide-left {
          transform: translateX(-80px);
        }

        .scroll-animate.slide-left.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-animate.slide-left.is-hidden {
          opacity: 0;
          transform: translateX(-80px);
        }

        /* Slide from right */
        .scroll-animate.slide-right {
          transform: translateX(80px);
        }

        .scroll-animate.slide-right.is-visible {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-animate.slide-right.is-hidden {
          opacity: 0;
          transform: translateX(80px);
        }

        /* Fade and scale */
        .scroll-animate.fade-scale {
          transform: scale(0.85);
        }

        .scroll-animate.fade-scale.is-visible {
          opacity: 1;
          transform: scale(1);
        }

        .scroll-animate.fade-scale.is-hidden {
          opacity: 0;
          transform: scale(0.85);
        }

        /* Rotate and slide */
        .scroll-animate.rotate-in {
          transform: translateY(40px) rotate(-5deg);
        }

        .scroll-animate.rotate-in.is-visible {
          opacity: 1;
          transform: translateY(0) rotate(0deg);
        }

        .scroll-animate.rotate-in.is-hidden {
          opacity: 0;
          transform: translateY(40px) rotate(-5deg);
        }

        /* Stagger delays for multiple items */
        .scroll-animate.delay-1 { transition-delay: 0.1s; }
        .scroll-animate.delay-2 { transition-delay: 0.2s; }
        .scroll-animate.delay-3 { transition-delay: 0.3s; }
        .scroll-animate.delay-4 { transition-delay: 0.4s; }

        /* Faster animations for smaller elements */
        .scroll-animate.fast {
          transition-duration: 0.5s;
        }

        /* Smoother, slower for large sections */
        .scroll-animate.slow {
          transition-duration: 1s;
        }
      `}</style>
    </>
  );
}
