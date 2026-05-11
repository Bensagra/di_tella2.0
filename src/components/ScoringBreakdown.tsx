import { AnalysisScores } from "@/lib/types";
import { IconEvidence, IconMedia, IconSource, IconTone, IconVerify } from "./Icons";

const items = [
  { key: "source", label: "Fuente", weight: "20%", icon: IconSource },
  { key: "content", label: "Calidad", weight: "25%", icon: IconEvidence },
  { key: "tone", label: "Tono", weight: "15%", icon: IconTone },
  { key: "verification", label: "Verificacion", weight: "30%", icon: IconVerify },
  { key: "multimedia", label: "Multimedia", weight: "10%", icon: IconMedia }
] as const;

type Props = {
  scores?: AnalysisScores;
};

export default function ScoringBreakdown({ scores }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;
        const value = scores ? `${scores[item.key]}/100` : item.weight;

        return (
          <div key={item.key} className="ts-card p-4">
            <div className="flex items-center justify-between">
              <Icon className="text-sky-300" />
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {item.label}
              </span>
            </div>
            <div className="mt-4 text-xl font-semibold text-white">{value}</div>
          </div>
        );
      })}
    </div>
  );
}
