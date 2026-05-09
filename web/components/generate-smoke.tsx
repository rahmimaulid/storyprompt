"use client";

import { useState } from "react";

const SAMPLE_BODY = {
  promptLanguage: "en" as const,
  length: "short" as const,
  genres: [
    { genre: "fantasy" as const, weight: 70 },
    { genre: "comedy" as const, weight: 30 },
  ],
};

export function GenerateSmoke() {
  const [loading, setLoading] = useState(false);
  const [out, setOut] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setLoading(true);
    setErr(null);
    setOut(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(SAMPLE_BODY),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErr(JSON.stringify(data, null, 2));
        return;
      }
      setOut(JSON.stringify(data, null, 2));
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl bg-md-surface-container p-6 shadow-sm">
      <h2 className="text-lg font-medium text-md-on-surface">API smoke test</h2>
      <p className="mt-2 text-sm leading-relaxed text-md-on-surface-variant">
        Calls{" "}
        <code className="rounded bg-md-surface-container-low px-1 py-0.5 text-xs">
          POST /api/generate
        </code>{" "}
        with a fixed sample (70% fantasy / 30% comedy). Requires{" "}
        <code className="rounded bg-md-surface-container-low px-1 py-0.5 text-xs">
          .env.local
        </code>
        .
      </p>
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-md-tertiary px-6 text-sm font-medium text-white shadow-sm transition-[box-shadow,transform,background-color] duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:opacity-90 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Calling…" : "Run sample generate"}
      </button>
      {err && (
        <pre className="mt-4 max-h-64 overflow-auto rounded-2xl bg-md-error-container p-4 text-xs text-md-on-error-container whitespace-pre-wrap">
          {err}
        </pre>
      )}
      {out && (
        <pre className="mt-4 max-h-96 overflow-auto rounded-2xl bg-md-surface-container-low p-4 text-xs text-md-on-surface whitespace-pre-wrap">
          {out}
        </pre>
      )}
    </div>
  );
}
