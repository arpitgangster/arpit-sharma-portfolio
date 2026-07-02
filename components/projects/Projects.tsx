"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";


export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold text-center mb-16"
      >
        Featured <span className="text-cyan-400">Projects</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{
              scale: 1.03,
              rotateX: 5,
              rotateY: -5,
            }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/50 backdrop-blur-xl p-8 shadow-xl"
          >
            <h3 className="text-3xl font-bold text-cyan-400">
              {project.title}
            </h3>

            <p className="text-slate-300 mt-5 leading-8">
              {project.description}
            </p>

            <button className="mt-8 rounded-full border border-cyan-400 px-6 py-3 hover:bg-cyan-400 hover:text-black transition">
              View Project
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}