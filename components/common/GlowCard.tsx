import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
}

export default function GlowCard({
  children,
}: GlowCardProps) {
  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/50 p-8 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition duration-300">
      {children}
    </div>
  );
}