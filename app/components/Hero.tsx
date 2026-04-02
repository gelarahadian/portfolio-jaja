export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#fafbff]"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large soft circle top-right */}
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-navy-100/40 blur-3xl" />
        {/* Small accent bottom-left */}
        <div className="absolute bottom-24 -left-12 w-64 h-64 rounded-full bg-navy-200/20 blur-2xl" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#1a26a6 1px, transparent 1px), linear-gradient(90deg, #1a26a6 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            {/* Tag */}
            <div className="animate-fade-in opacity-0 delay-100 inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-navy-600" />
              <span className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase">
                Teknik Sipil · Nusa Putra University
              </span>
            </div>

            {/* Name */}
            <h1 className="animate-fade-up opacity-0 delay-200 font-display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] text-navy-950 mb-6">
              Siti
              <br />
              <span className="italic font-light text-navy-700">Nurjamilah</span>
            </h1>

            {/* Bio */}
            <p className="animate-fade-up opacity-0 delay-300 font-body text-base text-slate-500 leading-relaxed max-w-md mb-10">
              Mahasiswi Teknik Sipil yang bersemangat dalam merancang
              infrastruktur berkelanjutan. Tertarik pada perencanaan konstruksi,
              manajemen proyek, dan inovasi material bangunan.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up opacity-0 delay-400 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-950 text-white text-sm font-medium px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-navy-200"
              >
                Hubungi Saya
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#skills"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy-700 border border-navy-200 hover:border-navy-400 px-7 py-3.5 rounded-full transition-all duration-200 hover:bg-navy-50"
              >
                Lihat Keahlian
              </a>
            </div>
          </div>

          {/* Portrait / Visual */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end animate-fade-in opacity-0 delay-300">
            <div className="relative">
              {/* Avatar placeholder with initials */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center shadow-2xl shadow-navy-200">
                <span className="font-display text-7xl md:text-8xl font-light text-white/90 italic select-none">
                  SN
                </span>
              </div>

              {/* Floating badge: Semester */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-lg shadow-navy-100 border border-navy-50">
                <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-0.5">
                  Semester
                </p>
                <p className="font-display text-2xl font-medium text-navy-800">
                  6
                </p>
              </div>

              {/* Floating badge: GPA */}
              <div className="absolute -top-4 -right-4 bg-navy-800 rounded-2xl px-4 py-3 shadow-lg">
                <p className="font-mono text-[10px] text-navy-300 uppercase tracking-widest mb-0.5">
                  IPK
                </p>
                <p className="font-display text-2xl font-medium text-white">
                  3.8
                </p>
              </div>

              {/* Decorative ring */}
              <div className="absolute -inset-3 rounded-3xl border border-dashed border-navy-200 -z-10" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in opacity-0 delay-700 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-300 to-transparent" />
        </div>
      </div>
    </section>
  );
}
