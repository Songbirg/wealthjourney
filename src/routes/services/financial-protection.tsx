import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Heart, Sunset, Users, FileText, Briefcase, CheckSquare, Scale, DollarSign, AlertCircle, ArrowRight, Plus, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/financial-protection")({
  head: () => ({
    meta: [
      { title: "Personal Financial Planning | Wealth Journey Solutions" },
      {
        name: "description",
        content: "A complete six-stage journey through personal financial planning—from disability to retirement and estate planning.",
      },
      { property: "og:title", content: "Personal Financial Planning | Wealth Journey Solutions" },
      { property: "og:description", content: "Guiding you through every stage of your financial journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PersonalFinancialPlanningPage,
});

function PersonalFinancialPlanningPage() {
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
      {/* Small label at top */}
      <section className="border-b border-line bg-paper-2 py-2">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs text-ink/50">More information to put on website tabs,</p>
        </div>
      </section>

      {/* Hero/Opening Banner */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-20 text-paper">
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
          <div className="mt-6 inline-block rounded-full border border-brass/30 bg-brass/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brass backdrop-blur-sm">
            Opening statement,
          </div>
          <h1 
            className={`mt-5 max-w-4xl text-4xl font-bold leading-tight transition-all duration-1000 md:text-5xl lg:text-6xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Most people work hard to build a good life for themselves and family, but very few have a plan for what happens if something interrupts that.
          </h1>
        </div>
      </section>

      {/* Progress Tracker */}
      <section className="sticky top-16 z-40 border-b border-line bg-paper shadow-sm">
        <div className="mx-auto max-w-7xl overflow-x-auto px-6">
          <div className="flex gap-1 py-2">
            {[1, 2, 3, 4, 5, 6].map((stageNum) => (
              <button
                key={stageNum}
                onClick={() => setActiveStage(stageNum - 1)}
                className={`flex items-center gap-2 whitespace-nowrap rounded px-4 py-2 text-sm font-medium transition-all ${
                  activeStage === stageNum - 1
                    ? 'bg-ink text-paper'
                    : 'text-ink/60 hover:bg-paper-2 hover:text-ink'
                }`}
              >
                Stage {stageNum}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Six Stages Content */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        
        {/* STAGE 1 – Disability: */}
        <section
          id="stage-1"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0">
              <img 
                src="/img/disability-bg.png" 
                alt="" 
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-900/80"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <Shield className="h-10 w-10 text-blue-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-blue-200">Stage 1</div>
            <h2 className="relative z-10 text-4xl font-bold">Disability:</h2>
          </div>

          {/* Lines 1-2 intro block */}
          <div className="scroll-animate slide-up mb-8 rounded-lg bg-blue-50 p-6">
            <p className="mb-3 text-base leading-relaxed text-ink">"Most people's ability to earn is probably their most valuable asset, and losing it can hurt a family as much as a death."</p>
            <p className="text-base leading-relaxed text-ink">"We insure the car and the house without thinking twice, but the income that pays for them often goes unprotected."</p>
          </div>

          {/* Lines 3 and 4 as side-by-side cards */}
          <div className="mb-6 grid gap-6 md:grid-cols-2">
            <div className="scroll-animate slide-left rounded-lg border-2 border-blue-200 bg-white p-6 shadow-md">
              <Shield className="mb-3 h-8 w-8 text-blue-600" />
              <h3 className="mb-3 text-lg font-bold text-ink">Monthly Income</h3>
              <p className="text-sm leading-relaxed text-ink/80">"A monthly income if you can't work, temporarily or permanently, so the household budget keeps running."</p>
            </div>
            <div className="scroll-animate slide-right rounded-lg border-2 border-blue-200 bg-white p-6 shadow-md">
              <DollarSign className="mb-3 h-8 w-8 text-blue-600" />
              <h3 className="mb-3 text-lg font-bold text-ink">Once-off Payment</h3>
              <p className="text-sm leading-relaxed text-ink/80">"A once-off payment, if you are permanently disabled, helps to settle debt, adapt the home or a vehicle, or invest for a future income."</p>
            </div>
          </div>

          {/* Line 5 as connector */}
          <div className="scroll-animate fade-scale mb-6 flex justify-center">
            <div className="flex items-center gap-3 rounded-full bg-blue-100 px-6 py-3">
              <Plus className="h-6 w-6 text-blue-600" />
              <p className="text-sm font-semibold text-ink">"Most people need a combination of both."</p>
            </div>
          </div>

          {/* Question prompt */}
          <div className="scroll-animate fade-scale mb-6 rounded-lg border-2 border-brass/30 bg-brass/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-brass mb-2">PARDON ME FOR ASKING</p>
                <p className="text-base text-ink">"If you couldn't work for six months, how would you pay the bills?  How long would your savings last?"</p>
              </div>
            </div>
          </div>

          {/* Line 6 as highlighted summary */}
          <div className="scroll-animate slide-up rounded-lg border-2 border-blue-400 bg-blue-50 p-6">
            <p className="text-center text-base font-medium text-ink">"The monthly income replaces your salary; the lump sum deals with the bigger once-off costs."</p>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              disabled={activeStage === 0}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 1 of 6</span>
            <button
              onClick={() => setActiveStage(Math.min(5, activeStage + 1))}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Next Stage
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </section>

        {/* STAGE 2 – Critical illness, Dread disease or severe illness cover */}
        <section
          id="stage-2"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-red-900 via-red-800 to-red-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0">
              <img 
                src="/img/critical-illness-bg.jpg" 
                alt="" 
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/80 via-red-800/70 to-red-900/80"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
              <Heart className="h-10 w-10 text-red-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-red-200">Stage 2</div>
            <h2 className="relative z-10 text-4xl font-bold">Critical illness, Dread disease or severe illness cover</h2>
          </div>

          {/* Cost breakdown header */}
          <div className="scroll-animate slide-up mb-6 rounded-lg border-2 border-red-400 bg-red-50 p-6">
            <h3 className="mb-4 text-xl font-bold text-ink">Surviving a serious illness can be costly</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-600" />
                <span className="text-sm text-ink">Treatment shortfalls</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-600" />
                <span className="text-sm text-ink">Specialists</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-600" />
                <span className="text-sm text-ink">Travel and home care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-600" />
                <span className="text-sm text-ink">Spouse taking time off</span>
              </div>
            </div>
          </div>

          {/* Question prompt */}
          <div className="scroll-animate fade-scale mb-6 rounded-lg border-2 border-brass/30 bg-brass/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-brass mb-2">PARDON ME FOR ASKING</p>
                <p className="text-base text-ink">"If you were diagnosed tomorrow, how would you cover the costs your medical aid doesn't?"</p>
              </div>
            </div>
          </div>

          {/* Three-step mini-flow */}
          <div className="grid gap-6 md:grid-cols-3 mb-6">
            <div className="scroll-animate slide-left rounded-lg border border-red-200 bg-red-50 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">1</div>
              <p className="text-sm leading-relaxed text-ink">"Our inactive lifestyles and modern diets make these illnesses more common."</p>
            </div>
            <div className="scroll-animate fade-scale delay-1 rounded-lg border border-red-200 bg-red-50 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">2</div>
              <p className="text-sm leading-relaxed text-ink">"Often surviving a serious illness brings costs that most medical aid don't fully cover."</p>
            </div>
            <div className="scroll-animate slide-right delay-1 rounded-lg border border-red-200 bg-red-50 p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">3</div>
              <p className="text-sm leading-relaxed text-ink">"Thanks to modern medicine, many people survive, however recovery can be long and expensive."</p>
            </div>
          </div>

          {/* Two covers comparison */}
          <div className="scroll-animate slide-up">
            <h3 className="mb-4 text-center text-xl font-bold text-ink">Two covers, two different triggers</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border-2 border-blue-300 bg-blue-50 p-6 text-center">
                <Shield className="mx-auto mb-3 h-10 w-10 text-blue-600" />
                <h4 className="mb-2 text-lg font-bold text-blue-900">Disability cover</h4>
                <p className="text-sm text-ink/80">Pays when you can't work</p>
              </div>
              <div className="rounded-lg border-2 border-red-300 bg-red-50 p-6 text-center">
                <Heart className="mx-auto mb-3 h-10 w-10 text-red-600" />
                <h4 className="mb-2 text-lg font-bold text-red-900">Critical illness cover</h4>
                <p className="text-sm text-ink/80">Pays when you're diagnosed, whether or not you can still work</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 2 of 6</span>
            <button
              onClick={() => setActiveStage(Math.min(5, activeStage + 1))}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Next Stage
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </section>

        {/* STAGE 3 – Retirement planning */}
        <section
          id="stage-3"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-green-900 via-green-800 to-green-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0">
              <img 
                src="/img/retirement-planning-bg.jpg" 
                alt="" 
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/70 to-green-900/80"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <Sunset className="h-10 w-10 text-green-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-green-200">Stage 3</div>
            <h2 className="relative z-10 text-4xl font-bold">Retirement planning</h2>
          </div>

          {/* Line 1 */}
          <div className="scroll-animate slide-up mb-6 rounded-lg bg-green-50 p-6">
            <p className="text-base leading-relaxed text-ink">"It is all very well protecting your income while you're working."</p>
          </div>

          {/* Line 2 as large pull-quote */}
          <div className="scroll-animate fade-scale mb-6 rounded-lg border-2 border-green-400 bg-white p-8 text-center">
            <p className="text-2xl font-bold italic text-ink">"The next question becomes "what will replace that income when you choose to stop working?""</p>
          </div>

          {/* Line 3 as callout */}
          <div className="scroll-animate slide-up mb-6 rounded-lg bg-green-100 p-6">
            <div className="flex items-start gap-3">
              <Sunset className="mt-1 h-6 w-6 shrink-0 text-green-600" />
              <p className="text-base leading-relaxed text-ink">"Retirement could last 20 or 30 years, so the earlier we plan, the less you need to put away each month."</p>
            </div>
          </div>

          {/* Tax benefits showcase */}
          <div className="scroll-animate fade-scale mb-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border-2 border-green-300 bg-white p-6 text-center">
              <div className="mb-2 text-5xl font-bold text-green-600">27.5%</div>
              <p className="text-sm text-ink/80">of income tax-deductible</p>
            </div>
            <div className="rounded-lg border-2 border-green-300 bg-white p-6 text-center">
              <div className="mb-2 text-5xl font-bold text-green-600">R430,000</div>
              <p className="text-sm text-ink/80">annual cap, up from R350,000</p>
            </div>
          </div>

          {/* Tools that make saving easier */}
          <div className="scroll-animate slide-up mb-6">
            <h3 className="mb-4 text-xl font-bold text-ink">Tools that make saving easier</h3>
            <div className="space-y-4">
              <div className="rounded-lg border border-green-200 bg-white p-6">
                <h4 className="mb-2 text-lg font-bold text-green-700">Retirement annuity</h4>
                <p className="text-sm text-ink/80">"Tax-deductible contributions, tax-free growth inside the fund and protection from creditors (Excluded from death taxes)"</p>
              </div>
              <div className="rounded-lg border border-green-200 bg-white p-6">
                <h4 className="mb-2 text-lg font-bold text-green-700">Two-pot system</h4>
                <p className="text-sm text-ink/80">"One-third to a savings pot you can access once a tax year; two-thirds kept for retirement. Withdrawing now reduces income later."</p>
              </div>
              <div className="rounded-lg border border-green-200 bg-white p-6">
                <h4 className="mb-2 text-lg font-bold text-green-700">Tax-free savings</h4>
                <p className="text-sm text-ink/80">"Up to R46,000 a year (R500,000 lifetime) with no tax on growth: a useful top-up."</p>
              </div>
            </div>
          </div>

          {/* Question prompt */}
          <div className="scroll-animate slide-up rounded-lg border-2 border-brass/30 bg-brass/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-brass" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-brass mb-2">I AM CURIOUS TO KNOW</p>
                <p className="text-base text-ink">"At what age would you like to retire, and on what monthly income (in today's money)?"</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 3 of 6</span>
            <button
              onClick={() => setActiveStage(Math.min(5, activeStage + 1))}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Next Stage
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </section>

        {/* STAGE 4 – Life cover */}
        <section
          id="stage-4"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0">
              <img 
                src="/img/life-cover-bg.jpg" 
                alt="" 
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-800/70 to-purple-900/80"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-purple-50">
              <Users className="h-10 w-10 text-purple-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-purple-200">Stage 4</div>
            <h2 className="relative z-10 text-4xl font-bold">Life cover</h2>
          </div>

          {/* Lines 1-2 */}
          <div className="scroll-animate slide-up mb-6 rounded-lg bg-purple-50 p-6">
            <p className="mb-3 text-base leading-relaxed text-ink">"People build Wealth over a lifetime."</p>
            <p className="text-base leading-relaxed text-ink">"Ignoring this aspect of personal financial planning almost always leads to instant wealth destruction."</p>
          </div>

          {/* Lines 3 and 4 as two-sided balance graphic */}
          <div className="scroll-animate fade-scale mb-6">
            <div className="mb-4 flex justify-center">
              <Scale className="h-12 w-12 text-purple-600" />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-lg border-2 border-purple-200 bg-white p-6">
                <h3 className="mb-3 text-lg font-bold text-purple-600">On the one hand</h3>
                <p className="text-sm leading-relaxed text-ink">"On the one hand your family needs enough money to carry on – to settle debt, keep the home and pay for the children's education."</p>
              </div>
              <div className="rounded-lg border-2 border-purple-200 bg-white p-6">
                <h3 className="mb-3 text-lg font-bold text-purple-600">On the other</h3>
                <p className="text-sm leading-relaxed text-ink">"On the other, death triggers several costs at once:"</p>
              </div>
            </div>
          </div>

          {/* Line 5 full sentence AND four cost cards */}
          <div className="scroll-animate slide-up mb-6 rounded-lg bg-purple-50 p-6">
            <p className="mb-6 text-base font-medium text-ink">"Namely: Estate duty which includes life and saving policies, Capital gains tax as SARS treats death as if you sold your assets that day, executor's fees, and other estate administration costs."</p>
            
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              <div className="rounded-lg border border-purple-200 bg-white p-4">
                <p className="text-sm text-ink">"Estate duty which includes life and saving policies"</p>
              </div>
              <div className="rounded-lg border border-purple-200 bg-white p-4">
                <p className="text-sm text-ink">"Capital gains tax as SARS treats death as if you sold your assets that day"</p>
              </div>
              <div className="rounded-lg border border-purple-200 bg-white p-4">
                <p className="text-sm text-ink">"executor's fees"</p>
              </div>
              <div className="rounded-lg border border-purple-200 bg-white p-4">
                <p className="text-sm text-ink">"other estate administration costs"</p>
              </div>
            </div>
          </div>

          {/* Line 6 as conclusion banner */}
          <div className="scroll-animate slide-up rounded-lg border-2 border-purple-400 bg-purple-100 p-6">
            <p className="text-center text-base font-semibold text-ink">"There is no other way that can provide lump sum capital or a monthly income for loved ones in a cost-effective way than a life policy."</p>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 4 of 6</span>
            <button
              onClick={() => setActiveStage(Math.min(5, activeStage + 1))}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Next Stage
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </section>

        {/* STAGE 5 – Estate Planning (Sage 5) */}
        <section
          id="stage-5"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0">
              <img 
                src="/img/estate-planning-bg.webp" 
                alt="" 
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-amber-900/80 via-amber-800/70 to-amber-900/80"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
              <FileText className="h-10 w-10 text-amber-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-amber-200">Sage 5</div>
            <h2 className="relative z-10 text-4xl font-bold">Estate Planning</h2>
            <p className="relative z-10 mt-2 text-xl text-paper/90">The will and trust,</p>
          </div>

          {/* Lines 1-5 as foundation/pillars */}
          <div className="scroll-animate slide-up mb-8 space-y-4 rounded-lg bg-amber-50 p-6">
            <p className="text-base leading-relaxed text-ink">"Estate planning has always been the foundation of good financial planning,"</p>
            <p className="text-base leading-relaxed text-ink">"The beginning and the end of every financial plan,"</p>
            <p className="text-base leading-relaxed text-ink">"It's about making sure your loved ones are looked after,"</p>
            <p className="text-base leading-relaxed text-ink">"A properly structured trust to stop future growth from landing in your estate, and making sure your will and life cover work together."</p>
            <p className="text-base leading-relaxed text-ink">"7A business you've built can keep running, and your wishes are clear, so your family isn't left guessing during a difficult time,"</p>
          </div>

          {/* Lines 6-7 as warning header */}
          <div className="scroll-animate fade-scale mb-6 rounded-lg border-2 border-red-400 bg-red-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <AlertCircle className="h-6 w-6 text-red-600" />
              <h3 className="text-xl font-bold text-red-900">Dying without a will, Intestate succession applies,</h3>
            </div>
            <p className="text-base text-ink">"This means the law decides who inherits"</p>
          </div>

          {/* Three consequence cards (A, B, C) */}
          <div className="mb-8 grid gap-6 md:grid-cols-3">
            <div className="scroll-animate slide-left rounded-lg border border-red-300 bg-white p-6 shadow-md">
              <h4 className="mb-2 text-sm font-bold text-red-900">"No guardian for minor children"</h4>
              <p className="text-sm text-ink/80">"The court decides who raises your children"</p>
            </div>
            <div className="scroll-animate fade-scale delay-1 rounded-lg border border-red-300 bg-white p-6 shadow-md">
              <h4 className="mb-2 text-sm font-bold text-red-900">"No executor appointed"</h4>
              <p className="text-sm text-ink/80">"Your family must apply for one, which delays the estate"</p>
            </div>
            <div className="scroll-animate slide-right delay-1 rounded-lg border border-red-300 bg-white p-6 shadow-md">
              <h4 className="mb-2 text-sm font-bold text-red-900">"No Children's trust(Testamentary trust) for their inheritance"</h4>
              <p className="text-sm text-ink/80">"Money for minors usually goes to the (Guardian's Fund, which is to be avoided) until age 18"</p>
            </div>
          </div>

          {/* Lines 8-10 as closing panel */}
          <div className="scroll-animate slide-up space-y-4 rounded-lg bg-amber-100 p-6">
            <p className="text-base leading-relaxed text-ink">"A properly structured trust to stop future growth from landing in your estate, and making sure your will and life cover work together."</p>
            <p className="text-base leading-relaxed text-ink">"It's about making sure your loved ones are looked after, a business you've built can keep running, and your wishes are clear, so your family isn't left guessing during a difficult time."</p>
            <div className="rounded-lg border-2 border-amber-400 bg-white p-4">
              <p className="text-base font-semibold text-ink">"Estate liquidity calculation pains a clear picture of what happens if you pass away today,"</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 5 of 6</span>
            <button
              onClick={() => setActiveStage(Math.min(5, activeStage + 1))}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Next Stage
              <ArrowLeft className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </section>

        {/* STAGE 6 – (no title) */}
        <section
          id="stage-6"
          className={`mb-20 transition-all duration-700 ${
            activeStage === 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute invisible'
          }`}
        >
          <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-10 text-center text-paper">
            <div className="absolute inset-0 z-0 opacity-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
            </div>
            <div className="relative z-10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
              <Briefcase className="h-10 w-10 text-gray-600" />
            </div>
            <div className="relative z-10 eyebrow mb-2 text-gray-200">Stage 6</div>
          </div>

          {/* Lines 1-2 as "Why us" cards */}
          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <div className="scroll-animate slide-left rounded-lg border-2 border-gray-200 bg-gray-50 p-6">
              <h3 className="mb-3 text-lg font-bold text-ink">Why Us</h3>
              <p className="text-sm leading-relaxed text-ink">"We draw expertise from well-known life insurance houses who do presentations together with us ,"</p>
            </div>
            <div className="scroll-animate slide-right rounded-lg border-2 border-gray-200 bg-gray-50 p-6">
              <h3 className="mb-3 text-lg font-bold text-ink">Our Value</h3>
              <p className="text-sm leading-relaxed text-ink">"We offer competitive quotes by significantly reducing intermediary fees thereby ensuring significant cost reduction for our clients,"</p>
            </div>
          </div>

          {/* Line 3 as intro */}
          <div className="scroll-animate slide-up mb-6 rounded-lg bg-gray-100 p-6">
            <p className="text-base leading-relaxed text-ink">"Targeted executive retention plans (golden handcuffs) that use endowment or life policies to reward milestone loyalty, and broad-based group risk benefits that protect employees' families and increase the cost of leaving."</p>
          </div>

          {/* Line 4 as two-part pairing graphic */}
          <div className="scroll-animate fade-scale mb-6">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-gray-600 p-3">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="rounded-lg border-2 border-gray-300 bg-white p-6">
              <p className="mb-6 text-base leading-relaxed text-ink">"Pairing a Deferred Compensation / Endowment Retention Plan for your critical revenue-generators with Group Risk Cover (Funeral, Life, and Disability) for your wider team."</p>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-4">
                  <h4 className="mb-2 text-sm font-semibold text-gray-900">For Critical Revenue-Generators</h4>
                  <p className="text-xs text-ink/80">Deferred Compensation / Endowment Retention Plan</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <h4 className="mb-2 text-sm font-semibold text-gray-900">For Wider Team</h4>
                  <p className="text-xs text-ink/80">Group Risk Cover (Funeral, Life, and Disability)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Line 5 as conclusion */}
          <div className="scroll-animate slide-up rounded-lg border-2 border-gray-400 bg-gray-100 p-6">
            <p className="text-center text-base font-semibold text-ink">"This protects your business against losing key leaders while giving all staff affordable, underwriting-free cover they cannot easily replace on their own."</p>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button
              onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
              className="inline-flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous Stage
            </button>
            <span className="text-sm text-ink/60">Stage 6 of 6</span>
            <button
              onClick={() => setActiveStage(0)}
              className="inline-flex items-center gap-2 rounded bg-brass px-6 py-3 text-sm font-semibold text-ink-deep transition-colors hover:bg-brass-light"
            >
              Back to Stage 1
            </button>
          </div>
        </section>

      </div>

      {/* CTA Section */}
      <section className="border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Plan Your Financial Journey?</h2>
          <p className="mb-8 text-lg text-paper/80">
            Let's work through each stage together and build a comprehensive plan for your future.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Book a Consultation
          </Link>
        </div>
      </section>

      {/* Scroll Animation Styles */}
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
          transform: scale(0.95);
        }

        .scroll-animate.fade-scale.is-visible {
          opacity: 1;
          transform: scale(1);
        }

        .scroll-animate.fade-scale.is-hidden {
          opacity: 0;
          transform: scale(0.95);
        }

        .scroll-animate.delay-1 {
          transition-delay: 0.1s;
        }

        .scroll-animate.slow {
          transition-duration: 1.2s;
        }

        .scroll-animate.fast {
          transition-duration: 0.5s;
        }
      `}</style>
    </>
  );
}
