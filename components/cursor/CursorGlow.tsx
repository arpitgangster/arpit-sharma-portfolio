"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorGlow() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 220,
    damping: 25,
    mass: 0.5,
  });

  const y = useSpring(mouseY, {
    stiffness: 220,
    damping: 25,
    mass: 0.5,
  });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Main Glow */}
      <motion.div
        style={{
          x,
          y,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-40
          h-56
          w-56
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-400/20
          blur-[90px]
          mix-blend-screen
        "
      />

      {/* Inner Glow */}
      <motion.div
        style={{
          x,
          y,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-40
          h-20
          w-20
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-300/30
          blur-3xl
        "
      />

      {/* Cursor Dot */}
      <motion.div
        style={{
          x,
          y,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-50
          h-3
          w-3
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-300
          shadow-[0_0_20px_rgba(34,211,238,0.9)]
        "
      />
    </>
  );
}