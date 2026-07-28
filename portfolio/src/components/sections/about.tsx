"use client";

import { SectionHeading } from "@/components/section-heading";
import { Reveal, RevealStagger, staggerItem } from "@/components/reveal";
import { motion } from "framer-motion";
import { Cloud, Cpu, ShieldCheck, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: Cloud,
    title: "Cloud-native by practice",
    detail: "640 hours provisioning AWS EC2, S3, Lambda and IAM with least-privilege access design.",
  },
  {
    icon: Cpu,
    title: "Backend & Full Stack",
    detail: "Built Java + REST API backend modules and full-stack projects during a 16-week structured internship.",
  },
  {
    icon: ShieldCheck,
    title: "Applied forensics & IoT",
    detail: "Shipped a deepfake-detection engine and a 3-layer IoT air-quality pipeline from sensor to dashboard.",
  },
  {
    icon: GraduationCap,
    title: "Published researcher",
    detail: "\u201cAI Applications of Drones\u201d — Journal of Technology, Vol. 13, Issue 1, Jan 2025.",
  },
];

const journey = [
  { year: "2020", label: "Started Diploma in CSE, Jain Polytechnic, Belagavi" },
  { year: "2023", label: "Cloud Computing Internship at EyeSec — began B.E. at BMSCE" },
  { year: "2025", label: "Published research paper on AI applications of drones" },
  { year: "2025", label: "Full Stack internship at InLighnX Global" },
  { year: "2026", label: "Java Full Stack internship at KodNest — graduating BMSCE" },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="01 · About"
          title="Engineering across the stack — from silicon to cloud."
          description="A final-year engineer who has spent internships and personal projects moving across backend systems, cloud infrastructure, Android, and IoT — grounded by a published research paper."
        />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_0.9fr]">
          <RevealStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <motion.div
                key={h.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 transition-colors hover:border-amber/40"
              >
                <h.icon className="text-amber" size={22} />
                <h3 className="mt-4 font-display text-base font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{h.detail}</p>
              </motion.div>
            ))}
          </RevealStagger>

          <Reveal delay={0.15}>
            <div className="relative pl-6">
              <div className="absolute bottom-0 left-[3px] top-1 w-px bg-line" />
              <div className="space-y-8">
                {journey.map((j, i) => (
                  <motion.div
                    key={j.label}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="relative"
                  >
                    <span className="absolute -left-[27px] top-1 h-2 w-2 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(92,200,255,0.15)]" />
                    <div className="mono-label text-[11px] text-cyan">{j.year}</div>
                    <div className="mt-1 text-sm text-ink-dim">{j.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
