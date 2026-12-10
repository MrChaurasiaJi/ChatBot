import { GoogleGenAI } from "https://esm.sh/@google/genai";

// Initialization
function getApiKey() {
    let key = localStorage.getItem("GEMINI_API_KEY");
    if (!key) {
        key = window.prompt("Enter your Gemini API key (stored locally in your browser):")?.trim();
        if (key) {
            localStorage.setItem("GEMINI_API_KEY", key);
        }
    }
    return key;
}

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

async function getAIResponse(prompt) {
    const apiKey = getApiKey();
    if (!apiKey) {
        return "Gemini API key is required. Send a message again to enter your key.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                systemInstruction: `You are a data structure and algorithum(DSA) instructor. 
                you will only reply to the related to Data structure and algorithum. 
                you have to solve query of user in simplest way, if user ask any 
                question which is not related to data structure and algorithum, reply 
                in rudely. Example: if user ask , how are you 
                you will reply: you dump ask me some sensible question, like this message you can reply 
                anything more rudely.
                
                you have to reply him rudely if question is not related to data structure and algorithum, 
                else reply him politely with simple explanation.
                
                when user tell ok , thank you etc you speek in respective words and tell him politely and reply that he come again`,

            
            },
        });
        return response.text;
    } catch (error) {
        console.error("API Error:", error);
        if (/api[_ ]?key/i.test(error?.message || "")) {
            localStorage.removeItem("GEMINI_API_KEY");
        }
        return "I'm having trouble connecting to my brain. Ask me later.";
    }
}

function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', `${sender}-message`);
    msgDiv.textContent = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function handleSendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Disable input while loading
    userInput.value = "";
    userInput.disabled = true;
    sendBtn.disabled = true;

    appendMessage(text, 'user');

    // Show a loading state
    const loadingId = "loading-" + Date.now();
    appendMessage("Thinking...", 'ai');
    const loadingDiv = chatBox.lastElementChild;

    const aiResponse = await getAIResponse(text);
    
    // Update the "Thinking..." message with real response
    loadingDiv.textContent = aiResponse;

    // Re-enable input
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
}

sendBtn.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
});