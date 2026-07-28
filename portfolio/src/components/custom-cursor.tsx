"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pointer, setPointer] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 400, mass: 0.3 });
  const springY = useSpring(y, { damping: 30, stiffness: 400, mass: 0.3 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    setVisible(true);
    document.body.classList.add("cursor-active");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement;
      setPointer(!!target.closest("a, button, [role='button'], input, textarea"));
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.classList.remove("cursor-active");
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{
          width: pointer ? 44 : 24,
          height: pointer ? 44 : 24,
          borderWidth: pointer ? 1.5 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="relative rounded-full border border-white"
      >
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        <span className="absolute -left-1.5 top-1/2 h-px w-1 -translate-y-1/2 bg-white/70" />
        <span className="absolute -right-1.5 top-1/2 h-px w-1 -translate-y-1/2 bg-white/70" />
        <span className="absolute left-1/2 -top-1.5 h-1 w-px -translate-x-1/2 bg-white/70" />
        <span className="absolute left-1/2 -bottom-1.5 h-1 w-px -translate-x-1/2 bg-white/70" />
      </motion.div>
    </motion.div>
  );
}
