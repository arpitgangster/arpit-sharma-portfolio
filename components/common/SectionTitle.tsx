interface Props {
  title: string;
  highlight: string;
}

export default function SectionTitle({
  title,
  highlight,
}: Props) {
  return (
    <div className="mb-20 text-center">
      <h2 className="text-5xl font-black md:text-7xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>

      <div className="mx-auto mt-8 h-[3px] w-32 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
    </div>
  );
}