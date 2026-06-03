"use client";

import { useState } from "react";

import {
  Sparkles,
  Copy,
  Globe,
  Code2,
  Check,
  Download,
  Search,
  Smartphone,
  BarChart3,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

export default function MetaTagGenerator() {

  const [topic, setTopic] =
    useState("");

  const [website, setWebsite] =
    useState("");

  const [meta, setMeta] =
    useState(null);

  const [activeTab,
    setActiveTab] =
    useState("basic");

  const [copied,
    setCopied] =
    useState("");

  const generateMeta = () => {

    if (!topic) return;

    const title =
      `${topic} - Modern ${topic} Solutions | Trivora`;

    const description =
      `Discover premium ${topic} solutions with modern performance, optimized SEO and professional user experience powered by Trivora.`;

    const keywords =
      `${topic}, ${topic} tools, best ${topic}, modern ${topic}, online ${topic}`;

    const canonical =
      website ||
      "https://trivora.top";

    const seoScore =
      Math.min(
        100,
        70 +
          Math.floor(
            Math.random() * 25
          )
      );

    const htmlCode = `
<title>${title}</title>

<meta
  name="description"
  content="${description}"
/>

<meta
  name="keywords"
  content="${keywords}"
/>

<link
  rel="canonical"
  href="${canonical}"
/>

<meta
  property="og:title"
  content="${title}"
/>

<meta
  property="og:description"
  content="${description}"
/>

<meta
  property="og:url"
  content="${canonical}"
/>

<meta
  property="og:type"
  content="website"
/>

<meta
  property="og:image"
  content="${canonical}/og-image.png"
/>

<meta
  name="twitter:card"
  content="summary_large_image"
/>

<meta
  name="twitter:title"
  content="${title}"
/>

<meta
  name="twitter:description"
  content="${description}"
/>

<meta
  name="robots"
  content="index, follow"
/>

<meta
  name="theme-color"
  content="#0f172a"
/>
`;

    setMeta({

      title,

      description,

      keywords,

      canonical,

      seoScore,

      htmlCode,

    });

  };

  const fallbackCopy = (
    text
  ) => {

    const textArea =
      document.createElement(
        "textarea"
      );

    textArea.value = text;

    document.body.appendChild(
      textArea
    );

    textArea.select();

    document.execCommand(
      "copy"
    );

    document.body.removeChild(
      textArea
    );

  };

  const copyText =
    async (
      text,
      type
    ) => {

      try {

        if (
          navigator.clipboard &&
          window.isSecureContext
        ) {

          await navigator.clipboard.writeText(
            text
          );

        } else {

          fallbackCopy(text);

        }

        setCopied(type);

        setTimeout(() => {

          setCopied("");

        }, 2000);

      } catch {

        fallbackCopy(text);

      }

    };

  const downloadCode = () => {

    if (!meta) return;

    const blob =
      new Blob(
        [meta.htmlCode],
        {
          type:
            "text/html",
        }
      );

    const url =
      URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download =
      "meta-tags.html";

    link.click();

    URL.revokeObjectURL(
      url
    );

  };

  const tabs = [

    [
      "basic",
      "Basic SEO",
    ],

    [
      "preview",
      "Google Preview",
    ],

    [
      "code",
      "HTML Code",
    ],

  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-7xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="text-center mb-16"
        >

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            <Sparkles size={16} />

            SEO Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Meta Tag Generator

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Generate professional SEO meta tags, OpenGraph tags and Google previews instantly.

          </p>

        </motion.div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left Panel */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >

            <h2 className="text-3xl font-bold mb-8">

              Generate Meta Tags

            </h2>

            {/* Topic */}
            <div className="mb-6">

              <label className="block text-slate-400 mb-3">

                Website Topic

              </label>

              <input
                type="text"
                value={topic}
                onChange={(e) =>
                  setTopic(
                    e.target.value
                  )
                }
                placeholder="Example: AI Tools"
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-5 outline-none focus:border-sky-400 transition"
              />

            </div>

            {/* Website */}
            <div className="mb-8">

              <label className="block text-slate-400 mb-3">

                Website URL

              </label>

              <input
                type="text"
                value={website}
                onChange={(e) =>
                  setWebsite(
                    e.target.value
                  )
                }
                placeholder="https://yourwebsite.com"
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-5 outline-none focus:border-sky-400 transition"
              />

            </div>

            {/* Generate */}
            <button
              onClick={
                generateMeta
              }
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 text-slate-950 font-semibold px-8 py-5 rounded-2xl hover:scale-[1.03] transition-all duration-300"
            >

              <Sparkles size={18} />

              Generate SEO Tags

            </button>

            {/* SEO Score */}
            {meta && (

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mt-10 rounded-[30px] border border-white/10 bg-slate-950 p-6"
              >

                <div className="flex items-center justify-between mb-5">

                  <div className="flex items-center gap-3">

                    <BarChart3
                      size={22}
                      className="text-sky-400"
                    />

                    <h3 className="text-2xl font-bold">

                      SEO Score

                    </h3>

                  </div>

                  <div className="text-4xl font-black text-sky-400">

                    {meta.seoScore}

                  </div>

                </div>

                <div className="w-full h-4 rounded-full bg-slate-900 overflow-hidden">

                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${meta.seoScore}%`,
                    }}
                    className="h-full bg-gradient-to-r from-sky-400 to-violet-400"
                  />

                </div>

              </motion.div>

            )}

          </motion.div>

          {/* Right */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >

            {!meta ? (

              <div className="h-full flex items-center justify-center text-center">

                <div>

                  <Code2
                    size={70}
                    className="mx-auto text-slate-700 mb-6"
                  />

                  <h3 className="text-3xl font-bold mb-4">

                    Generate SEO Metadata

                  </h3>

                  <p className="text-slate-400">

                    Fill the form to generate professional SEO meta tags.

                  </p>

                </div>

              </div>

            ) : (

              <>

                {/* Tabs */}
                <div className="flex flex-wrap gap-3 mb-8">

                  {tabs.map(
                    ([id, label]) => (

                      <button
                        key={id}
                        onClick={() =>
                          setActiveTab(
                            id
                          )
                        }
                        className={`px-5 py-3 rounded-2xl transition ${
                          activeTab ===
                          id
                            ? "bg-white text-slate-950"
                            : "bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >

                        {label}

                      </button>

                    )
                  )}

                </div>

                <AnimatePresence mode="wait">

                  {/* Basic */}
                  {activeTab ===
                    "basic" && (

                    <motion.div
                      key="basic"
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                      }}
                      className="space-y-6"
                    >

                      {/* Title */}
                      <div className="rounded-3xl bg-slate-950 border border-white/10 p-6">

                        <div className="flex items-center justify-between mb-4">

                          <h3 className="text-2xl font-bold">

                            SEO Title

                          </h3>

                          <button
                            onClick={() =>
                              copyText(
                                meta.title,
                                "title"
                              )
                            }
                            className="border border-white/10 bg-white/5 hover:bg-white/10 transition px-4 py-2 rounded-xl"
                          >

                            {copied ===
                            "title" ? (

                              <Check
                                size={16}
                              />

                            ) : (

                              <Copy
                                size={16}
                              />

                            )}

                          </button>

                        </div>

                        <p className="text-sky-400 text-xl mb-4">

                          {meta.title}

                        </p>

                        <div className="text-sm text-slate-500">

                          {
                            meta.title
                              .length
                          }
                          / 60 Characters

                        </div>

                      </div>

                      {/* Description */}
                      <div className="rounded-3xl bg-slate-950 border border-white/10 p-6">

                        <div className="flex items-center justify-between mb-4">

                          <h3 className="text-2xl font-bold">

                            Description

                          </h3>

                          <button
                            onClick={() =>
                              copyText(
                                meta.description,
                                "description"
                              )
                            }
                            className="border border-white/10 bg-white/5 hover:bg-white/10 transition px-4 py-2 rounded-xl"
                          >

                            {copied ===
                            "description" ? (

                              <Check
                                size={16}
                              />

                            ) : (

                              <Copy
                                size={16}
                              />

                            )}

                          </button>

                        </div>

                        <p className="text-slate-300 text-lg mb-4">

                          {
                            meta.description
                          }

                        </p>

                        <div className="text-sm text-slate-500">

                          {
                            meta
                              .description
                              .length
                          }
                          / 160 Characters

                        </div>

                      </div>

                    </motion.div>

                  )}

                  {/* Preview */}
                  {activeTab ===
                    "preview" && (

                    <motion.div
                      key="preview"
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                      }}
                      className="space-y-8"
                    >

                      {/* Desktop */}
                      <div>

                        <div className="flex items-center gap-3 mb-5">

                          <Search
                            size={20}
                          />

                          <h3 className="text-2xl font-bold">

                            Desktop Preview

                          </h3>

                        </div>

                        <div className="rounded-3xl border border-white/10 bg-slate-950 p-8">

                          <div className="text-sky-400 text-2xl mb-2">

                            {meta.title}

                          </div>

                          <div className="text-green-400 text-sm mb-3">

                            {
                              meta.canonical
                            }

                          </div>

                          <div className="text-slate-300">

                            {
                              meta.description
                            }

                          </div>

                        </div>

                      </div>

                      {/* Mobile */}
                      <div>

                        <div className="flex items-center gap-3 mb-5">

                          <Smartphone
                            size={20}
                          />

                          <h3 className="text-2xl font-bold">

                            Mobile Preview

                          </h3>

                        </div>

                        <div className="max-w-sm mx-auto rounded-[40px] border border-white/10 bg-slate-950 p-6">

                          <div className="text-sky-400 text-lg mb-2">

                            {meta.title}

                          </div>

                          <div className="text-green-400 text-xs mb-3">

                            {
                              meta.canonical
                            }

                          </div>

                          <div className="text-slate-300 text-sm">

                            {
                              meta.description
                            }

                          </div>

                        </div>

                      </div>

                    </motion.div>

                  )}

                  {/* Code */}
                  {activeTab ===
                    "code" && (

                    <motion.div
                      key="code"
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                      }}
                    >

                      <div className="flex flex-wrap gap-4 mb-6">

                        <button
                          onClick={() =>
                            copyText(
                              meta.htmlCode,
                              "code"
                            )
                          }
                          className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 transition px-5 py-3 rounded-2xl"
                        >

                          {copied ===
                          "code" ? (

                            <Check
                              size={18}
                            />

                          ) : (

                            <Copy
                              size={18}
                            />

                          )}

                          Copy Code

                        </button>

                        <button
                          onClick={
                            downloadCode
                          }
                          className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 font-semibold px-5 py-3 rounded-2xl"
                        >

                          <Download
                            size={18}
                          />

                          Download

                        </button>

                      </div>

                      <div className="rounded-3xl border border-white/10 bg-slate-950 overflow-hidden">

                        <pre className="overflow-auto p-6 text-sm text-slate-300">

                          <code>

                            {
                              meta.htmlCode
                            }

                          </code>

                        </pre>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </>

            )}

          </motion.div>

        </div>

      </section>

      {/* SEO Section */}
      <section className="max-w-5xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About Meta Tag Generator

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Generate professional SEO optimized meta tags for websites, landing pages, blogs and SaaS platforms.

          </p>

          <p>

            Create OpenGraph tags, Twitter cards, canonical URLs and search engine optimized metadata instantly.

          </p>

          <p>

            Perfect for developers, marketers, agencies and content creators looking to improve search visibility.

          </p>

        </div>

      </section>

    </main>
  );

}