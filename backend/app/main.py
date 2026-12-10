import os
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.services.ai_analyzer import analyze_notice
from app.services.chat_service import ask_notice
from app.services.pdf_extractor import extract_text_from_pdf

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

app = FastAPI(title="CampusPulse AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:5173")],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    notice_text: str
    question: str


@app.get("/api/health")
def health():
    return {"status": "ok", "app": "CampusPulse AI"}


@app.post("/api/upload")
async def upload_notice(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Please upload a PDF file.")

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File is larger than 10 MB.")

    try:
        text = extract_text_from_pdf(contents)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error))

    try:
        analysis = analyze_notice(text)
    except Exception as error:
        raise HTTPException(status_code=502, detail=f"AI analysis failed: {error}")

    return {
        "filename": file.filename,
        "characters": len(text),
        "text": text,
        "analysis": analysis,
    }


@app.post("/api/chat")
def chat(request: ChatRequest):
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Please enter a question.")

    try:
        answer = ask_notice(request.notice_text, request.question)
    except Exception as error:
        raise HTTPException(status_code=502, detail=f"Chat failed: {error}")

    return {"answer": answer}