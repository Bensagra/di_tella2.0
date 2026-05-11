import { RiskLevel } from "@/lib/types";

const gradientByRisk: Record<RiskLevel, string> = {
  Bajo: "from-emerald-400 via-emerald-300 to-emerald-500",
  Medio: "from-amber-400 via-yellow-300 to-amber-500",
  Alto: "from-orange-400 via-orange-300 to-orange-500",
  Critico: "from-red-400 via-rose-400 to-red-500"
};

export default function ScoreBar({
  score,
  riskLevel
}: {
  score: number;
  riskLevel: RiskLevel;
}) {
  const width = `${Math.min(100, Math.max(0, score))}%`;

  return (
    <div className="mt-4 h-2 w-full rounded-full bg-white/10">
      <div
        className={`h-2 rounded-full bg-gradient-to-r ${gradientByRisk[riskLevel]} transition-all`}
        style={{ width }}
      />
    </div>
  );
}
