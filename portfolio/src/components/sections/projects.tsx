"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Github, ExternalLink, X, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/profile";

const allTech = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tech)))];

export function Projects() {
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState("All");
  const [openProject, setOpenProject] = useState<(typeof projects)[number] | null>(null);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesTech = tech === "All" || p.tech.includes(tech);
      return matchesQuery && matchesTech;
    });
  }, [query, tech]);

  return (
    <section id="projects" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="04 · Projects"
          title="Things that shipped."
          description="From forensic media verification to sensor-to-cloud IoT pipelines — built end to end."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="glass flex w-full max-w-xs items-center gap-2 rounded-full px-4 py-2.5">
            <Search size={15} className="text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {allTech.map((t) => (
              <button
                key={t}
                onClick={() => setTech(t)}
                className={`mono-label shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] transition-colors ${
                  tech === t
                    ? "border-amber bg-amber/10 text-amber"
                    : "border-line text-ink-dim hover:text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass group relative flex flex-col overflow-hidden rounded-2xl p-7 transition-colors hover:border-amber/40"
              >
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                  style={{ background: "radial-gradient(circle, #FFB454, transparent 70%)" }}
                />
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-dim">{p.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-ink-dim">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={() => setOpenProject(p)}
                    className="flex items-center gap-1.5 text-sm font-medium text-amber transition-transform hover:translate-x-0.5"
                  >
                    View details <ArrowRight size={14} />
                  </button>
                  <div className="flex items-center gap-3">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub repository"
                        className="text-ink-dim transition-colors hover:text-cyan"
                      >
                        <Github size={17} />
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live demo"
                        className="text-ink-dim transition-colors hover:text-cyan"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-ink-faint">No projects match your filters.</p>
        )}
      </div>

      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenProject(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-void/80 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold">{openProject.title}</h3>
                <button
                  onClick={() => setOpenProject(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-dim hover:text-ink"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim">{openProject.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {openProject.tech.map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-cyan">
                    {t}
                  </span>
                ))}
              </div>

              <h4 className="mono-label mt-7 mb-3 text-[11px] text-amber">Key features</h4>
              <ul className="space-y-2.5">
                {openProject.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex gap-3">
                {openProject.github && (
                  <a
                    href={openProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-cyan hover:text-cyan"
                  >
                    <Github size={15} /> View code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
