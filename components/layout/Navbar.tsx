"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Research", href: "#publications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) =>
        document.querySelector(item.href)
      );

      sections.forEach((section, index) => {
        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(navItems[index].href);
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-black/40 border-b border-cyan-500/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}

        <motion.a
          href="#home"
          whileHover={{
            scale: 1.05,
          }}
          className="text-3xl font-black tracking-wider"
        >
          <span className="text-white">
            Neuro
          </span>

          <span className="text-cyan-400">
            Verse
          </span>
        </motion.a>

        {/* Desktop */}

        <div className="hidden gap-8 md:flex">

          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-slate-300 transition hover:text-cyan-400"
            >
              {item.name}

              <span
                className={`absolute left-0 -bottom-2 h-[2px] bg-cyan-400 transition-all duration-300 ${
                  active === item.href
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}

        </div>

        {/* Resume Button */}

        <motion.a
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          href="/resume.pdf"
          className="hidden rounded-full border border-cyan-400 px-6 py-2 text-cyan-300 transition hover:bg-cyan-500/10 md:block"
        >
          Resume
        </motion.a>

      </nav>
    </motion.header>
  );
}