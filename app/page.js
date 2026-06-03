import {
  ArrowRight,
  QrCode,
  ShieldCheck,
  Link2,
  Sparkles,
  Image,
  Braces,
  FileText,
  Palette,
  Binary,
  Calculator,
} from "lucide-react";
const tools = [
  {
    title: "QR Generator",
    description:
      "Generate beautiful QR codes instantly.",
    icon: <QrCode size={30} />,
    href: "/tools/qr-generator",
  },

  {
    title: "Password Generator",
    description:
      "Create ultra secure passwords instantly.",
    icon: <ShieldCheck size={30} />,
    href: "/tools/password-generator",
  },

  {
    title: "Base64 Encoder",
    description:
      "Encode and decode Base64 text easily.",
    icon: <Binary size={30} />,
    href: "/tools/base64-encoder",
  },

  {
    title: "JSON Formatter",
    description:
      "Beautify and validate JSON instantly.",
    icon: <Braces size={30} />,
    href: "/tools/json-formatter",
  },

  {
    title: "URL Shortener",
    description:
      "Shorten long URLs into clean links.",
    icon: <Link2 size={30} />,
    href: "/tools/url-shortener",
  },

  {
    title: "Image Compressor",
    description:
      "Compress images without losing quality.",
    icon: <Image size={30} />,
    href: "/tools/image-compressor",
  },

  {
    title: "Markdown Editor",
    description:
      "Write and preview markdown live.",
    icon: <FileText size={30} />,
    href: "/tools/markdown-editor",
  },

  {
    title: "Color Palette",
    description:
      "Generate beautiful modern palettes.",
    icon: <Palette size={30} />,
    href: "/tools/color-palette",
  },

  {
    title: "Unit Converter",
    description:
      "Convert units quickly and accurately.",
    icon: <Calculator size={30} />,
    href: "/tools/unit-converter",
  },
  {
  title: "Meta Tag Generator",
  description:
    "Generate SEO optimized meta tags instantly.",
  icon: <Sparkles size={32} />,
  href: "/tools/meta-tag-generator",
},

];

export default function Home() {
  return (
    <main className="bg-slate-950 text-white min-h-screen overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      </div>


      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-sm text-sky-400 mb-8 my-4">

            <Sparkles size={16} />
            Modern Online Utility Platform

          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-8">

            Powerful Tools <br />
            Built For Speed

          </h1>

          <p className="text-slate-400 text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-12">

            Free online tools for creators, developers, students and businesses.
            Fast, clean and optimized for productivity.

          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <a
              href="#tools"
              className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 transition text-black font-semibold px-8 py-4 rounded-2xl"
            >
              Explore Tools
              <ArrowRight size={20} />
            </a>

            <a
              href="/about"
              className="border border-slate-700 hover:border-slate-500 transition px-8 py-4 rounded-2xl text-slate-300"
            >
              Learn More
            </a>

          </div>

        </div>

      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 pb-24 py-12">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            ["10K+", "Monthly Users"],
            ["99.9%", "Uptime"],
            ["Fast", "Optimized"],
            ["Free", "Forever"],
          ].map(([value, label], index) => (

            <div
              key={index}
              className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center"
            >

              <h3 className="text-3xl font-bold mb-2">
                {value}
              </h3>

              <p className="text-slate-400">
                {label}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Tools */}
      <section
        id="tools"
        className="max-w-7xl mx-auto px-6 pb-32"
      >

        <div className="mb-14">

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured Tools
          </h2>

          <p className="text-slate-400 text-lg">
            Essential productivity tools built with modern technology.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {tools.map((tool, index) => (

            <a
              key={index}
              href={tool.href}
              className="group bg-slate-900/70 border border-slate-800 rounded-3xl p-8 hover:border-sky-500 transition duration-300 hover:-translate-y-2"
            >

              <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6">

                {tool.icon}

              </div>

              <h3 className="text-2xl font-semibold mb-4 group-hover:text-sky-400 transition">

                {tool.title}

              </h3>

              <p className="text-slate-400 leading-relaxed">

                {tool.description}

              </p>

            </a>

          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-32">

        <div className="bg-gradient-to-br from-sky-500 to-cyan-400 rounded-[40px] p-12 md:p-16 text-black text-center">

          <h2 className="text-4xl md:text-5xl font-black mb-6">

            More Tools Coming Soon

          </h2>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">

            We are building a complete ecosystem of modern online tools
            to improve your workflow and productivity.

          </p>

          <a
            href="#tools"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition"
          >

            Explore Platform

            <ArrowRight size={20} />

          </a>

        </div>

      </section>
    </main>
  );
}