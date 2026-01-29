import { motion } from "framer-motion";
import { quickLinkPanels } from "../data/content";

const icons: Record<string, React.ReactNode> = {
  clipboard: (
    <svg className="h-14 w-14 md:h-16 md:w-16" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
    </svg>
  ),
  bottle: (
    <svg className="h-14 w-14 md:h-16 md:w-16" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-18a3 3 0 013 3h0a3 3 0 013 3v0a3 3 0 01-3 3h-2a3 3 0 01-3-3V6zm0 0V4.5a1.5 1.5 0 00-3 0V6h3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6v12H9V9z" />
    </svg>
  ),
  list: (
    <svg className="h-14 w-14 md:h-16 md:w-16" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  building: (
    <svg className="h-14 w-14 md:h-16 md:w-16" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
    </svg>
  ),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 26 },
  },
};

export default function QuickLinksPanels() {
  return (
    <section id="online-service-quick-links" className="py-14 sm:py-16 md:py-20 bg-gray-100/90 border-t border-gray-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-2xl font-bold text-rfda-dark md:text-3xl lg:text-4xl tracking-tight">
            Online service quick links
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Quick access to regulated products, import & export, premise licensing, and clinical trials.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 overflow-hidden rounded-2xl shadow-xl border border-gray-200/80"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {quickLinkPanels.map((panel, i) => (
            <motion.article
              key={panel.title}
              variants={itemVariants}
              className={`${panel.color} flex flex-col min-h-[280px] sm:min-h-[300px] md:min-h-[320px] border-r border-white/20 last:border-r-0 sm:even:border-r-0 lg:border-r lg:last:border-r-0`}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
              <div className="p-6 sm:p-7 md:p-8 flex flex-col flex-1">
                <div className="flex flex-col items-center text-center mb-6">
                  <span className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-white mb-4">
                    {icons[panel.icon] ?? icons.clipboard}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white leading-tight px-1">
                    {panel.title}
                  </h3>
                </div>
                <ul className="mt-auto space-y-2 sm:space-y-2.5 list-disc list-inside text-white/95 text-sm">
                  {panel.links.map((link) => (
                    <li key={link.label} className="leading-snug">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white no-underline hover:text-white hover:underline underline-offset-2 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
