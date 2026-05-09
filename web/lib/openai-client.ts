import OpenAI from "openai";

export function createOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey?.trim()) {
    throw new Error("OPENAI_API_KEY is not set");
  }
  const baseURL =
    process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1";
  return new OpenAI({ apiKey, baseURL });
}

export function getChatModel() {
  return process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
}
