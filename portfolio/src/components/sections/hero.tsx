"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react";
import { personal, stats } from "@/data/profile";
import { ParticleField } from "@/components/particle-field";

function RotatingTitle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % personal.titles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden align-bottom">
      {personal.titles.map((title, i) => (
        <motion.span
          key={title}
          initial={false}
          animate={{
            y: i === index ? 0 : i < index ? "-100%" : "100%",
            opacity: i === index ? 1 : 0,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 top-0 whitespace-nowrap text-gradient"
        >
          {title}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div className="grid-backdrop absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <div className="absolute inset-0 opacity-70">
        <ParticleField />
      </div>
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mono-label mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[11px] text-amber"
          >
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-amber" />
            open to sde / backend / full-stack roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 font-display text-xl text-ink-dim sm:text-2xl"
          >
            <RotatingTitle />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-balance text-ink-dim"
          >
            {personal.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={personal.resumeFile}
              download
              className="group flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-void transition-transform hover:scale-[1.03]"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-cyan hover:text-cyan"
            >
              Get in touch
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>

            <div className="ml-1 flex items-center gap-1.5">
              {[
                { icon: Github, href: personal.github, label: "GitHub" },
                { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-dim transition-colors hover:border-amber hover:text-amber"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-2xl font-medium text-ink">
                  {s.value}
                  <span className="text-cyan">{s.suffix}</span>
                </div>
                <div className="mono-label mt-1 text-[10px] text-ink-faint">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm items-center justify-center lg:flex"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-line"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 rounded-full border border-line/60"
          />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass relative flex h-52 w-52 flex-col items-center justify-center rounded-full text-center"
          >
            <span className="font-display text-5xl font-semibold text-gradient">MM</span>
            <span className="mono-label mt-2 text-[10px] text-ink-faint">status: online</span>
          </motion.div>

          {["Java", "AWS", "Kotlin", "IoT"].map((label, i) => (
            <motion.span
              key={label}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              className="glass mono-label absolute rounded-full px-3 py-1.5 text-[10px] text-cyan"
              style={{
                top: `${[8, 20, 72, 84][i]}%`,
                left: `${[70, 4, 0, 66][i]}%`,
              }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="mono-label text-[10px] text-ink-faint">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="h-8 w-px bg-gradient-to-b from-ink-faint to-transparent"
        />
      </motion.div>
    </section>
  );
}
