import fitz  # PyMuPDF

MAX_PAGES = 30


def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
        if doc.page_count > MAX_PAGES:
            raise ValueError(f"PDF has {doc.page_count} pages. The limit is {MAX_PAGES}.")
        pages = [page.get_text() for page in doc]

    text = "\n".join(pages).strip()
    if not text:
        raise ValueError("No readable text found. The PDF may be a scanned image.")
    return text