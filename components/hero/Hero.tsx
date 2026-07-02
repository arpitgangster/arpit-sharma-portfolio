"use client";

import { motion } from "framer-motion";

import Container from "@/components/common/Container";

import TypingText from "./TypingText";
import HeroStats from "./HeroStats";
import HeroButtons from "./HeroButtons";
import StatusCard from "./StatusCard";
import HeroTerminal from "./HeroTerminal";
import FloatingTech from "./FloatingTech";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <FloatingTech />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Side */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <span
              className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-500/30
              bg-cyan-500/10
              px-4
              py-2
              text-sm
              text-cyan-300
              "
            >
              ● NEUROVERSE AI OPERATING SYSTEM
            </span>

            <h1 className="mt-8 text-6xl font-black leading-tight text-white lg:text-7xl">
              Arpit
              <br />
              <span className="text-cyan-400">
                Sharma
              </span>
            </h1>

            <div className="mt-8">
              <TypingText />
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-400">
              Artificial Intelligence & Machine Learning Engineer
              passionate about Deep Learning, Computer Vision,
              Generative AI, NLP and intelligent software systems.
            </p>

            <HeroButtons />

            <HeroStats />

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.9,
            }}
            className="space-y-8"
          >
            <StatusCard />

            <HeroTerminal />

          </motion.div>

        </div>
      </Container>
    </section>
  );
}