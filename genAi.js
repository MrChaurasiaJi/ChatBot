import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
dotenv.config();

const ai= new GoogleGenAI({apiKey:process.env.API_KEY || process.env.api_key});
// const response=await ai.models.generateContent({
//     instructions:"give answer in one word",
//     model:"gemini-3-flash-preview",
//     contents:"12+12"
    
// });
const response=await ai.models.generateContent({
    models:"gemini-3-flash-preview",
    contents:[
        {
            role:"user",
            parts:[{text:"what is coding"}],
        },
    ],
});
console.log(response.text);