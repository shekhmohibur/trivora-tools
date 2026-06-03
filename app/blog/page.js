import {
  QrCode,
  ShieldCheck,
  Binary,
  Braces,
  Link2,
  Image,
  FileText,
  Palette,
  Calculator,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export const metadata = {

  title:
    "Trivora Blog",

  description:
    "Tutorials, guides and SEO resources for developers, creators and businesses.",

};

const categories = [

  {
    title:
      "QR Generator Guide",

    slug:
      "best-qr-code-uses",

    description:
      "Learn how QR codes improve marketing, payments and customer engagement.",

    icon:
      <QrCode size={28} />,

    color:
      "from-sky-500/20 to-cyan-500/20",

  },

  {
    title:
      "Password Security",

    slug:
      "password-security-guide",

    description:
      "Best practices for creating strong secure passwords.",

    icon:
      <ShieldCheck size={28} />,

    color:
      "from-violet-500/20 to-fuchsia-500/20",

  },

  {
    title:
      "Base64 Encoding",

    slug:
      "base64-guide",

    description:
      "Understand Base64 encoding and decoding with examples.",

    icon:
      <Binary size={28} />,

    color:
      "from-emerald-500/20 to-green-500/20",

  },

  {
    title:
      "JSON Formatting",

    slug:
      "json-formatting-guide",

    description:
      "Beautify and validate JSON for APIs and development.",

    icon:
      <Braces size={28} />,

    color:
      "from-orange-500/20 to-amber-500/20",

  },

  {
    title:
      "URL Shorteners",

    slug:
      "how-url-shorteners-work",

    description:
      "Learn how URL shorteners work and why businesses use them.",

    icon:
      <Link2 size={28} />,

    color:
      "from-pink-500/20 to-rose-500/20",

  },

  {
    title:
      "Image Compression",

    slug:
      "image-compression-guide",

    description:
      "Optimize images for websites without losing quality.",

    icon:
      <Image size={28} />,

    color:
      "from-cyan-500/20 to-blue-500/20",

  },

  {
    title:
      "Markdown Editor",

    slug:
      "markdown-guide",

    description:
      "Learn markdown syntax and productivity tips.",

    icon:
      <FileText size={28} />,

    color:
      "from-indigo-500/20 to-blue-500/20",

  },

  {
    title:
      "Color Palette Design",

    slug:
      "color-palette-guide",

    description:
      "Generate beautiful color palettes for modern UI design.",

    icon:
      <Palette size={28} />,

    color:
      "from-fuchsia-500/20 to-purple-500/20",

  },

  {
    title:
      "Unit Conversion",

    slug:
      "unit-conversion-guide",

    description:
      "Convert units accurately and quickly for daily use.",

    icon:
      <Calculator size={28} />,

    color:
      "from-yellow-500/20 to-orange-500/20",

  },

  {
    title:
      "SEO Meta Tags",

    slug:
      "meta-tag-guide",

    description:
      "Improve SEO with optimized meta titles and descriptions.",

    icon:
      <Sparkles size={28} />,

    color:
      "from-sky-500/20 to-violet-500/20",

  },

];

export default function BlogPage() {

  return (

    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24">

        {/* Hero */}
        <div className="text-center mb-20">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            Trivora Blog

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-8">

            Tutorials &
            <span className="block text-sky-400">

              SEO Guides

            </span>

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">

            Learn web development, SEO, online tools and productivity with modern in-depth tutorials.

          </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {categories.map((item) => (

            <a
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-8 hover:border-sky-400/30 transition-all duration-300 hover:-translate-y-1"
            >

              {/* Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br ${item.color}`} />

              <div className="relative z-10">

                {/* Icon */}
                <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 mb-8">

                  {item.icon}

                </div>

                <h2 className="text-3xl font-black leading-tight mb-5 group-hover:text-sky-400 transition">

                  {item.title}

                </h2>

                <p className="text-slate-400 leading-relaxed text-lg mb-8">

                  {item.description}

                </p>

                <div className="inline-flex items-center gap-2 text-sky-400 font-semibold group-hover:gap-4 transition-all">

                  Read Article

                  <ArrowUpRight size={18} />

                </div>

              </div>

            </a>

          ))}

        </div>

        {/* CTA */}
        <div className="mt-24 rounded-[40px] border border-white/10 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 p-10 md:p-14 text-center">

          <h2 className="text-4xl md:text-5xl font-black mb-6">

            Explore Trivora Tools

          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">

            Powerful online tools for developers, creators and businesses.

          </p>

          <a
            href="/tools"
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-8 py-5 hover:scale-[1.03] transition-all duration-300"
          >

            Explore Tools

          </a>

        </div>

      </section>

    </main>

  );

}