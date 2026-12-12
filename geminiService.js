// Esse arquivo é um módulo reutilizável para interagir com a API Gemini da Google, permitindo enviar prompts e receber respostas geradas por IA. Em vez de repetir new GoogleGenAI(...) e ai.models.generateContent(...) em vários arquivos, centralize a chamada em um único serviço. Assim, se você precisar trocar o modelo, ajustar instruções ou tratar erros no futuro, altera em um lugar só.


import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/**
 * Envia um prompt para o Gemini e retorna o texto gerado.
 * @param {string} prompt - Texto ou instrução para o modelo.
 * @param {object} [options] - Configurações opcionais (instrução do sistema, etc.).
 * @returns {Promise<string>}
 */
export async function gerarRespostaIA(prompt, options = {}) {
  if (!prompt || !prompt.trim()) {
    throw new Error("O prompt não pode estar vazio.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: prompt,
    config: {
      systemInstruction: options.systemInstruction,
      temperature: options.temperature ?? 0.7,
    },
  });

  return response.text;
}