
import { GoogleGenAI, Type } from "@google/genai";
import type { ResumeAnalysis } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development and will be replaced by the environment-provided key.
  console.warn("API_KEY is not set in environment variables. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY" });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A 2-3 sentence summary of the candidate's suitability for the role.",
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of key strengths and skills from the resume that match the job description.",
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of potential weaknesses or missing qualifications based on the job description.",
    },
    suitability_score: {
      type: Type.INTEGER,
      description: "A numerical score from 0 to 100 indicating the candidate's match for the role.",
    },
    interview_questions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-4 suggested interview questions to probe the candidate's experience or weaknesses.",
    },
  },
  required: ["summary", "strengths", "weaknesses", "suitability_score", "interview_questions"],
};

export const analyzeResume = async (
  resumeText: string,
  jobDescription: string
): Promise<ResumeAnalysis> => {
  try {
    const prompt = `
      Analyze the following resume against the provided job description. 
      Provide a detailed analysis in the specified JSON format.

      **Job Description:**
      ---
      ${jobDescription}
      ---

      **Candidate's Resume:**
      ---
      ${resumeText}
      ---
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const analysisResult = JSON.parse(jsonText);
    
    // Validate the result
    if (
        typeof analysisResult.summary !== 'string' ||
        !Array.isArray(analysisResult.strengths) ||
        !Array.isArray(analysisResult.weaknesses) ||
        typeof analysisResult.suitability_score !== 'number' ||
        !Array.isArray(analysisResult.interview_questions)
    ) {
        throw new Error("Invalid JSON structure received from API.");
    }

    return analysisResult as ResumeAnalysis;

  } catch (error) {
    console.error("Error analyzing resume with Gemini API:", error);
    throw new Error("Failed to communicate with the AI analysis service.");
  }
};
