"use client";
import { useState } from "react";
import {
  Braces,
  Copy,
  CheckCircle,
  Download,
} from "lucide-react";

export default function JSONFormatter() {

  const [input, setInput] = useState("");

  const [output, setOutput] = useState("");

  const [valid, setValid] = useState(null);

  const formatJSON = () => {

    try {

      const parsed = JSON.parse(input);

      const formatted =
        JSON.stringify(parsed, null, 2);

      setOutput(formatted);

      setValid(true);

    } catch (err) {

      setOutput("Invalid JSON");

      setValid(false);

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
const downloadJSON = () => {

  if (!output || output === "Invalid JSON")
    return;

  const blob = new Blob(
    [output],
    { type: "application/json" }
  );

  const url =
    URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download = "formatted.json";

  a.click();

  URL.revokeObjectURL(url);

};
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">

      {/* Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-sky-500/10 blur-3xl -z-10" />

      <section className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-sky-400 text-sm mb-6">

            <Braces size={16} />
            Developer Tool

          </div>

          <h1 className="text-6xl font-black mb-6">

            JSON Formatter

          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto">

            Beautify, validate and format JSON instantly.

          </p>

        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Input */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-semibold">

                Input JSON

              </h2>

              {valid !== null && (

                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm ${
                    valid
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >

                  <CheckCircle size={16} />

                  {valid
                    ? "Valid JSON"
                    : "Invalid JSON"}

                </div>

              )}

            </div>

            <textarea
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              placeholder='{"name":"Trivora"}'
              className="w-full h-[400px] bg-slate-950 border border-slate-700 rounded-3xl p-5 outline-none resize-none font-mono"
            />

            <button
              onClick={formatJSON}
              className="mt-6 bg-sky-500 hover:bg-sky-400 transition text-black font-semibold px-6 py-3 rounded-2xl"
            >

              Format JSON

            </button>

          </div>

          {/* Output */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[32px] p-8">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-semibold">

                Formatted Output

              </h2>

              <div className="flex gap-3">

  <button
    onClick={copyOutput}
    className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 transition px-4 py-2 rounded-xl"
  >

    <Copy size={16} />
    Copy

  </button>

  <button
    onClick={downloadJSON}
    className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 transition text-black px-4 py-2 rounded-xl"
  >

    <Download size={16} />
    Download

  </button>

</div>

            </div>

            <pre className="w-full h-[400px] overflow-auto bg-slate-950 border border-slate-700 rounded-3xl p-5 text-slate-300 text-sm">

              {output || "Formatted JSON appears here..."}

            </pre>

          </div>

        </div>

      </section>

{/* seo  */}
<section className="max-w-4xl mx-auto px-6 pb-24">

  <h2 className="text-4xl font-bold mb-8">

    About JSON Formatter

  </h2>

  <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

    <p>

      Trivora JSON Formatter helps developers format, validate and beautify JSON instantly.

    </p>

    <p>

      Paste raw JSON data into the formatter to automatically organize and validate the structure for improved readability.

    </p>

    <p>

      This tool is useful for developers working with APIs, databases, configuration files and web applications.

    </p>

    <p>

      Our online JSON formatter is fast, responsive and works directly in your browser without uploading your data.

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
              title: "QR Generator",
              href: "/tools/qr-generator",
            },

            {
              title: "Password Generator",
              href: "/tools/password-generator",
            },

            {
              title: "Base64 Encoder",
              href: "/tools/base64-encoder",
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