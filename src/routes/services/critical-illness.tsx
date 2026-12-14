import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Heart, Shield, AlertCircle, CheckCircle2, DollarSign, Home, User } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/critical-illness")({
  head: () => ({
    meta: [
      { title: "Critical Illness Cover | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Financial protection when you need it most—ensuring you can focus on recovery without worrying about income loss.",
      },
      { property: "og:title", content: "Critical Illness Cover | Wealth Journey Solutions" },
      { property: "og:description", content: "Understanding critical illness cover and why it matters for your financial security." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CriticalIllnessPage,
});

const stages = [
  {
    id: 1,
    title: "Understanding Critical Illness",
    subtitle: "What it covers and why you need it",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-50",
    bgImage: "/img/critical-illness-bg.webp",
    intro: "Critical illness cover gives you a lump sum payout once you meet the criteria for a defined critical illness. This money can be used however you need—to cover medical expenses, household costs, or income replacement while you recover.",
    question: "If you were diagnosed tomorrow with a serious illness, how would you cover the costs your medical aid doesn't—and how would you manage if you can't work for 2-3 months?",
    story: {
      title: "A Minor Heart Attack",
      content: "One day you leave for the office as usual. As you get out of your car after parking in the basement, while walking towards the lift, you feel a sharp pain in your chest. Suddenly you start to sweat and have difficulty breathing. The security guard watches you collapsing, clutching your chest, and calls your colleagues for help. They take you to the hospital nearby. The doctors, after a series of tests, conclude that you have suffered a minor heart attack and need to have a clot in your arteries removed using a minimally invasive CABG (Coronary Artery Bypass Graft) technique."
    },
    costs: {
      surgery: "R150,000 (note: inflation impact)",
      recovery: "2-3 months off work",
      medicalAid: "Medical aid covers treatment costs",
      problem: "You'll be unable to earn a salary during recovery, unless your employer sanctions paid leave—which is highly unlikely."
    }
  },
  {
    id: 2,
    title: "How Critical Illness Helps",
    subtitle: "Financial protection during recovery",
    icon: Shield,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    bgImage: "/img/disability-bg.png",
    intro: "Critical illness cover provides a lump sum payment as soon as you meet the criteria for a defined critical illness. You can use this payout in whichever way you deem necessary.",
    question: "How would you keep your head above water while you recover?",
    benefits: [
      "Make advance payments at the hospital",
      "Keep your home loan repayments on track",
      "Pay your children's school fees",
      "Cover living expenses during recovery",
      "No restrictions on how funds are used"
    ],
    comparison: {
      disability: "Pays when you can't work",
      critical: "Pays when you're diagnosed, whether or not you can still work"
    }
  },
  {
    id: 3,
    title: "Unforeseen Expenses",
    subtitle: "What critical illness covers",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-50",
    bgImage: "/img/retirement-bg.jpg",
    intro: "Critical illness cover will give you and your family the breathing space required so that you may recover properly without taking any undue stress about household expenses or new expenses incurred.",
    question: "Have you considered all the costs that could arise from a critical illness?",
    expenseCategories: [
      {
        title: "Out-of-Pocket Medical Costs",
        description: "Costs not covered by medical aid",
        details: [
          "Almost all Oncology treatments (cancer) have a cap on them. Amounts in excess of the capped benefits are for your own cost.",
          "Experimental treatments are not covered—if a medication is not registered for use in South Africa, it is not covered.",
          "Medical schemes cannot underwrite individually and become very expensive—medical aid increases have exceeded CPI for many years.",
          "Medical schemes don't cover rehabilitation and recovery costs from hospital benefits."
        ]
      },
      {
        title: "Rehabilitation and Recovery Costs",
        description: "Lengthy stays in rehabilitation facilities or multiple sessions for an extended period",
        details: [
          "Rehabilitation can involve lengthy stays in a rehabilitation facility",
          "Multiple therapy sessions over an extended period",
          "Specialized equipment and home care"
        ]
      },
      {
        title: "Lifestyle Adjustment Costs",
        description: "Making your home and life accessible",
        details: [
          "Installing ramps, railings, stair lifts",
          "Bathroom improvements for accessibility",
          "Vehicle modifications",
          "Home nursing care"
        ]
      },
      {
        title: "Drop in Income",
        description: "Loss of earning capacity during recovery",
        details: [
          "Spouse needs to take unpaid leave to look after you",
          "Scaling down working hours during recovery",
          "Long-term care needs (e.g., dementia where you can't look after your own affairs)",
          "Partial return to work with reduced income"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Critical Illness vs Disability",
    subtitle: "Understanding the difference",
    icon: AlertCircle,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    bgImage: "/img/estate-planning-bg.webp",
    intro: "Both benefits provide protection against the financial losses brought about by sickness. However, disability benefits and critical illness benefits are not the same.",
    question: "Do you understand when each type of cover pays out?",
    keyDifference: {
      disability: "Gives you a monthly or lump sum benefit if you are disabled and NOT ABLE TO PERFORM YOUR OCCUPATION or meet the criteria for a functional impairment",
      critical: "Gives you a lump sum payment when you MEET THE CRITERIA FOR A DEFINED CRITICAL ILLNESS"
    },
    examples: [
      {
        scenario: "Stage II Malignant Melanoma (Skin Cancer)",
        situation: "Client is diagnosed with skin cancer. After treatment, the cancer is in remission and the client is able to continue working.",
        criticalIllness: "PAYS OUT: Malignant melanoma is a covered condition. Client receives a payout based on the percentage applicable for stage II skin cancer.",
        disability: "NO PAYOUT: Client does not meet the functional impairment definition and is not occupationally disabled."
      },
      {
        scenario: "Minor Heart Attack with Stent",
        situation: "Client suffers a cardiac event—a very light heart attack—after which a stent is inserted.",
        criticalIllness: "PAYS OUT: Heart attack and stent are covered conditions. Client receives a payout for either, whichever results in the highest amount.",
        disability: "NO PAYOUT: If heart function is still good and they can perform their occupation, disability benefit will not pay out."
      },
      {
        scenario: "Severe Mental Health Disorder",
        situation: "Client is diagnosed with severe anxiety disorder, major depression and bipolar disorder. Despite optimal treatment, poor response and permanence is established.",
        criticalIllness: "NO PAYOUT: Mental health disorders are not covered by critical illness benefits.",
        disability: "PAYS OUT: Condition did not respond to treatment, unable to return to work. Permanence established—receives payout under occupational disability."
      },
      {
        scenario: "Stage 3 Renal Cancer",
        situation: "Client is diagnosed with stage 3 renal cancer.",
        criticalIllness: "PAYS OUT: Stage 3 renal cancer is covered. Client receives a payout based on the severity percentage for stage 3 renal cancer.",
        disability: "PAYS OUT: Stage 3 cancer is covered on the functional impairment portion. Client receives a payment based on the payout percentage for stage III cancer."
      }
    ],
    note: "Both are types of living benefit insurance—the insurance benefit payment is RECEIVED BY THE POLICYHOLDER THEMSELVES rather than payouts being made to dependents."
  },
  {
    id: 5,
    title: "Retirement Planning Impact",
    subtitle: "Will your nest egg go the distance?",
    icon: Home,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    bgImage: "/img/next-step-bg.jpg",
    intro: "Not many will admit it, but in the back of some people's minds they are becoming increasingly concerned about their retirement.",
    question: "Will you have enough income? How long will your capital last? How long are you going to live?",
    concerns: [
      "Retirement capital can be severely depleted by critical illness costs",
      "Medical expenses increase significantly as you age",
      "Critical illness cover provides a buffer to protect retirement savings",
      "Prevents having to liquidate retirement assets during recovery",
      "Ensures your nest egg remains intact for its intended purpose"
    ],
    reality: "Perhaps your father has already had a heart valve replacement, and your mother is on three types of chronic medication. These are the realities of aging that can impact retirement planning."
  }
];

function CriticalIllnessPage() {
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
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-24 text-paper md:py-32">
        <div className="absolute inset-0 -z-10">
          <img 
            src="/img/critical-illness-bg.webp" 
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
            Critical Illness Cover
          </h1>
          <p className={`mt-6 max-w-2xl text-xl text-paper/90 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Financial protection when you need it most—ensuring you can focus on recovery without worrying about income loss.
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
            Surviving a serious illness can be costly. Medical aid covers treatment, but who pays your bond, school fees, and living expenses if you can't work?
          </p>
          <p className="mt-4 text-lg text-ink/60">
            Critical illness cover provides a lump sum when you're diagnosed, giving you financial breathing room to focus on recovery.
          </p>
        </div>
      </section>

      {/* Five Stages Navigation */}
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

            {/* Stage 1: Understanding Critical Illness */}
            {stage.id === 1 && stage.story && (
              <>
                <div className="scroll-animate slide-up mb-8 rounded-lg bg-red-50 p-8">
                  <h3 className="mb-4 text-2xl font-bold text-ink">{stage.story.title}</h3>
                  <p className="leading-relaxed text-ink/80">{stage.story.content}</p>
                </div>

                <div className="scroll-animate fade-scale mb-8">
                  <h3 className="mb-4 text-xl font-bold text-ink">The Surgery</h3>
                  <div className="rounded-lg border border-line bg-card p-6">
                    <p className="mb-4 leading-relaxed text-ink/80">
                      You and your family brace yourself for the surgery. Modern science has advanced so much that such surgeries are no riskier or a matter of life-and-death. The cost of this operation is going to be {stage.costs.surgery}.
                    </p>
                    <p className="leading-relaxed text-ink/80">
                      You are relieved that you have been religiously renewing your medical aid policy every year. All the costs of the procedure will be covered. The doctors complete the procedure successfully. However, you are advised to take complete bed rest for {stage.costs.recovery}, which means you need to take time off from work.
                    </p>
                  </div>
                </div>

                <div className="scroll-animate slide-up rounded-lg border-2 border-red-300 bg-red-50/50 p-6">
                  <h3 className="mb-3 text-xl font-bold text-red-800">After the Surgery: The Problem</h3>
                  <p className="leading-relaxed text-ink/80">{stage.costs.problem}</p>
                </div>
              </>
            )}

            {/* Stage 2: How Critical Illness Helps */}
            {stage.id === 2 && (
              <>
                {stage.benefits && (
                  <div className="mb-8">
                    <h3 className="scroll-animate slide-up mb-4 text-2xl font-bold text-ink">How Can Critical Illness Cover Help You?</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {stage.benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} flex items-start gap-3 rounded-lg border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md`}
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                          <p className="text-sm font-medium text-ink">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="scroll-animate fade-scale mb-8 rounded-lg bg-blue-50 p-6">
                  <p className="text-center text-lg font-medium text-ink">
                    In short, you can use the payout in whichever way you deem necessary. This amount will allow you to keep your head above water while you recover.
                  </p>
                </div>

                {stage.comparison && (
                  <div>
                    <h3 className="scroll-animate slide-up mb-4 text-2xl font-bold text-ink">Key Difference</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="scroll-animate slide-left relative overflow-hidden rounded-lg border-2 border-blue-200 bg-blue-50 p-6 text-center">
                        <div className="absolute right-4 top-4 opacity-5">
                          <Shield className="h-16 w-16" />
                        </div>
                        <Shield className="relative mx-auto mb-3 h-8 w-8 text-blue-600" />
                        <h4 className="relative mb-2 text-lg font-bold text-ink">Disability Cover</h4>
                        <p className="relative text-ink/75">{stage.comparison.disability}</p>
                      </div>
                      <div className="scroll-animate slide-right relative overflow-hidden rounded-lg border-2 border-red-200 bg-red-50 p-6 text-center">
                        <div className="absolute right-4 top-4 opacity-5">
                          <Heart className="h-16 w-16" />
                        </div>
                        <Heart className="relative mx-auto mb-3 h-8 w-8 text-red-600" />
                        <h4 className="relative mb-2 text-lg font-bold text-ink">Critical Illness Cover</h4>
                        <p className="relative text-ink/75">{stage.comparison.critical}</p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Stage 3: Unforeseen Expenses */}
            {stage.id === 3 && stage.expenseCategories && (
              <div className="space-y-6">
                {stage.expenseCategories.map((category, idx) => (
                  <div
                    key={idx}
                    className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} group relative overflow-hidden rounded-lg border border-line bg-card p-6 transition-all duration-300 hover:border-green-400 hover:shadow-lg`}
                  >
                    <div className="absolute right-4 top-4 opacity-5">
                      <DollarSign className="h-20 w-20" />
                    </div>
                    <h3 className="relative mb-2 text-xl font-bold text-ink group-hover:text-green-600">{category.title}</h3>
                    <p className="relative mb-4 text-sm text-ink/60">{category.description}</p>
                    <ul className="relative space-y-2">
                      {category.details.map((detail, detailIdx) => (
                        <li key={detailIdx} className="flex items-start gap-2 text-sm text-ink/75">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Stage 4: Critical Illness vs Disability */}
            {stage.id === 4 && (
              <>
                {stage.keyDifference && (
                  <div className="mb-8 grid gap-6 md:grid-cols-2">
                    <div className="scroll-animate slide-left rounded-lg border-2 border-blue-200 bg-blue-50 p-6">
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-ink">
                        <Shield className="h-6 w-6 text-blue-600" />
                        Disability Benefits
                      </h3>
                      <p className="text-sm leading-relaxed text-ink/80">{stage.keyDifference.disability}</p>
                    </div>
                    <div className="scroll-animate slide-right rounded-lg border-2 border-red-200 bg-red-50 p-6">
                      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-ink">
                        <Heart className="h-6 w-6 text-red-600" />
                        Critical Illness Benefits
                      </h3>
                      <p className="text-sm leading-relaxed text-ink/80">{stage.keyDifference.critical}</p>
                    </div>
                  </div>
                )}

                {stage.examples && (
                  <div>
                    <h3 className="scroll-animate slide-up mb-6 text-2xl font-bold text-ink">Real-World Examples</h3>
                    <div className="space-y-6">
                      {stage.examples.map((example, idx) => (
                        <div
                          key={idx}
                          className={`scroll-animate fade-scale delay-${(idx % 4) + 1} rounded-lg border border-line bg-card p-6`}
                        >
                          <h4 className="mb-2 text-lg font-bold text-purple-600">{example.scenario}</h4>
                          <p className="mb-4 text-sm text-ink/70">{example.situation}</p>
                          <div className="grid gap-4 md:grid-cols-2">
                            <div className={`rounded-lg p-4 ${example.criticalIllness.startsWith('PAYS OUT') ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                              <p className="mb-1 text-xs font-semibold uppercase text-red-600">Critical Illness</p>
                              <p className="text-sm text-ink/80">{example.criticalIllness}</p>
                            </div>
                            <div className={`rounded-lg p-4 ${example.disability.startsWith('PAYS OUT') ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                              <p className="mb-1 text-xs font-semibold uppercase text-blue-600">Disability</p>
                              <p className="text-sm text-ink/80">{example.disability}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {stage.note && (
                  <div className="scroll-animate slide-up mt-8 rounded-lg border-2 border-purple-300 bg-purple-50/50 p-6">
                    <p className="text-center font-medium text-ink">{stage.note}</p>
                  </div>
                )}
              </>
            )}

            {/* Stage 5: Retirement Planning Impact */}
            {stage.id === 5 && stage.concerns && (
              <>
                <div className="scroll-animate slide-up mb-8 rounded-lg bg-orange-50 p-6">
                  <p className="text-lg leading-relaxed text-ink/80">{stage.reality}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {stage.concerns.map((concern, idx) => (
                    <div
                      key={idx}
                      className={`scroll-animate ${idx % 2 === 0 ? 'slide-left' : 'slide-right'} flex items-start gap-3 rounded-lg border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-md`}
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                      <p className="text-sm text-ink/80">{concern}</p>
                    </div>
                  ))}
                </div>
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
          <h2 className="scroll-animate slide-up slow mb-6 text-center text-3xl font-bold">Ready to Protect Your Future?</h2>
          <p className="mb-8 text-center text-lg text-paper/80">
            Let's discuss your critical illness cover needs and ensure you have the right protection in place.
          </p>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
            >
              Book Your Consultation
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-paper/50">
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
          transition-duration: 1.2s;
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
