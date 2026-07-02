interface GlowButtonProps {
  title: string;
}

export default function GlowButton({ title }: GlowButtonProps) {
  return (
    <button
      className="
      rounded-full
      bg-cyan-400
      px-8
      py-4
      font-semibold
      text-black
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-[0_0_40px_#22d3ee]
      "
    >
      {title}
    </button>
  );
}