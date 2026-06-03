"use client";

import { useState } from "react";

import dynamic from "next/dynamic";

import ReactMarkdown from "react-markdown";

import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";

import {
  Download,
  Copy,
} from "lucide-react";

const MDEditor = dynamic(
  () => import("@uiw/react-md-editor"),
  { ssr: false }
);

export default function MarkdownEditor() {

  const [markdown, setMarkdown] =
    useState(`# Welcome to Trivora

## Modern Markdown Editor

- Live Preview
- Syntax Highlighting
- Download Support

\`\`\`js
console.log("Trivora");
\`\`\`
`);

  const fallbackCopy = (text) => {

    const textArea =
      document.createElement("textarea");

    textArea.value = text;

    document.body.appendChild(
      textArea
    );

    textArea.select();

    document.execCommand("copy");

    document.body.removeChild(
      textArea
    );

  };

  const copyMarkdown = async () => {

    try {

      if (
        navigator.clipboard &&
        window.isSecureContext
      ) {

        await navigator.clipboard.writeText(
          markdown
        );

      } else {

        fallbackCopy(markdown);

      }

      alert("Copied!");

    } catch {

      fallbackCopy(markdown);

    }

  };

  const downloadMarkdown = () => {

    const blob = new Blob(
      [markdown],
      {
        type: "text/markdown",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      "trivora-markdown.md";

    a.click();

    URL.revokeObjectURL(url);

  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-7xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            Writing Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Markdown Editor

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Write, preview and export markdown beautifully.

          </p>

        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">

          <button
            onClick={copyMarkdown}
            className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl"
          >

            <Copy size={18} />
            Copy Markdown

          </button>

          <button
            onClick={downloadMarkdown}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-7 py-4 rounded-2xl hover:scale-[1.03] transition-all duration-300"
          >

            <Download size={18} />
            Download .md

          </button>

        </div>

        {/* Editor */}
        <div
          data-color-mode="dark"
          className="rounded-[36px] overflow-hidden border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        >

          <MDEditor
            value={markdown}
            onChange={setMarkdown}
            height={700}
          />

        </div>

      </section>

      {/* SEO */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About Markdown Editor

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Trivora Markdown Editor helps developers and writers create markdown documents with live preview and syntax highlighting.

          </p>

          <p>

            Export markdown files and improve your documentation workflow.

          </p>

          <p>

            Perfect for README files, blogs and technical documentation.

          </p>

        </div>

      </section>

    </main>
  );

}