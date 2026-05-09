import { NextResponse } from "next/server";
import { buildSystemPrompt, buildUserMessage } from "@/lib/generate-prompt";
import { createOpenAIClient, getChatModel } from "@/lib/openai-client";
import { GenerateInputSchema, StoryPromptSchema } from "@/lib/schema";

export const runtime = "nodejs";

function extractJsonObject(text: string): unknown {
  const trimmed = text.trim();
  const fence = /^```(?:json)?\s*([\s\S]*?)```$/m.exec(trimmed);
  const body = fence ? fence[1].trim() : trimmed;
  return JSON.parse(body) as unknown;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsedIn = GenerateInputSchema.safeParse(body);
  if (!parsedIn.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsedIn.error.flatten() },
      { status: 400 },
    );
  }

  let client;
  try {
    client = createOpenAIClient();
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Config error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }

  const model = getChatModel();
  const system = buildSystemPrompt();
  const user = buildUserMessage(parsedIn.data);

  let content: string | null | undefined;
  try {
    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.9,
      response_format: { type: "json_object" },
    });
    content = completion.choices[0]?.message?.content;
  } catch (firstErr) {
    try {
      const completion = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        temperature: 0.9,
      });
      content = completion.choices[0]?.message?.content;
    } catch {
      const msg =
        firstErr instanceof Error ? firstErr.message : "Upstream error";
      return NextResponse.json({ error: msg }, { status: 502 });
    }
  }

  if (!content) {
    return NextResponse.json(
      { error: "Empty response from model" },
      { status: 502 },
    );
  }

  let raw: unknown;
  try {
    raw = extractJsonObject(content);
  } catch {
    return NextResponse.json(
      { error: "Model did not return valid JSON", raw: content.slice(0, 2000) },
      { status: 502 },
    );
  }

  const parsedOut = StoryPromptSchema.safeParse(raw);
  if (!parsedOut.success) {
    return NextResponse.json(
      {
        error: "Model JSON failed schema check",
        issues: parsedOut.error.flatten(),
        raw,
      },
      { status: 502 },
    );
  }

  return NextResponse.json(parsedOut.data);
}
