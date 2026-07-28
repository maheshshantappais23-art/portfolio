import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:text-left">
        <p className="mono-label text-[11px] text-ink-faint">
          © {new Date().getFullYear()} {personal.name} · Built with Next.js
        </p>
        <div className="flex items-center gap-4">
          <a href={personal.github} target="_blank" rel="noreferrer" className="text-ink-faint hover:text-amber">
            <Github size={16} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-ink-faint hover:text-amber">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${personal.email}`} className="text-ink-faint hover:text-amber">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
