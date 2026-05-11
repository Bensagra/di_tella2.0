"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnalysisResult } from "@/lib/types";
import { loadLastResult } from "@/lib/storage";
import ScoreCard from "@/components/ScoreCard";
import SignalsPanel from "@/components/SignalsPanel";
import ClaimsPanel from "@/components/ClaimsPanel";
import RecommendationCard from "@/components/RecommendationCard";
import ScoringBreakdown from "@/components/ScoringBreakdown";

export default function ResultsPage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    setResult(loadLastResult());
  }, []);

  if (!result) {
    return (
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
        <div className="ts-card p-8">
          <h1 className="text-2xl font-semibold text-white">Sin resultados</h1>
          <p className="mt-3 text-sm text-slate-300">
            Todavia no hay un analisis guardado. Ejecuta un analisis para ver el
            detalle aqui.
          </p>
          <Link
            href="/#analizar"
            className="mt-6 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white"
          >
            Ir a analizar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-16">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <ScoreCard result={result} />
          <div className="ts-card p-6">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Resumen del input
            </h4>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              {result.input.title && (
                <p>
                  <span className="text-slate-400">Titulo:</span> {result.input.title}
                </p>
              )}
              {result.input.url && (
                <p>
                  <span className="text-slate-400">URL:</span> {result.input.url}
                </p>
              )}
              <p>
                <span className="text-slate-400">Muestra:</span> {result.input.textSample}
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="ts-card p-6">
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Breakdown del score
            </h4>
            <div className="mt-6">
              <ScoringBreakdown scores={result.scores} />
            </div>
          </div>
          <RecommendationCard recommendation={result.recommendation} />
        </div>
      </div>

      <SignalsPanel
        positiveSignals={result.positiveSignals}
        negativeSignals={result.negativeSignals}
      />

      <ClaimsPanel claims={result.claims} />
    </div>
  );
}
