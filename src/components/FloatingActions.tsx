import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SCROLL_THRESHOLD = 300;

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setQuickOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col-reverse gap-3 items-end">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-rfda-green text-white shadow-lg hover:bg-rfda-darkGreen hover:shadow-xl transition-colors touch-manipulation"
            aria-label="Back to top"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick action – opens menu or scrolls to quick links */}
      <div className="relative">
        <AnimatePresence>
          {quickOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute bottom-14 right-0 min-w-[200px] rounded-xl border border-gray-200 bg-white py-2 shadow-xl"
            >
              <a
                href="#online-service-quick-links"
                onClick={() => setQuickOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-rfda-green"
              >
                Quick links
              </a>
              <a
                href="#online-services"
                onClick={() => setQuickOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-rfda-green"
              >
                Online services
              </a>
              <a
                href="https://www.mis.rwandafda.gov.rw/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setQuickOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-rfda-green"
              >
                IRIMS →
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => setQuickOpen((o) => !o)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-rfda-green text-white shadow-lg hover:bg-rfda-darkGreen hover:shadow-xl transition-colors touch-manipulation"
          aria-label="Quick actions"
          aria-expanded={quickOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
