import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Home, Scale, TrendingDown, FileText, Gift, Shield, Users, Briefcase, Heart, AlertCircle, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/estate-planning")({
  head: () => ({
    meta: [
      { title: "Estate Planning | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Preserving what you've built—comprehensive estate planning to protect your family's wealth and ensure your wishes are honored.",
      },
      { property: "og:title", content: "Estate Planning | Wealth Journey Solutions" },
      { property: "og:description", content: "A conversation about estate planning and protecting your family's wealth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EstatePlanningPage,
});

const stages = [
  {
    id: 1,
    title: "The question most people put off",
    subtitle: "Not because it isn't important, but because it never feels urgent",
    icon: Home,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    bgImage: "/img/estate-planning-intro.jpg",
    question: "What happens to everything you've built when you're no longer here to manage it?",
    intro: "It's about more than just having a will. It's about ensuring your financial plan works properly when you're no longer there to manage it."
  },
  {
    id: 2,
    title: "Death triggers several costs at once",
    subtitle: "Families are often surprised how much of an estate goes to tax and costs",
    icon: TrendingDown,
    color: "text-red-600",
    bgColor: "bg-red-50",
    bgImage: "/img/estate-costs-bg.jpg",
    intro: "Understanding the costs helps you plan effectively to protect your family's inheritance.",
    costs: [
      {
        type: "Estate Duty",
        rate: "20%",
        description: "On the dutiable estate above the R3.5 million abatement"
      },
      {
        type: "Capital Gains Tax",
        rate: "CGT",
        description: "SARS treats death as if you sold all your assets that day"
      },
      {
        type: "Executor's Fees",
        rate: "3.5%",
        description: "Up to 3.5% of the gross estate, plus VAT"
      }
    ],
    calculation: {
      title: "On a R10 million estate",
      steps: [
        { label: "Estate value", amount: "R10.0m" },
        { label: "Abatement", amount: "– R3.5m" },
        { label: "Dutiable amount", amount: "R6.5m" },
        { label: "Estate duty rate", amount: "× 20%" }
      ],
      result: "R1.3m",
      resultLabel: "estate duty alone"
    },
    liquidityNote: "Your family also needs cash to settle these costs—sometimes while accounts are frozen and the estate is being wound up."
  },
  {
    id: 3,
    title: "Much of this can be reduced legally",
    subtitle: "The earlier you start, the more effective it is",
    icon: Scale,
    color: "text-green-600",
    bgColor: "bg-green-50",
    bgImage: "/img/estate-planning-strategies.jpg",
    strategies: [
      {
        icon: Gift,
        title: "Annual tax-free donations",
        description: "R150,000 per person each year, moved out of your estate",
        color: "text-green-600"
      },
      {
        icon: Shield,
        title: "A properly structured trust",
        description: "Stops future growth from landing in your estate",
        color: "text-blue-600"
      },
      {
        icon: FileText,
        title: "Will and life cover aligned",
        description: "So the plan works as one, with cash when it's needed",
        color: "text-purple-600"
      }
    ]
  },
  {
    id: 4,
    title: "It's about more than tax",
    subtitle: "What matters most to you?",
    icon: Heart,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    bgImage: "/img/estate-family-bg.jpg",
    considerations: [
      {
        icon: Users,
        title: "Your children",
        description: "Making sure they are looked after",
        color: "text-blue-600"
      },
      {
        icon: Briefcase,
        title: "Your business",
        description: "Making sure what you've built can keep running",
        color: "text-green-600"
      },
      {
        icon: Heart,
        title: "Your wishes",
        description: "Clear, so your family isn't left guessing at a difficult time",
        color: "text-pink-600"
      }
    ]
  },
  {
    id: 5,
    title: "A simple next step",
    subtitle: "No big changes today, just a clear picture",
    icon: FileText,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    bgImage: "/img/estate-next-steps.jpg",
    question: "When you picture your estate being handed over one day, what matters most to you?",
    secondQuestion: "And do you have a current will?",
    steps: [
      {
        number: 1,
        title: "Map",
        description: "what you own",
        icon: "map"
      },
      {
        number: 2,
        title: "Estimate",
        description: "what your estate would face as things stand",
        icon: "calculator"
      },
      {
        number: 3,
        title: "Explore",
        description: "the options together",
        icon: "compass"
      }
    ],
    cta: "Would you be open to setting up a session for that?"
  }
];

function EstatePlanningPage() {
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
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-16 sm:py-20 md:py-24 lg:py-32 text-paper">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/hero-estate-planning.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/80 via-charcoal/70 to-ink/80"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,167,96,0.08),transparent_70%)]"></div>
        </div>
        
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link to="/services" className="eyebrow inline-flex items-center gap-2 text-brass-light hover:text-brass transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>
          <h1 
            className={`mt-4 sm:mt-5 max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Preserving what you've built
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-paper/90">
            A conversation about estate planning and protecting your family's wealth
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative border-b border-line py-12 sm:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/img/intro-section-bg.jpg" 
            alt="" 
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/90 to-paper/95"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center scroll-animate slide-up slow">
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-ink/80 font-medium">
            Estate planning is more than just writing a will. It's about ensuring your financial plan works properly 
            when you're no longer there to manage it.
          </p>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-ink/60">
            We help identify gaps in beneficiary nominations, liquidity planning, and estate structure.
          </p>
        </div>
      </section>

      {/* Five Stages Navigation */}
      <section className="sticky top-16 z-40 border-b border-line bg-paper shadow-sm">
        <div className="mx-auto max-w-7xl overflow-x-auto px-3 sm:px-4 md:px-6">
          <div className="flex gap-1 py-2">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                onClick={() => setActiveStage(index)}
                className={`flex items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeStage === index
                    ? 'bg-ink text-paper'
                    : 'text-ink/60 hover:bg-paper-2 hover:text-ink'
                }`}
              >
                <stage.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Stage {stage.id}</span>
                <span className="sm:hidden">{stage.id}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stage Content */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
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

            {/* Stage 2: Estate Costs */}
            {stage.id === 2 && stage.costs && (
              <>
                <div className="mb-8 grid gap-6 md:grid-cols-3">
                  {stage.costs.map((cost, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate ${idx === 0 ? 'slide-left' : idx === 1 ? 'fade-scale' : 'slide-right'} relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-2 hover:border-red-300 hover:shadow-xl`}
                    >
                      <div className="absolute right-4 top-4 opacity-5">
                        <TrendingDown className="h-20 w-20" />
                      </div>
                      <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                        <span className="text-2xl font-bold text-red-600">{cost.rate}</span>
                      </div>
                      <h3 className="relative mb-2 text-lg font-bold text-ink">{cost.type}</h3>
                      <p className="relative text-sm text-ink/75">{cost.description}</p>
                    </div>
                  ))}
                </div>

                {/* Calculation Example */}
                {stage.calculation && (
                  <div className="scroll-animate fade-scale mb-8">
                    <h3 className="mb-6 text-center text-2xl font-bold text-ink">{stage.calculation.title}</h3>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      {stage.calculation.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className={`scroll-animate slide-up fast delay-${idx + 1} flex-shrink-0 rounded-lg border border-line bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1`}
                          style={{ width: '180px' }}
                        >
                          <p className="text-2xl font-bold text-ink">{step.amount}</p>
                          <p className="mt-2 text-xs text-ink/60">{step.label}</p>
                        </div>
                      ))}
                      <div className="scroll-animate fade-scale flex-shrink-0 rounded-lg bg-ink p-6 text-center" style={{ width: '220px' }}>
                        <p className="text-4xl font-bold text-brass">{stage.calculation.result}</p>
                        <p className="mt-2 text-sm text-paper/75">{stage.calculation.resultLabel}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Liquidity Note */}
                {stage.liquidityNote && (
                  <div className="scroll-animate slide-up rounded-lg border-2 border-brass/30 bg-brass/10 p-6">
                    <div className="flex items-start gap-4">
                      <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
                      <p className="text-base font-medium text-ink">{stage.liquidityNote}</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Stage 3: Legal Strategies */}
            {stage.id === 3 && stage.strategies && (
              <>
                <div className="mb-8 space-y-6">
                  {stage.strategies.map((strategy, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} group flex items-start gap-6 rounded-lg border border-line bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brass hover:shadow-xl`}
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-paper-2">
                        <strategy.icon className={`h-8 w-8 ${strategy.color}`} />
                      </div>
                      <div>
                        <h3 className="mb-2 text-xl font-bold text-ink">{strategy.title}</h3>
                        <p className="text-base leading-relaxed text-ink/75">{strategy.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Stage 4: Personal Considerations */}
            {stage.id === 4 && stage.considerations && (
              <div className="grid gap-8 md:grid-cols-3">
                {stage.considerations.map((consideration, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx === 0 ? 'slide-left' : idx === 1 ? 'fade-scale' : 'slide-right'} flex flex-col items-center text-center rounded-lg border-2 border-line bg-card p-8 transition-all duration-300 hover:-translate-y-2 hover:border-brass hover:shadow-xl`}
                  >
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-ink">
                      <consideration.icon className={`h-10 w-10 text-paper`} />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-ink">{consideration.title}</h3>
                    <p className="text-base leading-relaxed text-ink/75">{consideration.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Stage 5: Next Steps */}
            {stage.id === 5 && stage.steps && (
              <>
                <div className="mb-8 grid gap-6 md:grid-cols-3">
                  {stage.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate ${idx === 0 ? 'slide-left' : idx === 1 ? 'fade-scale' : 'slide-right'} rounded-lg border border-line bg-card p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl`}
                    >
                      <div className="mb-4 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-paper">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="mb-2 text-xl font-bold text-ink">{step.title}</h3>
                      <p className="text-sm text-ink/60">{step.description}</p>
                    </div>
                  ))}
                </div>

                {stage.secondQuestion && (
                  <div className="scroll-animate fade-scale rounded-lg border-2 border-brass/30 bg-brass/10 p-6 text-center">
                    <p className="text-xl font-bold text-ink">{stage.secondQuestion}</p>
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
          <h2 className="scroll-animate slide-up slow mb-8 text-3xl font-bold">Ready to protect what you've built?</h2>
          
          <div className="scroll-animate fade-scale rounded-lg border-2 border-brass/30 bg-brass/10 p-8 backdrop-blur-sm mb-8">
            <p className="text-xl font-medium text-paper mb-6">
              Would you be open to setting up a session to review your estate plan?
            </p>
            <ul className="space-y-3 text-left text-sm text-paper/75 max-w-2xl mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Map what you own and understand your estate's structure</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Estimate what your estate would face as things stand</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Explore legal strategies to minimize tax and protect your family</span>
              </li>
            </ul>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Book Your Estate Planning Review
          </Link>

          <p className="mt-8 text-xs text-paper/50">
            This presentation supports a needs-based conversation and is not financial advice.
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
