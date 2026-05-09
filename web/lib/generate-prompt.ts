import type { GenerateInput } from "./schema";

const LENGTH_WORDS: Record<
  GenerateInput["length"],
  { en: string; id: string }
> = {
  short: { en: "about 600–900 words", id: "sekitar 600–900 kata" },
  medium: { en: "about 1,200–1,800 words", id: "sekitar 1.200–1.800 kata" },
  long: { en: "about 2,500–3,500 words", id: "sekitar 2.500–3.500 kata" },
};

export function buildSystemPrompt(): string {
  return [
    "You are a creative writing coach. Output a single JSON object only, no markdown fences.",
    "The JSON must match this TypeScript shape:",
    "{",
    '  language: "en" | "id",',
    "  genres: Array<{ genre: string; weight: number }>,",
    '  primaryGenre: "fantasy" | "thriller" | "romance" | "scifi" | "horror" | "comedy",',
    '  length: "short" | "medium" | "long",',
    "  title?: string,",
    "  setting: string,",
    "  protagonist: string,",
    "  goal: string,",
    "  conflict: string,",
    "  toneHint: string,",
    "  lengthGuidance: string,",
    "}",
    "Rules:",
    "- language must equal the user's promptLanguage.",
    "- genres must echo the input list (same genres and weights), sorted by weight descending.",
    "- primaryGenre must be the genre with the highest weight (ties: first in the sorted list).",
    "- toneHint must explicitly reflect the percentage blend (e.g. '60% comedy backbone, 30% romance subplot, 10% fantasy flavor').",
    "- All story fields (setting, protagonist, goal, conflict) must be written entirely in the requested language (en OR id), with no mixed-language sentences.",
    "- Be specific and actionable; avoid generic 'write a story about' fluff.",
    "- lengthGuidance should state the word-range target in the requested language.",
  ].join("\n");
}

export function buildUserMessage(input: GenerateInput): string {
  const words = LENGTH_WORDS[input.length][input.promptLanguage];
  return [
    `promptLanguage: ${input.promptLanguage}`,
    `length: ${input.length} (${words})`,
    `genres (weights, must sum to 100): ${JSON.stringify(input.genres)}`,
    input.seed ? `seed / extra hint: ${input.seed}` : null,
    "",
    "Generate one refined story-writing prompt as JSON.",
  ]
    .filter(Boolean)
    .join("\n");
}
