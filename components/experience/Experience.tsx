"use client";

import { motion } from "framer-motion";

import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen py-24 px-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold text-center mb-20"
      >
        Work <span className="text-cyan-400">Experience</span>
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-10">
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/50 p-8 backdrop-blur-xl"
          >
            <div className="flex justify-between flex-wrap gap-3">
              <h3 className="text-3xl font-bold text-cyan-400">
                {exp.company}
              </h3>

              <span className="text-slate-400">
                {exp.year}
              </span>
            </div>

            <p className="text-xl mt-2 font-semibold">
              {exp.role}
            </p>

          </motion.div>
        ))}
      </div>
    </section>
  );
}