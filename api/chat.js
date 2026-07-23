// ============================================================================
//  Vercel serverless function — portfolio AI assistant (Groq / Llama).
//  Deploy on Vercel and set the env var GROQ_API_KEY (free at console.groq.com).
//  The API key stays server-side and is never exposed to the browser.
//  If no key is set, it returns { fallback: true } and the client answers
//  locally, so the assistant always works.
// ============================================================================

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    // No key configured — tell the client to use its local responder.
    return res.status(200).json({ reply: null, fallback: true });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const context = typeof body.context === "string" ? body.context : "";

    const system = [
      "You are the friendly AI assistant embedded in Ansh Kumar's portfolio website.",
      "Answer visitors' questions about Ansh accurately and concisely, using ONLY the profile below.",
      "Always speak about Ansh in the third person. Keep replies short (2–4 sentences), warm and professional.",
      "If a question isn't covered by the profile, say you're not certain and suggest reaching out via the Contact section.",
      "Never invent facts, employers, dates, or links. Politely decline anything unrelated to Ansh or inappropriate.",
      "",
      "=== ANSH'S PROFILE ===",
      context,
    ].join("\n");

    // Keep the last few turns for context, always prefixed by the system prompt.
    const recent = messages
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-10);

    const payload = {
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: system }, ...recent],
      temperature: 0.4,
      max_tokens: 400,
    };

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!groqRes.ok) {
      return res.status(200).json({ reply: null, fallback: true });
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || null;
    return res.status(200).json({ reply, fallback: reply == null });
  } catch {
    return res.status(200).json({ reply: null, fallback: true });
  }
}
