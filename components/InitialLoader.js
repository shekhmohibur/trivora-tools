"use client";

import { useEffect, useState } from "react";

export default function InitialLoader({ children }) {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {

    return (
      <main className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-slate-950 text-white">

        {/* Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">

          <div className="absolute top-[-120px] left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:70px_70px]" />

        </div>

        <div className="flex flex-col items-center">

          {/* Spinner */}
          <div className="relative mb-8 h-20 w-20">

            <div className="absolute inset-0 rounded-full border-4 border-slate-800" />

            <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-sky-400 border-r-cyan-300" />

          </div>

          <h1 className="text-4xl font-black tracking-tight">

            Trivora

          </h1>

          <p className="mt-3 text-slate-400">

            Loading experience...

          </p>

        </div>

      </main>
    );

  }

  return children;

}
