"use client";

import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import GlowCard from "@/components/common/GlowCard";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center py-24">
      <Container>
        <motion.div>
          <GlowCard>
            <SectionTitle
              title="About"
              highlight="Me"
            />

            <p className="text-xl text-slate-300 leading-9">
              I am an Artificial Intelligence & Machine Learning Engineer
              passionate about Deep Learning, Computer Vision, NLP, Data Science
              and Generative AI.
            </p>
          </GlowCard>
        </motion.div>
      </Container>
    </section>
  );
}