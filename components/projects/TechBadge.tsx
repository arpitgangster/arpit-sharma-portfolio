"use client";

import { motion } from "framer-motion";

interface TechBadgeProps {
  tech: string;
}

export default function TechBadge({
  tech,
}: TechBadgeProps) {
  return (
    <motion.span
      whileHover={{
        scale: 1.08,
        y: -2,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
      rounded-full
      border
      border-cyan-400/30
      bg-cyan-500/10
      px-4
      py-2
      text-sm
      font-medium
      text-cyan-300
      backdrop-blur-md
      hover:border-cyan-300
      hover:bg-cyan-500/20
      hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]
      transition-all
      duration-300
      "
    >
      {tech}
    </motion.span>
  );
}