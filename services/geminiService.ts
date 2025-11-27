import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

// Initialize safely
try {
  if (process.env.API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini Client", error);
}

export const askLibrarian = async (query: string): Promise<string> => {
  if (!aiClient) {
    return "I'm sorry, my AI connection is not configured (API Key missing).";
  }

  try {
    const response = await aiClient.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction: "You are a helpful, knowledgeable, and polite AI Librarian for a library management system called LibraFlow. Assist users with finding books, suggesting readings based on genres, summarizing famous plots, or explaining library organization concepts. Keep answers concise and relevant.",
      }
    });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while consulting my knowledge base. Please try again later.";
  }
};
