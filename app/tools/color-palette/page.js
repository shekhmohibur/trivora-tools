"use client";

import {
  useState,
  useRef,
  useEffect,
} from "react";

import html2canvas from "html2canvas";

import {
  Palette,
  Copy,
  RefreshCw,
  Download,
  Lock,
  Unlock,
} from "lucide-react";

export default function ColorPalettePage() {

  const paletteRef = useRef(null);

  const randomColor = () => {

    const letters =
      "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {

      color +=
        letters[
          Math.floor(
            Math.random() * 16
          )
        ];

    }

    return color;

  };

  const initialPalette = () => [

    {
      color: randomColor(),
      locked: false,
    },

    {
      color: randomColor(),
      locked: false,
    },

    {
      color: randomColor(),
      locked: false,
    },

    {
      color: randomColor(),
      locked: false,
    },

    {
      color: randomColor(),
      locked: false,
    },

  ];

  const [palette, setPalette] =
  useState([]);
useEffect(() => {

  setPalette(initialPalette());

}, []);
  const generatePalette = () => {

    setPalette((prev) =>
      prev.map((item) => {

        if (item.locked)
          return item;

        return {
          ...item,
          color: randomColor(),
        };

      })
    );

  };

  const toggleLock = (index) => {

    setPalette((prev) =>
      prev.map((item, i) => {

        if (i === index) {

          return {
            ...item,
            locked: !item.locked,
          };

        }

        return item;

      })
    );

  };

const copyColor = async (color) => {

  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        color
      );

      alert(`${color} copied`);

    } else {

      fallbackCopy(color);

    }

  } catch {

    fallbackCopy(color);

  }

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

const copyPalette = async () => {

  const allColors =
    palette
      .map((p) => p.color)
      .join(", ");

  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        allColors
      );

      alert("Palette copied");

    } else {

      fallbackCopy(allColors);

    }

  } catch {

    fallbackCopy(allColors);

  }

};

  const downloadPalette = async () => {

    if (!paletteRef.current) return;

    const canvas =
  await html2canvas(
    paletteRef.current,
    {
      backgroundColor: "#020617",
    }
  );

    const link =
      document.createElement("a");

    link.download =
      "trivora-palette.png";

    link.href =
      canvas.toDataURL();

    link.click();

  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />

      </div>

      <section className="max-w-7xl mx-auto px-6 pt-8 pb-24">

        {/* Hero */}
        <div className="text-center mb-14">

          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">

            Design Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Color Palette Generator

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Generate beautiful modern palettes for your next project.

          </p>

        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">

          <button
            onClick={generatePalette}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-7 py-4 rounded-2xl hover:scale-[1.03] transition-all duration-300"
          >

            <RefreshCw size={18} />
            Generate

          </button>

          <button
            onClick={copyPalette}
            className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl"
          >

            <Copy size={18} />
            Copy Palette

          </button>

          <button
            onClick={downloadPalette}
            className="inline-flex items-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 transition px-7 py-4 rounded-2xl"
          >

            <Download size={18} />
            Download

          </button>

        </div>
<div
  style={{
    position: "fixed",
    left: "-99999px",
    top: 0,
  }}
>

<div
  style={{
    position: "fixed",
    left: "-99999px",
    top: 0,
  }}
>

  <div
    ref={paletteRef}
    style={{
      background: "#020617",
      padding: "50px",
      borderRadius: "32px",
      width: "1200px",
      fontFamily: "sans-serif",
      color: "white",
    }}
  >

    {/* Header */}
    <div
      style={{
        marginBottom: "40px",
      }}
    >

      <h1
        style={{
          fontSize: "42px",
          fontWeight: "900",
          marginBottom: "10px",
        }}
      >

        Trivora Palette

      </h1>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "20px",
        }}
      >

        Generated with Trivora Color Palette Generator

      </p>

    </div>

    {/* Palette */}
    <div
      style={{
        display: "flex",
        gap: "20px",
      }}
    >

      {palette.map((item, index) => (

        <div
          key={index}
          style={{
            flex: 1,
            borderRadius: "28px",
            overflow: "hidden",
            background: "#0f172a",
            border: "1px solid #1e293b",
          }}
        >

          <div
            style={{
              height: "320px",
              background: item.color,
            }}
          />

          <div
            style={{
              padding: "24px",
            }}
          >

            <p
              style={{
                color: "#94a3b8",
                fontSize: "14px",
                marginBottom: "10px",
              }}
            >

              HEX

            </p>

            <h2
              style={{
                fontSize: "28px",
                fontWeight: "800",
              }}
            >

              {item.color}

            </h2>

          </div>

        </div>

      ))}

    </div>

    {/* Footer */}
    <div
      style={{
        marginTop: "40px",
        paddingTop: "30px",
        borderTop: "1px solid #1e293b",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >

      <p
        style={{
          color: "#64748b",
          fontSize: "16px",
        }}
      >

        https://trivora.top

      </p>

      <p
        style={{
          color: "#64748b",
          fontSize: "16px",
        }}
      >

        Powered by Trivora

      </p>

    </div>

  </div>

</div>

</div>
        {/* Palette */}
        <div
          className="grid md:grid-cols-5 gap-6"
        >

          {palette.length > 0 &&
  palette.map((item, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900 from-slate-900 to-slate-950 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
            >

              {/* Color */}
              <div
                style={{
                  background: item.color,
                }}
                className="h-80 relative"
              >

                <button
                  onClick={() =>
                    toggleLock(index)
                  }
                  className="absolute top-4 right-4 w-11 h-11 rounded-2xl bg-black/30 backdrop-blur border border-white/10 flex items-center justify-center hover:scale-105 transition"
                >

                  {item.locked ? (
                    <Lock size={18} />
                  ) : (
                    <Unlock size={18} />
                  )}

                </button>

              </div>

              {/* Footer */}
              <div className="p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-slate-400 text-sm mb-2">

                      HEX

                    </p>

                    <h2 className="text-2xl font-bold">

                      {item.color}

                    </h2>

                  </div>

                  <button
                    onClick={() =>
                      copyColor(item.color)
                    }
                    className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition"
                  >

                    <Copy size={18} />

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* SEO */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About Color Palette Generator

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Generate stunning color palettes instantly for websites, apps, branding and UI design projects.

          </p>

          <p>

            Lock colors, copy HEX values and download your palette as an image.

          </p>

          <p>

            Trivora Color Palette Generator helps designers and developers build visually appealing interfaces faster.

          </p>

        </div>

      </section>

    </main>
  );

}