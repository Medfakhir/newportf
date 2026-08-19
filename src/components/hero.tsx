"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/magnetic";
import Marquee from "@/components/marquee";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <Cube3D />
      <FloatingShapes />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 md:px-10">
        <h1 className="font-display font-bold leading-[0.85] tracking-tight">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="block text-[clamp(4.5rem,20vw,16rem)] text-accent uppercase"
          >
            MED.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-white/60 md:text-xl"
        >
          Full-stack developer from Morocco 🇲🇦. I build{" "}
          <span className="text-accent">fast, high-converting websites</span>,
          web apps and custom digital tools, from idea to production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-ink transition-shadow hover:shadow-[0_0_40px_rgba(212,255,79,0.35)]"
            >
              View my work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-y-1"
              >
                <path
                  d="M12 5v14M19 12l-7 7-7-7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-accent hover:text-accent"
            >
              Contact me
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 flex items-center gap-3 text-sm text-white/40"
        >
          <span className="h-px w-12 bg-white/20" />
          <span className="uppercase tracking-widest">Next.js · React · TypeScript · Node.js</span>
        </motion.div>
      </div>

      <Marquee />
    </section>
  );
}

const CUBE_FACES = [
  { className: "translate-z-[56px] bg-accent" },
  { className: "rotate-y-180 translate-z-[56px] bg-ink" },
  { className: "rotate-y-90 translate-z-[56px] bg-accent/80" },
  { className: "-rotate-y-90 translate-z-[56px] bg-ink" },
  { className: "rotate-x-90 translate-z-[56px] bg-accent/60" },
  { className: "-rotate-x-90 translate-z-[56px] bg-ink" },
];

function Cube3D() {
  return (
    <div className="pointer-events-none absolute right-[12%] top-[26%] z-10 hidden [perspective:900px] lg:block">
      <motion.div
        className="relative h-28 w-28 [transform-style:preserve-3d]"
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {CUBE_FACES.map((f, i) => (
          <div
            key={i}
            className={`absolute inset-0 border border-accent/30 [transform-style:preserve-3d] ${f.className}`}
          />
        ))}
      </motion.div>
      <motion.div
        className="absolute -bottom-24 left-1/2 h-8 w-32 -translate-x-1/2 rounded-full bg-accent/20 blur-2xl"
        animate={{ scaleX: [1, 1.4, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block">
      <motion.div
        className="absolute right-[30%] top-[18%] h-16 w-16 rounded-xl border-2 border-accent/30"
        animate={{ y: [0, -22, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[22%] right-[20%] h-10 w-10 rounded-full border-2 border-white/15"
        animate={{ y: [0, 18, 0], x: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[8%] top-[30%] h-14 w-14 rotate-45 border-2 border-accent/20"
        animate={{ y: [0, 16, 0], rotate: [45, 30, 45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}