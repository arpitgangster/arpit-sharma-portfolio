"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

import { education } from "@/data/education";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import GlowCard from "@/components/common/GlowCard";

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen flex items-center py-24"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            title="My"
            highlight="Education"
          />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <GlowCard key={index}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                  {/* Left Side */}
                  <div>
                    <h3 className="flex items-center gap-3 text-2xl font-bold text-white">
                      <GraduationCap className="text-cyan-400" />
                      {edu.degree}
                    </h3>

                    <p className="mt-2 text-cyan-400">
                      {edu.specialization}
                    </p>

                    <p className="mt-3 text-lg text-slate-300">
                      {edu.institute}
                    </p>

                    <p className="mt-3 flex items-center gap-2 text-slate-400">
                      <MapPin size={18} />
                      {edu.location}
                    </p>
                  </div>

                  {/* Right Side */}
                  <div className="text-left md:text-right">
                    <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-300">
                      {edu.year}
                    </span>

                    {edu.cgpa && (
                      <p className="mt-5 text-white font-semibold">
                        CGPA : {edu.cgpa}
                      </p>
                    )}

                    {edu.percentage && (
                      <p className="mt-5 text-white font-semibold">
                        Percentage : {edu.percentage}
                      </p>
                    )}
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}