"use client";

import type { CSSProperties } from "react";
import { useCallback, useEffect, useState } from "react";
import {
  ALL_GENRES,
  autoBalanceGenres,
  hasAnchor,
  isFormValid,
  normalizeGenreWeights,
  setGenreWeight,
  totalWeight,
  type GenreRow,
} from "@/lib/genre-weights";
import type { Genre, StoryPrompt } from "@/lib/schema";
import { UI, formatStoryClipboard, genreLabel } from "@/lib/ui-strings";

const STORAGE_UI = "storyprompt-ui-lang";
const STORAGE_PROMPT = "storyprompt-prompt-lang";

function initialGenres(): GenreRow[] {
  const first = ALL_GENRES[0];
  return first ? [{ genre: first, weight: 100 }] : [];
}

export function StoryPromptApp() {
  const [uiLanguage, setUiLanguage] = useState<"en" | "id">("id");
  const [promptLanguage, setPromptLanguage] = useState<"en" | "id">("id");
  const [length, setLength] = useState<"short" | "medium" | "long">("medium");
  const [genres, setGenres] = useState<GenreRow[]>(initialGenres);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StoryPrompt | null>(null);
  const [copyFlash, setCopyFlash] = useState(false);
  const [resultKey, setResultKey] = useState(0);

  useEffect(() => {
    try {
      const u = localStorage.getItem(STORAGE_UI);
      const p = localStorage.getItem(STORAGE_PROMPT);
      if (u === "en" || u === "id") setUiLanguage(u);
      if (p === "en" || p === "id") setPromptLanguage(p);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UI, uiLanguage);
      localStorage.setItem(STORAGE_PROMPT, promptLanguage);
    } catch {
      /* ignore */
    }
  }, [uiLanguage, promptLanguage]);

  const t = UI[uiLanguage];

  useEffect(() => {
    document.title = `${t.brand} — Material You`;
  }, [t.brand]);

  const total = totalWeight(genres);
  const anchor = hasAnchor(genres);
  const blendCount = genres.filter((g) => g.weight >= 10).length;
  const formOk = isFormValid(genres);
  const canGenerate = formOk && !loading;

  const runGenerate = useCallback(async () => {
    if (!formOk || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptLanguage,
          length,
          genres: genres.map((g) => ({ genre: g.genre, weight: g.weight })),
        }),
      });
      const data = (await res.json()) as unknown;
      if (!res.ok) {
        const msg =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof (data as { error?: string }).error === "string"
            ? (data as { error: string }).error
            : t.errorGeneric;
        throw new Error(msg);
      }
      setResult(data as StoryPrompt);
      setResultKey((k) => k + 1);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.errorGeneric);
    } finally {
      setLoading(false);
    }
  }, [formOk, genres, length, promptLanguage, t.errorGeneric]);

  const onWeightChange = useCallback((genre: Genre, raw: number) => {
    setGenres((prev) => setGenreWeight(prev, genre, raw));
  }, []);

  const removeGenre = useCallback((genre: Genre) => {
    setGenres((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((g) => g.genre !== genre);
      const sum = totalWeight(next);
      if (sum === 0) return [{ ...next[0]!, weight: 100 }];
      const factor = 100 / sum;
      return normalizeGenreWeights(
        next.map((g) => ({
          ...g,
          weight: Math.max(1, Math.round(g.weight * factor)),
        })),
      );
    });
  }, []);

  const changeGenre = useCallback((oldG: Genre, newG: Genre) => {
    if (oldG === newG) return;
    setGenres((prev) => {
      if (prev.some((g) => g.genre === newG && g.genre !== oldG)) return prev;
      return prev.map((g) => (g.genre === oldG ? { ...g, genre: newG } : g));
    });
  }, []);

  const copyResult = useCallback(async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(formatStoryClipboard(result));
      setCopyFlash(true);
      window.setTimeout(() => setCopyFlash(false), 2000);
    } catch {
      setError(t.copyFailed);
    }
  }, [result, t.copyFailed]);

  const anchorRow = genres.reduce(
    (best, g) => (g.weight > best.weight ? g : best),
    genres[0] ?? { genre: "fantasy" as Genre, weight: 0 },
  );

  const pill = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm font-medium transition-[background,color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-md-primary focus-visible:ring-offset-2 active:scale-95 ${
      active
        ? "bg-md-primary text-md-on-primary shadow-sm"
        : "text-md-on-surface-variant hover:bg-md-primary/10"
    }`;

  const lengthPill = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm font-medium transition-[background,color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-md-primary focus-visible:ring-offset-2 focus-visible:ring-offset-md-surface-container-low active:scale-95 ${
      active
        ? "bg-md-primary text-md-on-primary shadow-sm"
        : "text-md-on-surface-variant hover:bg-md-surface-container-high/80"
    }`;

  const anchorStatusText = () => {
    if (genres.length === 0) return t.needGenre;
    if (!anchor) return t.anchorMissing;
    if (total !== 100) return t.totalMismatch(total);
    return t.anchorOk(
      genreLabel(anchorRow.genre, uiLanguage),
      anchorRow.weight,
    );
  };

  const anchorOkVisual = genres.length > 0 && anchor && total === 100;

  return (
    <div className="min-h-screen font-sans text-md-on-surface antialiased selection:bg-md-primary/20">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-md-primary/15 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-[120px] rounded-tr-[32px] bg-md-tertiary/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-md-secondary-container/40 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-md-primary text-sm font-medium text-md-on-primary shadow-sm"
              aria-hidden
            >
              SP
            </div>
            <span className="truncate font-medium">{t.brand}</span>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
              {t.siteLanguageLabel}
            </span>
            <div
              className="inline-flex rounded-full bg-md-surface-container p-1 shadow-sm"
              role="tablist"
              aria-label={t.siteLanguageLabel}
            >
              <button
                type="button"
                className={pill(uiLanguage === "en")}
                onClick={() => setUiLanguage("en")}
                role="tab"
                aria-selected={uiLanguage === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={pill(uiLanguage === "id")}
                onClick={() => setUiLanguage("id")}
                role="tab"
                aria-selected={uiLanguage === "id"}
              >
                ID
              </button>
            </div>
          </div>
        </header>

        <section className="relative mb-8 overflow-hidden rounded-[32px] bg-md-surface-container px-6 py-10 shadow-sm sm:rounded-[48px] sm:px-12 sm:py-14">
          <div
            aria-hidden
            className="absolute -top-20 -left-10 h-64 w-64 rounded-full bg-md-primary/30 blur-3xl mix-blend-multiply"
          />
          <div
            aria-hidden
            className="absolute -right-8 -bottom-16 h-72 w-72 rounded-[100px] rounded-tr-[20px] bg-md-tertiary/30 blur-3xl mix-blend-multiply"
          />
          <div
            aria-hidden
            className="absolute top-1/2 right-1/3 h-40 w-40 rounded-full bg-md-secondary-container/70 blur-3xl mix-blend-multiply"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-md-primary-container px-3 py-1 text-xs font-medium tracking-wide text-md-on-primary-container">
              {t.heroBadge}
            </span>
            <h1 className="mt-4 text-3xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-md-on-surface-variant sm:text-lg">
              {t.heroSub}
            </p>
          </div>
        </section>

        <section
          className="mb-6 rounded-3xl bg-md-surface-container p-6 shadow-sm transition-shadow duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:shadow-md sm:p-8"
          aria-labelledby="formHeading"
        >
          <h2 id="formHeading" className="sr-only">
            {t.formHeading}
          </h2>

          <div className="mb-6">
            <span className="mb-2 block text-sm font-medium text-md-on-surface-variant">
              {t.promptLanguageLabel}
            </span>
            <div
              className="inline-flex rounded-full bg-md-surface-container-low p-1"
              role="radiogroup"
              aria-label={t.promptLanguageLabel}
            >
              <button
                type="button"
                className={lengthPill(promptLanguage === "en")}
                onClick={() => setPromptLanguage("en")}
                role="radio"
                aria-checked={promptLanguage === "en"}
              >
                EN
              </button>
              <button
                type="button"
                className={lengthPill(promptLanguage === "id")}
                onClick={() => setPromptLanguage("id")}
                role="radio"
                aria-checked={promptLanguage === "id"}
              >
                ID
              </button>
            </div>
          </div>

          <div className="mb-6">
            <span className="mb-2 block text-sm font-medium text-md-on-surface-variant">
              {t.lengthLabel}
            </span>
            <div
              className="inline-flex rounded-full bg-md-surface-container-low p-1"
              role="radiogroup"
              aria-label={t.lengthLabel}
            >
              {(["short", "medium", "long"] as const).map((len) => (
                <button
                  key={len}
                  type="button"
                  className={lengthPill(length === len)}
                  onClick={() => setLength(len)}
                  role="radio"
                  aria-checked={length === len}
                >
                  {len === "short" ? t.short : len === "medium" ? t.medium : t.long}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-4">
              <span className="block text-sm font-medium text-md-on-surface-variant">
                {t.genreLabel}
              </span>
              <span
                className="text-sm tabular-nums text-md-on-surface-variant"
                aria-live="polite"
              >
                {t.total}: {total} / 100
              </span>
            </div>
            <p
              className={`min-h-[1.25rem] text-xs sm:text-sm ${anchorOkVisual ? "text-md-success" : "text-md-error"}`}
              aria-live="polite"
            >
              {anchorStatusText()}
            </p>

            <ul
              className="mt-3 space-y-3"
              aria-label={t.selectedGenresAria}
            >
              {genres.map((row) => {
                const label = genreLabel(row.genre, uiLanguage);
                const pct =
                  total > 0 ? Math.round((row.weight / total) * 100) : 0;
                const sliderStyle = {
                  "--val": row.weight,
                } as CSSProperties;
                return (
                  <li
                    key={row.genre}
                    className="flex flex-col gap-3 rounded-2xl border border-md-outline-variant/40 bg-md-surface/50 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={row.genre}
                          onChange={(e) =>
                            changeGenre(row.genre, e.target.value as Genre)
                          }
                          className="max-w-full rounded-lg border border-md-outline bg-md-surface px-3 py-2 text-base font-medium text-md-on-surface"
                          aria-label={label}
                        >
                          {ALL_GENRES.map((g) => (
                            <option
                              key={g}
                              value={g}
                              disabled={genres.some(
                                (x) => x.genre === g && x.genre !== row.genre,
                              )}
                            >
                              {genreLabel(g, uiLanguage)}
                            </option>
                          ))}
                        </select>
                        {genres.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeGenre(row.genre)}
                            className="text-sm font-medium text-md-error hover:underline"
                          >
                            {t.remove}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="w-full shrink-0 sm:max-w-[220px] sm:min-w-[140px]">
                      <span className="mb-1 block text-xs text-md-on-surface-variant">
                        {t.weightOf(label)} · {t.mixApprox(pct)}
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={100}
                        step={1}
                        value={row.weight}
                        onChange={(e) =>
                          onWeightChange(row.genre, Number(e.target.value))
                        }
                        className="weight-slider w-full"
                        style={sliderStyle}
                        aria-valuemin={1}
                        aria-valuemax={100}
                        aria-valuenow={row.weight}
                        aria-label={t.weightOf(label)}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            {genres.length === 0 && (
              <p className="mt-3 text-sm text-md-on-surface-variant">
                {t.needGenre}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-sm text-md-on-surface-variant">
                {t.addGenre}
              </span>
              <div className="flex flex-wrap gap-2">
                {ALL_GENRES.filter(
                  (g) => !genres.some((row) => row.genre === g),
                ).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGenres((prev) => {
                        if (prev.some((r) => r.genre === g)) return prev;
                        if (prev.length === 0) {
                          return [{ genre: g, weight: 100 }];
                        }
                        return addGenreFromChip(prev, g);
                      });
                    }}
                    className="rounded-full border border-md-outline px-3 py-1.5 text-sm font-medium text-md-primary hover:bg-md-primary/8"
                  >
                    {genreLabel(g, uiLanguage)}
                  </button>
                ))}
                {genres.length >= ALL_GENRES.length && (
                  <span className="text-sm text-md-on-surface-variant">
                    {t.allPicked}
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={genres.length < 2}
                onClick={() =>
                  setGenres((prev) => autoBalanceGenres(prev))
                }
                className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-full bg-md-secondary-container px-4 text-sm font-medium text-md-on-secondary-container transition-colors hover:bg-md-secondary-container/80 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t.autoBalance}
              </button>
            </div>

            {blendCount > 4 && (
              <p className="mt-3 text-sm text-md-on-surface-variant">
                {t.blendWarning}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!canGenerate}
              onClick={() => void runGenerate()}
              className="inline-flex h-12 items-center justify-center rounded-full bg-md-primary px-8 text-sm font-medium text-md-on-primary shadow-sm transition-[box-shadow,transform,background-color] duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-md-primary/90 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-sm"
            >
              {loading ? t.generating : t.generate}
            </button>
            {result && !loading && (
              <button
                type="button"
                onClick={() => void runGenerate()}
                className="inline-flex h-12 items-center justify-center rounded-full border border-md-outline px-6 text-sm font-medium text-md-primary hover:bg-md-primary/8"
              >
                {t.regenerate}
              </button>
            )}
            {error && (
              <span className="text-sm text-md-error" role="alert">
                {error}
              </span>
            )}
          </div>
        </section>

        {(loading || result) && (
          <section
            key={resultKey}
            className={`result-card mb-10 rounded-3xl bg-md-surface-container p-6 shadow-sm transition-shadow duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:shadow-md sm:p-8 ${result && !loading ? "is-entering" : ""}`}
            aria-live="polite"
          >
            {loading && (
              <div className="space-y-3" aria-busy="true">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-5 animate-pulse rounded-xl bg-md-surface-container-high"
                  />
                ))}
              </div>
            )}

            {result && !loading && (
              <>
                <div
                  className="mb-4 flex flex-wrap gap-2"
                  aria-label={t.genreLabel}
                >
                  {result.genres.map((g) => (
                    <span
                      key={g.genre}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        g.genre === result.primaryGenre
                          ? "bg-md-primary text-md-on-primary"
                          : "bg-md-surface-container-high text-md-on-surface"
                      }`}
                    >
                      {genreLabel(g.genre, result.language)} {g.weight}%
                      {g.genre === result.primaryGenre && (
                        <span className="ml-1 opacity-90">
                          · {t.primaryGenreLabel}
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <h2 className="mb-5 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                  {result.title?.trim() ||
                    (result.language === "id"
                      ? "Brief cerita kamu"
                      : "Your story brief")}
                </h2>

                <dl className="space-y-5">
                  <div>
                    <dt className="mb-1 text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
                      {UI[result.language].setting}
                    </dt>
                    <dd className="leading-relaxed text-md-on-surface">
                      {result.setting}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
                      {UI[result.language].protagonist}
                    </dt>
                    <dd className="leading-relaxed text-md-on-surface">
                      {result.protagonist}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
                      {UI[result.language].goal}
                    </dt>
                    <dd className="leading-relaxed text-md-on-surface">
                      {result.goal}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
                      {UI[result.language].conflict}
                    </dt>
                    <dd className="leading-relaxed text-md-on-surface">
                      {result.conflict}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[11px] uppercase tracking-[0.08em] text-md-on-surface-variant">
                      {UI[result.language].toneHint}
                    </dt>
                    <dd className="leading-relaxed italic text-md-on-surface">
                      {result.toneHint}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 border-t border-md-outline-variant pt-4 text-sm text-md-on-surface-variant">
                  {UI[result.language].length}: {UI[result.language][result.length]} ·{" "}
                  {result.lengthGuidance}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => void runGenerate()}
                    className="inline-flex h-11 items-center justify-center rounded-full bg-md-primary px-6 text-sm font-medium text-md-on-primary shadow-sm transition-[box-shadow,transform] hover:bg-md-primary/90 hover:shadow-md active:scale-95"
                  >
                    {t.regenerate}
                  </button>
                  <button
                    type="button"
                    onClick={() => void copyResult()}
                    className="inline-flex h-11 items-center justify-center rounded-full bg-md-secondary-container px-6 text-sm font-medium text-md-on-secondary-container hover:bg-md-secondary-container/80"
                  >
                    {copyFlash ? t.copied : t.copy}
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        <footer className="pb-10 text-center text-xs text-md-on-surface-variant">
          {t.footer}
        </footer>
      </main>
    </div>
  );
}

function addGenreFromChip(prev: GenreRow[], g: Genre): GenreRow[] {
  const n = prev.length;
  const share = Math.floor(100 / (n + 1));
  const rest = 100 - share;
  const sum = totalWeight(prev);
  const scaled = prev.map((row) => ({
    ...row,
    weight: Math.max(1, Math.round((row.weight * rest) / Math.max(1, sum))),
  }));
  return normalizeGenreWeights([...scaled, { genre: g, weight: share }]);
}
