import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import readlineSync from'readline-sync';
import { text } from "stream/consumers";

dotenv.config();

const apiKey = process.env.API_KEY || process.env.api_key;
if (!apiKey) {
    console.error("Missing API_KEY in .env");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const history=[];

async function chatting(userproblem) {
history.push({
    role:'user',
    parts:[{text:userproblem}]
});

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents:history,
  });
   
  history.push({
    role:'model',
    parts:[{text:response.text}]
});
console.log("\n");
  console.log(response.text);
  console.log("\n")
}
async function main() {
    const userproblem=readlineSync.question("ask me anything-->");
    await chatting(userproblem);
    main();
}
main();