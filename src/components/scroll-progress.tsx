"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <a
      href="#top"
      className="fixed right-5 bottom-5 z-[60] hidden h-12 w-12 place-items-center rounded-full border border-white/15 bg-ink/70 backdrop-blur-md transition-colors hover:border-accent md:grid"
      aria-label="Scroll to top"
    >
      <svg width="22" height="22" viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="6"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="#d4ff4f"
          strokeWidth="6"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-white">TOP</span>
    </a>
  );
}