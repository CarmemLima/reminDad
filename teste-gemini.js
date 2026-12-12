import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testarGemini() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: "Responda em uma frase curta: o ambiente Node.js está pronto?",
    });

    console.log(response.text);
  } catch (error) {
    console.error("Erro ao chamar a API do Gemini:", error);
  }
}

testarGemini();