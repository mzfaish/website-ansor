
import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client following the standard configuration rules.
// Use process.env.API_KEY directly as a named parameter.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAnsorAssistantResponse = async (query: string, userContext?: any) => {
  try {
    // Generate content using the recommended model and system instruction configuration.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are AnsorBot, a virtual assistant for GP Ansor members.
      Answer questions about GP Ansor organization, member duties, and organization rules (PD/PRT).
      Context: User is ${userContext?.name} from ${userContext?.branch}.
      User query: ${query}`,
      config: {
        systemInstruction: "You are an expert on GP Ansor (Gerakan Pemuda Ansor) and Banser. Use a polite, respectful, and Islamic organizational tone (Sahabat).",
        temperature: 0.7,
      },
    });
    // Directly access the .text property from GenerateContentResponse as per updated SDK guidelines.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf Sahabat, saya sedang mengalami kendala teknis. Silakan coba lagi nanti.";
  }
};
