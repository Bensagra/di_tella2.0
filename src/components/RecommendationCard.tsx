type Props = {
  recommendation: string;
};

export default function RecommendationCard({ recommendation }: Props) {
  return (
    <div className="ts-card p-6">
      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
        Recomendacion final
      </h4>
      <p className="mt-3 text-base text-white">{recommendation}</p>
    </div>
  );
}
