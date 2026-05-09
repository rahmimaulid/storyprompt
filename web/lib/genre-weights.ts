import type { Genre } from "./schema";

export const ALL_GENRES: Genre[] = [
  "fantasy",
  "thriller",
  "romance",
  "scifi",
  "horror",
  "comedy",
];

export type GenreRow = { genre: Genre; weight: number };

export function totalWeight(genres: GenreRow[]): number {
  return genres.reduce((s, g) => s + g.weight, 0);
}

export function hasAnchor(genres: GenreRow[]): boolean {
  return genres.some((g) => g.weight >= 30);
}

export function isFormValid(genres: GenreRow[]): boolean {
  return genres.length >= 1 && totalWeight(genres) === 100 && hasAnchor(genres);
}

export function normalizeGenreWeights(rows: GenreRow[]): GenreRow[] {
  if (!rows.length) return [];
  const out: GenreRow[] = rows.map((r) => ({
    genre: r.genre,
    weight: Math.max(1, Math.round(Number(r.weight)) || 1),
  }));
  let sum = out.reduce((s, r) => s + r.weight, 0);
  while (sum > 100) {
    out.sort(
      (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
    );
    const victim = out.find((r) => r.weight > 1);
    if (!victim) break;
    victim.weight -= 1;
    sum -= 1;
  }
  while (sum < 100) {
    out.sort(
      (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
    );
    out[0].weight += 1;
    sum += 1;
  }
  out.sort(
    (a, b) => b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
  );
  if (out[0].weight < 30) {
    const boost = 30 - out[0].weight;
    out[0].weight += boost;
    sum += boost;
    out.sort(
      (a, b) => a.weight - b.weight || String(a.genre).localeCompare(String(b.genre)),
    );
    let guard = 0;
    while (sum > 100 && guard < 200) {
      guard += 1;
      const donor = out.find((r) => r.weight > 1);
      if (!donor) break;
      donor.weight -= 1;
      sum -= 1;
    }
    while (sum < 100) {
      out.sort(
        (a, b) =>
          b.weight - a.weight || String(a.genre).localeCompare(String(b.genre)),
      );
      out[0].weight += 1;
      sum += 1;
    }
  }
  return out;
}

export function autoBalanceGenres(genres: GenreRow[]): GenreRow[] {
  if (genres.length === 0) return [];
  const sorted = [...genres].sort((a, b) => b.weight - a.weight);
  if (sorted.length === 1) {
    return [{ genre: sorted[0].genre, weight: 100 }];
  }
  const rest = sorted.slice(1);
  const minReserve = rest.length;
  let top = Math.max(sorted[0].weight, 30);
  top = Math.min(top, 100 - minReserve);
  const remaining = 100 - top;
  const restSum = rest.reduce((s, g) => s + g.weight, 0);
  let scaled: GenreRow[];
  if (restSum === 0) {
    const each = Math.floor(remaining / rest.length);
    scaled = rest.map((g) => ({ ...g, weight: each }));
    let leftover = remaining - each * rest.length;
    let i = 0;
    while (leftover > 0 && scaled.length > 0) {
      scaled[i % scaled.length].weight += 1;
      leftover -= 1;
      i += 1;
    }
  } else {
    scaled = rest.map((g) => ({
      ...g,
      weight: Math.round((g.weight / restSum) * remaining),
    }));
    const newRestTotal = scaled.reduce((s, g) => s + g.weight, 0);
    const diff = remaining - newRestTotal;
    if (scaled.length > 0) scaled[0].weight += diff;
  }
  sorted[0].weight = top;
  const combined: GenreRow[] = [sorted[0], ...scaled].map((r) => ({
    genre: r.genre,
    weight: r.weight,
  }));
  return normalizeGenreWeights(combined);
}

/** Set one genre's weight and spread the remainder across others, then normalize. */
export function setGenreWeight(
  genres: GenreRow[],
  active: Genre,
  rawWeight: number,
): GenreRow[] {
  if (genres.length === 0) return [];
  if (genres.length === 1) {
    return [{ genre: genres[0].genre, weight: 100 }];
  }
  const others = genres.filter((g) => g.genre !== active);
  const maxActive = 100 - others.length;
  let w = Math.round(Number(rawWeight));
  w = Math.max(1, Math.min(maxActive, w));

  const remaining = 100 - w;
  const otherSum = others.reduce((s, g) => s + g.weight, 0);
  let scaled: GenreRow[];
  if (otherSum === 0) {
    const base = Math.floor(remaining / others.length);
    let leftover = remaining - base * others.length;
    scaled = others.map((g) => ({ ...g, weight: base }));
    for (let i = 0; leftover > 0; i += 1, leftover -= 1) {
      scaled[i % scaled.length].weight += 1;
    }
  } else {
    scaled = others.map((g) => ({
      ...g,
      weight: Math.round((g.weight / otherSum) * remaining),
    }));
    let drift = remaining - scaled.reduce((s, g) => s + g.weight, 0);
    let guard = 0;
    while (drift !== 0 && guard < 200) {
      guard += 1;
      if (drift > 0) {
        const idx = scaled.findIndex((x) => x.weight < 100);
        if (idx < 0) break;
        scaled[idx].weight += 1;
        drift -= 1;
      } else {
        const idx = scaled.findIndex((x) => x.weight > 1);
        if (idx < 0) break;
        scaled[idx].weight -= 1;
        drift += 1;
      }
    }
  }
  return normalizeGenreWeights([{ genre: active, weight: w }, ...scaled]);
}
