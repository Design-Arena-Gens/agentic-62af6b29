'use client';

type Trade = {
  entryTime: string;
  exitTime: string;
  pnlPct: number;
};

type TradesTableProps = {
  trades: Trade[];
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString();
}

function formatPnl(value: number) {
  const formatted = value.toFixed(2);
  return `${formatted}%`;
}

export function TradesTable({ trades }: TradesTableProps) {
  if (!trades.length) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm text-sm text-zinc-600">
        No simulated trades yet — upload more data to evaluate the strategy.
      </div>
    );
  }

  const topTrades = trades.slice(0, 12);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-zinc-200 text-sm">
        <thead className="bg-zinc-50">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-zinc-600">
              Entry
            </th>
            <th className="px-4 py-2 text-left font-semibold text-zinc-600">
              Exit
            </th>
            <th className="px-4 py-2 text-right font-semibold text-zinc-600">
              PnL %
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {topTrades.map((trade) => (
            <tr key={`${trade.entryTime}-${trade.exitTime}`}>
              <td className="px-4 py-2 text-zinc-800">
                {formatDate(trade.entryTime)}
              </td>
              <td className="px-4 py-2 text-zinc-800">
                {formatDate(trade.exitTime)}
              </td>
              <td
                className={`px-4 py-2 text-right font-medium ${trade.pnlPct >= 0 ? "text-emerald-600" : "text-red-500"}`}
              >
                {formatPnl(trade.pnlPct)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
