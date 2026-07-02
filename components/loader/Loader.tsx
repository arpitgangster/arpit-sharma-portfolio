"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.floor(Math.random() * 8) + 2;

      if (value >= 100) {
        value = 100;
        clearInterval(interval);

        setTimeout(() => {
          setLoading(false);
        }, 800);
      }

      setProgress(value);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#020617]"
        >
          <div className="w-full max-w-2xl px-8">

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-5xl font-black text-cyan-400"
            >
              NEUROVERSE AI
            </motion.h1>

            <p className="mt-6 text-center text-slate-400">
              Initializing Neural Core...
            </p>

            <div className="mt-10 h-3 overflow-hidden rounded-full bg-slate-800">

              <motion.div
                animate={{
                  width: `${progress}%`,
                }}
                className="h-full rounded-full bg-cyan-400"
              />

            </div>

            <div className="mt-6 flex justify-between text-sm text-slate-400">

              <span>Loading Portfolio</span>

              <span>{progress}%</span>

            </div>

            <div className="mt-10 space-y-2 font-mono text-sm text-cyan-300">

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 15 ? 1 : 0 }}
              >
                ✔ Loading Projects...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 35 ? 1 : 0 }}
              >
                ✔ Loading Research Papers...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 55 ? 1 : 0 }}
              >
                ✔ Loading Experience...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress > 75 ? 1 : 0 }}
              >
                ✔ Initializing AI Engine...
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: progress === 100 ? 1 : 0 }}
              >
                ✔ System Ready
              </motion.p>

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}