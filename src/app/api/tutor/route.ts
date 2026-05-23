import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const geminiApiKey = process.env.GEMINI_API_KEY;
const gemini = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

type TutorRequest = {
  message: string;
  languageKey?: string;
  topic?: string;
};

const buildSystemPrompt = (languageKey?: string, topic?: string) => {
  const context = [
    languageKey ? `Language: ${languageKey}` : "",
    topic ? `Topic: ${topic}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  return `You are an expert coding tutor. Provide step-by-step guidance and finish with a short practice task and one MCQ. ${context}\n\nFormat the response as:\nSteps:\n1. ...\n2. ...\n3. ...\n\nPractice:\n- Prompt: ...\n- Starter: ...\n\nMCQ:\n- Question: ...\n- Options: A) ... B) ... C) ... D) ...\n- Answer: ...`;
};

const buildStubReply = (
  message: string,
  languageKey?: string,
  topic?: string
) => {
  const subject = topic || message;
  const language = languageKey ? ` (${languageKey})` : "";

  return `Offline tutor mode${language}\n\nSteps:\n1. Define the goal for ${subject}.\n2. Review the core syntax or rules that apply.\n3. Implement a small example and check the result.\n\nPractice:\n- Prompt: Create a short example that demonstrates ${subject}.\n- Starter: // Write your example here.\n\nMCQ:\n- Question: What is the first step when learning ${subject}?\n- Options: A) Memorize everything B) Build a small example C) Skip practice D) Ignore errors\n- Answer: B`;
};

const isQuotaError = (details: string) => {
  const normalized = details.toLowerCase();
  return (
    normalized.includes("quota") ||
    normalized.includes("resource_exhausted") ||
    normalized.includes("429")
  );
};

export async function POST(request: Request) {
  const isStubMode = process.env.TUTOR_MODE === "stub";
  const provider =
    process.env.TUTOR_PROVIDER ??
    (isStubMode
      ? "stub"
      : geminiApiKey
        ? "gemini"
        : process.env.OPENAI_API_KEY
          ? "openai"
          : "stub");

  const body = (await request.json()) as TutorRequest;
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  if (provider === "stub") {
    return NextResponse.json({
      reply: buildStubReply(message, body.languageKey, body.topic),
    });
  }

  if (provider === "gemini") {
    if (!gemini) {
      return NextResponse.json({
        reply: buildStubReply(message, body.languageKey, body.topic),
      });
    }

    try {
      const model = gemini.getGenerativeModel({
        model: process.env.GEMINI_MODEL ?? "gemini-1.5-flash",
      });
      const prompt = `${buildSystemPrompt(
        body.languageKey,
        body.topic
      )}\n\nUser:\n${message}`;
      const result = await model.generateContent(prompt);
      const reply = result.response.text();

      return NextResponse.json({ reply });
    } catch (error) {
      const details =
        error instanceof Error ? error.message : "Unknown error occurred.";

      if (isQuotaError(details)) {
        return NextResponse.json({
          reply: buildStubReply(message, body.languageKey, body.topic),
        });
      }

      return NextResponse.json(
        { error: "Tutor request failed.", details },
        { status: 500 }
      );
    }
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      reply: buildStubReply(message, body.languageKey, body.topic),
    });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: buildSystemPrompt(body.languageKey, body.topic) },
        { role: "user", content: message },
      ],
      temperature: 0.4,
    });

    const reply = completion.choices[0]?.message?.content ?? "";

    return NextResponse.json({ reply });
  } catch (error) {
    const details =
      error instanceof Error ? error.message : "Unknown error occurred.";
    if (isQuotaError(details)) {
      return NextResponse.json({
        reply: buildStubReply(message, body.languageKey, body.topic),
      });
    }

    return NextResponse.json(
      { error: "Tutor request failed.", details },
      { status: 500 }
    );
  }
}
