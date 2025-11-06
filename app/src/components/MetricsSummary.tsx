'use client';

type Metrics = {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
};

type Backtest = {
  totalReturnPct: number;
  winRate: number;
};

type MetricsSummaryProps = {
  metrics: Metrics;
  backtest: Backtest;
};

function formatPct(value: number): string {
  const formatted = (value * 100).toFixed(1);
  return `${formatted}%`;
}

function formatReturn(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function MetricsSummary({ metrics, backtest }: MetricsSummaryProps) {
  const cards = [
    { label: "Accuracy", value: formatPct(metrics.accuracy) },
    { label: "Precision", value: formatPct(metrics.precision) },
    { label: "Recall", value: formatPct(metrics.recall) },
    { label: "F1 Score", value: formatPct(metrics.f1) },
    { label: "Total Return", value: formatReturn(backtest.totalReturnPct) },
    { label: "Win Rate", value: formatPct(backtest.winRate) },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
        >
          <span className="text-xs uppercase tracking-wide text-zinc-500">
            {card.label}
          </span>
          <div className="mt-1 text-2xl font-semibold text-zinc-900">
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
}
