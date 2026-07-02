"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const commands = [
  "> Initializing NeuroVerse AI...",
  "> Loading Machine Learning Models...",
  "> Connecting Neural Core...",
  "> Loading Portfolio Database...",
  "> Initializing AI Assistant...",
  "> GitHub Connection Established...",
  "> System Ready ✓",
];

export default function HeroTerminal() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      setLines((prev) => [...prev, commands[index]]);
      index++;

      if (index >= commands.length) {
        clearInterval(timer);
      }
    }, 700);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl p-6 font-mono"
    >
      <div className="mb-5 flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />

        <span className="ml-3 text-sm text-slate-400">
          NeuroVerse Terminal
        </span>
      </div>

      <div className="space-y-2 text-sm md:text-base">
        {lines.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-cyan-300"
          >
            {line}
          </motion.div>
        ))}

        <span className="animate-pulse text-cyan-400">▋</span>
      </div>
    </motion.div>
  );
}