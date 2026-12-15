import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Shield, Building2, Users, AlertTriangle, FileCheck, Truck, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/services/commercial-insurance")({
  head: () => ({
    meta: [
      { title: "Commercial Lines Insurance | Wealth Journey Solutions" },
      {
        name: "description",
        content: "Comprehensive insurance for businesses covering property, casualty, liability, and specialized risks tailored to your industry.",
      },
      { property: "og:title", content: "Commercial Lines Insurance | Wealth Journey Solutions" },
      { property: "og:description", content: "Protecting your business with comprehensive commercial insurance solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommercialInsurancePage,
});

const coverageTypes = [
  {
    id: 1,
    icon: Users,
    title: "Workers' Compensation",
    description: "Protects employees and employers in case of work-related injuries or illnesses",
    color: "text-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    id: 2,
    icon: Shield,
    title: "General Liability Insurance",
    description: "Covers third-party bodily injury, property damage, and advertising injury claims",
    color: "text-green-600",
    bgColor: "bg-green-50"
  },
  {
    id: 3,
    icon: FileCheck,
    title: "Professional Liability Insurance",
    description: "Protects against negligence claims and professional errors (Malpractice)",
    color: "text-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    id: 4,
    icon: Building2,
    title: "Builder's Risk Insurance",
    description: "Covers buildings under construction or renovation",
    color: "text-orange-600",
    bgColor: "bg-orange-50"
  },
  {
    id: 5,
    icon: Truck,
    title: "Commercial Auto Insurance",
    description: "Protects business vehicles and drivers",
    color: "text-red-600",
    bgColor: "bg-red-50"
  },
  {
    id: 6,
    icon: Zap,
    title: "Business Interruption Insurance",
    description: "Covers lost income when operations are disrupted",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50"
  },
  {
    id: 7,
    icon: Building2,
    title: "Commercial Property Insurance",
    description: "Protects buildings, equipment, inventory, and furniture",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50"
  }
];

function CommercialInsurancePage() {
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
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-charcoal to-ink py-16 sm:py-20 md:py-24 lg:py-32 text-paper">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop&q=80" 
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
            Commercial Lines Insurance
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-paper/90">
            Comprehensive insurance for businesses covering property, casualty, liability, and specialized risks tailored to your industry.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative border-b border-line py-12 sm:py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/90 to-paper/95"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <div className="scroll-animate slide-up slow">
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-ink/80 font-medium">
              Commercial lines insurance helps businesses safeguard their assets and operations by offering coverage tailored to specific industry risks and needs.
            </p>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-ink/70">
              Commercial lines insurance includes property and casualty coverage for businesses, shielding them from losses they cannot cover on their own, and enabling them to continue operating even under risky circumstances.
            </p>
            <div className="mt-6 p-4 sm:p-6 border-l-4 border-brass bg-brass/5">
              <p className="text-sm sm:text-base text-ink/75 italic">
                Commercial line insurance differs from personal insurance because it is for businesses and doesn't protect personal possessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="bg-paper-2 py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 md:mb-10">
            <p className="eyebrow">Key Takeaways</p>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink">
              Why Your Business Needs Commercial Insurance
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Commercial lines insurance offers property and casualty coverage designed for businesses",
              "This insurance helps businesses manage risks, such as lawsuits and natural disasters",
              "Types include workers' compensation, general liability, and builder's risk",
              "Small businesses often require commercial coverage, as homeowners' insurance typically doesn't cover business activities",
              "Cost varies based on the type of business, number of employees, and coverage needs"
            ].map((point, index) => (
              <div
                key={index}
                className={`scroll-animate ${index % 2 === 0 ? 'slide-left' : 'slide-right'} flex gap-3 rounded-lg border border-line bg-card p-5 sm:p-6`}
              >
                <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-brass mt-0.5" />
                <p className="text-sm sm:text-base leading-relaxed text-ink/80">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="mb-8 md:mb-10">
          <p className="eyebrow">Coverage Types</p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink">
            Types of Commercial Lines Insurance
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink/70 max-w-3xl">
            All businesses should purchase commercial lines insurance to protect against financial loss. Each policy is tailored to the type of business covered and the client's unique needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coverageTypes.map((coverage, index) => (
            <div
              key={coverage.id}
              className={`scroll-animate fade-scale group rounded-lg border border-line bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brass hover:shadow-xl`}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full ${coverage.bgColor} mb-4`}>
                <coverage.icon className={`h-7 w-7 sm:h-8 sm:w-8 ${coverage.color}`} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-ink mb-2 group-hover:text-brass transition-colors">
                {coverage.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-ink/75">
                {coverage.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Example */}
      <section className="bg-gradient-to-br from-ink via-charcoal to-ink py-12 sm:py-16 md:py-20 text-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="scroll-animate fade-scale">
            <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-brass mb-6" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Real-World Example
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-paper/90">
              A structural engineering firm might need professional liability insurance for negligence claims related to design, inspections, and construction oversight. They could also obtain general project coverage and protection against punitive damages.
            </p>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-paper/75">
              The firm might also purchase general coverage for each project, plus coverage for punitive damages.
            </p>
          </div>
        </div>
      </section>

      {/* Small Business Focus */}
      <section className="border-t border-line bg-brass/5 py-12 sm:py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="scroll-animate slide-up text-center">
            <Building2 className="mx-auto h-12 w-12 sm:h-14 sm:w-14 text-brass mb-6" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink mb-4 sm:mb-6">
              Small & Home-Based Businesses
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink/80">
              Small- and home-based business owners should consider acquiring a commercial line of insurance because homeowners' insurance typically provides limited or no coverage for business activities.
            </p>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-ink/70">
              Premiums vary based on business types, size, and location. We help you assess your business risks and find the right coverage at competitive rates.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 md:py-20">
        <div className="mb-8 md:mb-10">
          <p className="eyebrow">Common Questions</p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold text-ink">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-6">
          {[
            {
              q: "What's the difference between commercial and personal insurance?",
              a: "Commercial lines insurance is specifically designed for business operations and assets, while personal insurance protects individual possessions and liabilities. Homeowners' insurance typically provides little to no coverage for business activities conducted from home."
            },
            {
              q: "What types of businesses need commercial insurance?",
              a: "All businesses should have commercial insurance to protect against financial loss. This includes small businesses, home-based businesses, contractors, professional services firms, retail stores, manufacturers, and any entity engaged in commercial activities."
            },
            {
              q: "How much does commercial insurance cost?",
              a: "Premiums vary significantly based on your business type, size, number of employees, location, revenue, and the specific coverages you need. We provide customized quotes tailored to your unique business circumstances and risk profile."
            }
          ].map((faq, index) => (
            <div
              key={index}
              className={`scroll-animate ${index % 2 === 0 ? 'slide-left' : 'slide-right'} rounded-lg border border-line bg-card p-5 sm:p-6 md:p-7`}
            >
              <h3 className="text-lg sm:text-xl font-bold text-ink mb-3">{faq.q}</h3>
              <p className="text-sm sm:text-base leading-relaxed text-ink/75">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative border-t border-line bg-gradient-to-br from-ink via-charcoal to-ink py-12 sm:py-16 text-paper overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-charcoal/75 to-ink/85"></div>
        </div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="scroll-animate slide-up slow mb-6 sm:mb-8 text-2xl sm:text-3xl font-bold">
            Protect Your Business Today
          </h2>
          
          <div className="scroll-animate fade-scale rounded-lg border-2 border-brass/30 bg-brass/10 p-6 sm:p-8 backdrop-blur-sm mb-6 sm:mb-8">
            <p className="text-lg sm:text-xl font-medium text-paper mb-4 sm:mb-6">
              Get a customized commercial insurance quote for your business
            </p>
            <ul className="space-y-3 text-left text-sm text-paper/75 max-w-2xl mx-auto">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Comprehensive risk assessment for your industry</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Competitive rates from multiple insurers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                <span>Tailored coverage for your specific business needs</span>
              </li>
            </ul>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brass px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-ink-deep transition-all hover:bg-brass-light hover:scale-105"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="mt-6 sm:mt-8 text-xs text-paper/50">
            Contact Donald Dama at donald@wealthjourney.co.za for personalized commercial insurance solutions.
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
      `}</style>
    </>
  );
}
