import json
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

# You can change this model in backend/.env with GEMINI_MODEL=...
MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

PROMPT_TEMPLATE = """You are an assistant that helps college students understand college notices.
Read the notice text below and return ONLY a JSON object with this exact structure:

{
  "summary": "A simple English summary: what the notice is about and why it matters (3-4 sentences)",
  "who_should_act": "Which students should pay attention to this notice",
  "deadlines": [{"label": "what the date is for", "date": "the date as written, or 'Not mentioned'"}],
  "eligibility": ["each eligibility condition stated in the notice"],
  "required_documents": ["each document the notice asks for"],
  "action_checklist": ["short actionable steps a student should take"]
}

Rules:
- Use only information written in the notice. Never invent details.
- If a section is not mentioned in the notice, use an empty list, or "Not mentioned" for text fields.
- Keep every item short and clear.

Notice text:
"""


def analyze_notice(notice_text: str) -> dict:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is missing. Add it to backend/.env.")

    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=PROMPT_TEMPLATE + notice_text,
        config=types.GenerateContentConfig(response_mime_type="application/json"),
    )
    return json.loads(response.text)