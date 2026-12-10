# ChatBot

A collection of Node.js terminal chatbots and browser-based **DSA (Data Structures & Algorithms) Instructor** web apps built with the Google Gemini API (`@google/genai`).

## Project Structure

```text
.
├── .env.example          # Environment variable template
├── .gitignore            # Excludes node_modules/, .env, and OS/log files
├── genAi.js              # Single-prompt Node.js Gemini example
├── index.js              # Interactive CLI chatbot using ai.chats.create
├── llm.js                # Interactive CLI chatbot with manual history tracking
├── package.json          # Root Node.js dependencies
└── dsa/
    ├── dsa.mjs           # CLI DSA Instructor example with system instructions
    ├── index.html        # Simple DSA Instructor web chat UI
    ├── style.css         # Styles for index.html
    ├── script.js         # Client-side Gemini SDK logic for index.html
    ├── index1.html       # Standalone DSA Mentor Pro UI with Markdown & history sidebar
    └── package.json      # DSA subproject dependencies
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v21.7+ recommended for `process.loadEnvFile` in `dsa/dsa.mjs`, or set `API_KEY` in your environment)
- A Google Gemini API key

## Setup

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install `dsa` subproject dependencies (for `dsa/dsa.mjs`):**
   ```bash
   cd dsa
   npm install
   cd ..
   ```

3. **Configure your API key:**
   Copy `.env.example` to `.env` in the repository root and add your Gemini API key:
   ```env
   API_KEY=your_gemini_api_key_here
   ```

## Usage

### Terminal Chatbots

- **Chat session CLI (`index.js`):** Uses `ai.chats.create` to maintain conversation context automatically.
  ```bash
  node index.js
  ```

- **Manual history CLI (`llm.js`):** Tracks `user` and `model` turns in an in-memory `history` array.
  ```bash
  node llm.js
  ```

- **Single-prompt script (`genAi.js`):**
  ```bash
  node genAi.js
  ```

### DSA Instructor (`dsa/`)

The DSA Instructor uses a system instruction to answer Data Structures & Algorithms questions concisely while rejecting off-topic questions.

- **CLI script:**
  ```bash
  cd dsa
  node dsa.mjs
  ```
  `dsa.mjs` automatically reads `.env` or `../.env` when supported by your Node version, or you can run:
  ```bash
  node --env-file=../.env dsa.mjs
  ```

- **Web UIs (`dsa/index.html` and `dsa/index1.html`):**
  - `dsa/index1.html` is a standalone dark-themed interface (`DSA MENTOR PRO`) with Markdown rendering (`marked`) and an active memory sidebar.
  - `dsa/index.html` uses ES module imports (`dsa/script.js`) and should be served over HTTP (e.g., VS Code Live Server or `npx serve dsa`) rather than opened via `file://`.
  - On your first message in either browser UI, you will be prompted once for your Gemini API key, which is saved locally in your browser's `localStorage` (`GEMINI_API_KEY`).

## Security Notes

- `.env` is listed in `.gitignore` and is never committed to Git.
- Browser pages store the API key only in your local browser's `localStorage` instead of hardcoding secrets in source files.
