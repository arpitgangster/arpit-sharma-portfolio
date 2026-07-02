"use client";

import { motion } from "framer-motion";

const status = [
  {
    title: "Neural Core",
    active: true,
  },
  {
    title: "Research Mode",
    active: true,
  },
  {
    title: "Portfolio Online",
    active: true,
  },
  {
    title: "GitHub Connected",
    active: true,
  },
];

export default function StatusCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
      rounded-3xl
      border
      border-cyan-500/20
      bg-white/5
      backdrop-blur-xl
      p-8
      "
    >
      <h3 className="mb-8 text-2xl font-bold text-white">
        AI Status
      </h3>

      <div className="space-y-5">

        {status.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between"
          >
            <span className="text-slate-300">
              {item.title}
            </span>

            <div className="flex items-center gap-2">

              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                }}
                className="h-3 w-3 rounded-full bg-green-400"
              />

              <span className="text-green-400">
                ONLINE
              </span>

            </div>

          </div>
        ))}

      </div>

      {/* GPU */}

      <div className="mt-10">

        <div className="mb-2 flex justify-between">
          <span className="text-slate-400">
            GPU Usage
          </span>

          <span className="text-cyan-300">
            92%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">

          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: "92%",
            }}
            transition={{
              duration: 1.5,
            }}
            className="h-full bg-cyan-400"
          />

        </div>

      </div>

      {/* Neural */}

      <div className="mt-8">

        <div className="mb-2 flex justify-between">

          <span className="text-slate-400">
            Neural Activity
          </span>

          <span className="text-cyan-300">
            100%
          </span>

        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">

          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: "100%",
            }}
            transition={{
              duration: 1.8,
            }}
            className="h-full bg-cyan-400"
          />

        </div>

      </div>

    </motion.div>
  );
}