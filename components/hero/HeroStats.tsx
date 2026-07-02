"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    value: 6,
    suffix: "",
    label: "Projects",
  },
  {
    value: 2,
    suffix: "",
    label: "Research Papers",
  },
  {
    value: 1,
    suffix: "",
    label: "Internships",
  },
  {
    value: 25,
    suffix: "+",
    label: "Skills",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        mt-14
        grid
        grid-cols-2
        gap-6
        lg:grid-cols-4
      "
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          whileHover={{
            y: -8,
            scale: 1.03,
          }}
          className="
            rounded-3xl
            border
            border-cyan-500/20
            bg-white/5
            backdrop-blur-xl
            p-8
            text-center
          "
        >
          <AnimatedCounter
            value={stat.value}
            suffix={stat.suffix}
          />

          <p className="mt-4 text-slate-400">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}