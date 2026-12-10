# CampusPulse AI

> Your college notices, understood in seconds.

CampusPulse AI is an AI-powered web app that turns lengthy college notices into simple, actionable information. Upload a notice PDF and get a summary, deadlines, eligibility, required documents, an action checklist, and a chatbot that answers questions using only the notice.

**Live app:** https://campuspulse-ai-sooty.vercel.app

## Features

- **Notice reader:** extracts text from uploaded PDF notices using PyMuPDF
- **Smart summary:** explains what the notice is about, who should act, and why it matters
- **Deadlines:** finds application, registration, and exam dates, and says when none are mentioned
- **Eligibility:** lists qualifications, branches, year of study, and other conditions
- **Required documents:** lists what students need to prepare
- **Action checklist:** turns the notice into tasks students can tick off
- **Ask your notice:** answers questions from the notice only, and says "not specified" when the answer is missing

## Tech stack

- **Frontend:** React, Vite, Lucide React icons (deployed on Vercel)
- **Backend:** Python, FastAPI, REST API (deployed on Render)
- **PDF processing:** PyMuPDF
- **AI:** Google Gemini API via the Google GenAI Python SDK, with structured JSON output

## Architecture

```
Browser (React)  --->  FastAPI backend  --->  PyMuPDF (text extraction)
                              |
                              +--->  Gemini API (analysis and chat)
```

- `POST /api/upload` receives a PDF, extracts its text, and returns the analysis
- `POST /api/chat` answers a question using only the notice text
- `GET /api/health` reports that the server is running

## Run locally

### Backend

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env` with your own key. Never commit this file:

```
GEMINI_API_KEY=your-key-here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Start the server:

```bash
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Project structure

```
campuspulse-ai/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── services/
│   │       ├── pdf_extractor.py
│   │       ├── ai_analyzer.py
│   │       └── chat_service.py
│   └── requirements.txt
└── frontend/
    └── src/
        ├── App.jsx
        ├── App.css
        ├── config.js
        └── components/
            ├── Chat.jsx
            └── ResultCards.jsx
```

## Limitations

- Works best on PDFs with selectable text. Scanned images are not supported yet.
- Complex layouts such as timetable grids can be read in the wrong order.
- The free hosting tier sleeps when idle, so the first request can take up to a minute.

## Built by

Abhipsa Priyadarsini, AI/ML student at VSSUT Burla, for the AI OpenBuild hackathon.
