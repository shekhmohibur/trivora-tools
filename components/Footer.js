"use client";
import Image from "next/image";
import logo from "@/public/logo.png";
import {
  Sparkles,
  ArrowUpRight,
  Globe,
  Shield,
  Zap,
  Mail,
  Heart,
} from "lucide-react";

import {
  motion,
} from "framer-motion";

export default function Footer() {

  const tools = [

    {
      name: "QR Generator",
      href:
        "/tools/qr-generator",
    },

    {
      name:
        "URL Shortener",

      href:
        "/tools/url-shortener",
    },

    {
      name:
        "Image Compressor",

      href:
        "/tools/image-compressor",
    },

    {
      name:
        "Markdown Editor",

      href:
        "/tools/markdown-editor",
    },

    {
      name:
        "JSON Formatter",

      href:
        "/tools/json-formatter",
    },

    {
      name:
        "Color Palette",

      href:
        "/tools/color-palette",
    },

  ];

  const platformLinks = [

    {
      name: "Home",
      href: "/",
    },

    {
      name:
        "All Tools",

      href: "/tools",
    },
{
    name: "Blog",
    href: "/blog",
  },
    {
      name:
        "About",

      href: "/about",
    },

    {
      name:
        "Contact",

      href: "/contact",
    },

    {
      name:
        "Privacy Policy",

      href:
        "/privacy-policy",
    },

    {
      name: "Terms",
      href: "/terms",
    },

  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950">

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden -z-10">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] bg-gradient-to-r from-sky-500/10 via-cyan-500/10 to-violet-500/10 blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-500/10 blur-3xl rounded-full" />

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">

        {/* Top CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-10 md:p-14 mb-20 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        >

          {/* Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 blur-3xl rounded-full" />

          <motion.div
            animate={{
              x: [
                "-20%",
                "120%",
              ],
            }}
            transition={{
              repeat:
                Infinity,
              duration: 8,
              ease: "linear",
            }}
            className="absolute top-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

            <div>

              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sky-400 text-sm mb-6">

                <Sparkles size={16} />

                Modern Utility Platform

              </div>

              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-5 text-white">

                Build Faster With
                <span className="block bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">

                  Trivora Tools

                </span>

              </h2>

              <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">

                Powerful online tools for developers, creators and businesses. Fast, modern and beautifully designed for productivity.

              </p>

            </div>

            <motion.a
              href="/tools"
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 text-slate-950 font-semibold px-8 py-5 rounded-2xl shadow-lg shadow-sky-500/20 h-fit"
            >

              Explore Platform

              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />

            </motion.a>

          </div>

        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-4 gap-14 mb-20">

          {/* Brand */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="lg:col-span-2"
          >

            <div className="flex items-center gap-4 mb-8">

              <div className="relative">

                <div className="absolute inset-0 shadow-lg shadow-sky-400/40 rounded-2xl opacity-40" />

                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.05,
                  }}
                  className="relative w-16 h-16 rounded-3xl flex items-center justify-center"
                >

                  <Image
                  src={logo}
                  alt="Logo"
                  className="absolute w-12 h-12 object-cover"
                />

                </motion.div>

              </div>

              <div>

                <h2 className="text-4xl font-black text-white">

                  Trivora

                </h2>

                <p className="text-slate-400 text-lg">

                  Premium Online Tools

                </p>

              </div>

            </div>

            <p className="text-slate-400 leading-relaxed max-w-xl text-lg mb-8">

              Trivora provides modern utility tools built for speed, simplicity and productivity. From developers to creators, everyone can work smarter with powerful online utilities.

            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-4 mb-8">

              {[
                [
                  Zap,
                  "Lightning Fast",
                ],

                [
                  Shield,
                  "Secure Tools",
                ],

                [
                  Globe,
                  "Global Platform",
                ],

              ].map(
                ([Icon, label]) => (

                  <motion.div
                    key={label}
                    whileHover={{
                      y: -4,
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-slate-300"
                  >

                    <Icon
                      size={18}
                      className="text-sky-400"
                    />

                    {label}

                  </motion.div>

                )
              )}

            </div>

            {/* Social */}
            <div className="flex items-center gap-4">

             {
  [
    Mail,
  ].map(
                (
                  Icon,
                  index
                ) => (

                  <motion.a
                    key={index}
                    href="/"
                    whileHover={{
                      y: -4,
                      scale: 1.05,
                    }}
                    className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/40 transition"
                  >

                    <Icon
                      size={18}
                    />

                  </motion.a>

                )
              )}

            </div>

          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.1,
              duration: 0.5,
            }}
          >

            <h3 className="text-2xl font-bold mb-8 text-cyan-300/80">

              Platform

            </h3>

            <div className="space-y-5">

              {platformLinks.map(
                (item) => (

                  <motion.a
                    key={item.name}
                    href={item.href}
                    whileHover={{
                      x: 4,
                    }}
                    className="group flex items-center gap-2 text-slate-400 hover:text-sky-400 transition"
                  >

                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                    />

                    {item.name}

                  </motion.a>

                )
              )}

            </div>

          </motion.div>

          {/* Popular Tools */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.2,
              duration: 0.5,
            }}
          >

            <h3 className="text-2xl font-bold mb-8 text-cyan-300/80">

              Popular Tools

            </h3>

            <div className="space-y-5">

              {tools.map(
                (tool) => (

                  <motion.a
                    key={tool.name}
                    href={tool.href}
                    whileHover={{
                      x: 4,
                    }}
                    className="group flex items-center gap-2 text-slate-400 hover:text-sky-400 transition"
                  >

                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                    />

                    {tool.name}

                  </motion.a>

                )
              )}

            </div>

          </motion.div>

        </div>

        {/* Newsletter */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-slate-900/70 backdrop-blur-2xl p-8 mb-16"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 to-violet-500/5" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div>

              <h3 className="text-3xl font-bold mb-3 text-cyan-300">

                Stay Updated

              </h3>

              <p className="text-slate-400 text-lg">

                Get updates about new tools and platform improvements.

              </p>

            </div>

          </div>

        </motion.div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-center gap-6">

          <div className="flex items-center gap-2 text-slate-500 text-center lg:text-left">

            <span>

              © {new Date().getFullYear()} Trivora.

            </span>

            <span>

              Crafted with

            </span>

            <Heart
              size={16}
              className="text-red-400 fill-red-400"
            />

            <span>

              for creators, developers and businesses.

            </span>

          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center justify-center gap-3">

            {[
              "Next.js",
              "MongoDB",
              "Framer Motion",
              "TailwindCSS",
            ].map(
              (tech) => (

                <motion.div
                  key={tech}
                  whileHover={{
                    y: -2,
                  }}
                  className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-slate-400 text-sm"
                >

                  {tech}

                </motion.div>

              )
            )}

          </div>

        </div>

      </div>

    </footer>
  );

}