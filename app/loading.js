export default function Loading() {

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-[-120px] left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />

        <div className="absolute bottom-[-200px] right-[-120px] h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px]" />

      </div>

      {/* Loader */}
      <div className="flex flex-col items-center">

        {/* Animated Ring */}
        <div className="relative mb-8 h-20 w-20">

          <div className="absolute inset-0 rounded-full border-4 border-slate-800" />

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-sky-400 border-r-cyan-300 animate-spin" />

          <div className="absolute inset-3 rounded-full bg-slate-950" />

        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold tracking-tight">

          Loading Experience

        </h2>

        <p className="mt-3 text-slate-400 text-lg">

          Preparing something beautiful...

        </p>

      </div>

    </main>
  );

}