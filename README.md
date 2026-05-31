# MindCare AI - Mental Health Support & Emotional Risk Detection Assistant

**Disclaimer:** This a an app I have made just to get complete understanding how , I can integrate my app with llm's and do query to the llm directly . As I need this functionality in my **Taskpulse** app , although I have understanding of it but for more clarity, I created this simple chat app. 

## Overview
MindCare AI is a simple, realistic prototype built as an academic project to demonstrate AI's capability in providing supportive chat interactions and detecting potential emotional risks (like stress, anxiety, or self-harm ideation). When high-risk statements are detected, it proactively suggests seeking professional help.

## Features
- **Simple Chat Interface:** Clean, beginner-friendly UI using React and minimal Tailwind CSS.
- **Emotion Detection:** Analyzes input for positive, neutral, stress/anxiety, and high-risk emotional states using the Gemini API.
- **AI Response Generation:** Generates calm, supportive, and realistic short replies.
- **Risk Alert System:** Triggers emergency support warnings when sensitive/high-risk keywords are detected in user intent.
- **Ethical Safeguards:** Permanent disclaimer regarding medical advice and strict prompting to not act as a therapist.

## Tech Stack
- **Frontend:** React + Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **AI/NLP:** Google Gemini API (`gemini-2.5-flash`)

## Project Structure
- `/frontend`: Contains the React + Vite application.
- `/backend`: Contains the Node.js Express server.

## Setup Instructions

### 1. Prerequisites
- Node.js (v16+ recommended)
- A Google Gemini API Key

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add your Gemini API Key:
   ```env
   PORT=5000
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Start the backend server:
   ```bash
   npm start
   # or node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local link (usually `http://localhost:5173`) in your browser to interact with MindCare AI.

## Notes for Evaluator
- This project prioritizes functional logic over enterprise-level architecture as requested.
- No Redux, TypeScript, or complex DB schemas are used.
- The UI follows a functional, light-themed aesthetic suitable for academic submissions.
