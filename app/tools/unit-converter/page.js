"use client";

import { useState } from "react";

import {
  Calculator,
  ArrowRightLeft,
} from "lucide-react";

const units = {

  Length: {

    Meter: 1,

    Kilometer: 1000,

    Centimeter: 0.01,

    Mile: 1609.34,

    Foot: 0.3048,

  },

  Weight: {

    Kilogram: 1,

    Gram: 0.001,

    Pound: 0.453592,

    Ounce: 0.0283495,

  },

  Temperature: {

    Celsius: "c",

    Fahrenheit: "f",

    Kelvin: "k",

  },

};

export default function UnitConverter() {

  const [category, setCategory] =
    useState("Length");

  const [fromUnit, setFromUnit] =
    useState("Meter");

  const [toUnit, setToUnit] =
    useState("Kilometer");

  const [value, setValue] =
    useState(1);

  const convert = () => {

    if (
      category ===
      "Temperature"
    ) {

      const val =
        Number(value);

      if (
        fromUnit ===
          "Celsius" &&
        toUnit ===
          "Fahrenheit"
      ) {

        return (
          (val * 9) / 5 + 32
        ).toFixed(2);

      }

      if (
        fromUnit ===
          "Fahrenheit" &&
        toUnit ===
          "Celsius"
      ) {

        return (
          ((val - 32) * 5) /
          9
        ).toFixed(2);

      }

      if (
        fromUnit ===
          "Celsius" &&
        toUnit ===
          "Kelvin"
      ) {

        return (
          val + 273.15
        ).toFixed(2);

      }

      if (
        fromUnit ===
          "Kelvin" &&
        toUnit ===
          "Celsius"
      ) {

        return (
          val - 273.15
        ).toFixed(2);

      }

      return val;

    }

    const from =
      units[category][
        fromUnit
      ];

    const to =
      units[category][
        toUnit
      ];

    return (
      (value * from) / to
    ).toFixed(4);

  };

  const currentUnits =
    Object.keys(
      units[category]
    );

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

            Utility Tool

          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6">

            Unit Converter

          </h1>

          <p className="text-slate-400 text-xl max-w-3xl mx-auto">

            Convert units instantly with real-time calculations.

          </p>

        </div>

        {/* Converter */}
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

          {/* Category */}
          <div className="mb-8">

            <label className="block text-slate-400 mb-3">

              Category

            </label>

            <select
              value={category}
              onChange={(e) => {

                setCategory(
                  e.target.value
                );

                const first =
                  Object.keys(
                    units[
                      e.target.value
                    ]
                  )[0];

                const second =
                  Object.keys(
                    units[
                      e.target.value
                    ]
                  )[1];

                setFromUnit(first);

                setToUnit(second);

              }}
              className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
            >

              {Object.keys(units).map(
                (cat) => (

                  <option
                    key={cat}
                  >

                    {cat}

                  </option>

                )
              )}

            </select>

          </div>

          {/* Value */}
          <div className="mb-8">

            <label className="block text-slate-400 mb-3">

              Value

            </label>

            <input
              type="number"
              value={value}
              onChange={(e) =>
                setValue(
                  e.target.value
                )
              }
              className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
            />

          </div>

          {/* Units */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">

            {/* From */}
            <div>

              <label className="block text-slate-400 mb-3">

                From

              </label>

              <select
                value={fromUnit}
                onChange={(e) =>
                  setFromUnit(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              >

                {currentUnits.map(
                  (unit) => (

                    <option
                      key={unit}
                    >

                      {unit}

                    </option>

                  )
                )}

              </select>

            </div>

            {/* To */}
            <div>

              <label className="block text-slate-400 mb-3">

                To

              </label>

              <select
                value={toUnit}
                onChange={(e) =>
                  setToUnit(
                    e.target.value
                  )
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              >

                {currentUnits.map(
                  (unit) => (

                    <option
                      key={unit}
                    >

                      {unit}

                    </option>

                  )
                )}

              </select>

            </div>

          </div>

          {/* Result */}
          <div className="rounded-3xl border border-white/10 bg-slate-950 p-8 text-center">

            <div className="flex items-center justify-center gap-3 mb-5">

              <ArrowRightLeft
                size={26}
                className="text-sky-400"
              />

              <h2 className="text-2xl font-bold">

                Conversion Result

              </h2>

            </div>

            <div className="text-5xl font-black text-sky-400 mb-3">

              {convert()}

            </div>

            <div className="text-slate-400 text-lg">

              {fromUnit} → {toUnit}

            </div>

          </div>

        </div>

      </section>

      {/* SEO */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        <h2 className="text-4xl font-bold mb-8">

          About Unit Converter

        </h2>

        <div className="space-y-6 text-slate-400 leading-relaxed text-lg">

          <p>

            Convert units instantly including length, weight and temperature measurements.

          </p>

          <p>

            Trivora Unit Converter provides fast and accurate conversions for daily use.

          </p>

          <p>

            Perfect for students, developers, engineers and professionals.

          </p>

        </div>

      </section>

    </main>
  );

}