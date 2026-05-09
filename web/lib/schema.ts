import { z } from "zod";

export const GenreSchema = z.enum([
  "fantasy",
  "thriller",
  "romance",
  "scifi",
  "horror",
  "comedy",
]);

export type Genre = z.infer<typeof GenreSchema>;

export const GenreWeightSchema = z.object({
  genre: GenreSchema,
  weight: z.number().int().min(1).max(100),
});

export const GenerateInputSchema = z
  .object({
    promptLanguage: z.enum(["en", "id"]),
    length: z.enum(["short", "medium", "long"]),
    genres: z.array(GenreWeightSchema).min(1),
    seed: z.string().optional().nullable(),
  })
  .superRefine((data, ctx) => {
    const sum = data.genres.reduce((s, g) => s + g.weight, 0);
    if (sum !== 100) {
      ctx.addIssue({
        code: "custom",
        path: ["genres"],
        message: `Genre weights must sum to 100 (got ${sum}).`,
      });
    }
    if (!data.genres.some((g) => g.weight >= 30)) {
      ctx.addIssue({
        code: "custom",
        path: ["genres"],
        message: "At least one genre must have weight ≥ 30%.",
      });
    }
    const keys = new Set(data.genres.map((g) => g.genre));
    if (keys.size !== data.genres.length) {
      ctx.addIssue({
        code: "custom",
        path: ["genres"],
        message: "Each genre may appear only once.",
      });
    }
  });

export type GenerateInput = z.infer<typeof GenerateInputSchema>;

export const StoryPromptSchema = z.object({
  language: z.enum(["en", "id"]),
  genres: z.array(GenreWeightSchema),
  primaryGenre: GenreSchema,
  length: z.enum(["short", "medium", "long"]),
  title: z.string().optional(),
  setting: z.string().min(1),
  protagonist: z.string().min(1),
  goal: z.string().min(1),
  conflict: z.string().min(1),
  toneHint: z.string().min(1),
  lengthGuidance: z.string().min(1),
});

export type StoryPrompt = z.infer<typeof StoryPromptSchema>;
