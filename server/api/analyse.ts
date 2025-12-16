import type { Request } from "express";
import OpenAI from "openai";

/**
 * OpenAI client
 * Uses OPENAI_API_KEY from Replit → Secrets
 */
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

/**
 * POST /server/api/analyse
 * Body: { topic: string }
 */
export async function POST(req: Request) {
  try {
    // 1. Read request body
    const body = await req.json();
    const topic = body.topic;

    if (!topic) {
      return new Response(
        JSON.stringify({ error: "Topic is required" }),
        { status: 400 }
      );
    }

    // 2. Prompt
    const prompt = `
You are a UPSC Prelims expert.

Analyse the topic: "${topic}"

Return STRICT JSON in this format only:
{
  "high_priority": [],
  "medium_priority": [],
  "low_priority": [],
  "missing_but_important": [],
  "pyqs": [
    {
      "question": "",
      "options": ["A", "B", "C", "D"],
      "answer": ""
    }
  ]
}

Facts must be historically accurate.
No extra text.
`;

    // 3. Call OpenAI
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    // 4. Extract & parse model output
    const text = response.output_text;
    const parsed = JSON.parse(text);

    // 5. Return clean JSON to frontend
    return new Response(
      JSON.stringify(parsed),
      { status: 200 }
    );

  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "AI analysis failed" }),
      { status: 500 }
    );
  }
}
