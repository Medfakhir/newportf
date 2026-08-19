import Reveal from "@/components/reveal";

const services = [
  {
    num: "01",
    title: "Business Website + Lead System",
    desc: "A fast, professional website that turns visitors into leads , with WhatsApp integration, forms and clear conversion paths so you never miss a client.",
    points: ["Performance-optimized", "WhatsApp lead capture", "SEO ready", "Mobile-first"],
  },
  {
    num: "02",
    title: "High-Converting Landing Pages",
    desc: "Focused, persuasive landing pages built for product launches, campaigns and offers , designed to convert traffic into paying customers.",
    points: ["Conversion-focused copy", "A/B test ready", "Analytics tracking", "Fast load time"],
  },
  {
    num: "03",
    title: "Custom Web Apps & Automation",
    desc: "Dashboards, booking systems, internal tools and automation that save your team hours every week and solve real business problems.",
    points: ["React / Next.js apps", "API integrations", "Admin dashboards", "Payment processing"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="mb-4 font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">
            What I do
          </p>
        </Reveal>
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              I build digital
              <br />
              <span className="text-accent">solutions</span> that grow
              <br />
              businesses.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-white/50">
              No templates, no fluff. Every project is engineered for speed,
              conversions and your specific business goals.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.1}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:border-accent/50 hover:bg-white/[0.05]">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-all duration-500 group-hover:bg-accent/20" />
                <span className="mb-12 font-display text-sm font-bold text-white/30 transition-colors duration-300 group-hover:text-accent">
                  {s.num}
                </span>
                <h3 className="mb-4 font-display text-2xl font-bold leading-snug tracking-tight">
                  {s.title}
                </h3>
                <p className="mb-8 text-sm leading-relaxed text-white/50">
                  {s.desc}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}