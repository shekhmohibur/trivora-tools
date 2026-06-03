"use client";

import { useEffect, useRef, useState } from "react";

import html2canvas from "html2canvas";

import QRCodeStyling from "qr-code-styling";

import {
  Download,
  Upload,
  RefreshCw,
  Trash2,
} from "lucide-react";

export default function QRGenerator() {
  const qrRef = useRef(null);

  const exportQrRef =
    useRef(null);

  const exportCardRef =
    useRef(null);

  const qrCode = useRef(null);

  const exportQrCode =
    useRef(null);

  const [mounted, setMounted] =
    useState(false);

  const [text, setText] =
    useState("https://trivora.top");

  const [size, setSize] =
  useState(
    typeof window !==
      "undefined" &&
      window.innerWidth < 640
      ? 240
      : 320
  );

  const [color, setColor] =
    useState("#000000");

  const [bgColor, setBgColor] =
    useState("#ffffff");

  const [dotStyle, setDotStyle] =
    useState("rounded");

  const [logo, setLogo] =
    useState(null);

  /* ----------------------------------
     MOUNT
  ---------------------------------- */

  useEffect(() => {
    setMounted(true);
  }, []);

  /* ----------------------------------
     CREATE QR
  ---------------------------------- */

  useEffect(() => {
    if (!mounted) return;

    qrCode.current =
      new QRCodeStyling({
        width: size,

        height: size,

        type: "canvas",

        data: text,

        image: logo || undefined,

        qrOptions: {
          errorCorrectionLevel:
            "H",
        },

        dotsOptions: {
          color,

          type: dotStyle,
        },

        backgroundOptions: {
          color: bgColor,
        },

        cornersSquareOptions: {
          color,

          type: "extra-rounded",
        },

        cornersDotOptions: {
          color,
        },

        imageOptions: {
          crossOrigin:
            "anonymous",

          margin: 6,

          imageSize: 0.3,
        },
      });

    exportQrCode.current =
      new QRCodeStyling({
        width: 500,

        height: 500,

        type: "canvas",

        data: text,

        image: logo || undefined,

        qrOptions: {
          errorCorrectionLevel:
            "H",
        },

        dotsOptions: {
          color,

          type: dotStyle,
        },

        backgroundOptions: {
          color: "#ffffff",
        },

        cornersSquareOptions: {
          color,

          type: "extra-rounded",
        },

        cornersDotOptions: {
          color,
        },

        imageOptions: {
          crossOrigin:
            "anonymous",

          margin: 8,

          imageSize: 0.3,
        },
      });

    /* PREVIEW QR */
    if (
      qrRef.current &&
      qrCode.current
    ) {
      qrRef.current.innerHTML =
        "";

      qrCode.current.append(
        qrRef.current
      );
    }

    /* EXPORT QR */
    if (
      exportQrRef.current &&
      exportQrCode.current
    ) {
      exportQrRef.current.innerHTML =
        "";

      exportQrCode.current.append(
        exportQrRef.current
      );
    }
  }, [mounted]);

  /* ----------------------------------
     UPDATE QR
  ---------------------------------- */

  useEffect(() => {
    if (
      !qrCode.current ||
      !exportQrCode.current
    )
      return;

    const options = {
      data:
        text.trim() ||
        "https://trivora.top",

      image: logo || undefined,

      dotsOptions: {
        color,

        type: dotStyle,
      },

      cornersSquareOptions: {
        color,

        type: "extra-rounded",
      },

      cornersDotOptions: {
        color,
      },
    };

    qrCode.current.update({
      ...options,

      width: size,

      height: size,

      backgroundOptions: {
        color: bgColor,
      },
    });

    exportQrCode.current.update({
      ...options,

      width: 500,

      height: 500,

      backgroundOptions: {
        color: "#ffffff",
      },
    });
  }, [
    text,
    size,
    color,
    bgColor,
    dotStyle,
    logo,
  ]);

  /* ----------------------------------
     DOWNLOAD WITH BRANDING
  ---------------------------------- */

const downloadQR = async () => {
  try {
    const qrCanvas =
      exportQrRef.current?.querySelector(
        "canvas"
      );

    if (!qrCanvas) {
      alert("QR not ready");
      return;
    }

    /* CREATE FINAL CANVAS */
    const canvas =
      document.createElement(
        "canvas"
      );

    canvas.width = 1400;
    canvas.height = 1800;

    const ctx =
      canvas.getContext("2d");

    /* BACKGROUND */
    const gradient =
      ctx.createLinearGradient(
        0,
        0,
        1400,
        1800
      );

    gradient.addColorStop(
      0,
      "#020617"
    );

    gradient.addColorStop(
      1,
      "#0f172a"
    );

    ctx.fillStyle = gradient;

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    /* TITLE */
    ctx.fillStyle = "#ffffff";

    ctx.font =
      "bold 90px sans-serif";

    ctx.textAlign = "center";

    ctx.fillText(
      "Trivora QR",
      700,
      140
    );

    /* SUBTITLE */
    ctx.fillStyle = "#94a3b8";

    ctx.font =
      "40px sans-serif";

    ctx.fillText(
      "Premium branded QR code",
      700,
      210
    );

    /* QR CARD */
    ctx.fillStyle = "#ffffff";

    roundRect(
      ctx,
      260,
      320,
      880,
      880,
      50
    );

    ctx.fill();

    /* DRAW QR */
    ctx.drawImage(
      qrCanvas,
      320,
      380,
      760,
      760
    );

    /* URL */
    ctx.fillStyle = "#ffffff";

    ctx.font =
      "bold 46px sans-serif";

    ctx.fillText(
      text,
      700,
      1340
    );

    /* FOOTER LINE */
    ctx.strokeStyle =
      "#334155";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(80, 1500);

    ctx.lineTo(1320, 1500);

    ctx.stroke();

    /* FOOTER */
    ctx.fillStyle = "#94a3b8";

    ctx.font =
      "34px sans-serif";

    ctx.textAlign = "left";

    ctx.fillText(
      "https://trivora.top",
      80,
      1600
    );

    ctx.textAlign = "right";

    ctx.fillText(
      "Powered by Trivora",
      1320,
      1600
    );

    /* DOWNLOAD */
    const link =
      document.createElement(
        "a"
      );

    link.download =
      "trivora-qr.png";

    link.href =
      canvas.toDataURL(
        "image/png"
      );

    link.click();
  } catch (err) {
    console.error(err);
  }
};

/* ROUNDED RECT */
function roundRect(
  ctx,
  x,
  y,
  width,
  height,
  radius
) {
  ctx.beginPath();

  ctx.moveTo(x + radius, y);

  ctx.lineTo(
    x + width - radius,
    y
  );

  ctx.quadraticCurveTo(
    x + width,
    y,
    x + width,
    y + radius
  );

  ctx.lineTo(
    x + width,
    y + height - radius
  );

  ctx.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height
  );

  ctx.lineTo(
    x + radius,
    y + height
  );

  ctx.quadraticCurveTo(
    x,
    y + height,
    x,
    y + height - radius
  );

  ctx.lineTo(
    x,
    y + radius
  );

  ctx.quadraticCurveTo(
    x,
    y,
    x + radius,
    y
  );

  ctx.closePath();
}

  /* ----------------------------------
     LOGO UPLOAD
  ---------------------------------- */

  const uploadLogo = (e) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = () => {
      setLogo(reader.result);
    };

    reader.readAsDataURL(file);
  };

  /* ----------------------------------
     REMOVE LOGO
  ---------------------------------- */

  const removeLogo = () => {
    setLogo(null);
  };

  /* ----------------------------------
     RANDOMIZE
  ---------------------------------- */

  const randomize = () => {
    const colors = [
      "#000000",
      "#2563eb",
      "#7c3aed",
      "#dc2626",
      "#059669",
      "#ea580c",
    ];

    const styles = [
      "rounded",
      "dots",
      "classy",
      "square",
      "extra-rounded",
      "classy-rounded",
    ];

    setColor(
      colors[
        Math.floor(
          Math.random() *
            colors.length
        )
      ]
    );

    setDotStyle(
      styles[
        Math.floor(
          Math.random() *
            styles.length
        )
      ]
    );
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* BG */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />
      </div>

      <section className="max-w-7xl mx-auto px-6 pt-10 pb-24">
        {/* HERO */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">
            QR Tool
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">
            QR Generator Pro
          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">
            Create beautiful
            branded QR codes
            instantly.
          </p>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* LEFT */}
          <div className="rounded-[36px] border border-white/10 from-slate-900 to-slate-950 p-8" style={{
  background:
    "#0f172a"
}}>
            <h2 className="text-3xl font-bold mb-8">
              Customize QR
            </h2>

            {/* CONTENT */}
            <div className="mb-6">
              <label className="block text-slate-400 mb-3">
                QR Content
              </label>

              <input
                type="text"
                value={text}
                onChange={(e) =>
                  setText(
                    e.target.value
                  )
                }
                placeholder="Enter URL or text"
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />
            </div>

            {/* COLORS */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-slate-400 mb-3">
                  QR Color
                </label>

                <input
                  type="color"
                  value={color}
                  onChange={(e) =>
                    setColor(
                      e.target.value
                    )
                  }
                  className="w-full h-14 rounded-2xl"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-3">
                  Background
                </label>

                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) =>
                    setBgColor(
                      e.target.value
                    )
                  }
                  className="w-full h-14 rounded-2xl"
                />
              </div>
            </div>

            {/* STYLE */}
            <div className="mb-6">
              <label className="block text-slate-400 mb-3">
                Dot Style
              </label>

              <select
                value={dotStyle}
                onChange={(e) =>
                  setDotStyle(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4"
              >
                <option value="rounded">
                  Rounded
                </option>

                <option value="dots">
                  Dots
                </option>

                <option value="classy">
                  Classy
                </option>

                <option value="square">
                  Square
                </option>

                <option value="extra-rounded">
                  Extra Rounded
                </option>

                <option value="classy-rounded">
                  Classy Rounded
                </option>
              </select>
            </div>

            {/* SIZE */}
            <div className="mb-8">
              <label className="block text-slate-400 mb-3">
                Size: {size}px
              </label>

              <input
                type="range"
                min="180"
max={
  typeof window !==
    "undefined" &&
  window.innerWidth < 640
    ? 320
    : 500
}
                value={size}
                onChange={(e) =>
                  setSize(
                    Number(
                      e.target.value
                    )
                  )
                }
                className="w-full"
              />
            </div>

            {/* LOGO */}
            <label className="border border-dashed border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-sky-400 transition mb-6">
              <Upload
                size={42}
                className="text-sky-400 mb-4"
              />

              <h3 className="text-2xl font-bold mb-3">
                Upload Logo
              </h3>

              <p className="text-slate-400">
                Add branding inside
                QR.
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={
                  uploadLogo
                }
                className="hidden"
              />
            </label>

            {/* LOGO PREVIEW */}
            {logo && (
              <div className="mb-8 bg-slate-900 border border-white/10 rounded-3xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">
                    Uploaded Logo
                  </h4>

                  <button
                    onClick={
                      removeLogo
                    }
                    className="p-2 rounded-xl bg-red-500/10"
                  >
                    <Trash2
                      size={18}
                      className="text-red-400"
                    />
                  </button>
                </div>

                <img
                  src={logo}
                  alt="Logo"
                  className="w-24 h-24 object-contain rounded-2xl bg-white p-2"
                />
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={
                  downloadQR
                }
                className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-7 py-4 rounded-2xl"
              >
                <Download
                  size={18}
                />

                Download QR
              </button>

              <button
                onClick={
                  randomize
                }
                className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-7 py-4 rounded-2xl"
              >
                <RefreshCw
                  size={18}
                />

                Randomize
              </button>
            </div>
          </div>

          {/* PREVIEW */}
<div
  className="rounded-[36px] border border-white/10 p-4 sm:p-6 md:p-10 flex items-center justify-center overflow-hidden"
  style={{
    background: "#0f172a",
  }}
>

  <div className="w-full flex flex-col items-center">

    {/* Responsive QR Wrapper */}
    <div
      className="
        w-full
        flex
        justify-center
        overflow-auto
        pb-2
      "
    >

      <div
        className="
          transition-all
          duration-300
          max-w-full
        "
        style={{
          transform:
            size > 320 &&
            window.innerWidth < 640
              ? `scale(${
                  320 / size
                })`
              : "scale(1)",

          transformOrigin:
            "center",

        }}
      >

        <div
          className="
            p-4
            sm:p-5
            md:p-6
            rounded-[24px]
            sm:rounded-[32px]
            inline-block
            shadow-2xl
          "
          style={{
            background: bgColor,
          }}
        >

          <div ref={qrRef} />

        </div>

      </div>

    </div>

    {/* Label */}
    <div className="text-slate-400 mt-6 text-center text-sm sm:text-base">

      Live QR Preview

    </div>

  </div>

</div>
        </div>
      </section>

      {/* HIDDEN EXPORT CARD */}
      <div className="fixed -left-[99999px] top-0">
        <div
          ref={exportCardRef}
          className="w-[900px] rounded-[40px] p-[60px]"
          style={{
            background:
              "linear-gradient(135deg,#020617,#0f172a)",
          }}
        >
          {/* HEADER */}
          <div className="text-center mb-10">
            <h1 className="text-white text-5xl font-black mb-3">
              Trivora QR
            </h1>

            <p className="text-slate-400 text-xl">
              Premium branded QR
              code
            </p>
          </div>

          {/* QR */}
          <div className="flex justify-center mb-10">
            <div className="bg-white p-8 rounded-[30px]">
              <div
                ref={
                  exportQrRef
                }
              />
            </div>
          </div>

          {/* URL */}
          <div className="text-center text-white text-2xl font-bold break-all mb-10">
            {text}
          </div>

          {/* FOOTER */}
          <div className="border-t border-slate-700 pt-8 flex justify-between items-center text-slate-400 text-lg">
            <div>
              https://trivora.top
            </div>

            <div>
              Powered by Trivora
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}