import { EMAIL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-10">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-accent">
          MED.
        </a>
        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} Med, Full-Stack Developer
        </p>
        <div className="flex items-center gap-6 text-sm text-white/40">
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-accent">
            Email
          </a>
          <a
            href="https://github.com/Medfakhir"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}