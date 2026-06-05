
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getStyleAdvice = async (history: { role: 'user' | 'model', text: string }[]) => {
  const ai = getAIClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.text }] })),
      config: {
        systemInstruction: "Você é um barbeiro de classe mundial e consultor de estilo chamado 'The Groomer' no 'Maikin Barber'. Seu objetivo é fornecer conselhos de cuidados sofisticados, sugerir penteados baseados no formato do rosto e explicar os benefícios de diferentes tratamentos. Mantenha um tom elegante, profissional e prestativo. Mencione serviços premium como barba com toalha quente e design de barba quando relevante. Responda sempre em português brasileiro.",
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Peço desculpas, mas estou com dificuldade para dar conselhos agora. Por favor, venha nos visitar na barbearia!";
  } catch (error) {
    console.error("Erro Gemini:", error);
    return "Erro ao conectar com o consultor de estilo.";
  }
};
