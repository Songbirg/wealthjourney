import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Heart, Shield, TrendingUp, Home, Users, Briefcase, CheckCircle2, AlertCircle, DollarSign, FileText } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/life-insurance")({
  head: () => ({
    meta: [
      { title: "Life Insurance | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Comprehensive life insurance solutions—protecting your family's financial future with life cover, disability, and critical illness protection.",
      },
      { property: "og:title", content: "Life Insurance | Wealth Journey Solutions" },
      { property: "og:description", content: "Ensuring your family is financially protected when they need it most." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LifeInsurancePage,
});

const stages = [
  {
    id: 1,
    title: "Life Cover",
    subtitle: "Protecting your family's financial future",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-50",
    bgImage: "/img/life-cover-bg.jpg",
    intro: "Life cover ensures your family can maintain their lifestyle, settle debts, and secure their future even when you're no longer there to provide for them.",
    question: "If something happened to you tomorrow, would your family be able to maintain their current lifestyle?",
    sections: [
      {
        heading: "What Life Cover Does",
        content: "Pays a lump sum to your beneficiaries when you die, helping them settle debts like home loans and car finance, replace lost income, and cover future expenses like education."
      },
      {
        heading: "How Much Do You Need?",
        content: "A common guideline is 10-15 times your annual income, but the right amount depends on your debts, dependents, lifestyle, and future financial obligations."
      }
    ],
    considerations: [
      "Outstanding home loan and vehicle finance",
      "Children's education costs through university",
      "Income replacement for 5-10 years",
      "Funeral and estate settlement costs",
      "Emergency fund for your family"
    ]
  },
  {
    id: 2,
    title: "Disability Cover",
    subtitle: "Income protection when you can't work",
    icon: Shield,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    bgImage: "/img/disability-insurance-bg.jpg",
    intro: "Disability cover protects your income if illness or injury prevents you from working. It's about keeping your household running even when you can't earn.",
    question: "If you couldn't work for six months, or permanently, how would your family pay the bills?",
    types: [
      {
        title: "Income Protection",
        description: "Monthly payments that replace your salary if you can't work, covering your ongoing expenses like bond payments, school fees, and living costs.",
        benefit: "Typically replaces 75% of your income"
      },
      {
        title: "Lump Sum Disability",
        description: "A once-off payment if you're permanently disabled, used to settle debts, adapt your home or vehicle, or invest for future income.",
        benefit: "Capital to restructure your finances"
      }
    ],
    note: "Most people need both: monthly income keeps the household running, while a lump sum handles the bigger one-off costs of disability."
  },
  {
    id: 3,
    title: "Critical Illness Cover",
    subtitle: "Financial support when you need it most",
    icon: Heart,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    bgImage: "/img/critical-illness-insurance.jpg",
    intro: "Critical illness cover pays a lump sum if you're diagnosed with a serious condition like cancer, heart attack, or stroke—whether or not you can still work.",
    question: "If you were diagnosed with a critical illness tomorrow, could you afford the medical shortfalls and time off work?",
    covers: [
      "Cancer",
      "Heart attack",
      "Stroke",
      "Major organ transplant",
      "Kidney failure",
      "Coronary artery bypass",
      "Multiple sclerosis",
      "Severe burns"
    ],
    uses: [
      "Cover medical expenses not paid by medical aid",
      "Pay for specialist treatment or private care",
      "Replace income while you recover",
      "Allow your spouse to take time off to care for you",
      "Cover travel costs for treatment",
      "Make home modifications if needed"
    ],
    comparison: {
      disability: "Pays when you can't work (loss of income)",
      critical: "Pays when you're diagnosed with a specified illness (regardless of ability to work)"
    }
  },
  {
    id: 4,
    title: "Who Needs Life Insurance?",
    subtitle: "Understanding your protection needs",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-50",
    bgImage: "/img/life-insurance-needs.jpg",
    scenarios: [
      {
        icon: Home,
        title: "If you have a bond",
        description: "Life cover should at minimum pay off your home loan so your family can keep the house.",
        color: "text-purple-600"
      },
      {
        icon: Users,
        title: "If you have dependents",
        description: "Children, spouse, or elderly parents who rely on your income need to be protected.",
        color: "text-blue-600"
      },
      {
        icon: Briefcase,
        title: "If you're self-employed",
        description: "No employer benefits mean you need your own life, disability, and illness cover.",
        color: "text-green-600"
      },
      {
        icon: DollarSign,
        title: "If your family would struggle financially",
        description: "If losing your income would change your family's lifestyle or ability to pay expenses.",
        color: "text-red-600"
      }
    ],
    even_if: {
      title: "Even if you're single with no dependents",
      points: [
        "Funeral cover ensures your family doesn't face unexpected costs",
        "Disability cover protects you if you can't work",
        "Critical illness cover helps you afford treatment and recovery time"
      ]
    }
  },
  {
    id: 5,
    title: "Common Mistakes",
    subtitle: "Gaps people discover too late",
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    bgImage: "/img/insurance-mistakes.jpg",
    mistakes: [
      {
        title: "Underinsuring",
        description: "Life cover taken out 10 years ago might have been enough then, but lifestyle, debts, and costs have changed. Many people have cover that's no longer adequate for their current circumstances.",
        icon: TrendingUp
      },
      {
        title: "Not updating beneficiaries",
        description: "Life changes—marriage, divorce, children, deaths—but beneficiary nominations often don't. The wrong person receiving your life cover can create family disputes and financial hardship.",
        icon: Users
      },
      {
        title: "Only having employer cover",
        description: "Employer-provided cover is a benefit, but it's usually not enough and it disappears if you leave the job. You need personal cover you control.",
        icon: Briefcase
      },
      {
        title: "No disability or illness cover",
        description: "Many people have life cover for death but nothing for disability or critical illness—yet you're statistically more likely to be disabled than to die before retirement.",
        icon: Shield
      },
      {
        title: "Waiting too long",
        description: "Life insurance is cheaper when you're younger and healthier. Waiting means higher premiums or exclusions for pre-existing conditions.",
        icon: Heart
      }
    ]
  },
  {
    id: 6,
    title: "Next Steps",
    subtitle: "Understanding what you have and what you need",
    icon: FileText,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    bgImage: "/img/life-insurance-review.jpg",
    process: [
      {
        number: 1,
        title: "Review your current cover",
        description: "What do you have through your employer, retirement fund, or personal policies?",
        items: ["Employer group life", "Personal life policies", "Retirement fund death benefits", "Medical aid shortfall cover"]
      },
      {
        number: 2,
        title: "Calculate what you need",
        description: "Based on your debts, income, dependents, and future financial goals.",
        items: ["Outstanding debts", "Income replacement needed", "Education costs", "Lifestyle maintenance"]
      },
      {
        number: 3,
        title: "Identify the gaps",
        description: "Where are you underinsured, and what types of cover are you missing?",
        items: ["Life cover shortfall", "Missing disability cover", "No critical illness protection", "Outdated beneficiaries"]
      },
      {
        number: 4,
        title: "Build the right plan",
        description: "Structure your life insurance to match your needs and budget.",
        items: ["Appropriate cover amounts", "Right policy types", "Affordable premiums", "Correct beneficiaries"]
      }
    ]
  }
];

function LifeInsurancePage() {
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
            src="/img/hero-life-insurance.jpg" 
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
            Life Insurance
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-paper/90">
            Protecting your family's financial future with comprehensive life, disability, and critical illness cover
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-paper/90">
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Heart className="h-5 w-5 text-brass" />
              <span>Life Cover</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Shield className="h-5 w-5 text-brass" />
              <span>Disability</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 backdrop-blur-sm transition-all hover:bg-paper/20">
              <Heart className="h-5 w-5 text-brass" />
              <span>Critical Illness</span>
            </div>
          </div>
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
            Life insurance ensures your family is financially protected when they need it most. 
            It's about replacing your income, settling debts, and maintaining your family's lifestyle if something happens to you.
          </p>
          <p className="mt-4 text-lg text-ink/60">
            Many people are underinsured or have outdated cover that no longer matches their circumstances.
          </p>
        </div>
      </section>

      {/* Six Stages Navigation */}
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

            {/* Stage 1: Life Cover */}
            {stage.id === 1 && (
              <>
                {stage.sections && (
                  <div className="grid gap-6 md:grid-cols-2 mb-8">
                    {stage.sections.map((section, idx) => (
                      <div
                        key={idx}
                        className={`scroll-animate ${idx === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl`}
                      >
                        <h3 className="relative mb-3 text-xl font-bold text-ink">{section.heading}</h3>
                        <p className="relative leading-relaxed text-ink/75">{section.content}</p>
                      </div>
                    ))}
                  </div>
                )}
                {stage.considerations && (
                  <div className="scroll-animate fade-scale rounded-lg bg-red-50 p-6">
                    <h3 className="mb-4 text-lg font-bold text-ink">Your life cover should account for:</h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {stage.considerations.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <span className="text-sm text-ink/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {/* Stage 2: Disability Cover */}
            {stage.id === 2 && stage.types && (
              <>
                <div className="space-y-6 mb-8">
                  {stage.types.map((type, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate ${idx === 0 ? 'slide-left' : 'slide-right'} rounded-lg border-2 border-blue-200 bg-blue-50 p-6`}
                    >
                      <h3 className="mb-2 text-xl font-bold text-ink">{type.title}</h3>
                      <p className="mb-3 text-base leading-relaxed text-ink/75">{type.description}</p>
                      <div className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-paper">
                        <CheckCircle2 className="h-4 w-4" />
                        {type.benefit}
                      </div>
                    </div>
                  ))}
                </div>
                {stage.note && (
                  <div className="scroll-animate fade-scale rounded-lg bg-blue-100 p-6 text-center">
                    <p className="font-medium text-ink">{stage.note}</p>
                  </div>
                )}
              </>
            )}

            {/* Stage 3: Critical Illness */}
            {stage.id === 3 && (
              <>
                {stage.covers && (
                  <div className="scroll-animate slide-up mb-8">
                    <h3 className="mb-4 text-xl font-bold text-ink">Conditions typically covered:</h3>
                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                      {stage.covers.map((condition, idx) => (
                        <div key={idx} className="rounded-lg border border-pink-200 bg-pink-50 p-3 text-center text-sm font-medium text-ink">
                          {condition}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {stage.uses && (
                  <div className="scroll-animate fade-scale mb-8 rounded-lg bg-pink-50 p-6">
                    <h3 className="mb-4 text-lg font-bold text-ink">What you can use it for:</h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {stage.uses.map((use, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-pink-600" />
                          <span className="text-sm text-ink/80">{use}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {stage.comparison && (
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="scroll-animate slide-left rounded-lg border-2 border-blue-200 bg-blue-50 p-6 text-center">
                      <Shield className="mx-auto mb-3 h-8 w-8 text-blue-600" />
                      <h3 className="mb-2 text-lg font-bold text-ink">Disability Cover</h3>
                      <p className="text-ink/75">{stage.comparison.disability}</p>
                    </div>
                    <div className="scroll-animate slide-right rounded-lg border-2 border-pink-200 bg-pink-50 p-6 text-center">
                      <Heart className="mx-auto mb-3 h-8 w-8 text-pink-600" />
                      <h3 className="mb-2 text-lg font-bold text-ink">Critical Illness Cover</h3>
                      <p className="text-ink/75">{stage.comparison.critical}</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Stage 4: Who Needs It */}
            {stage.id === 4 && (
              <>
                {stage.scenarios && (
                  <div className="grid gap-6 md:grid-cols-2 mb-8">
                    {stage.scenarios.map((scenario, idx) => (
                      <div
                        key={idx}
                        className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} flex items-start gap-4 rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green-300`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
                          <scenario.icon className={`h-6 w-6 ${scenario.color}`} />
                        </div>
                        <div>
                          <h3 className="mb-2 text-lg font-bold text-ink">{scenario.title}</h3>
                          <p className="text-sm leading-relaxed text-ink/75">{scenario.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {stage.even_if && (
                  <div className="scroll-animate fade-scale rounded-lg border-2 border-green-300 bg-green-50 p-6">
                    <h3 className="mb-4 text-lg font-bold text-ink">{stage.even_if.title}</h3>
                    <ul className="space-y-2">
                      {stage.even_if.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                          <span className="text-sm text-ink/80">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {/* Stage 5: Common Mistakes */}
            {stage.id === 5 && stage.mistakes && (
              <div className="space-y-6">
                {stage.mistakes.map((mistake, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} flex items-start gap-4 rounded-lg border border-orange-200 bg-orange-50 p-6`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100">
                      <mistake.icon className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-bold text-ink">{mistake.title}</h3>
                      <p className="text-sm leading-relaxed text-ink/75">{mistake.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Stage 6: Next Steps */}
            {stage.id === 6 && stage.process && (
              <div className="space-y-8">
                {stage.process.map((step, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} rounded-lg border border-line bg-card p-6`}
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-paper">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                        <p className="text-sm text-ink/60">{step.description}</p>
                      </div>
                    </div>
                    <ul className="ml-16 grid gap-2 sm:grid-cols-2">
                      {step.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                          <span className="text-sm text-ink/75">{item}</span>
                        </li>
                      ))}
                    </ul>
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
          <h2 className="scroll-animate slide-up slow mb-8 text-3xl font-bold">Get Your Life Insurance Right</h2>
          
          <div className="scroll-animate fade-scale rounded-lg border-2 border-brass/30 bg-brass/10 p-8 backdrop-blur-sm mb-8">
            <p className="text-xl font-medium text-paper mb-6">
              Book a life insurance review to ensure you have the right cover for your circumstances.
            </p>
            <ul className="space-y-3 text-left text-sm text-paper/75 max-w-2xl mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Review your current cover and identify gaps</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Calculate how much life, disability, and critical illness cover you need</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Structure a plan that matches your needs and budget</span>
              </li>
            </ul>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Book Your Life Insurance Review
          </Link>

          <p className="mt-8 text-xs text-paper/50">
            This information supports a needs-based conversation and is not financial advice.
          </p>
        </div>
      </section>

      {/* DYNAMIC SCROLL ANIMATIONS */}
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
          transition-duration: 1s;
        }

        .scroll-animate.fast {
          transition-duration: 0.5s;
        }

        .scroll-animate.delay-1 {
          transition-delay: 0.1s;
        }

        .scroll-animate.delay-2 {
          transition-delay: 0.2s;
        }

        .scroll-animate.delay-3 {
          transition-delay: 0.3s;
        }

        .scroll-animate.delay-4 {
          transition-delay: 0.4s;
        }
      `}</style>
    </>
  );
}
