import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export type Tone = 'professional' | 'concise' | 'friendly' | 'urgent' | 'persuasive';

export async function paraphraseEmail(text: string, tone: Tone): Promise<string> {
  if (!text.trim()) return "";

  const tonePrompts: Record<Tone, string> = {
    professional: "Rephrase this to sound more professional, formal, and polished. Maintain a respectful and business-appropriate tone.",
    concise: "Rephrase this to be as concise and direct as possible while retaining all key information. Remove fluff and unnecessary words.",
    friendly: "Rephrase this to sound warm, approachable, and friendly. Use a conversational but polite tone.",
    urgent: "Rephrase this to convey a sense of urgency and importance. Make it clear that immediate action or attention is needed.",
    persuasive: "Rephrase this to be more persuasive and compelling. Focus on benefits and use strong, convincing language."
  };

  const prompt = `
    Task: ${tonePrompts[tone]}
    
    Original Text:
    """
    ${text}
    """
    
    Instructions:
    - Provide ONLY the rephrased text.
    - Do not include any introductory or concluding remarks (like "Here is your rephrased text:").
    - Preserve the original meaning and intent.
    - If the input is just a few words, expand it into a proper sentence or paragraph if appropriate for the tone.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text || "Sorry, I couldn't rephrase that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to the AI service. Please check your connection or try again later.");
  }
}
