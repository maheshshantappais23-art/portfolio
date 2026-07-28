"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (100 - p) * 0.18 + 1.2;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 280);
          return 100;
        }
        return next;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-5 bg-void"
        >
          <div className="mono-label flex items-center gap-3 text-xs text-ink-dim">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-amber" />
            initializing_portfolio.sys
          </div>
          <div className="h-px w-56 overflow-hidden bg-line">
            <motion.div
              className="h-full bg-gradient-to-r from-amber to-cyan"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="mono-label text-[11px] text-ink-faint">
            {Math.min(Math.floor(progress), 100).toString().padStart(3, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
