'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type DataPoint = {
  timestamp: string;
  probability: number;
  signal: string;
};

type ProbabilityChartProps = {
  data: DataPoint[];
  bullish: number;
  bearish: number;
};

export function ProbabilityChart({
  data,
  bullish,
  bearish,
}: ProbabilityChartProps) {
  if (!data.length) return null;

  return (
    <div className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-zinc-700">
        Probability Timeline
      </h3>
      <ResponsiveContainer width="100%" height="90%">
        <AreaChart
          data={data.map((point) => ({
            ...point,
            probability: Number(point.probability.toFixed(4)),
          }))}
        >
          <defs>
            <linearGradient id="probability" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-zinc-200" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(value) => value.slice(0, 10)}
            minTickGap={32}
            className="text-xs text-zinc-500"
          />
          <YAxis
            domain={[0, 1]}
            tickFormatter={(value) => value.toFixed(2)}
            className="text-xs text-zinc-500"
          />
          <Tooltip
            formatter={(value: number) => value.toFixed(3)}
            labelFormatter={(value) => new Date(value).toLocaleString()}
          />
          <ReferenceLine
            y={bullish}
            stroke="#16a34a"
            strokeDasharray="4 4"
            label={{ value: "Bullish", fill: "#16a34a", position: "right" }}
          />
          <ReferenceLine
            y={bearish}
            stroke="#dc2626"
            strokeDasharray="4 4"
            label={{ value: "Bearish", fill: "#dc2626", position: "right" }}
          />
          <Area
            type="monotone"
            dataKey="probability"
            stroke="#0ea5e9"
            fillOpacity={1}
            fill="url(#probability)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
