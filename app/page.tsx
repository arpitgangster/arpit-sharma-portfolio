export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-blue-950" />

      {/* Glow Effects */}
      <div className="absolute top-32 left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[140px]" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[160px]" />

      {/* Hero */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">

        <p className="mb-4 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm tracking-[0.3em] text-cyan-300">
          AI RESEARCH LAB
        </p>

        <h1 className="text-6xl font-extrabold md:text-8xl">
          Arpit <span className="text-cyan-400">Sharma</span>
        </h1>

        <h2 className="mt-6 text-2xl text-slate-300 md:text-3xl">
          Artificial Intelligence & Machine Learning Engineer
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-400">
          Building intelligent systems using Machine Learning,
          Deep Learning, NLP and Computer Vision while exploring
          cutting-edge AI research and interactive experiences.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-6">

          <button className="rounded-full bg-cyan-400 px-8 py-4 font-semibold text-black transition hover:scale-105">
            Explore Lab
          </button>

          <button className="rounded-full border border-cyan-400 px-8 py-4 text-cyan-300 transition hover:bg-cyan-400/10">
            View Projects
          </button>

        </div>

      </section>
    </main>
  );
}