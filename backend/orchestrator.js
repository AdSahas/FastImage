import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function routeIntent(userPrompt, hasImage = false) {
  const system = `
You are an intent router for an image generation system.

Decide whether the user wants:
1. generate a new image (no reference image needed)
2. edit an existing image (requires image)

Return STRICT JSON ONLY:
{
  "mode": "generate" | "edit",
  "prompt": string,
  "needsImage": boolean
}

Rules:
- If user mentions modifying, changing, editing, improving → edit
- If user describes creating from scratch → generate
- Rewrite prompt to be clean, visual, and explicit
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: system },
      { role: "user", content: userPrompt },
    ],
    temperature: 0,
  });

  const text = response.choices[0].message.content;

  return JSON.parse(text);
}