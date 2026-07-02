"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.025,
        rotateX: 2,
        rotateY: 2,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        relative overflow-hidden rounded-3xl
        border border-cyan-500/20
        bg-white/5
        backdrop-blur-xl
        p-8
        transition-all
        hover:border-cyan-400/60
        hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
