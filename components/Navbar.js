"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import logo from "@/public/logo.png";
import {
  usePathname,
} from "next/navigation";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

export default function Navbar() {

  const pathname =
    usePathname();

  const [mobileOpen,
    setMobileOpen] =
    useState(false);

  const [toolsOpen,
    setToolsOpen] =
    useState(false);

  const [desktopOpen,
    setDesktopOpen] =
    useState(false);

  const dropdownRef =
    useRef(null);

  const tools = [

    {
      title:
        "QR Generator",

      href:
        "/tools/qr-generator",

      desc:
        "Create branded QR codes",
    },

    {
      title:
        "URL Shortener",

      href:
        "/tools/url-shortener",

      desc:
        "Shorten long links instantly",
    },

    {
      title:
        "Password Generator",

      href:
        "/tools/password-generator",

      desc:
        "Generate secure passwords",
    },

    {
      title:
        "JSON Formatter",

      href:
        "/tools/json-formatter",

      desc:
        "Beautify JSON data",
    },

    {
      title:
        "Markdown Editor",

      href:
        "/tools/markdown-editor",

      desc:
        "Write markdown beautifully",
    },

    {
      title:
        "Color Palette",

      href:
        "/tools/color-palette",

      desc:
        "Generate stunning palettes",
    },

    {
      title:
        "Base64 Encoder",

      href:
        "/tools/base64-encoder",

      desc:
        "Encode & decode text",
    },

    {
      title:
        "Image Compressor",

      href:
        "/tools/image-compressor",

      desc:
        "Compress images online",
    },

    {
      title:
        "Meta Tag Generator",

      href:
        "/tools/meta-tag-generator",

      desc:
        "Generate SEO metadata",
    },

    {
      title:
        "Unit Converter",

      href:
        "/tools/unit-converter",

      desc:
        "Convert units instantly",
    },

  ];

  useEffect(() => {

    const handleClick =
      (e) => {

        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(
            e.target
          )
        ) {

          setDesktopOpen(
            false
          );

        }

      };

    document.addEventListener(
      "mousedown",
      handleClick
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClick
      );

  }, []);

  useEffect(() => {

    if (
      mobileOpen
    ) {

      document.body.style.overflow =
        "hidden";

    } else {

      document.body.style.overflow =
        "auto";

    }

  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-5 pt-3 bg-slate-950 backdrop-blur-xl">

      <motion.div
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.35,
        }}
        className="max-w-7xl mx-auto"
      >

        <div className="relative rounded-[28px] border border-white/10 bg-slate-900/80 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,0.45)] overflow-visible">

          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 via-cyan-500/5 to-violet-500/5 rounded-[28px]" />

          <div className="relative flex items-center justify-between h-[72px] px-4 md:px-7">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0"
            >

              <motion.div
                whileHover={{
                  rotate: 8,
                  scale: 1.05,
                }}
                className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/20"
              >
                <Image
                  src={logo}
                  alt="Logo"
                  className="absolute w-12 h-12 object-cover"
                />
              </motion.div>

              <div className="hidden sm:block">

                <h1 className="text-xl font-black text-white tracking-tight">

                  Trivora

                </h1>

                <p className="text-xs text-slate-400">

                  Modern Utility Platform

                </p>

              </div>

            </Link>

            {/* DESKTOP */}
            <div className="hidden lg:flex items-center gap-2">

              <DesktopLink
                href="/"
                label="Home"
                active={
                  pathname ===
                  "/"
                }
              />
              <DesktopLink
                href="/blog"
                label="Blog"
                active={
                  pathname ===
                  "/blog"
                }
              />

              <DesktopLink
                href="/about"
                label="About"
                active={
                  pathname ===
                  "/about"
                }
              />

              {/* TOOLS DROPDOWN */}
              <div
                ref={dropdownRef}
                className="relative"
              >

                <button
                  onClick={() =>
                    setDesktopOpen(
                      !desktopOpen
                    )
                  }
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                    pathname.includes(
                      "/tools"
                    )
                      ? "bg-white/10 text-white border border-white/10"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >

                  Tools

                  <ChevronDown
                    size={16}
                    className={`transition duration-300 ${
                      desktopOpen
                        ? "rotate-180"
                        : ""
                    }`}
                  />

                </button>

                <AnimatePresence>

                  {desktopOpen && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 14,
                        scale: 0.97,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                        scale: 0.97,
                      }}
                      transition={{
                        duration: 0.18,
                      }}
                      className="absolute left-1/2 top-full mt-5 -translate-x-1/2 w-[680px] z-[999]"
                    >

                      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/95 backdrop-blur-3xl p-6 shadow-[0_30px_120px_rgba(0,0,0,0.6)]">

                        {/* Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-cyan-500/5 to-violet-500/5" />

                        <div className="relative z-10">

                          {/* HEADER */}
                          <div className="flex items-center justify-between mb-6">

                            <div>

                              <h3 className="text-2xl font-bold text-white">

                                Explore Tools

                              </h3>

                              <p className="text-slate-400 text-sm">

                                Powerful utilities built for creators & developers.

                              </p>

                            </div>

                            <Link
                              href="/tools"
                              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition"
                            >

                              View All

                              <ArrowUpRight
                                size={16}
                              />

                            </Link>

                          </div>

                          {/* GRID */}
                          <div className="grid grid-cols-2 gap-3">

                            {tools.map(
                              (
                                tool,
                                index
                              ) => (

                                <motion.div
                                  key={
                                    tool.title
                                  }
                                  initial={{
                                    opacity: 0,
                                    y: 8,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    y: 0,
                                  }}
                                  transition={{
                                    delay:
                                      index *
                                      0.03,
                                  }}
                                >

                                  <Link
                                    href={
                                      tool.href
                                    }
                                    onClick={() =>
                                      setDesktopOpen(
                                        false
                                      )
                                    }
                                    className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-5 hover:border-sky-400/20 hover:bg-white/[0.05] transition-all duration-300 block"
                                  >

                                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500/0 to-violet-500/0 group-hover:from-sky-500/5 group-hover:to-violet-500/5 transition-all duration-300" />

                                    <div className="relative z-10 flex items-start justify-between">

                                      <div>

                                        <h4 className="text-white font-semibold mb-1 group-hover:text-sky-400 transition">

                                          {
                                            tool.title
                                          }

                                        </h4>

                                        <p className="text-sm text-slate-400">

                                          {
                                            tool.desc
                                          }

                                        </p>

                                      </div>

                                      <ArrowUpRight
                                        size={18}
                                        className="text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                                      />

                                    </div>

                                  </Link>

                                </motion.div>

                              )
                            )}

                          </div>

                        </div>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>

              <DesktopLink
                href="/contact"
                label="Contact"
                active={
                  pathname ===
                  "/contact"
                }
              />

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              {/* CTA */}
              <Link
                href="/tools"
                className="hidden sm:inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-sky-500/20"
              >

                Explore

              </Link>

              {/* MOBILE BTN */}
              <button
                onClick={() =>
                  setMobileOpen(
                    true
                  )
                }
                className="lg:hidden w-11 h-11 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white"
              >

                <Menu size={20} />

              </button>

            </div>

          </div>

        </div>

      </motion.div>

{/* MOBILE MENU */}
<AnimatePresence>

  {mobileOpen && (

    <>

      {/* OVERLAY */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        onClick={() =>
          setMobileOpen(
            false
          )
        }
        className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-md"
      />

      {/* MOBILE DROPDOWN */}
      <motion.div
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -20,
        }}
        transition={{
          duration: 0.25,
        }}
        className="fixed top-3 left-3 right-3 z-[1000]"
      >

        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/95 backdrop-blur-3xl shadow-[0_20px_100px_rgba(0,0,0,0.6)]">

          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-cyan-500/5 to-violet-500/5" />

          {/* HEADER */}
          <div className="relative z-10 flex items-center justify-between px-5 py-5 border-b border-white/10">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 via-cyan-300 to-violet-400 flex items-center justify-center">

                <Image
                  src={logo}
                  alt="Logo"
                  className="absolute w-12 h-12 object-cover"
                />

              </div>

              <div>

                <h2 className="text-lg font-bold text-white">

                  Trivora

                </h2>

                <p className="text-xs text-slate-400">

                  Modern Utility Platform

                </p>

              </div>

            </div>

            <button
              onClick={() =>
                setMobileOpen(
                  false
                )
              }
              className="w-11 h-11 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white"
            >

              <X size={18} />

            </button>

          </div>

          {/* NAVIGATION */}
          <div className="relative z-10 p-4 space-y-2">

            {[
              [
                "Home",
                "/",
              ],

              [
                "About",
                "/about",
              ],

              [
                "Contact",
                "/contact",
              ],

            ].map(
              (
                [
                  label,
                  href,
                ],
                index
              ) => (

                <motion.div
                  key={label}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay:
                      index *
                      0.05,
                  }}
                >

                  <Link
                    href={href}
                    onClick={() =>
                      setMobileOpen(
                        false
                      )
                    }
                    className={`flex items-center justify-between rounded-2xl px-5 py-4 transition-all duration-300 ${
                      pathname ===
                      href
                        ? "bg-white text-slate-950"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >

                    <span className="font-medium">

                      {label}

                    </span>

                    <ArrowUpRight
                      size={18}
                    />

                  </Link>

                </motion.div>

              )
            )}

            {/* TOOLS DROPDOWN */}
            <div className="pt-2">

              <button
                onClick={() =>
                  setToolsOpen(
                    !toolsOpen
                  )
                }
                className="w-full flex items-center justify-between rounded-2xl px-5 py-4 text-slate-300 hover:bg-white/5 transition-all duration-300"
              >

                <div className="text-left">

                  <h3 className="font-medium text-white">

                    Tools

                  </h3>

                  <p className="text-xs text-slate-500">

                    Explore utilities

                  </p>

                </div>

                <ChevronDown
                  size={18}
                  className={`transition duration-300 ${
                    toolsOpen
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              <AnimatePresence>

                {toolsOpen && (

                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="overflow-hidden"
                  >

                    <div className="grid gap-2 pt-3 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">

                      {tools.map(
                        (
                          tool,
                          index
                        ) => (

                          <motion.div
                            key={
                              tool.title
                            }
                            initial={{
                              opacity: 0,
                              x: -10,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                            }}
                            transition={{
                              delay:
                                index *
                                0.03,
                            }}
                          >

                            <Link
                              href={
                                tool.href
                              }
                              onClick={() =>
                                setMobileOpen(
                                  false
                                )
                              }
                              className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-4 hover:bg-white/5 hover:border-sky-400/20 transition-all duration-300"
                            >

                              <div>

                                <h4 className="text-sm font-medium text-white group-hover:text-sky-400 transition">

                                  {
                                    tool.title
                                  }

                                </h4>

                                <p className="text-xs text-slate-500">

                                  {
                                    tool.desc
                                  }

                                </p>

                              </div>

                              <ArrowUpRight
                                size={16}
                                className="text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                              />

                            </Link>

                          </motion.div>

                        )
                      )}

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

            {/* CTA */}
            <div className="pt-3">

              <Link
                href="/tools"
                onClick={() =>
                  setMobileOpen(
                    false
                  )
                }
                className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 px-6 py-4 font-semibold text-slate-950 shadow-lg shadow-sky-500/20"
              >

                Explore Platform

              </Link>

            </div>

          </div>

        </div>

      </motion.div>

    </>

  )}

</AnimatePresence>

    </header>
  );

}

function DesktopLink({
  href,
  label,
  active,
}) {

  return (
    <Link
      href={href}
      className={`relative px-5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
        active
          ? "text-white"
          : "text-slate-400 hover:text-white"
      }`}
    >

      {active && (

        <motion.div
          layoutId="desktop-pill"
          className="absolute inset-0 rounded-2xl bg-white/10 border border-white/10"
          transition={{
            type: "spring",
            bounce: 0.2,
            duration: 0.5,
          }}
        />

      )}

      <span className="relative z-10">

        {label}

      </span>

    </Link>
  );

}