import {
  QrCode,
  ShieldCheck,
  Link2,
  Image,
  Braces,
  FileText,
  Palette,
  Binary,
  Calculator,
  Sparkles,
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

export default function ToolsPage() {

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-7xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            All Tools

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-5">

            Explore Trivora Tools

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Modern online tools for developers,
            creators and businesses.

          </p>

        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {tools.map((tool, index) => (

            <a
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] hover:-translate-y-2 transition-all duration-300"
            >

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-sky-500/10 to-cyan-500/10" />

              <div className="relative">

                <div className="w-16 h-16 rounded-3xl bg-slate-800 border border-white/10 flex items-center justify-center text-sky-400 mb-7">

                  {tool.icon}

                </div>

                <h2 className="text-3xl font-bold mb-4 group-hover:text-sky-400 transition">

                  {tool.title}

                </h2>

                <p className="text-slate-400 leading-relaxed mb-8">

                  {tool.description}

                </p>

                <div className="text-sky-400 font-medium">

                  Open Tool →

                </div>

              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );

}