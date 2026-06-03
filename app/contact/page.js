"use client";

import { useState } from "react";

import emailjs from "@emailjs/browser";

import {
  Mail,
  Send,
  Sparkles,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

const submitForm = async (e) => {
  e.preventDefault();

  if (loading) return; // prevent double submit

  setLoading(true);
  setSuccess(false);

  try {
    await emailjs.send(
      "smrxMail",
      "template_9psctrt",
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      },
      "w8Il48fkVMoHG4FM3"
    );

    setSuccess(true);

    setForm({
      name: "",
      email: "",
      message: "",
    });
  } catch (err) {
    console.log(err);
    setSuccess(false);
  }

  setLoading(false);
};

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-500/10 blur-3xl rounded-full" />
      </div>

      <section className="max-w-5xl mx-auto px-6 pt-16 pb-24">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 text-sky-400 text-sm mb-6">
            <Sparkles size={16} />
            Contact Trivora
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Let’s Talk
          </h1>

          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            Questions, support or business inquiries? Send a message directly.
          </p>
        </div>

        {/* Form */}
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-900/70 backdrop-blur-2xl p-8 md:p-12">
          <form
            onSubmit={submitForm}
            className="relative z-10 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-slate-400 mb-3">
                Name
              </label>

              <input
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-slate-400 mb-3">
                Email
              </label>

              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                placeholder="Your email"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-slate-400 mb-3">
                Message
              </label>

              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
                placeholder="Write your message..."
              />
            </div>

            {/* Success */}
            {success && (
              <div className="rounded-2xl border border-green-500/20 bg-green-500/10 px-5 py-4 text-green-400">
                Message sent successfully.
              </div>
            )}

            {/* Button */}
            <button
  type="submit"
  disabled={loading}
  className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 text-slate-950 font-semibold px-8 py-4 rounded-2xl"
>
              <Send size={18} />

              {loading
                ? "Sending..."
                : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}