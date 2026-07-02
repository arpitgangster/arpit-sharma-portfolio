"use client";

import { motion } from "framer-motion";

import {publications,type Publication,} from "@/data/publications";
export default function Publications() {
  return (
    <section
      id="publications"
      className="min-h-screen py-24 px-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold text-center mb-20"
      >
        Research &{" "}
        <span className="text-cyan-400">
          Publications
        </span>
      </motion.h2>

      <div className="max-w-5xl mx-auto">
        {publications.map((paper: Publication) => (
          <motion.div
            key={paper.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/50 backdrop-blur-xl p-10"
          >
            <h3 className="text-3xl font-bold text-cyan-400">
  {paper.title}
</h3>

<div className="mt-4 flex flex-wrap gap-3">
  <span className="rounded-full bg-yellow-500/20 px-4 py-2 text-sm text-yellow-300">
    {paper.status}
  </span>

  <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300">
    {paper.year}
  </span>
</div>

<p className="mt-5 text-cyan-300">
  {paper.researchArea}
</p>

<p className="mt-6 text-slate-300 leading-8">
  {paper.description}
</p>

            <button className="mt-8 rounded-full border border-cyan-400 px-6 py-3 hover:bg-cyan-400 hover:text-black transition">
              Under Review
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}