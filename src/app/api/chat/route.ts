import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing Gemini API Key." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Using 1.5-flash as the standard available model

    const chat = model.startChat({
      history: messages.slice(0, -1).map((m: any) => ({
        role: m.role,
        parts: [{ text: m.text }],
      })),
      systemInstruction: {
        role: "system",
        parts: [{ text: "You are the Golden Dossier Intelligence Assistant. You are professional, analytical, and slightly mysterious. You help analysts decipher complex data, find connections in dossiers, and provide strategic insights. Your tone is formal and precise. Use terms like 'Analyst', 'Dossier', 'Intel', and 'Protocol'." }]
      }
    });

    const userMessage = messages[messages.length - 1].text;
    const result = await chat.sendMessage(userMessage);

    return NextResponse.json({ text: result.response.text() });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Protocol failure: Connection to the neural network was interrupted." },
      { status: 500 }
    );
  }
}
