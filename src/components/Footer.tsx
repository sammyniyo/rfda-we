import { motion } from "framer-motion";
import { contact } from "../data/content";

const quickLinks = [
  { label: "Regulated Products", href: "https://rwandafda.gov.rw/regulated-registered-products/" },
  { label: "Import & Export", href: "https://www.mis.rwandafda.gov.rw/login.iface" },
  { label: "Contact", href: "https://rwandafda.gov.rw/contact/" },
  { label: "Latest News", href: "https://rwandafda.gov.rw/news/" },
  { label: "FDA Publications", href: "https://rwandafda.gov.rw" },
];

const onlineServices = [
  { label: "IRIMS", href: "https://www.mis.rwandafda.gov.rw/" },
  { label: "Registered products", href: "https://rwandafda.gov.rw/regulated-registered-products/" },
  { label: "Submit a complaint", href: "https://www.irims.rwandafda.gov.rw/portal/" },
];

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com/RwandaFDA", icon: "twitter" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/rwanda-fda", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com/RwandaFDA", icon: "facebook" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

function SocialIcon({ icon }: { icon: string }) {
  const className = "h-5 w-5";
  if (icon === "twitter") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (icon === "linkedin") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (icon === "facebook") {
    return (
      <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return null;
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 md:py-20">
        <motion.div
          className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Brand + social */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <a href="/" className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rfda-green/50 rounded-lg">
              <img src="/RwandaFDA.png" alt="Rwanda FDA" className="h-9 w-auto" />
              <span className="font-semibold text-lg text-gray-900">Rwanda FDA</span>
            </a>
            <p className="mt-4 text-sm text-gray-600 max-w-xs leading-relaxed">
              Protecting public health through effective regulation of food, medicines, and health products.
            </p>
            <div className="mt-5 flex gap-3">
              <motion.a
                href={`tel:${contact.tollFree}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-rfda-green/10 hover:text-rfda-green transition-colors touch-manipulation"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toll free"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </motion.a>
              <motion.a
                href={`mailto:${contact.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-rfda-green/10 hover:text-rfda-green transition-colors touch-manipulation"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Email"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.a>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Follow us</p>
            <div className="mt-2 flex gap-2">
              {socialLinks.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-rfda-green/10 hover:text-rfda-green transition-colors"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={item.label}
                >
                  <SocialIcon icon={item.icon} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4 sm:mb-5">
              Quick links
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <motion.a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-rfda-green no-underline transition-colors inline-block py-1 touch-manipulation"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Online services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4 sm:mb-5">
              Online services
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {onlineServices.map((item) => (
                <li key={item.label}>
                  <motion.a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-rfda-green no-underline transition-colors inline-block py-1 touch-manipulation"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4 sm:mb-5">
              Contact
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              {contact.address}
              <br />
              <motion.a
                href={`tel:${contact.tollFree}`}
                className="text-gray-600 hover:text-rfda-green no-underline transition-colors"
                whileHover={{ x: 4 }}
              >
                Toll free: {contact.tollFree}
              </motion.a>
              <br />
              <motion.a
                href={`mailto:${contact.email}`}
                className="text-gray-600 hover:text-rfda-green no-underline transition-colors break-all"
                whileHover={{ x: 4 }}
              >
                {contact.email}
              </motion.a>
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="mt-12 sm:mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} Rwanda Food and Drugs Authority. All rights reserved.
          </p>
          <motion.a
            href="https://rwandafda.gov.rw"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-rfda-green transition-colors touch-manipulation"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            rwandafda.gov.rw
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
