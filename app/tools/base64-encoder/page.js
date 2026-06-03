"use client";

import { useState } from "react";

import {
  Binary,
  Copy,
  RefreshCw,
} from "lucide-react";

export default function Base64Encoder() {

  const [text, setText] = useState("");

  const [output, setOutput] = useState("");

  const encodeText = () => {

    try {

      const encoded =
        btoa(text);

      setOutput(encoded);

    } catch {

      setOutput("Encoding failed");

    }

  };

  const decodeText = () => {

    try {

      const decoded =
        atob(text);

      setOutput(decoded);

    } catch {

      setOutput("Invalid Base64");

    }

  };

  const copyOutput = async () => {

    if (!output) return;

    try {

      if (navigator.clipboard) {

        await navigator.clipboard.writeText(output);

      } else {

        const textArea =
          document.createElement("textarea");

        textArea.value = output;

        document.body.appendChild(textArea);

        textArea.select();

        document.execCommand("copy");

        document.body.removeChild(textArea);

      }

      alert("Copied!");

    } catch {

      alert("Copy failed");

    }

  };

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">

      {/* Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-3xl -z-10" />

      <section className="max-w-6xl mx-auto px-6 ">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-sky-400 text-sm mb-6">

            <Binary size={16} />
            Developer Tool

          </div>

          <h1 className="text-6xl font-black mb-6">

            Base64 Encoder

          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto">

            Encode and decode Base64 text instantly.

          </p>

        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Input */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8">

            <h2 className="text-2xl font-semibold mb-5">

              Input Text

            </h2>

            <textarea
              value={text}
              onChange={(e) =>
                setText(e.target.value)
              }
              placeholder="Enter text or Base64..."
              className="w-full h-[350px] bg-slate-950 border border-slate-700 rounded-3xl p-5 outline-none resize-none"
            />

            <div className="flex flex-wrap gap-4 mt-6">

              <button
                onClick={encodeText}
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 transition text-black font-semibold px-6 py-3 rounded-2xl"
              >

                <RefreshCw size={18} />
                Encode

              </button>

              <button
                onClick={decodeText}
                className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 transition px-6 py-3 rounded-2xl"
              >

                Decode

              </button>

            </div>

          </div>

          {/* Output */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-semibold">

                Output

              </h2>

              <button
                onClick={copyOutput}
                className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 transition px-4 py-2 rounded-xl"
              >

                <Copy size={16} />
                Copy

              </button>

            </div>

            <textarea
              value={output}
              readOnly
              className="w-full h-[350px] bg-slate-950 border border-slate-700 rounded-3xl p-5 outline-none resize-none text-slate-300"
            />

          </div>

        </div>

      </section>
{/* seo */}
<section className="max-w-4xl mx-auto px-6 pb-24">

  <h2 className="text-4xl font-bold mb-8">

    About Base64 Encoder

  </h2>

  <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

    <p>

      Trivora Base64 Encoder allows you to encode and decode Base64 text instantly.

    </p>

    <p>

      Base64 encoding is commonly used in web development, APIs, email systems and data transmission.

    </p>

    <p>

      Use this tool to convert plain text into Base64 format or decode Base64 strings back into readable text.

    </p>

    <p>

      Everything runs securely in your browser without storing your data on servers.

    </p>

  </div>

</section>
      {/* Similar Tools */}
      <section className="max-w-7xl mx-auto px-6 pb-32">

        <h2 className="text-4xl font-bold mb-10">

          Similar Tools

        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "JSON Formatter",
              href: "/tools/json-formatter",
            },

            {
              title: "Password Generator",
              href: "/tools/password-generator",
            },

            {
              title: "QR Generator",
              href: "/tools/qr-generator",
            },

          ].map((tool, index) => (

            <a
              key={index}
              href={tool.href}
              className="group bg-slate-900/70 border border-slate-800 hover:border-sky-500 transition rounded-3xl p-8"
            >

              <h3 className="text-2xl font-semibold mb-4 group-hover:text-sky-400 transition">

                {tool.title}

              </h3>

              <div className="text-sky-400">

                Open Tool →

              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );
}