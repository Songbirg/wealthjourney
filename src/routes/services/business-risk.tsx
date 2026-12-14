import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, AlertTriangle, Shield, FileText, Users, TrendingDown, CheckCircle2, AlertCircle, Briefcase } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/business-risk")({
  head: () => ({
    meta: [
      { title: "Business Risk Protection | Wealth Journey Solutions" },
      {
        name: "description",
        content: "When business success becomes family loss. Protect your business and loved ones with comprehensive risk planning.",
      },
      { property: "og:title", content: "Business Risk Protection | Wealth Journey Solutions" },
      { property: "og:description", content: "Understanding and managing the risks that arrive together when a business owner dies." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BusinessRiskPage,
});

const stages = [
  {
    id: 1,
    title: "Business Structures & Risk",
    subtitle: "Not all business structures carry the same risk",
    icon: Building2,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    bgImage: "/img/business-structure-bg.jpg",
    question: "If you died tomorrow, who would buy your share, and who would pay your business debts?",
    intro: "Different business structures expose your estate and family to different levels of risk.",
    structures: [
      {
        type: "Sole Proprietor",
        risk: "High Risk",
        riskColor: "text-red-600",
        description: "You are the business. All debts and liabilities fall on your estate."
      },
      {
        type: "Partnership",
        risk: "High Risk",
        riskColor: "text-red-600",
        description: "Partnership dissolves on death. Unlimited liability means your estate pays the debts."
      },
      {
        type: "Close Corporation",
        risk: "Medium Risk",
        riskColor: "text-orange-600",
        description: "Limited liability, but member's loan accounts and suretyships still hit the estate."
      },
      {
        type: "Private Company",
        risk: "Medium Risk",
        riskColor: "text-orange-600",
        description: "Shares continue, but personal suretyships and loan accounts remain estate liabilities."
      }
    ]
  },
  {
    id: 2,
    title: "Eight Risks That Arrive Together",
    subtitle: "Death triggers a cascade of financial obligations",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50",
    bgImage: "/img/cascade-risk-bg.jpg",
    question: "How many of these risks apply to your business today?",
    intro: "When a business owner dies, eight separate financial risks can hit the estate and family simultaneously.",
    risks: [
      {
        title: "Partnership dissolves",
        description: "Automatically on death under common law. Business operations may freeze."
      },
      {
        title: "Unlimited liability",
        description: "In partnerships, your estate is liable for all business debts, not just your share."
      },
      {
        title: "Suretyships called up",
        description: "Banks can demand immediate payment of loans you guaranteed personally."
      },
      {
        title: "Loan accounts",
        description: "Any credit loan accounts you hold in the business become a claim against your estate."
      },
      {
        title: "Liquidity gap",
        description: "Your share may be valuable on paper but generates no cash to pay estate costs."
      },
      {
        title: "Frozen accounts",
        description: "Bank accounts freeze for months during estate administration."
      },
      {
        title: "Marital regime exposure",
        description: "If married in community of property, half the joint estate is at risk."
      },
      {
        title: "Business value collapses",
        description: "Without continuity planning, the business loses clients and value rapidly."
      }
    ]
  },
  {
    id: 3,
    title: "The Case of Thabo, 48",
    subtitle: "R4.2 million on paper, nothing in reality",
    icon: Briefcase,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    bgImage: "/img/case-study-bg.jpg",
    intro: "Thabo and his partner ran a construction partnership. No buy-and-sell agreement. No insurance funding. When Thabo died, this is what happened:",
    caseDetails: {
      name: "Thabo, 48",
      business: "Construction partnership",
      situation: "Equal partnership, no formal buy-and-sell agreement"
    },
    claims: [
      { item: "Home bond", amount: "R1,400,000" },
      { item: "Suretyship called up by the bank", amount: "R2,500,000" },
      { item: "Share of other partnership creditors", amount: "R900,000" },
      { item: "Executor's fees, conveyancing and admin", amount: "R355,000" },
      { item: "Total claims", amount: "R5,155,000", bold: true }
    ],
    outcomes: [
      { label: "R5.10m", description: "realised from all assets", color: "blue" },
      { label: "−R55,000", description: "shortfall: the estate is insolvent", color: "red" }
    ],
    conclusion: "Lerato lost the home and her half of the joint estate. Only Thabo's retirement annuity, paid by the fund outside the estate, reached the family."
  },
  {
    id: 4,
    title: "Death Costs",
    subtitle: "Three immediate financial hits",
    icon: TrendingDown,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    bgImage: "/img/death-costs-bg.jpg",
    intro: "Even if the business continues, death triggers immediate costs that must be paid in cash.",
    costs: [
      {
        type: "Executor's fees",
        rate: "3.5% (+ VAT) of gross estate",
        example: "On R10m estate: R350,000"
      },
      {
        type: "Estate duty",
        rate: "20% above R3.5m (25% above R30m)",
        note: "SARS is first in line before heirs"
      },
      {
        type: "Capital Gains Tax",
        rate: "Only R440k CGT exclusion on death",
        note: "SARS treats death as disposal of all assets"
      }
    ],
    additionalIssues: [
      "Frozen bank accounts for months during estate administration",
      "Marital regime impact: in community of property means half the joint estate is exposed",
      "Without liquidity, assets must be sold quickly—often at a loss"
    ]
  },
  {
    id: 5,
    title: "Proven Solutions",
    subtitle: "Every risk has a well-established answer",
    icon: Shield,
    color: "text-green-600",
    bgColor: "bg-green-50",
    bgImage: "/img/solutions-bg.jpg",
    intro: "These are not experimental strategies. These are tested legal and financial structures used daily in South African business.",
    solutions: [
      {
        title: "Funded buy-and-sell agreement",
        description: "Family gets agreed cash; partner keeps the business.",
        icon: Shield
      },
      {
        title: "Partnership or shareholders' agreement",
        description: "Sets valuation and exit terms on death or disability.",
        icon: FileText
      },
      {
        title: "Contingent liability cover",
        description: "Settles suretyships so claims don't hit the estate.",
        icon: AlertTriangle
      },
      {
        title: "Loan account cover",
        description: "Lets the business repay your estate in cash.",
        icon: TrendingDown
      },
      {
        title: "Key person cover",
        description: "Replaces lost profit while the business stabilises.",
        icon: Users
      },
      {
        title: "Estate liquidity cover",
        description: "Pays fees, CGT, duty and debts without selling the home.",
        icon: Briefcase
      },
      {
        title: "Family cover outside the estate",
        description: "Cash reaches nominated beneficiaries within weeks.",
        icon: Users
      },
      {
        title: "Updated will and trust",
        description: "You decide who inherits, and who manages it for minors.",
        icon: FileText
      }
    ],
    buyAndSellSteps: [
      { step: "1", title: "Agree", description: "Partners sign an agreement with a set valuation method." },
      { step: "2", title: "Insure", description: "Each partner owns cover on the other partners' lives." },
      { step: "3", title: "Claim", description: "On death, the surviving partner receives the payout." },
      { step: "4", title: "Buy", description: "The payout buys the deceased's share from the estate." },
      { step: "5", title: "Protect", description: "Family gets fair cash; the business carries on." }
    ],
    legalNote: "Estate duty: proceeds of a properly structured buy-and-sell policy can be exempt under section 3(3)(a)(ii) of the Estate Duty Act. Review the valuation every 2–3 years."
  },
  {
    id: 6,
    title: "Common Concerns",
    subtitle: "Honest answers to real questions",
    icon: AlertCircle,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    bgImage: "/img/concerns-bg.jpg",
    concerns: [
      {
        question: "My partner and I trust each other.",
        answer: "On your death, your partner deals with your executor, who must get the best value. A funded agreement protects the friendship."
      },
      {
        question: "I can't afford more premiums.",
        answer: "Buy-and-sell and key person cover are usually paid by the partners or the business. Let's cost the top two priorities first."
      },
      {
        question: "My spouse gets my retirement fund.",
        answer: "The estate still pays the bank, SARS and the executor. Fund trustees also allocate benefits under section 37C, not your will."
      },
      {
        question: "I'm young and healthy; later.",
        answer: "Your health today is what makes cover affordable and available. Few families left destitute expected an early death."
      }
    ]
  }
];

function BusinessRiskPage() {
  const [activeStage, setActiveStage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '-50px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('is-hidden');
        } else {
          entry.target.classList.remove('is-visible');
          entry.target.classList.add('is-hidden');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeStage]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-24 text-paper md:py-32">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/hero-business-risk.jpg" 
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
            When business success becomes family loss
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-paper/90">
            Protecting your business and your family from the eight risks that arrive together when a business owner dies.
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
        
        <div className="relative mx-auto max-w-4xl px-6 text-center scroll-animate slide-up slow">
          <p className="text-xl leading-relaxed text-ink/80 md:text-2xl font-medium">
            If you died tomorrow, who would buy your share, and who would pay your business debts?
          </p>
          <p className="mt-4 text-lg text-ink/60">
            Most business owners don't realize that death doesn't just affect the business—it can devastate the family estate.
          </p>
        </div>
      </section>

      {/* Stages Navigation */}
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
            {/* Stage Header */}
            <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-ink via-charcoal to-ink p-10 text-center text-paper">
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
            {stage.question && (
              <div className="scroll-animate fade-scale group mb-10 transform rounded-lg border-2 border-brass/20 bg-gradient-to-br from-brass/5 to-transparent p-8 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:border-brass/40 hover:shadow-xl">
                <div className="flex items-start gap-4">
                  <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-brass">Question to Consider</p>
                    <p className="mt-2 text-lg leading-relaxed text-ink">{stage.question}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Stage 1: Business Structures */}
            {stage.id === 1 && stage.structures && (
              <div className="grid gap-6 md:grid-cols-2">
                {stage.structures.map((structure, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-brass hover:shadow-xl`}
                  >
                    <div className="absolute right-4 top-4 opacity-5">
                      <Building2 className="h-20 w-20" />
                    </div>
                    <div className="relative flex items-start justify-between">
                      <div>
                        <h3 className="mb-2 text-xl font-bold text-ink">{structure.type}</h3>
                        <p className={`mb-3 text-sm font-semibold ${structure.riskColor}`}>{structure.risk}</p>
                      </div>
                    </div>
                    <p className="relative leading-relaxed text-ink/75">{structure.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Stage 2: Eight Risks */}
            {stage.id === 2 && stage.risks && (
              <div className="grid gap-4 md:grid-cols-2">
                {stage.risks.map((risk, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate slide-up fast delay-${(idx % 4) + 1} flex gap-4 rounded-lg border border-line bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-300`}
                  >
                    <AlertTriangle className="h-6 w-6 shrink-0 text-red-600" />
                    <div>
                      <h3 className="mb-1 font-bold text-ink">{risk.title}</h3>
                      <p className="text-sm leading-relaxed text-ink/75">{risk.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Stage 3: Case Study */}
            {stage.id === 3 && (
              <>
                <div className="scroll-animate slide-up mb-8 rounded-lg bg-orange-50 p-6">
                  <h3 className="mb-4 text-xl font-bold text-ink">The Situation</h3>
                  <div className="space-y-2">
                    <p className="text-ink/80"><span className="font-semibold">Name:</span> {stage.caseDetails?.name}</p>
                    <p className="text-ink/80"><span className="font-semibold">Business:</span> {stage.caseDetails?.business}</p>
                    <p className="text-ink/80"><span className="font-semibold">Setup:</span> {stage.caseDetails?.situation}</p>
                  </div>
                </div>

                <div className="scroll-animate fade-scale mb-8">
                  <h3 className="mb-4 text-xl font-bold text-ink">Claims Against the Estate</h3>
                  <div className="overflow-hidden rounded-lg border border-line">
                    <table className="w-full">
                      <thead className="bg-ink text-paper">
                        <tr>
                          <th className="p-4 text-left font-semibold">Claims against the estate</th>
                          <th className="p-4 text-right font-semibold">R</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {stage.claims?.map((claim, idx) => (
                          <tr key={idx} className={claim.bold ? 'bg-blue-50 font-bold' : 'bg-paper'}>
                            <td className="p-4 text-ink">{claim.item}</td>
                            <td className="p-4 text-right text-ink">{claim.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="scroll-animate slide-up mb-8 grid gap-4 md:grid-cols-2">
                  {stage.outcomes?.map((outcome, idx) => (
                    <div
                      key={idx}
                      className={`rounded-lg p-6 text-center ${
                        outcome.color === 'blue' ? 'bg-blue-900 text-paper' : 'bg-red-600 text-paper'
                      }`}
                    >
                      <p className="mb-2 text-3xl font-bold">{outcome.label}</p>
                      <p className="text-sm">{outcome.description}</p>
                    </div>
                  ))}
                </div>

                {stage.conclusion && (
                  <div className="scroll-animate fade-scale rounded-lg border-2 border-orange-400 bg-orange-50 p-6">
                    <p className="text-center italic text-ink">{stage.conclusion}</p>
                  </div>
                )}
              </>
            )}

            {/* Stage 4: Death Costs */}
            {stage.id === 4 && (
              <>
                <div className="scroll-animate slide-up mb-8 grid gap-6 md:grid-cols-3">
                  {stage.costs?.map((cost, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate slide-up fast delay-${idx + 1} rounded-lg border border-line bg-card p-6`}
                    >
                      <h3 className="mb-2 text-lg font-bold text-purple-600">{cost.type}</h3>
                      <p className="mb-2 text-sm text-ink/75">{cost.rate}</p>
                      {cost.example && <p className="text-xs text-ink/60 italic">{cost.example}</p>}
                      {cost.note && <p className="text-xs text-ink/60 italic mt-2">{cost.note}</p>}
                    </div>
                  ))}
                </div>

                {stage.additionalIssues && (
                  <div className="scroll-animate fade-scale rounded-lg bg-purple-50 p-6">
                    <h3 className="mb-4 text-xl font-bold text-ink">Additional Issues</h3>
                    <ul className="space-y-3">
                      {stage.additionalIssues.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-purple-600" />
                          <p className="text-sm text-ink/75">{issue}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {/* Stage 5: Solutions */}
            {stage.id === 5 && (
              <>
                <div className="scroll-animate slide-up mb-8 grid gap-4 md:grid-cols-2">
                  {stage.solutions?.map((solution, idx) => {
                    const Icon = solution.icon;
                    return (
                      <div
                        key={idx}
                        className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:border-green-400 hover:shadow-lg`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
                            <Icon className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h4 className="mb-2 font-bold text-ink group-hover:text-green-600">{solution.title}</h4>
                            <p className="text-sm leading-relaxed text-ink/75">{solution.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {stage.buyAndSellSteps && (
                  <div className="scroll-animate fade-scale mb-8 rounded-lg bg-green-50 p-8">
                    <h3 className="mb-6 text-center text-2xl font-bold text-ink">How a Funded Buy-and-Sell Agreement Works</h3>
                    <div className="grid gap-6 md:grid-cols-5">
                      {stage.buyAndSellSteps.map((step, idx) => (
                        <div key={idx} className="text-center">
                          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lg font-bold text-paper">
                            {step.step}
                          </div>
                          <h4 className="mb-2 font-bold text-ink">{step.title}</h4>
                          <p className="text-sm text-ink/75">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {stage.legalNote && (
                  <div className="scroll-animate slide-up rounded-lg border-2 border-green-400 bg-green-50/50 p-6">
                    <p className="text-sm"><span className="font-bold text-green-700">Estate duty:</span> {stage.legalNote}</p>
                  </div>
                )}
              </>
            )}

            {/* Stage 6: Common Concerns */}
            {stage.id === 6 && stage.concerns && (
              <div className="grid gap-6 md:grid-cols-2">
                {stage.concerns.map((concern, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-gray-400 hover:shadow-xl`}
                  >
                    <h4 className="mb-3 font-bold italic text-ink">"{concern.question}"</h4>
                    <p className="text-sm leading-relaxed text-ink/75">{concern.answer}</p>
                  </div>
                ))}
              </div>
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

      {/* Estate Duty Implications for Business Owners */}
      <section className="border-y border-line bg-paper-2 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Estate Duty Implications for Business Owners</h2>
            <p className="mt-4 text-lg text-ink/70">Understanding how business interests affect your estate</p>
            
            {/* Links to detailed manuals */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/services/business-insurance-manual"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-brass bg-brass/10 px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-brass/20 hover:scale-105"
              >
                <Shield className="h-5 w-5" />
                Estate Duty Manual
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
              <Link
                to="/services/business-assurance-tax-manual"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-green-600 bg-green-50 px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-green-100 hover:scale-105"
              >
                <FileText className="h-5 w-5" />
                Tax Implications Manual
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Link>
            </div>
            <p className="mt-3 text-xs text-ink/60">Comprehensive guides covering estate duty and tax implications across 6 business insurance types</p>
          </div>

          <div className="mb-12 rounded-lg border-2 border-red-200 bg-red-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-ink">The Problem</h3>
            <p className="mb-4 leading-relaxed text-ink/80">
              When a business owner dies, the value of their business interest becomes part of their estate and attracts <strong>estate duty at 20%</strong> (on estates above R3.5 million). This creates an immediate liquidity crisis:
            </p>
            <ul className="space-y-2 text-ink/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>Estate duty must be paid within <strong>one year</strong> of death</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>SARS is first in line before heirs can inherit</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>Surviving partners may be unable to afford the buyout without insurance</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>Deceased's family may be forced to sell business interest at distressed prices</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>Business operations disrupted during estate administration (which can take months)</span>
              </li>
            </ul>
          </div>

          <div className="mb-12">
            <h3 className="mb-6 text-2xl font-bold text-ink">Example: R10 Million Business Interest</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border border-line bg-card p-6">
                <h4 className="mb-4 text-lg font-bold text-ink">Without Proper Planning</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Business value</span>
                    <span className="font-semibold">R10,000,000</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Estate duty (20% above R3.5m)</span>
                    <span className="font-semibold text-red-600">R1,300,000</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Executor's fees (3.5% + VAT)</span>
                    <span className="font-semibold text-red-600">R402,500</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Capital Gains Tax (potential)</span>
                    <span className="font-semibold text-red-600">R500,000+</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-ink pt-2 font-bold">
                    <span>Total costs</span>
                    <span className="text-red-600">~R2,200,000</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-ink/60">Family must find R2.2m in cash within 12 months, or sell the business interest at distressed prices.</p>
              </div>

              <div className="rounded-lg border-2 border-green-200 bg-green-50 p-6">
                <h4 className="mb-4 text-lg font-bold text-ink">With Buy-and-Sell Agreement</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Insurance payout to surviving partner</span>
                    <span className="font-semibold">R10,000,000</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Estate duty on insurance proceeds</span>
                    <span className="font-semibold text-green-600">R0*</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Partner buys deceased's share</span>
                    <span className="font-semibold">R10,000,000</span>
                  </div>
                  <div className="flex justify-between border-b border-line pb-2">
                    <span>Estate duty on cash proceeds</span>
                    <span className="font-semibold text-orange-600">R1,300,000</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-ink pt-2 font-bold">
                    <span>Family receives</span>
                    <span className="text-green-600">R8,700,000</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-ink/60">*When structured correctly under section 3(3)(a)(ii) of the Estate Duty Act</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border-2 border-brass/30 bg-brass/5 p-8">
            <h3 className="mb-4 text-xl font-bold text-ink">The Solution: Properly Structured Business Assurance</h3>
            <p className="mb-4 leading-relaxed text-ink/80">
              A properly structured buy-and-sell agreement funded by life insurance ensures:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
                <div>
                  <h4 className="mb-1 font-semibold text-ink">Insurance proceeds pass outside the estate</h4>
                  <p className="text-sm text-ink/70">When correctly structured under section 3(3)(a)(ii), no estate duty on the insurance payout</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
                <div>
                  <h4 className="mb-1 font-semibold text-ink">Immediate liquidity for buyout</h4>
                  <p className="text-sm text-ink/70">Surviving partners can buy out the deceased's share immediately</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
                <div>
                  <h4 className="mb-1 font-semibold text-ink">Fair value for the family</h4>
                  <p className="text-sm text-ink/70">Pre-agreed valuation ensures family gets fair market value</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
                <div>
                  <h4 className="mb-1 font-semibold text-ink">Business continuity</h4>
                  <p className="text-sm text-ink/70">Operations continue without disruption or forced sale</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-line bg-card p-6">
            <h3 className="mb-3 text-lg font-bold text-ink">Important Legal Note</h3>
            <p className="text-sm leading-relaxed text-ink/75">
              Estate duty exemption on buy-and-sell policies: Under <strong>section 3(3)(a)(ii) of the Estate Duty Act</strong>, proceeds of a properly structured buy-and-sell policy can be exempt from estate duty when certain conditions are met. The valuation should be reviewed every 2–3 years to ensure it remains accurate and legally compliant.
            </p>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="relative border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/next-step-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-charcoal/75 to-ink/85"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-6">
          <h2 className="scroll-animate slide-up slow mb-8 text-center text-3xl font-bold">Your Next Steps with WJS</h2>
          
          <div className="mb-10 space-y-4">
            {[
              "Collect your business and personal documents",
              "WJS prepares your estate liquidity and business-risk analysis",
              "Joint meeting with your partners to agree valuation and a funded buy-and-sell",
              "Attorney updates the agreement and your will; accountant reviews structure",
              "Implement cover by priority and review every two years"
            ].map((step, idx) => (
              <div
                key={idx}
                className={`scroll-animate slide-left delay-${idx + 1} flex items-start gap-4 rounded-lg bg-paper/10 p-6 backdrop-blur-sm transition-all hover:bg-paper/15`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass text-lg font-bold text-ink-deep">
                  {idx + 1}
                </div>
                <p className="pt-2 text-paper/90">{step}</p>
              </div>
            ))}
          </div>

          <div className="scroll-animate fade-scale mb-8 rounded-lg border border-brass/30 bg-brass/10 p-6 backdrop-blur-sm">
            <h3 className="mb-4 font-bold text-brass-light">What to Bring</h3>
            <ul className="space-y-2 text-sm text-paper/75">
              {[
                "Partnership or shareholders' agreement",
                "Latest financial statements",
                "Loan account balances",
                "Every suretyship you have signed",
                "Current will and marriage contract",
                "Existing policies"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
            >
              Book Your Business Risk Review
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-paper/50">
            General information only, not legal, tax or financial advice. Figures are illustrative; tax rates as at November 2026. 
            Obtain personalised advice from an authorised FSP, attorney and tax practitioner before acting.
          </p>
        </div>
      </section>

      {/* Scroll Animations CSS */}
      <style>{`
        .scroll-animate {
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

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

        .scroll-animate.slow {
          transition-duration: 1.2s;
        }

        .scroll-animate.fast {
          transition-duration: 0.5s;
        }

        .scroll-animate.delay-1 { transition-delay: 0.1s; }
        .scroll-animate.delay-2 { transition-delay: 0.2s; }
        .scroll-animate.delay-3 { transition-delay: 0.3s; }
        .scroll-animate.delay-4 { transition-delay: 0.4s; }
      `}</style>
    </>
  );
}
