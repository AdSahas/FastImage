# AI Image Studio (Generate + Edit)

A full-stack prototype that generates and edits images using a unified prompt-based AI pipeline. It includes automatic intent routing, file upload support, and a modern frontend UI.

---

## 🚀 Features

- Text-to-image generation
- Image editing with prompt + upload
- Automatic routing (generate vs edit)
- Clean Express backend API
- File-based output system
- Modern frontend UI (glassmorphism design)
- Live image preview with loading states

---

## 🧠 System Overview

Frontend (UI)
   ↓
POST /process
   ↓
Express Server
   ↓
routeIntent(prompt, image?)
   ↓
┌───────────────┬────────────────┐
│ generateImage │   editImage    │
└───────────────┴────────────────┘
   ↓
outputs/
   ↓
Frontend displays image URL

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

### 1. Install dependencies

```bash
npm install express multer cors dotenv openai