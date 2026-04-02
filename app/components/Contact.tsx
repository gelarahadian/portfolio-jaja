"use client";

import { useState } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "sitinurjamilah706@gmail.com",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/siti-nurjamilah-36951b361/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Universitas",
    value: "Nusa Putra University, Sukabumi",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
        />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 bg-[#fafbff]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-start gap-6 mb-16">
          <div className="pt-2">
            <div className="w-8 h-px bg-navy-600 mt-3" />
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-3">
              Get in Touch
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-navy-950 leading-tight">
              Mari <span className="italic text-navy-700">Berkolaborasi</span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Info Column */}
          <div className="md:col-span-2 space-y-6">
            <p className="font-body text-sm text-slate-500 leading-relaxed">
              Terbuka untuk diskusi proyek, kolaborasi penelitian, maupun
              kesempatan kerja praktik. Jangan ragu untuk menghubungi saya!
            </p>

            <div className="space-y-4 pt-2">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="mt-0.5 text-navy-500 shrink-0">{item.icon}</span>
                  <div>
                    <p className="font-mono text-[10px] tracking-widest text-slate-400 uppercase mb-0.5">
                      {item.label}
                    </p>
                    <p className="font-body text-sm text-navy-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Column */}
          <div className="md:col-span-3">
            {sent ? (
              <div className="h-full flex items-center justify-center bg-navy-50 rounded-2xl border border-navy-100 p-12 text-center">
                <div>
                  <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-display text-2xl font-light text-navy-900 mb-2">
                    Pesan Terkirim!
                  </p>
                  <p className="font-body text-sm text-slate-400">
                    Terima kasih, saya akan segera membalas.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block mb-2">
                      Nama
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Nama kamu"
                      className="w-full bg-white border border-navy-100 rounded-xl px-4 py-3 text-sm text-navy-900 placeholder-slate-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition-all duration-200 font-body"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="email@kamu.com"
                      className="w-full bg-white border border-navy-100 rounded-xl px-4 py-3 text-sm text-navy-900 placeholder-slate-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition-all duration-200 font-body"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest text-slate-400 uppercase block mb-2">
                    Pesan
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tuliskan pesanmu di sini..."
                    className="w-full bg-white border border-navy-100 rounded-xl px-4 py-3 text-sm text-navy-900 placeholder-slate-300 focus:outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition-all duration-200 font-body resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-navy-200"
                >
                  Kirim Pesan
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
