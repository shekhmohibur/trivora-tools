export default function AboutPage() {

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-5xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            About Trivora

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Modern Online Tools Built For Productivity

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">

            Trivora is a modern online utility platform offering free,
            fast and easy-to-use tools for developers, creators,
            students, marketers and businesses worldwide.

          </p>

        </div>

        {/* Content */}
        <div className="space-y-10 text-slate-300 leading-relaxed text-lg">

          <p>

            Our mission is to simplify everyday online tasks through
            beautifully designed and high-performance web tools.
            From QR code generation to password creation,
            JSON formatting, URL shortening and image optimization,
            Trivora helps users work smarter and faster online.

          </p>

          <p>

            Every tool is built with simplicity, speed,
            accessibility and privacy in mind. We focus on
            creating modern browser-based utilities that work
            instantly without unnecessary complexity.

          </p>

          <p>

            Trivora supports developers, designers,
            creators, startups and businesses by providing
            reliable utilities that improve workflows,
            productivity and online efficiency.

          </p>

          <p>

            Our growing platform includes powerful tools such as
            QR code generators, password generators,
            Base64 encoders, JSON formatters, markdown editors,
            image compressors, meta tag generators,
            unit converters and many more productivity solutions.

          </p>

          <p>

            We believe online tools should be fast,
            modern and accessible to everyone.
            That is why Trivora is designed with a clean user experience,
            responsive layouts and optimized performance across
            desktop and mobile devices.

          </p>

          <p>

            As we continue to grow, our goal is to become
            a trusted destination for modern online utilities,
            developer resources and productivity tools
            used by people around the world every day.

          </p>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-8">

            <h3 className="text-4xl font-black text-white mb-3">

              10+

            </h3>

            <p className="text-slate-400">

              Powerful productivity tools and utilities.

            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-8">

            <h3 className="text-4xl font-black text-white mb-3">

              Fast

            </h3>

            <p className="text-slate-400">

              Optimized for speed, performance and usability.

            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-xl p-8">

            <h3 className="text-4xl font-black text-white mb-3">

              Free

            </h3>

            <p className="text-slate-400">

              Accessible tools available for everyone online.

            </p>

          </div>

        </div>

      </section>

    </main>
  );

}

