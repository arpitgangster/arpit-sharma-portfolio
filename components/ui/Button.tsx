"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-cyan-400 text-black hover:bg-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.35)]"
      : "border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10";

  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className={`inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-all ${classes}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.96, y: 0 }}
      className="inline-block"
    >
      <Link
        href={href}
        className={`inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-all ${classes}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}