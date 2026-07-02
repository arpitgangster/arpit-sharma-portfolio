export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#020617] text-white">
      <h1 className="text-8xl font-black text-cyan-400">
        404
      </h1>

      <p className="mt-6 text-slate-400">
        Looks like you got lost in the Neural Network.
      </p>

      <a
        href="/"
        className="mt-10 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black"
      >
        Return Home
      </a>
    </main>
  );
}