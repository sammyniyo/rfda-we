import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mainNav, isDropdown } from "../data/navigation";

const CLOSE_DELAY = 180;

const linkIcons: Record<string, React.ReactNode> = {
  Registration: (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Inspection: (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  "Import and Export": (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  "Post market Surveillance": (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  "Promotion and advertisement control for medical products": (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M20 12a8 8 0 11-16 0 8 8 0 0116 0zm-9 4h.01M11 12h.01" />
    </svg>
  ),
  "Clinical Trial": (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517L6.5 15.5a2 2 0 01-2-2v-2.5a2 2 0 012-2h.5l.5-.5V6a2 2 0 012-2h2a2 2 0 012 2v5l.5.5h.5a2 2 0 012 2v2.5a2 2 0 01-2 2l-2.66 1.36a6 6 0 00-3.86.517l-2.387.477a2 2 0 01-1.022-.547M15 12v2.5a2 2 0 01-2 2h-2a2 2 0 01-2-2V12" />
    </svg>
  ),
  Vigilance: (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
};

const defaultIcon = (
  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

function NavLinkIcon({ label }: { label: string }) {
  return <>{linkIcons[label] ?? defaultIcon}</>;
}

const dropdownStagger = {
  visible: { transition: { staggerChildren: 0.03, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};
const dropdownItem = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 4 },
};

export default function Header() {
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleClose = () => {
    timeout.current = setTimeout(() => setOpenMega(null), CLOSE_DELAY);
  };
  const cancelClose = () => {
    if (timeout.current) clearTimeout(timeout.current);
  };

  const toggleMobileExpanded = (label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/50">
      <div onMouseLeave={scheduleClose} onMouseEnter={cancelClose}>
        <div className="mx-auto max-w-[1920px] px-3 sm:px-6">
          <div className="flex h-14 min-h-[44px] items-center justify-between gap-3 sm:h-16 md:h-20 md:gap-4">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 shrink-0 min-h-[44px] min-w-[44px] sm:gap-3 sm:min-w-0">
              <img src="/RwandaFDA.png" alt="Rwanda FDA" className="h-9 w-auto sm:h-10 md:h-12" />
              <span className="hidden sm:inline font-display font-semibold text-gray-900 text-sm sm:text-base">
                Rwanda FDA
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {mainNav.map((navItem) =>
                isDropdown(navItem) ? (
                  <div key={navItem.label} className="relative">
                    <button
                      onMouseEnter={() => setOpenMega(navItem.label)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${openMega === navItem.label
                        ? "bg-rfda-green/10 text-rfda-green"
                        : "text-gray-700 hover:bg-gray-100/80 hover:text-rfda-green"
                        }`}
                    >
                      {navItem.label}
                    </button>
                  </div>
                ) : (
                  <a
                    key={navItem.label}
                    href={navItem.href}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100/80 hover:text-rfda-green transition"
                  >
                    {navItem.label}
                  </a>
                )
              )}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-2">
              <a
                href="https://www.mis.rwandafda.gov.rw/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-rfda-green px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rfda-darkGreen hover:shadow min-h-[44px]"
              >
                Online Services
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="lg:hidden flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 touch-manipulation"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {mainNav.map(
            (item) =>
              isDropdown(item) &&
              openMega === item.label && (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute left-0 right-0 top-full z-40 pt-1"
                >
                  <div className="mx-auto max-w-5xl px-4 sm:px-6">
                    <motion.div
                      variants={dropdownStagger}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="rounded-2xl border border-gray-200/60 bg-white/95 shadow-md backdrop-blur-xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/80">
                        <span className="text-sm font-semibold text-rfda-green">{item.label}</span>
                      </div>
                      <div className="p-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-1">
                        {item.children.map((child) => (
                          <motion.a
                            key={child.label}
                            variants={dropdownItem}
                            href={child.href}
                            target={child.href.startsWith("http") ? "_blank" : undefined}
                            rel={child.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-700 transition hover:bg-rfda-green/10 hover:text-rfda-green group"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 group-hover:bg-rfda-green/20 group-hover:text-rfda-green transition">
                              <NavLinkIcon label={child.label} />
                            </span>
                            <span className="truncate font-medium">{child.label}</span>
                            <svg className="h-4 w-4 shrink-0 ml-auto text-gray-400 group-hover:text-rfda-green group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </motion.a>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              aria-hidden
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white shadow-lg lg:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100">
                <span className="font-display font-semibold text-gray-900">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100"
                  aria-label="Close menu"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <nav className="p-4 space-y-1">
                {mainNav.map((navItem) =>
                  isDropdown(navItem) ? (
                    <div key={navItem.label} className="rounded-xl border border-gray-100 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleMobileExpanded(navItem.label)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-800 hover:bg-gray-50"
                      >
                        {navItem.label}
                        <svg
                          className={`h-4 w-4 text-gray-500 transition ${mobileExpanded === navItem.label ? "rotate-180" : ""}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === navItem.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t border-gray-100 bg-gray-50/50"
                          >
                            {navItem.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                target={child.href.startsWith("http") ? "_blank" : undefined}
                                rel={child.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 pl-6 text-sm text-gray-600 hover:bg-rfda-green/10 hover:text-rfda-green"
                              >
                                <NavLinkIcon label={child.label} />
                                <span className="truncate">{child.label}</span>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      key={navItem.label}
                      href={navItem.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50 hover:text-rfda-green"
                    >
                      {navItem.label}
                    </a>
                  )
                )}
              </nav>
              <div className="p-4 border-t border-gray-100">
                <a
                  href="https://www.mis.rwandafda.gov.rw/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rfda-green px-4 py-3 text-sm font-semibold text-white"
                >
                  Online Services
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
