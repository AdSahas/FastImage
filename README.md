# AI Image Studio (Generate + Edit)

A full-stack prototype for generating and editing images using a unified prompt-based AI pipeline. It supports automatic intent routing, file uploads, and a modern frontend UI for interacting with AI image workflows.

---

## 🚀 Features

- Text-to-image generation
- Image editing via prompt + upload
- Automatic routing (generate vs edit)
- Express backend API
- File-based output system
- Modern frontend (glassmorphism UI)
- Live image preview with loading states
- Debug endpoints for development

---

## 🧠 Architecture Overview

Frontend  
↓ (FormData: prompt + optional image)  
POST /process  
↓  
Express Server  
↓  
routeIntent(prompt, hasImage)  
↓  
┌──────────────────┬──────────────────┐  
│ generateImage()  │   editImage()    │  
└──────────────────┴──────────────────┘  
↓  
outputs/  
↓  
Frontend renders returned URL  

---

## 📁 Project Structure

backend/  
  server.js  
  ai.js  
  orchestrator.js  

frontend/  
  index.html  

outputs/  
uploads/  

---

## ⚙️ Setup

### Install dependencies

npm install express multer cors dotenv openai

---

### Create .env

OPENAI_API_KEY=your_api_key_here
PORT=3000

---

### Start backend

node backend/server.js

Server runs at:
http://localhost:3000

---

### Run frontend

npx serve frontend

---

## 🔌 API Reference

POST /process

Request (multipart/form-data):
- prompt (string)
- image (file optional)

Response:
{
  "success": true,
  "mode": "generate | edit",
  "prompt": "processed prompt",
  "file": "outputs/file.png",
  "url": "http://localhost:3000/outputs/file.png"
}

---

## 🧠 Intent Routing

- No image → generateImage()
- Image provided → editImage()

Handled in orchestrator.js

---

## 🖼 Output System

outputs/ directory served statically:
http://localhost:3000/outputs/<filename>

---

## 🧪 Debug Endpoints

GET /health  
GET /routes  

---

## 🎨 Frontend UI

- Dark glassmorphism design
- Prompt input + image upload
- Loading spinner
- Smooth transitions
- Cache-busted image loading
- Error handling UI

---

## ⚠️ Known Limitations

- No job queue
- No database
- No authentication
- File-based storage only
- Not production ready

---

## 📂 Git Setup

outputs/*
uploads/*
!outputs/.gitkeep
!uploads/.gitkeep

Create:
touch outputs/.gitkeep
touch uploads/.gitkeep

---

## 🔧 Future Improvements

- Job queue
- WebSockets
- Image history
- Multi-model routing
- Cloud storage
- Auth system

---

## 🧩 Tech Stack

Node.js, Express, Multer, OpenAI API, Vanilla JS
