import { createServerFn } from "@tanstack/react-start";
import { callGemini } from "@/lib/ai-gateway.server";
import { explainAlgorithmInput, senseChatInput } from "@/lib/tutor.schemas";

/**
 * Generate an AI explanation for an algorithm using Google Gemini's native
 * REST API directly. Runs server-side so the API key never reaches the browser.
 */
export const explainAlgorithm = createServerFn({ method: "POST" })
  .inputValidator((raw) => explainAlgorithmInput.parse(raw))
  .handler(async ({ data }) => {
    const apiKey = process.env["GEMINI_API_KEY"];
    if (!apiKey) throw new Error("AI is not configured.");

    const prompt = `Explain the "${data.name}" (${data.category}) algorithm to a student learning data structures and algorithms.

Summary for context: ${data.summary}

Write a clear, structured explanation in Markdown with these sections:
1. **How it works** — a step-by-step intuition.
2. **When to use it** — practical scenarios and trade-offs.
3. **Key insight** — the one idea that makes it click.

Keep it concise (under 250 words) and beginner-friendly.`;

    const content = await callGemini({
      apiKey,
      system: "You are AlgoPlayground's AI tutor. Explain algorithms clearly and accurately for students.",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    if (!content) throw new Error("The AI returned an empty response.");

    return { explanation: content };
  });

export const chatWithSense = createServerFn({ method: "POST" })
  .inputValidator((raw) => senseChatInput.parse(raw))
  .handler(async ({ data }) => {
    const apiKey = process.env["GEMINI_API_KEY"];
    if (!apiKey) throw new Error("AI is not configured.");

    const system = `You are Sense, AlgoPlayground's concise AI tutor. Help students understand data structures, algorithms, complexity, code, and the active visualization. Use Markdown and teach step by step without doing unrelated tasks.${data.algorithm ? ` The student is currently studying ${data.algorithm}.` : ""}`;

    const contents = data.messages.map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

    const answer = await callGemini({ apiKey, system, contents });
    if (!answer) throw new Error("Sense returned an empty response.");
    return { answer };
  });
