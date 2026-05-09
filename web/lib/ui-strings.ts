import type { Genre } from "./schema";
import type { StoryPrompt } from "./schema";

export type UILang = "en" | "id";

type Msg = {
  brand: string;
  siteLanguageLabel: string;
  promptLanguageLabel: string;
  heroBadge: string;
  heroTitle: string;
  heroSub: string;
  formHeading: string;
  lengthLabel: string;
  short: string;
  medium: string;
  long: string;
  genreLabel: string;
  addGenre: string;
  autoBalance: string;
  generate: string;
  generating: string;
  regenerate: string;
  copy: string;
  copied: string;
  copyFailed: string;
  total: string;
  anchorMissing: string;
  totalMismatch: (n: number) => string;
  needGenre: string;
  blendWarning: string;
  anchorOk: (label: string, w: number) => string;
  weightOf: (label: string) => string;
  setting: string;
  protagonist: string;
  goal: string;
  conflict: string;
  toneHint: string;
  length: string;
  remove: string;
  footer: string;
  selectedGenresAria: string;
  allPicked: string;
  genreNames: Record<Genre, string>;
  errorGeneric: string;
  mixApprox: (pct: number) => string;
  primaryGenreLabel: string;
};

export const UI: Record<UILang, Msg> = {
  en: {
    brand: "Story Prompt",
    siteLanguageLabel: "Website language",
    promptLanguageLabel: "Prompt output language",
    heroBadge: "Next.js · Material You",
    heroTitle: "Story prompts, blended your way",
    heroSub:
      "Pick genres, weight them, and get a fresh writing brief from the API—same look as the static mockup.",
    formHeading: "Compose your prompt",
    lengthLabel: "Length",
    short: "Short",
    medium: "Medium",
    long: "Long",
    genreLabel: "Genres (weighted)",
    addGenre: "Add:",
    autoBalance: "Auto-balance",
    generate: "Generate prompt",
    generating: "Generating…",
    regenerate: "Regenerate",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    total: "Total",
    anchorMissing: "At least one genre must reach 30% to anchor the tone.",
    totalMismatch: (n) => `Total must be 100 (currently ${n}).`,
    needGenre: "Pick at least one genre to begin.",
    blendWarning:
      "Aggressive blend — even with anchor, tone may dilute.",
    anchorOk: (label, w) => `Anchor: ✓ ${label} ${w}%`,
    weightOf: (label) => `${label} weight`,
    setting: "Setting",
    protagonist: "Protagonist",
    goal: "Goal",
    conflict: "Conflict",
    toneHint: "Tone hint",
    length: "Length",
    remove: "Remove",
    footer: "Next.js · API-backed · design matches storyprompt/site mockup",
    selectedGenresAria: "Selected genres",
    allPicked: "(all picked)",
    errorGeneric: "Something went wrong. Try again.",
    mixApprox: (pct) => `~${pct}% of mix`,
    primaryGenreLabel: "Primary",
    genreNames: {
      fantasy: "Fantasy",
      thriller: "Thriller",
      romance: "Romance",
      scifi: "Sci-fi",
      horror: "Horror",
      comedy: "Comedy",
    },
  },
  id: {
    brand: "Story Prompt",
    siteLanguageLabel: "Bahasa situs",
    promptLanguageLabel: "Bahasa output prompt",
    heroBadge: "Next.js · Material You",
    heroTitle: "Prompt cerita yang kamu rangkai sendiri",
    heroSub:
      "Pilih genre, atur bobotnya, dan dapatkan brief tulisan dari API—tampilan sama seperti mockup statis.",
    formHeading: "Susun prompt kamu",
    lengthLabel: "Panjang",
    short: "Pendek",
    medium: "Sedang",
    long: "Panjang",
    genreLabel: "Genre (berbobot)",
    addGenre: "Tambah:",
    autoBalance: "Auto-balance",
    generate: "Buat prompt",
    generating: "Membuat…",
    regenerate: "Ulang",
    copy: "Salin",
    copied: "Tersalin",
    copyFailed: "Gagal menyalin",
    total: "Total",
    anchorMissing:
      "Minimal satu genre harus mencapai 30% sebagai jangkar tone.",
    totalMismatch: (n) => `Total harus 100 (saat ini ${n}).`,
    needGenre: "Pilih minimal satu genre untuk mulai.",
    blendWarning:
      "Blend agresif — meski ada jangkar, tone bisa terasa diluted.",
    anchorOk: (label, w) => `Jangkar: ✓ ${label} ${w}%`,
    weightOf: (label) => `Bobot ${label}`,
    setting: "Latar",
    protagonist: "Tokoh utama",
    goal: "Tujuan",
    conflict: "Konflik",
    toneHint: "Petunjuk tone",
    length: "Panjang",
    remove: "Hapus",
    footer: "Next.js · pakai API · desain selaras mockup storyprompt/site",
    selectedGenresAria: "Genre terpilih",
    allPicked: "(semua dipilih)",
    errorGeneric: "Terjadi kesalahan. Coba lagi.",
    mixApprox: (pct) => `~${pct}% dari campuran`,
    primaryGenreLabel: "Utama",
    genreNames: {
      fantasy: "Fantasi",
      thriller: "Thriller",
      romance: "Romansa",
      scifi: "Sci-fi",
      horror: "Horor",
      comedy: "Komedi",
    },
  },
};

export function genreLabel(genre: Genre, lang: UILang): string {
  return UI[lang].genreNames[genre] ?? genre;
}

export function formatStoryClipboard(r: StoryPrompt): string {
  const lang = r.language;
  const m = UI[lang];
  const genreLine = r.genres
    .map((g) => `${genreLabel(g.genre, lang)} ${g.weight}%`)
    .join(", ");
  const lines = [
    `${lang === "id" ? "Genre" : "Genres"}: ${genreLine}`,
    `${m.length}: ${m[r.length]}`,
    r.title ? `${lang === "id" ? "Judul" : "Title"}: ${r.title}` : null,
    `${m.setting}: ${r.setting}`,
    `${m.protagonist}: ${r.protagonist}`,
    `${m.goal}: ${r.goal}`,
    `${m.conflict}: ${r.conflict}`,
    `${m.toneHint}: ${r.toneHint}`,
    `${lang === "id" ? "Panduan panjang" : "Length guidance"}: ${r.lengthGuidance}`,
  ];
  return lines.filter(Boolean).join("\n");
}
