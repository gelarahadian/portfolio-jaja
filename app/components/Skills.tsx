const skillCategories = [
  {
    category: "Rekayasa Struktural",
    icon: "◈",
    skills: [
      { name: "Analisis Struktur Beton", level: 85 },
      { name: "Desain Baja & Fondasi", level: 78 },
      { name: "Mekanika Tanah", level: 80 },
    ],
  },
  {
    category: "Software & Teknologi",
    icon: "◇",
    skills: [
      { name: "AutoCAD", level: 90 },
      { name: "SAP2000", level: 75 },
      { name: "SketchUp", level: 70 },
    ],
  },
  {
    category: "Manajemen Proyek",
    icon: "◉",
    skills: [
      { name: "Perencanaan & Penjadwalan", level: 80 },
      { name: "Estimasi Biaya Konstruksi", level: 72 },
      { name: "Quality Control", level: 76 },
    ],
  },
];

const coreCompetencies = [
  "Konstruksi Berkelanjutan",
  "BIM (Building Information Modeling)",
  "Inspeksi Lapangan",
  "Teknik Irigasi",
  "Rekayasa Jalan Raya",
  "Hidrologi Terapan",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-start gap-6 mb-16">
          <div className="pt-2">
            <div className="w-8 h-px bg-navy-600 mt-3" />
          </div>
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-navy-600 uppercase mb-3">
              Kompetensi
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-navy-950 leading-tight">
              Keahlian &{" "}
              <span className="italic text-navy-700">Kemampuan</span>
            </h2>
          </div>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.category}
              className="group relative bg-[#fafbff] border border-navy-100 rounded-2xl p-7 hover:border-navy-300 hover:shadow-lg hover:shadow-navy-100 transition-all duration-300"
            >
              {/* Icon */}
              <span className="text-navy-300 text-2xl mb-5 block group-hover:text-navy-600 transition-colors duration-300">
                {cat.icon}
              </span>
              <h3 className="font-body font-medium text-navy-900 text-sm tracking-wide mb-6">
                {cat.category}
              </h3>

              {/* Skill Bars */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-body text-xs text-slate-500">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-navy-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-navy-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-navy-600 to-navy-400 rounded-full transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies Tags */}
        <div className="border-t border-navy-100 pt-12">
          <p className="font-mono text-xs tracking-[0.2em] text-slate-400 uppercase mb-6">
            Kompetensi Lainnya
          </p>
          <div className="flex flex-wrap gap-3">
            {coreCompetencies.map((tag) => (
              <span
                key={tag}
                className="font-body text-sm text-navy-700 bg-navy-50 border border-navy-100 px-4 py-2 rounded-full hover:bg-navy-100 hover:border-navy-200 transition-colors duration-200 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
