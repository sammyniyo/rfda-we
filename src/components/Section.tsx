import { motion } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 400, damping: 30 };

type Props = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
};

export default function Section({ title, subtitle, children, className = "", light }: Props) {
  return (
    <section
      className={`py-20 md:py-28 ${light ? "bg-white" : ""} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {(title || subtitle) && (
          <motion.div
            className="mb-14 md:mb-16 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={spring}
          >
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight text-rfda-dark md:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-lg text-rfda-dark/70 leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
