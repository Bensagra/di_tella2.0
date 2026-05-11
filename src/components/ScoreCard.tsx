import { AnalysisResult, RiskLevel } from "@/lib/types";
import ScoreBar from "./ScoreBar";

const badgeStyles: Record<RiskLevel, string> = {
  Bajo: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
  Medio: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  Alto: "bg-orange-500/20 text-orange-200 border-orange-400/40",
  Critico: "bg-rose-500/20 text-rose-200 border-rose-400/40"
};

type Props = {
  result: AnalysisResult;
  compact?: boolean;
};

export default function ScoreCard({ result, compact }: Props) {
  return (
    <div className="ts-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Score
          </p>
          <h3 className="text-2xl font-semibold text-white">{result.score}</h3>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase ${badgeStyles[result.riskLevel]}`}
        >
          {result.riskLevel}
        </span>
      </div>
      <ScoreBar score={result.score} riskLevel={result.riskLevel} />
      <div className="mt-4 text-sm text-slate-300">
        <div className="text-base font-semibold text-white">
          {result.classification}
        </div>
        {!compact && <p className="mt-2 text-slate-300">{result.summary}</p>}
      </div>
    </div>
  );
}
