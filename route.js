import Anthropic from "@anthropic-ai/sdk";
import { personas } from "../../personas";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request) {
  try {
    const { message, personaId, history } = await request.json();

    const persona = personas[personaId];
    if (!persona) {
      return Response.json({ error: "Invalid persona" }, { status: 400 });
    }

    const messages = [
      ...(history || []),
      { role: "user", content: message },
    ];

    const response = await client.messages.create({
      model: "claude-opus-4-20250514",
      max_tokens: 300,
      system: persona.systemPrompt,
      messages,
    });

    return Response.json({
      reply: response.content[0].text,
      persona: persona.name,
    });
  } catch (error) {
    console.error("API error:", error);
    return Response.json({ error: "Failed to get response" }, { status: 500 });
  }
}
