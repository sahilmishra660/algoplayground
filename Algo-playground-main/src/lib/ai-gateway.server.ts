// Calls Google's native Generative Language API directly (the long-stable
// REST endpoint — not the newer OpenAI-compatible beta layer, which some
// accounts/keys see 404s on). Free key: https://aistudio.google.com/apikey

const MODEL = "gemini-3.6-flash";

interface GeminiContent {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function callGemini(opts: {
  apiKey: string;
  system: string;
  contents: GeminiContent[];
}): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(opts.apiKey)}`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: opts.system }] },
        contents: opts.contents,
      }),
    });
  } catch (err) {
    const cause = err instanceof Error && err.cause instanceof Error ? err.cause.message : undefined;
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Could not reach Gemini's servers (network error: ${detail}${cause ? ` — ${cause}` : ""}). Check your internet connection, VPN, or firewall/antivirus settings.`,
    );
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `Gemini API error (${res.status}): ${body.slice(0, 300) || res.statusText}`,
    );
  }

  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  return text.trim();
}
