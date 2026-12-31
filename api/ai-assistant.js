export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      mode: "catalog-engine",
      reply: null,
      note: "GEMINI_API_KEY not configured on server; client uses verified catalog filtering."
    });
  }

  try {
    const { query, catalog, lang } = req.body || {};
    const safeCatalog = Array.isArray(catalog) ? catalog.slice(0, 30) : [];
    const prompt = [
      "You are AISSAM AI SHOPPING ASSISTANT for AISSAM SHOP (Morocco, prices in MAD, Cash on Delivery).",
      "STRICT RULE: Only mention products present in the JSON catalog below. Never invent products, prices, or discounts.",
      `Reply briefly in ${lang === "fr" ? "French" : lang === "en" ? "English" : "Arabic"}.`,
      `Catalog JSON: ${JSON.stringify(safeCatalog)}`,
      `Customer message: ${String(query || "").slice(0, 400)}`
    ].join("\n\n");

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    if (!r.ok) throw new Error(`Upstream ${r.status}`);
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || null;

    return res.status(200).json({ mode: "ai-backend", reply });
  } catch {
    return res.status(200).json({
      mode: "catalog-engine",
      reply: null,
      error: "Fallback to catalog engine"
    });
  }
}
