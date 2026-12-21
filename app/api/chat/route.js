import { NextResponse } from "next/server";
import { buildPortfolioSystemPrompt } from "@/lib/portfolioData";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_HISTORY_MESSAGES = 10;
const MAX_MESSAGE_LENGTH = 500;

const rateLimitStore = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

export const POST = async (req) => {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many requests right now. Please wait a few minutes or use the contact form below.",
        },
        { status: 429 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message:
            "AI assistant is not configured yet. Feel free to use the contact form or download my resume!",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];

    if (rawMessages.length === 0) {
      return NextResponse.json(
        { success: false, message: "Please enter a message." },
        { status: 400 }
      );
    }

    const recentMessages = rawMessages.slice(-MAX_HISTORY_MESSAGES);
    const lastMessage = recentMessages[recentMessages.length - 1];

    if (
      !lastMessage ||
      lastMessage.role !== "user" ||
      typeof lastMessage.content !== "string" ||
      !lastMessage.content.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid message format." },
        { status: 400 }
      );
    }

    if (lastMessage.content.trim().length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          success: false,
          message: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters).`,
        },
        { status: 400 }
      );
    }

    const contents = recentMessages
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.trim().slice(0, MAX_MESSAGE_LENGTH * 2) }],
      }));

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildPortfolioSystemPrompt() }],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 500,
        },
      }),
    });

    const data = await geminiRes.json();

    if (!geminiRes.ok) {
      return NextResponse.json(
        {
          success: false,
          message:
            "The AI assistant is temporarily unavailable. Please try again or use the contact form.",
        },
        { status: 502 }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I couldn't generate a response right now. Feel free to use the contact form below!";

    return NextResponse.json({ success: true, reply }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
};
