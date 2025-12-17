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
    You are a senior UPSC Prelims examiner, historian, and question-setter.

    Analyse the topic: "${topic}"

    Your task is NOT to summarise history.
    Your task is to extract EXAMINABLE DEPTH that differentiates serious aspirants from average ones.

    Follow these rules strictly:

    GENERAL RULES:
    - Each bullet must be a COMPLETE, PRECISE fact (not vague phrases).
    - Prefer cause–effect, decline/reasoning, uniqueness, exceptions, first/last, comparison angles.
    - Avoid narrative language. Think like an examiner, not a teacher.
    - Where possible, hint at how a fact can be converted into an MCQ trap.

    HIGH PRIORITY (8–12 points):
    - Only facts with high UPSC Prelims probability.
    - Include:
      • administrative changes
      • political consequences
      • economic/fiscal implications
      • cultural or institutional significance (only if examinable)
    - Focus on WHY the topic matters, not just WHAT happened.

    MEDIUM PRIORITY (6–10 points):
    - Supporting but examinable details.
    - Context that helps eliminate options in MCQs.
    - Lesser-known but factual details often used as distractors.

    LOW PRIORITY / CAN SKIP (3–6 points):
    - Information that is correct but rarely asked directly.
    - Succession trivia, generic character descriptions, narrative facts.

    WHAT’S MISSING BUT IMPORTANT (5–8 points):
    - Angles aspirants usually ignore.
    - Cross-linkages with:
      • polity
      • economy
      • culture
      • governance
    - Common UPSC traps or commonly confused facts.

    PYQs:
    - Create 3–5 UPSC-style MCQs.
    - Use statement-based or match-the-following format.
    - Options must be close, overlapping, and confusing.
    - Clearly mark the correct option (A/B/C/D).
    - Questions should test analytical understanding, not memory alone.

    Return STRICT JSON ONLY in the format below.
    Do NOT add explanations outside JSON.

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

    All facts must be historically accurate.
    If unsure about a fact, OMIT it.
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
