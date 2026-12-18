import { useEffect, useState } from "react";

const PARTNER_LOGOS = [
  { id: 1, src: "/partners/Logo_enhancement_request_cbc9ef0d.jpg", alt: "Partner Logo 1" },
  { id: 2, src: "/partners/Logo_quality_improvement_request_79934583_2K.jpg", alt: "Partner Logo 2" },
  { id: 3, src: "/partners/Make_logo_high_quality_2bfef5ea.jpg", alt: "Partner Logo 3" },
  { id: 4, src: "/partners/Make_logo_high_quality_3148ce9d.jpg", alt: "Partner Logo 4" },
  { id: 5, src: "/partners/Make_logo_high_quality_b7b5dd11_2K.jpg", alt: "Partner Logo 5" },
  { id: 6, src: "/partners/Make_logo_high_quality_b42cb79a.jpg", alt: "Partner Logo 6" },
  { id: 7, src: "/partners/Make_logo_high_quality_b481950a.jpg", alt: "Partner Logo 7" },
  { id: 8, src: "/partners/Make_logo_high_quality_c02478f0.jpg", alt: "Partner Logo 8" },
  { id: 9, src: "/partners/Make_logo_high_quality_dc6c912b_2K.jpg", alt: "Partner Logo 9" },
  { id: 10, src: "/partners/Make_logo_high_quality_3df57700_2K.jpg", alt: "Partner Logo 10" },
  { id: 11, src: "/partners/Make_logo_high_quality_81ce6e80_2K.jpg", alt: "Partner Logo 11" },
];

export function PartnersCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Duplicate logos for seamless infinite loop
  const extendedLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setCurrentIndex((prev) => {
        const next = prev + 1;
        // Reset to start when we've moved through one full set
        if (next >= PARTNER_LOGOS.length) {
          setTimeout(() => {
            setIsAnimating(false);
            setCurrentIndex(0);
          }, 50);
          return next;
        }
        return next;
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="border-t border-line bg-white py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-10">
          <p className="eyebrow">Our Network</p>
          <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">Partners</h2>
        </div>

        <div className="relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Carousel track */}
          <div className="overflow-hidden">
            <div
              className="flex gap-12 items-center"
              style={{
                transform: `translateX(-${currentIndex * (100 / 3)}%)`,
                transition: isAnimating ? 'transform 0.5s ease-in-out' : 'none',
              }}
            >
              {extendedLogos.map((logo, index) => (
                <div
                  key={`${logo.id}-${index}`}
                  className="flex-shrink-0"
                  style={{ width: `${100 / 3}%` }}
                >
                  <div className="flex items-center justify-center h-32 px-8">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="max-h-full max-w-full object-contain transition-all duration-300 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {PARTNER_LOGOS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentIndex % PARTNER_LOGOS.length === index
                  ? 'bg-brass w-6'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        .eyebrow {
          color: #C5A572;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
      `}</style>
    </section>
  );
}
