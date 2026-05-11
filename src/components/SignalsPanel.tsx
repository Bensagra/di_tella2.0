type Props = {
  positiveSignals: string[];
  negativeSignals: string[];
};

function SignalList({ items }: { items: string[] }) {
  if (!items.length) {
    return <p className="text-sm text-slate-400">Sin senales adicionales.</p>;
  }

  return (
    <ul className="space-y-2 text-sm text-slate-200">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="flex items-start gap-2">
          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/60" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SignalsPanel({ positiveSignals, negativeSignals }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="ts-card p-5">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
          Senales positivas
        </h4>
        <div className="mt-4">
          <SignalList items={positiveSignals} />
        </div>
      </div>
      <div className="ts-card p-5">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">
          Senales negativas
        </h4>
        <div className="mt-4">
          <SignalList items={negativeSignals} />
        </div>
      </div>
    </div>
  );
}
