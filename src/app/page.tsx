import AnalysisForm from "@/components/AnalysisForm";
import ScoreCard from "@/components/ScoreCard";
import ScoringBreakdown from "@/components/ScoringBreakdown";
import HistoryPanel from "@/components/HistoryPanel";
import {
  IconEvidence,
  IconMedia,
  IconSource,
  IconTone,
  IconVerify
} from "@/components/Icons";
import { sampleAnalysis } from "@/lib/mock/sampleAnalysis";

const criteria = [
  {
    title: "Fuente",
    description: "Autor, fecha, dominio y reputacion del sitio.",
    icon: IconSource
  },
  {
    title: "Calidad",
    description: "Datos verificables, citas y coherencia interna.",
    icon: IconEvidence
  },
  {
    title: "Tono",
    description: "Deteccion de lenguaje alarmista o manipulador.",
    icon: IconTone
  },
  {
    title: "Verificacion",
    description: "Cruce de claims con fuentes confiables.",
    icon: IconVerify
  },
  {
    title: "Multimedia",
    description: "Preparado para analisis de imagen y video.",
    icon: IconMedia
  }
];

export default function Home() {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl animate-float-slow" />
        <div className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-float-slow" />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 lg:grid lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div className="space-y-6 animate-fade-up">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
              TruthScore AI
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              Deteccion explicable de fake news en tiempo real.
            </h1>
            <p className="text-lg text-slate-300">
              Analiza texto, titulo o URL con un score de confiabilidad de 0 a
              100. Recibi motivos claros, señales detectadas y una recomendacion
              profesional para decidir antes de compartir.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                "Score 0-100",
                "Semaforo de riesgo",
                "Explicacion clara",
                "Historial de analisis"
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="ts-card p-6">
            <h3 className="text-lg font-semibold text-white">
              Resultado explicable, no caja negra
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              TruthScore AI detalla senales positivas y negativas, identifica
              claims y sugiere los proximos pasos para verificar.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-slate-200">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                Score con escala y semaforo de riesgo
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                Criterios por fuente, tono, evidencia y verificacion
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                Historial para comparar analisis previos
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analizar" className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <AnalysisForm />
          <div className="space-y-6">
            <div className="ts-card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                Ejemplo de analisis
              </h3>
              <div className="mt-4">
                <ScoreCard result={sampleAnalysis} compact />
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Muestra referencial con datos simulados para visualizar el
                resultado.
              </p>
            </div>
            <HistoryPanel />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
              Criterios de analisis
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Como funciona el scoring
            </h2>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {criteria.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="ts-card p-5">
                <Icon className="text-sky-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-6">
        <div className="ts-card p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                Modelo de scoring
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Pesos ponderados por criterio
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                El score final combina multiples dimensiones para evitar un
                veredicto binario.
              </p>
            </div>
          </div>
          <div className="mt-8">
            <ScoringBreakdown />
          </div>
        </div>
      </section>
    </div>
  );
}
