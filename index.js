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
const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history:[],
})

async function main() {
    const userproblem=readlineSync.question("ask me anything-->");
    const response = await chat.sendMessage({
    message: userproblem,
  });
    console.log("\n")
    console.log(response.text);
    console.log("\n")
    main();
}
main();