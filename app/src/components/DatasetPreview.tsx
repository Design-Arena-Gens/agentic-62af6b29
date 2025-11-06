'use client';

type PreviewRow = {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

type DatasetPreviewProps = {
  rows: PreviewRow[];
};

export function DatasetPreview({ rows }: DatasetPreviewProps) {
  if (!rows.length) return null;

  const preview = rows.slice(-10);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700">
        Recent Candles
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 text-xs">
          <thead className="bg-zinc-50">
            <tr>
              {["Date", "Open", "High", "Low", "Close", "Volume"].map((header) => (
                <th
                  key={header}
                  className="px-3 py-2 text-left font-semibold uppercase tracking-wide text-zinc-500"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {preview.map((row) => (
              <tr key={row.timestamp}>
                <td className="px-3 py-2 text-zinc-700">
                  {new Date(row.timestamp).toLocaleDateString()}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {row.open.toFixed(2)}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {row.high.toFixed(2)}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {row.low.toFixed(2)}
                </td>
                <td className="px-3 py-2 font-medium text-zinc-900">
                  {row.close.toFixed(2)}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {row.volume.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
