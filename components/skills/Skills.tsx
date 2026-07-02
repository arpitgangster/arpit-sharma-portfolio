"use client";

import { motion } from "framer-motion";

const skills = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "TensorFlow",
  "PyTorch",
  "OpenCV",
  "React",
  "Next.js",
  "Three.js",
  "Git",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center px-8 py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold mb-16"
      >
        My <span className="text-cyan-400">Skills</span>
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 30px rgba(0,255,255,0.5)",
            }}
            className="rounded-2xl border border-cyan-500/30 bg-slate-900/50 p-6 text-center text-xl font-semibold backdrop-blur-lg"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}