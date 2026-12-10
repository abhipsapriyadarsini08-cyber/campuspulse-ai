import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

CHAT_PROMPT = """You are CampusPulse AI, an assistant that answers questions about a college notice.

Rules:
- Answer ONLY using the notice text below.
- If the answer is not in the notice, reply exactly: "This is not specified in the notice."
- Never guess dates, fees, eligibility or documents.
- Keep answers short and clear.

Notice text:
\"\"\"
{notice}
\"\"\"

Student's question: {question}
"""


def ask_notice(notice_text: str, question: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is missing. Add it to backend/.env.")

    client = genai.Client(api_key=api_key)
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=CHAT_PROMPT.format(notice=notice_text, question=question),
        config=types.GenerateContentConfig(temperature=0.2),
    )
    return response.text.strip()