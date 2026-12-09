import { createOpenAI } from "@ai-sdk/openai";

// Direct OpenAI access. Set OPENAI_API_KEY (and optionally AI_INSIGHTS_MODEL).
export function createInsightsModel(apiKey: string) {
  const provider = createOpenAI({ apiKey });
  return provider.responses(process.env["AI_INSIGHTS_MODEL"] ?? "gpt-5-mini");
}
