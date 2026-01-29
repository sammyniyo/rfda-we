import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (!mounted) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-1 bg-rfda-green/20"
      role="progressbar"
      aria-label="Scroll progress"
      aria-valuenow={undefined}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full bg-rfda-green origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
