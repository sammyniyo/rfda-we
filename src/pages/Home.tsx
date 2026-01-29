import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ScrollProgress from "../components/ScrollProgress";
import FloatingActions from "../components/FloatingActions";
import PartnersMarquee from "../components/PartnersMarquee";
import {
  onlineServicesDetailed,
  latestNews,
  publicationsSample,
} from "../data/content";

const PUBLICATIONS_PAGE_SIZE = 8;

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { type: "spring", stiffness: 280, damping: 28 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

function PublicationsSection() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PUBLICATIONS_PAGE_SIZE);
  const filtered = useMemo(
    () =>
      publicationsSample.filter((item) =>
        item.label.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [search]
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visible.length < filtered.length;

  return (
    <section id="publications" className="py-12 sm:py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div {...fadeIn} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-6 bg-rfda-green/50" />
              <span className="text-rfda-green font-semibold text-sm uppercase tracking-wider">Resources</span>
            </div>
            <h2 className="text-2xl font-bold text-rfda-dark md:text-3xl lg:text-4xl">
              FDA publications
            </h2>
            <p className="mt-2 text-gray-600 max-w-xl">
              Strategic plans, regulations, guidelines, and customer service charter.
            </p>
          </div>
          <a
            href="https://rwandafda.gov.rw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-rfda-green/10 px-4 py-2.5 text-sm font-semibold text-rfda-green transition hover:bg-rfda-green/20 shrink-0"
          >
            More on rwandafda.gov.rw
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        <motion.div {...fadeIn} className="mb-8">
          <label htmlFor="publications-search" className="sr-only">Search publications</label>
          <div className="relative max-w-md">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              id="publications-search"
              type="search"
              placeholder="Search publications..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PUBLICATIONS_PAGE_SIZE);
              }}
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 focus:border-rfda-green focus:outline-none focus:ring-2 focus:ring-rfda-green/20"
            />
          </div>
          {search && (
            <p className="mt-2 text-sm text-gray-500">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </p>
          )}
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {visible.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItem}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              className="group block rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm transition hover:border-rfda-green/30 hover:shadow-lg touch-manipulation"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-rfda-green/10 text-rfda-green transition group-hover:bg-rfda-green/20">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </span>
              <h3 className="mt-4 font-semibold text-rfda-dark group-hover:text-rfda-green transition line-clamp-2">
                {item.label}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rfda-green">
                Download
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </span>
            </motion.a>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-8">No publications match your search.</p>
        )}

        {hasMore && filtered.length > 0 && (
          <motion.div {...fadeIn} className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + PUBLICATIONS_PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-xl bg-rfda-green/10 px-5 py-3 text-sm font-semibold text-rfda-green transition hover:bg-rfda-green/20"
            >
              Load more
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  arrow: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  person: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  signal: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
    </svg>
  ),
  book: (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ScrollProgress />
      <Header />
      <Hero />

      {/* About FDA – anchor for header */}
      <section id="about" className="sr-only" aria-hidden="true" />

      {/* Online Services – visible section with distinct background */}
      <section id="online-services" className="py-12 sm:py-16 md:py-24 bg-gray-50 border-y border-gray-200/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeIn} className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-rfda-brown/40" />
              <span className="text-rfda-brown font-semibold text-sm uppercase tracking-wider">Services</span>
              <span className="h-px w-8 bg-rfda-brown/40" />
            </div>
            <h2 className="text-2xl font-bold text-rfda-dark md:text-3xl lg:text-4xl">
              Online services
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Access IRIMS, PVMIS, e-Learning, and customer support in one place.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {onlineServicesDetailed.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                variants={staggerItem}
                className="group flex items-start gap-4 sm:gap-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-md transition hover:border-rfda-green/30 hover:shadow-lg touch-manipulation"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-rfda-brown/30 text-rfda-brown transition group-hover:border-rfda-green group-hover:bg-rfda-green/5 group-hover:text-rfda-green">
                  {iconMap[item.icon] ?? iconMap.arrow}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-rfda-dark group-hover:text-rfda-green transition">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rfda-green">
                    Learn more
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Publications – search + load more for many items */}
      <PublicationsSection />

      {/* News */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div {...fadeIn} className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-rfda-brown/40" />
              <span className="text-rfda-brown font-semibold text-sm uppercase tracking-wider">Updates</span>
              <span className="h-px w-8 bg-rfda-brown/40" />
            </div>
            <h2 className="text-2xl font-bold text-rfda-dark md:text-3xl lg:text-4xl">
              Latest news
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Stay informed with announcements, partnerships, and regulatory updates.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {latestNews.slice(0, 6).map((item, i) => (
              <motion.a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={staggerItem}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.99 }}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-rfda-green/30 hover:shadow-xl touch-manipulation"
              >
                <div className="h-40 bg-gradient-to-br from-rfda-green/10 to-rfda-green/5 flex items-center justify-center">
                  <svg className="h-14 w-14 text-rfda-green/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6m4-4h-1m-1 4h1m4-4h-1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-rfda-green">
                    {item.date}
                  </p>
                  <h3 className="mt-2 font-semibold text-rfda-dark group-hover:text-rfda-green transition line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-rfda-green">
                    Read more
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.p {...fadeIn} className="mt-8 sm:mt-10 text-center">
            <a
              href="https://rwandafda.gov.rw/news/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-rfda-green/10 px-5 py-2.5 text-sm font-semibold text-rfda-green transition hover:bg-rfda-green/20"
            >
              View all news
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.p>
        </div>
      </section>

      {/* Our partners – horizontal scrolling marquee */}
      <PartnersMarquee />

      <Footer />
      <FloatingActions />
    </div>
  );
}
