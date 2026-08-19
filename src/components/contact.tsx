import Reveal from "@/components/reveal";
import Magnetic from "@/components/magnetic";
import { EMAIL, GITHUB, WHATSAPP } from "@/lib/site";

const links = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "GitHub", value: "github.com/Medfakhir", href: GITHUB },
  { label: "WhatsApp", value: "Message me directly", href: WHATSAPP },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-10">
        <Reveal>
          <p className="mb-6 font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Got a project in mind?
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-8xl">
            Let&apos;s build
            <br />
            <span className="text-accent">something great</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl text-white/60">
            Have a website, app or tool you need built? Tell me about it, I
            reply fast.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-ink transition-shadow hover:shadow-[0_0_40px_rgba(212,255,79,0.35)]"
              >
                Start a project
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-16 grid gap-4 border-t border-white/10 pt-10 text-left sm:grid-cols-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-accent/40"
              >
                <p className="text-xs uppercase tracking-widest text-white/40">
                  {l.label}
                </p>
                <p className="mt-2 font-display text-sm font-semibold text-white transition-colors group-hover:text-accent">
                  {l.value}
                </p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}