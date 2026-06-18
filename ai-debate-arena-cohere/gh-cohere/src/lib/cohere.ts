export const COHERE_MODEL = process.env.COHERE_MODEL ?? "command-r-plus-08-2024";

export async function callCohere(
  systemPrompt: string,
  userContent: string,
  maxTokens = 350
): Promise<string> {
  const apiKey = process.env.COHERE_API_KEY;
  if (!apiKey) {
    throw new Error(
      "COHERE_API_KEY не задан. Получить бесплатно: https://dashboard.cohere.com/api-keys"
    );
  }

  const response = await fetch("https://api.cohere.com/v2/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey,
    },
    body: JSON.stringify({
      model: COHERE_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent },
      ],
      max_tokens: maxTokens,
    }),
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => "");
    throw new Error(
      "Cohere API error " + response.status + ": " + errBody.slice(0, 300)
    );
  }

  const data = await response.json();
  const text = data?.message?.content?.[0]?.text;
  if (typeof text !== "string") {
    throw new Error("Cohere вернул ответ без текстового содержимого.");
  }
  return text.trim();
}
