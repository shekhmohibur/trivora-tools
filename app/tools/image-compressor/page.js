"use client";

import { useState } from "react";

import imageCompression from "browser-image-compression";

import {
  Image,
  Upload,
  Download,
} from "lucide-react";

export default function ImageCompressor() {

  const [originalImage, setOriginalImage] =
    useState(null);

  const [compressedImage, setCompressedImage] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [originalSize, setOriginalSize] =
    useState(null);

  const [compressedSize, setCompressedSize] =
    useState(null);
const [format, setFormat] =
  useState("image/jpeg");

const [quality, setQuality] =
  useState(0.8);
  const handleImage = async (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    setLoading(true);

    setOriginalImage(
      URL.createObjectURL(file)
    );

    setOriginalSize(
      (file.size / 1024 / 1024).toFixed(2)
    );

    const options = {

  maxSizeMB: 1,

  maxWidthOrHeight: 1920,

  useWebWorker: true,

  initialQuality: quality,

  fileType: format,

};

    try {

      const compressed =
        await imageCompression(
          file,
          options
        );

      setCompressedImage(
        URL.createObjectURL(
          compressed
        )
      );

      setCompressedSize(
        (
          compressed.size /
          1024 /
          1024
        ).toFixed(2)
      );

    } catch (error) {

      console.error(error);

    }

    setLoading(false);

  };

  const downloadCompressed = () => {

    const link =
      document.createElement("a");

    link.href =
      compressedImage;

    const extension =
  format.split("/")[1];

link.download =
  `trivora-compressed.${extension}`;

    link.click();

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

            Image Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Image Compressor

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Compress images without losing noticeable quality.

          </p>

        </div>

        {/* Upload */}
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] mb-12">
        <div className="grid md:grid-cols-2 gap-6 mb-10">

  {/* Format */}
  <div>

    <label className="block text-slate-400 mb-3">

      Output Format

    </label>

    <select
      value={format}
      onChange={(e) =>
        setFormat(e.target.value)
      }
      className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
    >

      <option value="image/jpeg">

        JPG

      </option>

      <option value="image/png">

        PNG

      </option>

      <option value="image/webp">

        WEBP

      </option>

    </select>

  </div>

  {/* Quality */}
  <div>

    <label className="block text-slate-400 mb-3">

      Compression Quality:
      {" "}
      {Math.round(quality * 100)}%

    </label>

    <input
      type="range"
      min="0.1"
      max="1"
      step="0.1"
      value={quality}
      onChange={(e) =>
        setQuality(
          Number(e.target.value)
        )
      }
      className="w-full"
    />

  </div>

</div>

          <label className="border-2 border-dashed border-white/10 rounded-[32px] p-16 flex flex-col items-center justify-center text-center cursor-pointer hover:border-sky-400 transition">

            <Upload
              size={52}
              className="text-sky-400 mb-6"
            />

            <h2 className="text-3xl font-bold mb-4">

              Upload Image

            </h2>

            <p className="text-slate-400 mb-6">

              JPG, PNG or WEBP supported.

            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="hidden"
            />

            <div className="bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-8 py-4 rounded-2xl">

              Select Image

            </div>

          </label>

        </div>

        {/* Loading */}
        {loading && (

          <div className="text-center text-sky-400 text-xl mb-12">

            Compressing image...

          </div>

        )}

        {/* Results */}
        {compressedImage && (

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Original */}
            <div className="rounded-[36px] overflow-hidden border border-white/10 bg-slate-900 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

              <img
                src={originalImage}
                alt="Original"
                className="w-full h-[400px] object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-3">

                  Original Image

                </h3>

                <p className="text-slate-400">

                  {originalSize} MB

                </p>

              </div>

            </div>

            {/* Compressed */}
            <div className="rounded-[36px] overflow-hidden border border-white/10 bg-slate-900 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

              <img
                src={compressedImage}
                alt="Compressed"
                className="w-full h-[400px] object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-3">

                  Compressed Image

                </h3>

                <p className="text-slate-400 mb-6">

                  {compressedSize} MB

                </p>
                <span className="block mt-2 text-green-400">

  Saved{" "}
  {(
    (
      (originalSize -
        compressedSize) /
      originalSize
    ) * 100
  ).toFixed(0)}
  %

</span>
                <button
                  onClick={downloadCompressed}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-semibold px-7 py-4 rounded-2xl hover:scale-[1.03] transition-all duration-300"
                >

                  <Download size={18} />

                  Download

                </button>

              </div>

            </div>

          </div>

        )}

      </section>

      {/* SEO */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About Image Compressor

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Compress images online instantly without noticeable quality loss.

          </p>

          <p>

            Trivora Image Compressor helps reduce image file sizes for websites, apps and social media.

          </p>

          <p>

            Supports JPG, PNG and WEBP image formats directly in your browser.

          </p>

        </div>

      </section>

    </main>
  );

}