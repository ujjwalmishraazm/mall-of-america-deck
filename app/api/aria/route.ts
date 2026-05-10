import { ariaSystemPrompt } from "@/lib/ariaPrompt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const formattedMessages = [
      { role: "system", content: ariaSystemPrompt },
      ...messages.map((msg: { role: string; content: string }) => ({
        role: msg.role === "assistant" ? "assistant" : "user",
        content: msg.content,
      })),
    ];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Mall of America ARIA",
      },
      body: JSON.stringify({
      model: "openai/gpt-oss-120b:free",
        messages: formattedMessages,
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    
    // Log full response to see what's coming back
    console.log("OpenRouter response:", JSON.stringify(data, null, 2));

    const message = data.choices?.[0]?.message?.content 
      || data.error?.message
      || "I'm having trouble responding right now.";

    return NextResponse.json({ message });

  } catch (error) {
    console.error("ARIA API Error:", error);
    return NextResponse.json(
      { error: "ARIA is currently unavailable." },
      { status: 500 }
    );
  }
}