
import { GoogleGenAI, Type } from "@google/genai";
import { CalorieEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCalorieFeedback = async (entries: CalorieEntry[], goal: number): Promise<string> => {
  if (entries.length === 0) return "Adicione alguns registros para começar sua jornada!";

  const recentEntries = entries.slice(-5);
  const dataSummary = recentEntries.map(e => `Data: ${e.date}, Gasto: ${e.burned}, Consumo: ${e.consumed}, Saldo: ${e.net}`).join('; ');

  const prompt = `
    Como um coach de saúde amigável, analise estes registros recentes de calorias: ${dataSummary}.
    A meta diária de saldo (Gasto - Consumo) é de ${goal} kcal.
    Forneça uma dica motivacional curta (máximo 2 frases) em Português sobre o progresso do usuário.
    Seja encorajador.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });

    return response.text || "Continue focado em seus objetivos!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Mantenha o bom trabalho e continue registrando seu progresso!";
  }
};
