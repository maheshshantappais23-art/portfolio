"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { personal } from "@/data/profile";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="08 · Contact"
          title="Let's build something reliable."
          description="Open to Software Engineer, Backend Engineer, and Full Stack Developer roles — Bengaluru or remote."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: personal.email, href: `mailto:${personal.email}` },
              { icon: Phone, label: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
              { icon: MapPin, label: personal.location, href: null },
            ].map(({ icon: Icon, label, href }) => {
              const content = (
                <div className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-amber/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-amber">
                    <Icon size={16} />
                  </span>
                  <span className="text-sm text-ink">{label}</span>
                </div>
              );
              return href ? (
                <a key={label} href={href}>
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <div className="flex gap-3 pt-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink-dim transition-colors hover:text-amber"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink-dim transition-colors hover:text-amber"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>

            <div className="glass mt-4 overflow-hidden rounded-2xl">
              <iframe
                title="Bengaluru, Karnataka map"
                src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed"
                className="h-56 w-full grayscale invert-[0.92] contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="glass relative overflow-hidden rounded-2xl p-7 sm:p-8">
            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-void/95 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <CheckCircle2 className="text-amber" size={44} />
                  </motion.div>
                  <p className="font-display text-lg font-semibold">Message ready to send</p>
                  <p className="max-w-xs text-sm text-ink-dim">
                    Your email client should now be open with the message pre-filled.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mono-label mb-2 block text-[11px] text-ink-faint">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-line bg-panel px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amber focus:outline-none"
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label className="mono-label mb-2 block text-[11px] text-ink-faint">Email</label>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-line bg-panel px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amber focus:outline-none"
                  placeholder="you@company.com"
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label className="mono-label mb-2 block text-[11px] text-ink-faint">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="w-full resize-none rounded-xl border border-line bg-panel px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-amber focus:outline-none"
                placeholder="Tell me about the role or project…"
              />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-amber py-3.5 text-sm font-semibold text-void transition-transform hover:scale-[1.01]"
            >
              <Send size={15} /> Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
