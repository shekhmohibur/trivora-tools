"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Copy,
  RefreshCw,
} from "lucide-react";

export default function PasswordGenerator() {

  const [password, setPassword] = useState("");

  const [length, setLength] = useState(16);

  const generatePassword = () => {

    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

    let result = "";

    for (let i = 0; i < length; i++) {

      result +=
        chars[
          Math.floor(Math.random() * chars.length)
        ];

    }

    setPassword(result);

  };

const copyPassword = async () => {

  if (!password) return;

  try {

    if (navigator.clipboard) {

      await navigator.clipboard.writeText(password);

    } else {

      const textArea =
        document.createElement("textarea");

      textArea.value = password;

      document.body.appendChild(textArea);

      textArea.select();

      document.execCommand("copy");

      document.body.removeChild(textArea);

    }

    alert("Password copied!");

  } catch (err) {

    alert("Copy failed");

  }

};

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">

      <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-3xl -z-10" />

      <section className="max-w-5xl mx-auto px-6 ">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-sky-400 text-sm mb-6">

            <ShieldCheck size={16} />
            Security Tool

          </div>

          <h1 className="text-6xl font-black mb-6">

            Password Generator

          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto">

            Generate strong secure passwords instantly.

          </p>

        </div>

        {/* Card */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-10">

          {/* Password */}
          <div className="bg-slate-950 border border-slate-700 rounded-3xl p-6 text-center mb-8">

            <p className="text-slate-400 text-sm mb-3">

              Generated Password

            </p>

            <h2 className="text-3xl font-bold break-all">

              {password || "Click Generate"}

            </h2>

          </div>

          {/* Length */}
          <div className="mb-8">

            <div className="flex justify-between mb-3">

              <span>Password Length</span>

              <span>{length}</span>

            </div>

            <input
              type="range"
              min="6"
              max="64"
              value={length}
              onChange={(e) =>
                setLength(e.target.value)
              }
              className="w-full"
            />

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">

            <button
              onClick={generatePassword}
              className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 transition text-black font-semibold px-6 py-3 rounded-2xl"
            >

              <RefreshCw size={18} />
              Generate

            </button>

            <button
              onClick={copyPassword}
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 transition px-6 py-3 rounded-2xl"
            >

              <Copy size={18} />
              Copy

            </button>

          </div>

        </div>

      </section>
      {/* seo */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

  <h2 className="text-4xl font-bold mb-8">

    About Password Generator

  </h2>

  <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

    <p>

      Trivora Password Generator helps you create strong secure passwords instantly.

    </p>

    <p>

      Generate random passwords with customizable length for improved online security.

    </p>

    <p>

      Strong passwords help protect your accounts, emails, banking services and personal data from unauthorized access.

    </p>

    <p>

      Our password generator works entirely in your browser without storing any generated passwords.

    </p>

  </div>

</section>
      {/* similar tools */}
      <section className="max-w-7xl mx-auto px-6 pb-32">

  <div className="flex items-center justify-between mb-10">

    <div>

      <h2 className="text-4xl font-bold mb-3">

        Similar Tools

      </h2>

      <p className="text-slate-400 text-lg">

        Explore more useful tools from Trivora.

      </p>

    </div>

  </div>

  <div className="grid md:grid-cols-3 gap-6">

    {[
      {
        title: "QR Generator",
        href: "/tools/qr-generator",
        description:
          "Generate stylish QR codes instantly.",
      },

      {
        title: "JSON Formatter",
        href: "/tools/json-formatter",
        description:
          "Beautify and validate JSON data.",
      },

      {
        title: "Base64 Encoder",
        href: "/tools/base64-encoder",
        description:
          "Encode and decode Base64 text easily.",
      },

    ].map((tool, index) => (

      <a
        key={index}
        href={tool.href}
        className="group bg-slate-900/70 border border-slate-800 hover:border-sky-500 transition rounded-3xl p-8 hover:-translate-y-1"
      >

        <h3 className="text-2xl font-semibold mb-4 group-hover:text-sky-400 transition">

          {tool.title}

        </h3>

        <p className="text-slate-400 leading-relaxed">

          {tool.description}

        </p>

        <div className="mt-6 text-sky-400 font-medium">

          Open Tool →

        </div>

      </a>

    ))}

  </div>

</section>

    </main>
  );
}