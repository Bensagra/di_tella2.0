import { Claim } from "@/lib/types";

type Props = {
  claims: Claim[];
};

export default function ClaimsPanel({ claims }: Props) {
  return (
    <div className="ts-card p-5">
      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">
        Claims detectados
      </h4>
      <div className="mt-4 space-y-4">
        {claims.length === 0 ? (
          <p className="text-sm text-slate-400">No se detectaron claims claros.</p>
        ) : (
          claims.map((claim, index) => (
            <div key={`${claim.text}-${index}`} className="space-y-2">
              <p className="text-sm text-white">{claim.text}</p>
              <p className="text-xs text-slate-400">
                {claim.verificationStatus}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
