"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { skillCategories, softSkills } from "@/data/profile";

const allCategories = ["All", ...skillCategories.map((c) => c.category)];

export function Skills() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    return skillCategories
      .filter((c) => active === "All" || c.category === active)
      .map((c) => ({
        ...c,
        skills: c.skills.filter((s) => s.toLowerCase().includes(query.toLowerCase())),
      }))
      .filter((c) => c.skills.length > 0);
  }, [query, active]);

  return (
    <section id="skills" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="02 · Skills"
          title="The toolkit behind every build."
          description="Search or filter by category to explore the languages, frameworks, and tools used across internships and projects."
        />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="glass flex w-full max-w-xs items-center gap-2 rounded-full px-4 py-2.5">
            <Search size={15} className="text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a skill…"
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`mono-label shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] transition-colors ${
                  active === cat
                    ? "border-amber bg-amber/10 text-amber"
                    : "border-line text-ink-dim hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((cat) => (
              <motion.div
                key={cat.category}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="mono-label mb-4 text-[11px] text-cyan">{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, borderColor: "#FFB454" }}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-dim transition-colors hover:text-ink"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-ink-faint">No skills match “{query}”.</p>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          <span className="mono-label text-[11px] text-ink-faint">Soft skills:</span>
          {softSkills.map((s) => (
            <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs text-ink-dim">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
