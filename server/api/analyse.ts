import type { Request, Response } from "express";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyseHandler(req: Request, res: Response) {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const prompt = `
You are a UPSC Prelims expert.

Analyse the topic: "${topic}"

Return STRICT JSON in this format only:
{
  "high_priority": ["point 1", "point 2", "point 3"],
  "medium_priority": ["point 1", "point 2"],
  "low_priority": ["point 1"],
  "missing_but_important": ["missing 1", "missing 2", "missing 3"],
  "pyqs": [
    {
      "question": "Sample question?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "A"
    },
    {
      "question": "Another question?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "B"
    }
  ]
}

Facts must be historically accurate.
No extra text, only valid JSON.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a UPSC Prelims expert. Return only valid JSON." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
    });

    const text = completion.choices[0]?.message?.content || "{}";
    const parsed = JSON.parse(text);

    return res.status(200).json(parsed);

  } catch (error) {
    console.error("OpenAI API Error:", error);
    return res.status(500).json({ error: "AI analysis failed" });
  }
}
