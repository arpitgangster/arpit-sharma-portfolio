"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";

const techs = [
  { name: "Python", icon: "🐍", x: "8%", y: "15%" },
  { name: "TensorFlow", icon: "🧠", x: "82%", y: "12%" },
  { name: "PyTorch", icon: "🔥", x: "12%", y: "70%" },
  { name: "OpenCV", icon: "👁️", x: "86%", y: "68%" },
  { name: "React", icon: "⚛️", x: "22%", y: "45%" },
  { name: "Next.js", icon: "▲", x: "74%", y: "40%" },
  { name: "AI", icon: "🤖", x: "50%", y: "12%" },
  { name: "ML", icon: "📊", x: "50%", y: "82%" },
];

export default function FloatingTech() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 60,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 60,
    damping: 20,
  });

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      onMouseMove={(e) => {
        mouseX.set((e.clientX - window.innerWidth / 2) * 0.02);
        mouseY.set((e.clientY - window.innerHeight / 2) * 0.02);
      }}
    >
      {techs.map((tech, i) => (
        <motion.div
          key={tech.name}
          style={{
            left: tech.x,
            top: tech.y,
            x,
            y,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + i,
          }}
          whileHover={{
            scale: 1.15,
          }}
          className="
            absolute
            rounded-full
            border
            border-cyan-400/30
            bg-cyan-500/10
            backdrop-blur-xl
            px-4
            py-2
            text-sm
            text-cyan-200
            shadow-lg
            shadow-cyan-500/20
          "
        >
          <span className="mr-2">{tech.icon}</span>

          {tech.name}
        </motion.div>
      ))}
    </div>
  );
}