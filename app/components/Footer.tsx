export default function Footer() {
  return (
    <footer className="bg-navy-950 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl font-light text-white italic">
            SN
          </span>
          <span className="w-px h-4 bg-navy-700" />
          <span className="font-body text-xs text-navy-400">
            Siti Nurjamilah
          </span>
        </div>
        <p className="font-mono text-[11px] text-navy-500 text-center">
          © {new Date().getFullYear()} · Teknik Sipil · Nusa Putra University
        </p>
        <div className="flex items-center gap-1">
          <span className="font-mono text-[10px] text-navy-600 uppercase tracking-widest">
            Built with
          </span>
          <span className="font-mono text-[10px] text-navy-400 mx-1">Next.js</span>
          <span className="text-navy-600">·</span>
          <span className="font-mono text-[10px] text-navy-400 mx-1">Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
