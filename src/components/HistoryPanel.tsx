"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalysisResult } from "@/lib/types";
import { loadHistory, setLastResult } from "@/lib/storage";

export default function HistoryPanel() {
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const router = useRouter();

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  if (!history.length) {
    return (
      <div className="ts-card p-6">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
          Historial de analisis
        </h4>
        <p className="mt-3 text-sm text-slate-400">
          Todavia no hay analisis guardados.
        </p>
      </div>
    );
  }

  return (
    <div className="ts-card p-6">
      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
        Historial de analisis
      </h4>
      <div className="mt-4 space-y-4">
        {history.map((item) => (
          <button
            key={item.id}
            type="button"
            className="flex w-full items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:border-white/30"
            onClick={() => {
              setLastResult(item);
              router.push("/results");
            }}
          >
            <div>
              <div className="text-sm font-semibold text-white">
                {item.input.title || item.input.textSample || "Analisis"}
              </div>
              <div className="text-xs text-slate-400">
                {new Intl.DateTimeFormat("es-AR", {
                  dateStyle: "medium",
                  timeStyle: "short"
                }).format(new Date(item.createdAt))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">{item.score}</div>
              <div className="text-xs text-slate-400">{item.riskLevel}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
