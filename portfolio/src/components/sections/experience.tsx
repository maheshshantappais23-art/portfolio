"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="03 · Experience"
          title="Where the work happened."
          description="Three internships spanning cloud infrastructure, full-stack web, and structured backend engineering."
        />

        <div className="relative">
          <div className="absolute left-[15px] top-2 bottom-2 hidden w-px bg-line sm:block" />
          <div className="space-y-10">
            {experience.map((job, i) => (
              <motion.div
                key={job.role + job.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative sm:pl-12"
              >
                <span className="absolute left-0 top-1.5 hidden h-8 w-8 items-center justify-center rounded-full border border-line bg-panel text-amber sm:flex">
                  <Briefcase size={13} />
                </span>

                <div className="glass rounded-2xl p-6 transition-colors hover:border-cyan/40 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{job.role}</h3>
                      <p className="mt-1 text-sm text-amber">{job.company}</p>
                    </div>
                    <div className="text-right">
                      <div className="mono-label text-[11px] text-cyan">{job.duration}</div>
                      <div className="mt-1 flex items-center justify-end gap-1 text-xs text-ink-faint">
                        <MapPin size={11} /> {job.location}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-ink-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
