export default function TermsPage() {

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-4xl mx-auto px-6 pt-8 pb-24">

        <div className="mb-16">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            Legal

          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6">

            Terms & Conditions

          </h1>

          <p className="text-slate-400 text-lg">

            Last updated: 2026

          </p>

        </div>

        <div className="space-y-10 text-slate-300 leading-relaxed">

          <div>

            <h2 className="text-2xl font-bold mb-4">

              Acceptance of Terms

            </h2>

            <p>

              By using Trivora, you agree to these terms
              and conditions.

            </p>

          </div>

          <div>

            <h2 className="text-2xl font-bold mb-4">

              Usage

            </h2>

            <p>

              You may use our tools for personal and
              commercial purposes within applicable laws.

            </p>

          </div>

          <div>

            <h2 className="text-2xl font-bold mb-4">

              Availability

            </h2>

            <p>

              We may modify, update or discontinue services
              at any time without notice.

            </p>

          </div>

          <div>

            <h2 className="text-2xl font-bold mb-4">

              Limitation of Liability

            </h2>

            <p>

              Trivora is provided "as is" without warranties
              of any kind.

            </p>

          </div>

        </div>

      </section>

    </main>
  );

}