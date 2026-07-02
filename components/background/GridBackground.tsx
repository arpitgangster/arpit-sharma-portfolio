"use client";

import { motion } from "framer-motion";

export default function GridBackground() {
  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(34,211,238,0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34,211,238,0.25) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Animated Glow */}
      <motion.div
        animate={{
          x: [-120, 120, -120],
          y: [-60, 60, -60],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          top-1/2
          left-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-500/10
          blur-[170px]
        "
      />

      {/* Top Glow */}
      <div className="absolute top-0 left-0 h-72 w-full bg-gradient-to-b from-cyan-500/10 to-transparent" />

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 h-72 w-full bg-gradient-to-t from-blue-500/10 to-transparent" />
    </div>
  );
}