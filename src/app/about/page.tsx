export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="ts-card p-8">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">About</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">
          TruthScore AI es un asistente, no un veredicto final.
        </h1>
        <p className="mt-4 text-base text-slate-300">
          Esta plataforma ayuda a evaluar la confiabilidad de un contenido antes
          de compartirlo. No reemplaza a periodistas, verificadores humanos ni
          fuentes oficiales.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold text-white">Uso responsable</h3>
            <p className="mt-2 text-sm text-slate-300">
              El sistema puede equivocarse. Siempre contrasta con medios
              confiables y organismos oficiales.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold text-white">Transparencia</h3>
            <p className="mt-2 text-sm text-slate-300">
              Mostramos señales positivas y negativas para explicar cada score
              con claridad.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold text-white">Escalable</h3>
            <p className="mt-2 text-sm text-slate-300">
              La arquitectura esta preparada para integrar modelos de IA y
              verificadores externos.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold text-white">Etica</h3>
            <p className="mt-2 text-sm text-slate-300">
              Buscamos reducir la desinformacion sin reemplazar el juicio humano.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
