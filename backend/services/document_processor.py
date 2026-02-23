"""Document processor — parses PDF, DOCX, XLSX into text chunks with metadata."""

import logging
from pathlib import Path
from dataclasses import dataclass, field

from langchain.text_splitter import RecursiveCharacterTextSplitter

import config

logger = logging.getLogger(__name__)


@dataclass
class ProcessedDocument:
    doc_id: str
    doc_name: str
    pages: int
    chunks: list[str] = field(default_factory=list)
    metadatas: list[dict] = field(default_factory=list)


# ─── Parsers ──────────────────────────────────────────────────────────

def _parse_pdf(file_path: Path) -> list[tuple[str, int]]:
    """Extract text from each PDF page using PyMuPDF."""
    import fitz

    doc = fitz.open(str(file_path))
    pages: list[tuple[str, int]] = []
    for i, page in enumerate(doc):
        text = page.get_text().strip()
        if text:
            pages.append((text, i + 1))
    doc.close()
    return pages


def _parse_docx(file_path: Path) -> list[tuple[str, int]]:
    """Return paragraphs from DOCX. Page numbers approximated."""
    from docx import Document

    doc = Document(str(file_path))
    full_text: list[str] = []
    for para in doc.paragraphs:
        text = para.text.strip()
        if text:
            full_text.append(text)

    # DOCX doesn't have real page numbers — group ~3000 chars per "page"
    combined = "\n".join(full_text)
    page_size = 3000
    pages: list[tuple[str, int]] = []
    for i in range(0, len(combined), page_size):
        chunk = combined[i : i + page_size]
        if chunk.strip():
            pages.append((chunk, (i // page_size) + 1))
    return pages


def _parse_xlsx(file_path: Path) -> list[tuple[str, int]]:
    """Convert each sheet in XLSX to readable text."""
    import pandas as pd

    xls = pd.ExcelFile(str(file_path))
    pages: list[tuple[str, int]] = []
    for idx, sheet_name in enumerate(xls.sheet_names):
        df = pd.read_excel(xls, sheet_name=sheet_name)
        # Convert to markdown-like text representation
        text_parts = [f"Sheet: {sheet_name}"]
        text_parts.append(df.to_string(index=False))
        text = "\n".join(text_parts)
        if text.strip():
            pages.append((text, idx + 1))
    return pages


# ─── Main Processor ──────────────────────────────────────────────────

PARSERS = {
    ".pdf": _parse_pdf,
    ".docx": _parse_docx,
    ".xlsx": _parse_xlsx,
}


def process_document(file_path: Path, doc_id: str) -> ProcessedDocument:
    """Parse a document file and split into chunks with metadata."""
    suffix = file_path.suffix.lower()
    parser = PARSERS.get(suffix)
    if not parser:
        raise ValueError(f"Unsupported file type: {suffix}")

    logger.info(f"Parsing {file_path.name} ({suffix})")
    page_texts = parser(file_path)

    if not page_texts:
        raise ValueError(f"No text extracted from {file_path.name}")

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.CHUNK_SIZE,
        chunk_overlap=config.CHUNK_OVERLAP,
        separators=["\n\n", "\n", ". ", " ", ""],
    )

    all_chunks: list[str] = []
    all_metadatas: list[dict] = []
    chunk_index = 0

    for text, page_num in page_texts:
        splits = splitter.split_text(text)
        for split in splits:
            all_chunks.append(split)
            all_metadatas.append({
                "doc_id": doc_id,
                "doc_name": file_path.name,
                "page": page_num,
                "chunk_index": chunk_index,
            })
            chunk_index += 1

    logger.info(
        f"Processed {file_path.name}: {len(page_texts)} pages, {len(all_chunks)} chunks"
    )

    return ProcessedDocument(
        doc_id=doc_id,
        doc_name=file_path.name,
        pages=len(page_texts),
        chunks=all_chunks,
        metadatas=all_metadatas,
    )
