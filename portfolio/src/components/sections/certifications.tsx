"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { certifications, achievements } from "@/data/profile";
import { RevealStagger, staggerItem } from "@/components/reveal";

export function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="06 · Certifications" title="Continuous, self-driven learning." />

        <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <motion.div
              key={c.name}
              variants={staggerItem}
              whileHover={{ y: -4, borderColor: "rgba(255,180,84,0.4)" }}
              className="glass flex items-start gap-3 rounded-2xl p-6"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-amber">
                <Award size={15} />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold leading-snug">{c.name}</h3>
                <p className="mt-1 text-xs text-ink-faint">{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </RevealStagger>

        <div className="mt-20">
          <SectionHeading eyebrow="07 · Achievements" title="Milestones worth mentioning." />
          <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {achievements.map((a) => (
              <motion.div
                key={a.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="glass relative overflow-hidden rounded-2xl p-6"
              >
                <Trophy className="text-cyan" size={20} />
                <h3 className="mt-4 font-display text-base font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{a.detail}</p>
              </motion.div>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
