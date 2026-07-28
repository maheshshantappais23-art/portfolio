"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowUpRight, Github, Linkedin, Mail, Download } from "lucide-react";
import { navLinks, personal } from "@/data/profile";

interface Command {
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, setOpen]);

  const commands: Command[] = [
    ...navLinks.map((l) => ({
      label: `Go to ${l.label}`,
      hint: "Section",
      icon: <ArrowUpRight size={15} />,
      action: () => document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" }),
    })),
    {
      label: "Download resume",
      hint: "PDF",
      icon: <Download size={15} />,
      action: () => {
        const a = document.createElement("a");
        a.href = personal.resumeFile;
        a.download = "";
        a.click();
      },
    },
    {
      label: "Open GitHub",
      hint: "External",
      icon: <Github size={15} />,
      action: () => window.open(personal.github, "_blank"),
    },
    {
      label: "Open LinkedIn",
      hint: "External",
      icon: <Linkedin size={15} />,
      action: () => window.open(personal.linkedin, "_blank"),
    },
    {
      label: "Email Mahesh",
      hint: "Contact",
      icon: <Mail size={15} />,
      action: () => (window.location.href = `mailto:${personal.email}`),
    },
  ];

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-void/70 px-4 pt-28 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={16} className="text-ink-faint" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, or take an action…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <kbd className="mono-label rounded border border-line px-1.5 py-0.5 text-[10px] text-ink-faint">
                esc
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-ink-faint">No matches.</p>
              )}
              {filtered.map((c) => (
                <button
                  key={c.label}
                  onClick={() => {
                    c.action();
                    setOpen(false);
                    setQuery("");
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-ink-dim transition-colors hover:bg-white/5 hover:text-ink"
                >
                  <span className="flex items-center gap-3">
                    {c.icon}
                    {c.label}
                  </span>
                  <span className="mono-label text-[10px] text-ink-faint">{c.hint}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
