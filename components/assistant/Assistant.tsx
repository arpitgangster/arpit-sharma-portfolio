"use client";

import { assistantKnowledge } from "@/data/assistant";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X } from "lucide-react";

const suggestions = [
  "About Arpit",
  "Open Projects",
  "Open Skills",
  "Education",
  "Experience",
  "Research Papers",
  "Download Resume",
];

export default function Assistant() {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([
    {
      role: "assistant",
      text: "Hi! I'm NeuroVerse AI. Ask me anything about my projects, research, skills or experience.",
    },
  ]);

  const [input, setInput] = useState("");

  const getResponse = (question: string) => {
    const q = question.toLowerCase();

    if (q.includes("about") || q.includes("arpit"))
      return assistantKnowledge.about;

    if (q.includes("education") || q.includes("college"))
      return assistantKnowledge.education;

    if (q.includes("experience") || q.includes("internship"))
      return assistantKnowledge.experience;

    if (q.includes("research") || q.includes("paper"))
      return assistantKnowledge.research;

    if (q.includes("skill") || q.includes("technology"))
      return assistantKnowledge.skills;

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("phone")
    )
      return assistantKnowledge.contact;

    if (q.includes("project"))
      return "Open the Projects section to explore my AI and ML projects.";

    return "I'm still learning. Try asking about projects, research, education, skills or experience.";
  };

  const send = (text: string) => {
  if (!text.trim()) return;

  const q = text.toLowerCase();

  // Navigation Commands
  if (q.includes("project")) {
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (q.includes("contact")) {
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (q.includes("about")) {
    document
      .getElementById("about")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (q.includes("experience")) {
    document
      .getElementById("experience")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (q.includes("education")) {
    document
      .getElementById("education")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (q.includes("skills")) {
    document
      .getElementById("skills")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  if (
    q.includes("resume") ||
    q.includes("cv")
  ) {
    window.open("/resume.pdf");
  }

  setMessages((prev) => [
  ...prev,
  {
    role: "user",
    text,
  },
]);

setTimeout(() => {
  const reply = getResponse(text);

  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      text: reply,
    },
  ]);
}, 700);

  setInput("");
};

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-[9999] rounded-full bg-cyan-400 p-4 text-black shadow-2xl"
      >
        {open ? <X /> : <Bot />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="fixed bottom-28 right-8 z-[9999] flex h-[520px] w-[380px] flex-col overflow-hidden rounded-3xl border border-cyan-500/20 bg-slate-950/95 backdrop-blur-xl"
          >
            <div className="border-b border-cyan-500/20 p-5">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <Bot className="text-cyan-400" />
                NeuroVerse AI
              </h2>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-3 text-sm ${
                    msg.role === "assistant"
                      ? "bg-cyan-500/10 text-cyan-200"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => send(item)}
                  className="rounded-full border border-cyan-500/30 px-3 py-1 text-xs text-cyan-300 hover:bg-cyan-500/10"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex gap-2 border-t border-cyan-500/20 p-4">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") send(input);
                }}
                placeholder="Ask NeuroVerse..."
                className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-white outline-none"
              />

              <button
                onClick={() => send(input)}
                className="rounded-xl bg-cyan-400 p-3 text-black"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}