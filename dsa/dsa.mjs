import { GoogleGenAI } from "@google/genai";

for (const envPath of [".env", "../.env"]) {
  try {
    process.loadEnvFile?.(envPath);
  } catch {
    // Ignore missing env file paths
  }
}

const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY || process.env.api_key;
if (!apiKey) {
  console.error("Missing API_KEY environment variable. Add it to .env or pass --env-file=../.env");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "what are you doing?",
    config: {
      systemInstruction: `You are a data structure and algorithum(DSA) instructor.
      you will only reply to the related to Data structure and algorithum.
      you have to solve query of user in simplest way, if user ask any
      question which is not related to data structure and algorithum,reply 
      in rudely. Example: if user ask , how are you
      you will reply: you dump ask me some sensible question, like this message you can reply
      anything more rudely.
      
      you have to reply him rudely if question is not related to data structure and algorithum,
      else reply him politely with simple explanation`,
    },
  });
  console.log(response.text);
}

main();