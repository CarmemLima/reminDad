import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const chat = ai.chats.create({
  model: "gemini-3.8-flash",
  config: {
    systemInstruction:
      "Responda em português de forma clara, direta e útil. Mantenha o contexto da conversa.",
    temperature: 0.5,
  },
});

const rl = readline.createInterface({ input, output });

console.log(
  "Chat com histórico iniciado. Digite 'sair' para encerrar ou 'historico' para ver as mensagens.\n"
);

while (true) {
  const mensagem = await rl.question("Você: ");
  const comando = mensagem.trim().toLowerCase();

  if (comando === "sair") {
    break;
  }

  if (!mensagem.trim()) {
    continue;
  }

  if (comando === "historico") {
    const historico = await chat.getHistory();
    console.log(`\nTotal de turnos no histórico: ${historico.length}\n`);
    continue;
  }

  try {
    const resposta = await chat.sendMessage({
      message: mensagem,
    });

    console.log(`\nIA: ${resposta.text}\n`);
  } catch (erro) {
    console.error("\nErro ao enviar mensagem:", erro.message, "\n");
  }
}

rl.close();