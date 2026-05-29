export const maxDuration = 60;

export async function POST(request) {
  const { system, prompt, useWebSearch = false, maxTokens } = await request.json();

  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    return Response.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
  }

  try {
    const controller = new AbortController();
    const timeoutMs = (maxTokens && maxTokens > 4096) ? 55000 : 45000;
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: maxTokens || 4096,
        system: system,
        ...(useWebSearch ? { tools: [{ type: "web_search_20250305", name: "web_search" }] } : {}),
        messages: [{ role: "user", content: prompt }],
      }),
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const errText = await res.text();
      return Response.json({ error: `Anthropic API ${res.status}: ${errText.substring(0, 200)}` }, { status: res.status });
    }

    const data = await res.json();
    const textBlocks = (data.content || [])
      .filter((b) => b.type === "text" && b.text)
      .map((b) => b.text)
      .join("\n");

    const cleanText = textBlocks.replace(/<\/?cite[^>]*>/g, "");

    return Response.json({ text: cleanText });
  } catch (err) {
    if (err.name === "AbortError") {
      return Response.json({ error: "Request timed out — please retry" }, { status: 504 });
    }
    return Response.json({ error: err.message }, { status: 500 });
  }
}
