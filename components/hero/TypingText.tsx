"use client";

import { useEffect, useState } from "react";

const words = [
  "Artificial Intelligence Engineer",
  "Machine Learning Engineer",
  "Deep Learning Researcher",
  "Computer Vision Developer",
  "Generative AI Engineer",
];

export default function TypingText() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = words[wordIndex];

    let timeout: NodeJS.Timeout;

    if (typing) {
      if (text.length < current.length) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, 55);
      } else {
        timeout = setTimeout(() => {
          setTyping(false);
        }, 1800);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length - 1));
        }, 30);
      } else {
        setTyping(true);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, typing, wordIndex]);

  return (
    <div className="h-10">
      <h2 className="text-2xl font-semibold text-cyan-400 md:text-3xl">
        {text}
        <span className="animate-pulse">|</span>
      </h2>
    </div>
  );
}