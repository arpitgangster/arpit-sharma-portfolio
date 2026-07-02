"use client";

import { motion } from "framer-motion";
import { Download, FolderOpen, Mail } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-5">

      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="#projects"
        className="flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-black"
      >
        <FolderOpen size={20} />
        Launch Projects
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="/resume.pdf"
        target="_blank"
        className="flex items-center gap-2 rounded-xl border border-cyan-400 px-7 py-4 text-cyan-300"
      >
        <Download size={20} />
        Download Resume
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.05,
          y: -3,
          boxShadow: "0 0 35px rgba(34,211,238,0.5)",
         }}
        whileTap={{ scale: 0.95 }}
        href="#contact"
        className="flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 text-white"
      >
        <Mail size={20} />
        Contact Me
      </motion.a>

    </div>
  );
}