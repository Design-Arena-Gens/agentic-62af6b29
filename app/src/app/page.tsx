"use client";

import { useCallback, useMemo, useState } from "react";
import { parseCsvFile, parseCsvText } from "@/lib/csv";
import { trainIndicator } from "@/lib/trainer";
import type { Candle, TrainingResult } from "@/lib/types";
import { DatasetPreview } from "@/components/DatasetPreview";
import { MetricsSummary } from "@/components/MetricsSummary";
import { ProbabilityChart } from "@/components/ProbabilityChart";
import { TradesTable } from "@/components/TradesTable";
import { PineScriptCard } from "@/components/PineScriptCard";

type Status =
  | { state: "idle" }
  | { state: "loading"; message: string }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const initialStatus: Status = { state: "idle" };

export default function Home() {
  const [candles, setCandles] = useState<Candle[]>([]);
  const [result, setResult] = useState<TrainingResult | null>(null);
  const [status, setStatus] = useState<Status>(initialStatus);

  const handleTrain = useCallback(
    async (data: Candle[]) => {
      try {
        setStatus({ state: "loading", message: "Training logistic model..." });
        const training = trainIndicator(data);
        setResult(training);
        setStatus({
          state: "success",
          message: "Indicator trained successfully.",
        });
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Failed to train indicator.";
        setStatus({ state: "error", message });
        setResult(null);
      }
    },
    [setResult],
  );

  const handleFileUpload = useCallback(
    async (file: File) => {
      try {
        setStatus({ state: "loading", message: "Parsing CSV data..." });
        const data = await parseCsvFile(file);
        setCandles(data);
        await handleTrain(data);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to parse the provided CSV file.";
        setStatus({ state: "error", message });
      }
    },
    [handleTrain],
  );

  const handleSampleData = useCallback(async () => {
    try {
      setStatus({ state: "loading", message: "Loading sample dataset..." });
      const response = await fetch("/sample-data.csv");
      const text = await response.text();
      const data = parseCsvText(text);
      setCandles(data);
      await handleTrain(data);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to load the sample dataset.";
      setStatus({ state: "error", message });
    }
  }, [handleTrain]);

  const lastSignals = useMemo(() => {
    if (!result) return [];
    return result.predictions.slice(-5).reverse();
  }, [result]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-zinc-100 py-12">
      <div className="mx-auto w-full max-w-6xl px-4">
        <header className="mb-10 flex flex-col gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-sky-500">
              Agentic Quant
            </span>
            <h1 className="mt-2 text-3xl font-bold text-zinc-900 sm:text-4xl">
              Machine Learning Signal Builder for TradingView
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-zinc-600 sm:text-base">
              Upload OHLCV candles, fit an explainable logistic regression
              indicator, and export a Pine Script strategy blueprint for
              TradingView. The workflow derives engineered alpha-factors,
              evaluates out-of-sample metrics, and simulates a threshold-based
              execution model.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-full border border-dashed border-sky-300 bg-white px-4 py-2 text-sm font-semibold text-sky-600 shadow-sm hover:border-sky-500">
              <input
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
              />
              <span>Upload CSV</span>
            </label>
            <button
              onClick={handleSampleData}
              className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition hover:border-sky-400 hover:text-sky-600"
            >
              Use Sample Dataset
            </button>
            {status.state === "loading" && (
              <span className="text-sm text-sky-600">{status.message}</span>
            )}
            {status.state === "error" && (
              <span className="text-sm text-red-500">{status.message}</span>
            )}
            {status.state === "success" && (
              <span className="text-sm text-emerald-600">{status.message}</span>
            )}
          </div>
        </header>

        {candles.length > 0 && (
          <section className="mb-10">
            <DatasetPreview rows={candles} />
          </section>
        )}

        {result && (
          <section className="space-y-10">
            <MetricsSummary
              metrics={result.metrics}
              backtest={result.backtest}
            />

            <ProbabilityChart
              data={result.predictions}
              bullish={result.thresholds.bullish}
              bearish={result.thresholds.bearish}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
                  <h3 className="text-sm font-semibold text-zinc-700">
                    Latest Signals
                  </h3>
                  <div className="mt-3 space-y-2 text-sm">
                    {lastSignals.map((signal) => (
                      <div
                        key={signal.timestamp}
                        className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
                      >
                        <span className="font-medium text-zinc-700">
                          {new Date(signal.timestamp).toLocaleString()}
                        </span>
                        <span className="text-zinc-500">
                          Close: {signal.close.toFixed(2)}
                        </span>
                        <span
                          className={`text-sm font-semibold ${signal.signal === "buy" ? "text-emerald-600" : signal.signal === "sell" ? "text-red-500" : "text-zinc-500"}`}
                        >
                          {signal.signal.toUpperCase()}{" "}
                          ({signal.probability.toFixed(3)})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <TradesTable trades={result.backtest.trades} />
              </div>
              <PineScriptCard script={result.pineScript} />
            </div>
          </section>
        )}

        {!result && status.state === "idle" && (
          <div className="rounded-2xl border border-dashed border-zinc-200 bg-white/70 p-6 text-center text-sm text-zinc-500">
            Provide price candles via CSV or use the sample dataset to build the
            machine learning indicator.
          </div>
        )}
      </div>
    </div>
  );
}
