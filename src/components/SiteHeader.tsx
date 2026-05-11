import Link from "next/link";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/results", label: "Resultados" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" }
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1220]/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#1e40af,#0ea5e9)] text-white">
            TS
          </div>
          <div className="leading-tight">
            <div className="text-lg font-semibold text-white">TruthScore AI</div>
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Fake news radar
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#analizar"
          className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/20"
        >
          Analizar noticia
        </Link>
      </div>
    </header>
  );
}
