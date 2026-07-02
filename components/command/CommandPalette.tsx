"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Folder,
  GraduationCap,
  User,
  Briefcase,
  Mail,
  FileText,
} from "lucide-react";

type Command = {
  label: string;
  icon: React.ReactNode;
  action: () => void;
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handler);

    return () => window.removeEventListener("keydown", handler);
  }, []);

  const commands: Command[] = [
    {
      label: "About",
      icon: <User size={18} />,
      action: () =>
        document
          .getElementById("about")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Projects",
      icon: <Folder size={18} />,
      action: () =>
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Skills",
      icon: <Search size={18} />,
      action: () =>
        document
          .getElementById("skills")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Experience",
      icon: <Briefcase size={18} />,
      action: () =>
        document
          .getElementById("experience")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Education",
      icon: <GraduationCap size={18} />,
      action: () =>
        document
          .getElementById("education")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Contact",
      icon: <Mail size={18} />,
      action: () =>
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Download Resume",
      icon: <FileText size={18} />,
      action: () => window.open("/resume.pdf"),
    },
  ];

  const filtered = useMemo(() => {
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed left-1/2 top-24 z-[9999] w-[600px] -translate-x-1/2 rounded-3xl border border-cyan-500/20 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-cyan-500/20 p-5">
              <Search className="text-cyan-400" />

              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent text-white outline-none"
              />
            </div>

            <div className="max-h-96 overflow-y-auto">
              {filtered.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.action();
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-4 px-6 py-4 text-left text-white transition hover:bg-cyan-500/10"
                >
                  {item.icon}

                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}