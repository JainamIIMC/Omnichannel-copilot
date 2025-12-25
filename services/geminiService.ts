
import { GoogleGenAI } from "@google/genai";
import { Agent, KnowledgeItem } from "../types";

export const getGeminiResponse = async (
  prompt: string, 
  agent: Agent, 
  knowledgeItems: KnowledgeItem[]
) => {
  // Use named parameter and process.env.API_KEY directly for initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Construct context from knowledge base
  const context = knowledgeItems.length > 0 
    ? "Relevant knowledge base information:\n" + knowledgeItems.map(k => `- ${k.title}: ${k.content}`).join("\n")
    : "";

  const systemInstruction = `
    ${agent.persona}
    
    Current context:
    ${context}
    
    Guidelines:
    - Only answer based on the context or your persona's expertise.
    - If you don't know the answer, politely offer to escalate to a human.
    - Be professional and helpful.
  `;

  try {
    const response = await ai.models.generateContent({
      model: agent.model || 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    // Directly access text property from GenerateContentResponse
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
