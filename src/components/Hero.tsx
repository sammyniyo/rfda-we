import { motion } from "framer-motion";
import { heroContent, heroImages, quickLinkPanels } from "../data/content";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Hero() {
  const doubled = [...heroImages, ...heroImages];

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 min-h-[75vh] sm:min-h-[80vh]">
      {/* Scrolling images marquee with opacity */}
      <div className="absolute inset-0 -z-10 min-h-[75vh] sm:min-h-[80vh]">
        <div
          className="flex h-full w-max shrink-0 gap-0"
          style={{
            animation: "heroMarquee 45s linear infinite",
          }}
        >
          {doubled.map((src, i) => (
            <div key={i} className="h-full w-[85vw] min-w-[280px] max-w-[600px] shrink-0 sm:w-[65vw] sm:min-w-[340px] md:w-[55vw] lg:w-[42vw]">
              <img
                src={src}
                alt=""
                aria-hidden
                className="h-full w-full object-cover opacity-35"
              />
            </div>
          ))}
        </div>
        {/* Overlay: strong on left, fades to right so image shows through */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-900/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_20%_50%,rgba(30,111,67,0.12)_0%,transparent_50%)]" />
      </div>

      <style>{`
        @keyframes heroMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={item} className="mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              {heroContent.tagline}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={item}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
          >
            {heroContent.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="mt-4 max-w-2xl text-base text-white/80 sm:mt-6 sm:text-lg md:text-xl leading-relaxed"
          >
            {heroContent.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3 sm:mt-12 sm:gap-4">
            <a
              href="#online-service-quick-links"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 hover:border-white/40 touch-manipulation min-h-[44px] sm:px-6 sm:py-3.5 sm:text-base"
            >
              Explore services
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#publications"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-transparent px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/5 touch-manipulation min-h-[44px] sm:px-6 sm:py-3.5 sm:text-base"
            >
              View guidelines
            </a>
          </motion.div>
        </motion.div>

        {/* Quick access table – below hero text, responsive */}
        <motion.div
          variants={item}
          className="mt-10 sm:mt-14 lg:mt-16"
        >
          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md overflow-hidden shadow-lg">
            <div className="border-b border-white/15 bg-white/5 px-4 py-3 sm:px-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white/90 sm:text-base">
                Quick access
              </h2>
            </div>

            {/* Desktop: table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full min-w-[500px] text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white/70 sm:px-6">
                      Service
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white/70 sm:px-6">
                      Link
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {quickLinkPanels.map((panel) => (
                    <tr
                      key={panel.title}
                      className="border-b border-white/10 last:border-0 hover:bg-white/5 transition"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-white/90 sm:px-6">
                        {panel.title.replace(/\s+/g, " ")}
                      </td>
                      <td className="px-4 py-3 sm:px-6">
                        <a
                          href={panel.links[0]?.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white transition"
                        >
                          {panel.links[0]?.label ?? "Open"}
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: cards */}
            <div className="md:hidden divide-y divide-white/10">
              {quickLinkPanels.map((panel) => (
                <a
                  key={panel.title}
                  href={panel.links[0]?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-3 active:bg-white/10 sm:px-6"
                >
                  <p className="text-sm font-medium text-white/90">{panel.title.replace(/\s+/g, " ")}</p>
                  <p className="mt-0.5 text-xs text-white/60">{panel.links[0]?.label}</p>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
