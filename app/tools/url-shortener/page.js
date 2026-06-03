"use client";

import { useState } from "react";

import {
  Link2,
  Copy,
  Sparkles,
} from "lucide-react";

export default function URLShortener() {

  const [url, setUrl] =
    useState("");

  const [shortUrl, setShortUrl] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const shortenURL = async () => {

    if (!url) return;

    setLoading(true);

    try {

      const res =
        await fetch(
          "/api/shorten",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              url,
            }),

          }
        );

      const data =
        await res.json();

      setShortUrl(
        data.shortUrl
      );

    } catch {

      alert("Failed");

    }

    setLoading(false);

  };

const fallbackCopy = (text) => {

  const textArea =
    document.createElement("textarea");

  textArea.value = text;

  textArea.style.position =
    "fixed";

  textArea.style.left =
    "-999999px";

  document.body.appendChild(
    textArea
  );

  textArea.focus();

  textArea.select();

  try {

    document.execCommand("copy");

    alert("Copied!");

  } catch {

    alert("Copy failed");

  }

  document.body.removeChild(
    textArea
  );

};

const copyURL = async () => {

  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        shortUrl
      );

      alert("Copied!");

    } else {

      fallbackCopy(shortUrl);

    }

  } catch {

    fallbackCopy(shortUrl);

  }

};
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-5xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            URL Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            URL Shortener

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Shorten long URLs into beautiful shareable links.

          </p>

        </div>

        {/* Card */}
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

          <div className="flex flex-col md:flex-row gap-5 mb-8">

            <input
              type="text"
              value={url}
              onChange={(e) =>
                setUrl(
                  e.target.value
                )
              }
              placeholder="https://example.com"
              className="flex-1 bg-slate-950 border border-white/10 rounded-2xl px-5 py-5 outline-none"
            />

            <button
              onClick={shortenURL}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-8 py-5 rounded-2xl hover:scale-[1.03] transition-all duration-300"
            >

              <Sparkles size={18} />

              {loading
                ? "Creating..."
                : "Shorten"}

            </button>

          </div>

          {/* Result */}
          {shortUrl && (

            <div className="rounded-3xl border border-white/10 bg-slate-950 p-6 flex flex-col md:flex-row gap-5 items-center justify-between">

              <div className="flex items-center gap-3 text-sky-400 break-all">

                <Link2 size={20} />

                {shortUrl}

              </div>

              <button
                onClick={copyURL}
                className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 transition px-5 py-3 rounded-2xl"
              >

                <Copy size={16} />

                Copy

              </button>

            </div>

          )}

        </div>

      </section>

      {/* SEO */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About URL Shortener

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Create short, clean and shareable URLs instantly with Trivora URL Shortener.

          </p>

          <p>

            Perfect for social media, marketing campaigns and professional sharing.

          </p>

          <p>

            Generate beautiful links that are easy to remember and distribute.

          </p>

        </div>

      </section>

    </main>
  );

}