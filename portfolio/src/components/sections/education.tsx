"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/profile";

export function Education() {
  return (
    <section id="education" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="05 · Education" title="Academic foundation." />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((ed, i) => (
            <motion.div
              key={ed.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-amber">
                  <GraduationCap size={17} />
                </span>
                <div className="mono-label text-[11px] text-cyan">{ed.duration}</div>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{ed.institution}</h3>
              <p className="mt-1 text-sm text-ink-dim">{ed.degree}</p>
              <p className="mt-1 text-sm text-ink-dim">{ed.location}</p>
              <p className="mono-label mt-3 inline-block rounded-full bg-white/5 px-3 py-1 text-[11px] text-amber">
                {ed.performance}
              </p>

              {ed.coursework.length > 0 && (
                <div className="mt-5 border-t border-line pt-5">
                  <div className="mono-label mb-2.5 text-[11px] text-ink-faint">Relevant coursework</div>
                  <div className="flex flex-wrap gap-2">
                    {ed.coursework.map((c) => (
                      <span key={c} className="rounded-full bg-white/5 px-3 py-1 text-xs text-ink-dim">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="mono-label text-[11px] text-amber">Publication</div>
            <h4 className="mt-2 font-display text-base font-semibold">AI Applications of Drones</h4>
            <p className="mt-1 text-sm text-ink-dim">Journal of Technology, Vol. 13, Issue 1, Jan 2025</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
