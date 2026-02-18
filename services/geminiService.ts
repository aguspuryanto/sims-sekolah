
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeStudentPerformance = async (studentName: string, grades: any, bkLogs: any[]) => {
  const prompt = `Analyze the student performance for ${studentName}. 
  Grades data: ${JSON.stringify(grades)}
  Counseling (BK) logs: ${JSON.stringify(bkLogs)}
  
  Please provide a summary of their academic progress and behavioral trends. Suggest areas of improvement.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert school academic counselor. Provide constructive, professional feedback based on data."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Could not generate AI analysis at this time.";
  }
};

export const generateExamQuestions = async (subject: string, topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 5 multiple-choice questions for ${subject} on the topic of ${topic}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              answer: { type: Type.STRING }
            },
            required: ["question", "options", "answer"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Question Gen Error:", error);
    return [];
  }
};
