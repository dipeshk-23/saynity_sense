import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "";

export const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Use the standard gemini-1.5-flash model
export const geminiFlash = genAI ? genAI.getGenerativeModel({ model: "gemini-1.5-flash" }) : null;

export const hasGeminiCreds = !!apiKey;
