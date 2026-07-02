"use client";

import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#030712]">

      {/* Cyan Glow */}
      <motion.div
        animate={{
          x: [0, 120, -80, 0],
          y: [0, -80, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[150px]"
      />

      {/* Blue Glow */}
      <motion.div
        animate={{
          x: [0, -100, 80, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-blue-500/15 blur-[180px]"
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -60, 60, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-1/2 top-1/3 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[180px]"
      />

    </div>
  );
}