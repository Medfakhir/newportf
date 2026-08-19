import Reveal from "@/components/reveal";

type Project = {
  title: string;
  tag: string;
  desc: string;
  stack: string[];
  initials: string;
  url: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "BestIPTVHub",
    tag: "Subscription Platform",
    desc: "Full IPTV subscription platform with automated free trials, email credential delivery and live panel API integration.",
    stack: ["Next.js", "TypeScript", "MegaOTT API", "Resend"],
    initials: "BH",
    url: "bestiptvhub.com",
    gradient: "from-accent/30 via-accent/5 to-transparent",
  },
  {
    title: "8K IPTV",
    tag: "Brand Site + Extension",
    desc: "Streaming brand website plus a companion Chrome extension with shortcuts, status checks and support links.",
    stack: ["Next.js", "Tailwind", "Chrome Extension"],
    initials: "8K",
    url: "8k-iptv.co",
    gradient: "from-white/20 via-white/5 to-transparent",
  },
  {
    title: "Smartix",
    tag: "Android App",
    desc: "Native Android IPTV player built with Gradle , smooth playback, EPG support and a clean dark UI.",
    stack: ["Android", "Java", "Gradle"],
    initials: "SX",
    url: "smartix player",
    gradient: "from-accent/20 via-transparent to-transparent",
  },
  {
    title: "Car Rental Platform",
    tag: "Client Work",
    desc: "Full car rental platform with authentication, role-based access, booking flows and deployment automation.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
    initials: "CR",
    url: "car-rental",
    gradient: "from-white/25 via-white/5 to-transparent",
  },
  {
    title: "mo3alij",
    tag: "Client Work , Medical",
    desc: "Medical practice management app , scheduling, patient records and an efficient day-to-day workflow.",
    stack: ["Web App", "Database", "Desktop Build"],
    initials: "M3",
    url: "mo3alij app",
    gradient: "from-accent/15 via-accent/5 to-transparent",
  },
  {
    title: "My Business HQ",
    tag: "Dashboard App",
    desc: "Personal business operating system , tasks, CRM and content pipeline in a single private dashboard.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    initials: "HQ",
    url: "business-os",
    gradient: "from-white/10 via-white/5 to-transparent",
  },
  {
    title: "ShirtAI",
    tag: "AI Print Store",
    desc: "AI-powered custom T-shirt store , design generation, orders and payment flow.",
    stack: ["Next.js", "AI Models", "Stripe"],
    initials: "SA",
    url: "shirtai",
    gradient: "from-white/20 via-white/5 to-transparent",
  },
  {
    title: "Zellij Tours",
    tag: "Tourism Website",
    desc: "Modern tourism website for a travel agency , destinations, packages and booking intent.",
    stack: ["Next.js", "Tailwind", "CMS"],
    initials: "ZT",
    url: "zellij-tours",
    gradient: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    title: "Cut Hair",
    tag: "Barber Website",
    desc: "Booking-focused barber site with services, pricing and a clean gallery experience.",
    stack: ["Next.js", "Booking UI", "Tailwind"],
    initials: "CH",
    url: "cut-hair",
    gradient: "from-white/15 via-white/5 to-transparent",
  },
  {
    title: "Smarters Pro",
    tag: "IPTV Website",
    desc: "Smarters Pro companion site , guides, apps, blog and SEO-optimized content.",
    stack: ["HTML", "SEO", "Blog"],
    initials: "SP",
    url: "smarterspro-app",
    gradient: "from-accent/15 via-transparent to-transparent",
  },
  {
    title: "Live Football App",
    tag: "Android App",
    desc: "Android app for live football , schedules, results and match notifications.",
    stack: ["Android", "Java", "Gradle"],
    initials: "LF",
    url: "live-football-app",
    gradient: "from-white/20 via-white/5 to-transparent",
  },
  {
    title: "FireTV Player",
    tag: "Android TV App",
    desc: "Fire TV IPTV player , an optimized Android TV experience for streaming.",
    stack: ["Android TV", "Java", "Gradle"],
    initials: "FT",
    url: "fire-tv player",
    gradient: "from-accent/20 via-transparent to-transparent",
  },
  {
    title: "IPTV Player Beta",
    tag: "Android App",
    desc: "Feature-rich Android IPTV player with live streams, EPG and a dark interface.",
    stack: ["Android", "Java", "Gradle"],
    initials: "IP",
    url: "iptv-player-beta",
    gradient: "from-accent/15 via-transparent to-transparent",
  },
  {
    title: "FireIPTV Player",
    tag: "Android App",
    desc: "Android IPTV player app focused on smooth playback and an easy-to-use UI.",
    stack: ["Android", "Java", "Gradle"],
    initials: "FI",
    url: "fire-iptv",
    gradient: "from-white/15 via-white/5 to-transparent",
  },
  {
    title: "Pin Wall",
    tag: "Android App",
    desc: "Wallpaper app for Android , curated HD backgrounds with a clean browsing experience.",
    stack: ["Android", "Java", "Gradle"],
    initials: "PW",
    url: "pin-wall",
    gradient: "from-accent/20 via-accent/5 to-transparent",
  },
  {
    title: "Jigsaw Puzzles",
    tag: "Android Game",
    desc: "Android jigsaw puzzle game with multiple image packs and smooth drag-and-drop play.",
    stack: ["Android", "Game Dev", "Gradle"],
    initials: "JP",
    url: "jigsaw-puzzles",
    gradient: "from-white/20 via-white/5 to-transparent",
  },
  {
    title: "Roblox Clothes",
    tag: "Client Work , Mobile",
    desc: "Mobile app for a client to browse, design and manage Roblox clothing items.",
    stack: ["Android", "Mobile App"],
    initials: "RC",
    url: "roblox-clothes-app",
    gradient: "from-accent/15 via-transparent to-transparent",
  },
  {
    title: "SteadyTV",
    tag: "Client Work , IPTV",
    desc: "Client IPTV platform , marketing site with onboarding and deployment pipeline.",
    stack: ["Astro", "Deploy", "SEO"],
    initials: "ST",
    url: "steadytv",
    gradient: "from-white/10 via-white/5 to-transparent",
  },
  {
    title: "Payment Modules",
    tag: "WHMCS Gateways",
    desc: "WHMCS payment gateways and modules integrating multiple payment providers for IPTV billing.",
    stack: ["PHP", "WHMCS", "Payment APIs"],
    initials: "PY",
    url: "whmcs modules",
    gradient: "from-accent/15 via-accent/5 to-transparent",
  },
  {
    title: "VX Premium",
    tag: "Brand Website",
    desc: "Premium brand website , clean landing page with performance-first architecture.",
    stack: ["Next.js", "Netlify", "Tailwind"],
    initials: "VX",
    url: "vx-premium",
    gradient: "from-white/15 via-white/5 to-transparent",
  },
];

function MockBrowser({ project }: { project: Project }) {
  return (
    <div className="relative h-52 overflow-hidden rounded-t-3xl bg-white/[0.02]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
        <div className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-[10px] text-white/40">
          {project.url}
        </div>
      </div>
      <div
        className={`relative flex h-[calc(100%-36px)] items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
        <span className="relative font-display text-6xl font-bold tracking-tight text-white/90 transition-transform duration-500 group-hover:scale-110">
          {project.initials}
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-accent/40 bg-ink/60 px-3 py-1 text-[11px] font-medium text-accent backdrop-blur-sm">
          {project.tag}
        </span>
        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-12 place-items-center rounded-full bg-accent text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 17L17 7M9 7h8v8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="mb-4 font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Selected work
          </p>
        </Reveal>
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Projects I&apos;ve
              <br />
              <span className="text-accent">built & shipped</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-white/50">
              Websites, platforms, apps and tools , for clients and my own
              products, from concept to production.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <a
                href="#contact"
                className="group block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-accent/40"
              >
                <MockBrowser project={p} />
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {p.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}