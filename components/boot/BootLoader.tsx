"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const steps = [
  "Loading Neural Engine...",
  "Loading Machine Learning Models...",
  "Connecting AI Core...",
  "Initializing Portfolio...",
  "Launching NeuroVerse...",
];

export default function BootLoader() {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;

        if (next % 20 === 0 && step < steps.length - 1) {
          setStep((s) => s + 1);
        }

        if (next >= 100) {
          clearInterval(timer);
        }

        return next;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [step]);

  if (progress >= 100) return null;

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#020617]"
      >
        <div className="w-[600px]">

          <h1 className="text-center text-5xl font-black text-cyan-400">
            NEUROVERSE
          </h1>

          <p className="mt-2 text-center text-slate-400">
            Artificial Intelligence Operating System
          </p>

          <div className="mt-12 h-2 overflow-hidden rounded-full bg-slate-800">

            <motion.div
              animate={{
                width: `${progress}%`,
              }}
              className="h-full bg-cyan-400"
            />

          </div>

          <div className="mt-6 flex justify-between">

            <span className="text-cyan-300">
              {steps[step]}
            </span>

            <span className="text-cyan-300">
              {progress}%
            </span>

          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}