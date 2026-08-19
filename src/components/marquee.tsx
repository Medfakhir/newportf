const ITEMS = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PHP",
  "Laravel",
  "MySQL",
  "Prisma",
  "Docker",
  "Netlify",
  "Railway",
  "Git",
];

export default function Marquee({ fast = false }: { fast?: boolean }) {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-10 mt-16 w-full overflow-hidden border-y border-accent/20 bg-accent py-4">
      <div
        className={`flex w-max whitespace-nowrap ${fast ? "animate-marquee-fast" : "animate-marquee"}`}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="mx-6 flex items-center gap-6 font-display text-sm font-bold uppercase tracking-widest text-ink"
          >
            {item}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink/50" />
          </span>
        ))}
      </div>
    </div>
  );
}