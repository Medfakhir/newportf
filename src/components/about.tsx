import Reveal from "@/components/reveal";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Tailwind CSS",
  "PHP",
  "Laravel",
  "MySQL",
  "Prisma",
  "Docker",
  "Git",
  "Netlify",
  "Railway",
];

const stats = [
  { value: "6+", label: "Happy clients" },
  { value: "20+", label: "Projects shipped" },
  { value: "12+", label: "Technologies" },
  { value: "100%", label: "Custom code" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="mb-4 font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">
            About me
          </p>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Reveal delay={0.05}>
              <h2 className="mb-8 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Developer & builder,
                <br />
                <span className="text-accent">based in Morocco.</span>
              </h2>
            </Reveal>
            <div className="space-y-5 text-white/60">
              <Reveal delay={0.1}>
                <p className="leading-relaxed">
                  I&apos;m <span className="font-semibold text-white">Med</span> , a
                  full-stack developer who loves turning real business problems
                  into working digital solutions. I&apos;ve shipped websites,
                  platforms and tools for clients, and built my own products
                  end-to-end.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="leading-relaxed">
                  Beyond the browser, I explore Android apps, code-generated
                  video with Remotion and design in Photoshop & Illustrator ,
                  so I bring more than just code to every project.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="leading-relaxed">
                  My work is measured by results: faster load times, more
                  leads, smoother operations and products that actually get
                  used.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <p className="font-display text-3xl font-bold text-accent">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs text-white/50">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <h3 className="mb-6 font-display text-lg font-bold uppercase tracking-widest text-white/70">
                Tech stack
              </h3>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              {stack.map((s, i) => (
                <Reveal key={s} delay={0.05 * i}>
                  <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 font-display text-sm font-medium transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink">
                    {s}
                  </span>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <h3 className="mb-4 font-display text-lg font-bold uppercase tracking-widest text-white/70">
                  Also in my toolbox
                </h3>
                <ul className="grid gap-3 text-sm text-white/60 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> Remotion (video)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> Android / Gradle
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> Photoshop
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> Illustrator
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> After Effects
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">▹</span> API integrations
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}