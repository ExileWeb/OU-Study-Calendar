
import { GoogleGenAI, Type } from "@google/genai";
import { ParsingResult } from "../types";

export const parseDeadlinesWithAI = async (rawText: string): Promise<ParsingResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Parse the following text which contains Open University assessment deadlines. 
    Extract the assignment name (e.g., TMA 01, iCMA 41, EMA), the due date, the time, and the module code if available.
    Ensure dates are in YYYY-MM-DD format. If no time is specified, assume 12:00.
    
    TEXT TO PARSE:
    ${rawText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          deadlines: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "The name of the assessment, e.g. TMA 01" },
                date: { type: Type.STRING, description: "Due date in YYYY-MM-DD format" },
                time: { type: Type.STRING, description: "Due time in HH:mm format" },
                description: { type: Type.STRING, description: "Any extra notes or requirements" },
                moduleCode: { type: Type.STRING, description: "The course code, e.g. MST124" }
              },
              required: ["title", "date", "time"]
            }
          }
        },
        required: ["deadlines"]
      }
    }
  });

  try {
    const jsonStr = response.text?.trim() || '{"deadlines": []}';
    return JSON.parse(jsonStr) as ParsingResult;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Could not understand the pasted text. Please try copying a smaller or cleaner section.");
  }
};
