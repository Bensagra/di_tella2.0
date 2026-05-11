"use client";

import { useEffect, useMemo, useState } from "react";
import { AnalysisResult, RiskLevel } from "@/lib/types";
import { loadHistory } from "@/lib/storage";
import HistoryPanel from "@/components/HistoryPanel";

const riskOrder: RiskLevel[] = ["Bajo", "Medio", "Alto", "Critico"];

export default function DashboardPage() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const stats = useMemo(() => {
    if (!history.length) {
      return {
        total: 0,
        average: 0,
        distribution: {
          Bajo: 0,
          Medio: 0,
          Alto: 0,
          Critico: 0
        }
      };
    }

    const total = history.length;
    const average = Math.round(
      history.reduce((sum, item) => sum + item.score, 0) / total
    );

    const distribution = history.reduce(
      (acc, item) => {
        acc[item.riskLevel] += 1;
        return acc;
      },
      { Bajo: 0, Medio: 0, Alto: 0, Critico: 0 }
    );

    return { total, average, distribution };
  }, [history]);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="ts-card p-8">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Dashboard
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">
          Panorama de analisis
        </h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Total analisis
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Score promedio
            </p>
            <p className="mt-2 text-3xl font-semibold text-white">
              {stats.average}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Ultimo analisis
            </p>
            <p className="mt-2 text-sm text-slate-300">
              {history[0]?.input.title || history[0]?.input.textSample ||
                "Sin datos"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Distribucion por riesgo
            </p>
            <div className="mt-4 space-y-3">
              {riskOrder.map((level) => {
                const count = stats.distribution[level];
                const width = stats.total
                  ? Math.round((count / stats.total) * 100)
                  : 0;

                return (
                  <div key={level} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{level}</span>
                      <span>{count}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <HistoryPanel />
        </div>
      </div>
    </div>
  );
}
