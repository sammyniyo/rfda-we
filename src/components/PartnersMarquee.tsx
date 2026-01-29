import { useState } from "react";
import { partners } from "../data/content";

function PartnerCard({ partner }: { partner: (typeof partners)[0] }) {
  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex shrink-0 w-[200px] md:w-[260px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-8 shadow-sm transition hover:border-rfda-green/40 hover:shadow-lg hover:-translate-y-0.5 hover:bg-white/95"
    >
      <div className="flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-rfda-green/10 text-rfda-green mb-3 font-bold text-lg md:text-xl">
        {partner.name.slice(0, 2)}
      </div>
      <span className="font-semibold text-rfda-dark text-center text-sm md:text-base">{partner.name}</span>
      <span className="text-xs text-gray-500 mt-0.5 text-center">{partner.description}</span>
    </a>
  );
}

export default function PartnersMarquee() {
  const [paused, setPaused] = useState(false);
  const doubled = [...partners, ...partners];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 md:mb-12">
        <div className="text-center">
          <span className="inline-block h-px w-8 bg-rfda-green/50 mb-4" />
          <p className="text-rfda-green font-semibold text-sm uppercase tracking-wider">Collaboration</p>
          <h2 className="mt-2 text-2xl font-bold text-rfda-dark md:text-3xl lg:text-4xl">
            Our partners
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Working with international and regional organizations to strengthen regulatory capacity.
          </p>
        </div>
      </div>

      {/* Marquee inside centered max-width to respect site centering */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]">
            <div
              className="flex shrink-0 gap-6 md:gap-10 pr-6 md:pr-10"
              style={{
                animation: "marquee 35s linear infinite",
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              {doubled.map((partner, i) => (
                <PartnerCard key={`a-${partner.name}-${i}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
