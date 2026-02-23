"""Pydantic models for API request/response schemas."""

from pydantic import BaseModel


# ─── Document Schemas ─────────────────────────────────────────────────

class DocumentInfo(BaseModel):
    id: str
    name: str
    size: int  # bytes
    type: str  # pdf, docx, xlsx
    status: str  # processing, ready, error
    uploadedAt: str  # ISO timestamp
    pages: int
    chunks: int


# ─── Chat / Query Schemas ────────────────────────────────────────────

class QueryRequest(BaseModel):
    query: str


class Citation(BaseModel):
    doc: str
    page: int


class QueryMetrics(BaseModel):
    confidence: float
    sources: int


class QueryResponse(BaseModel):
    content: str
    citations: list[Citation]
    metrics: QueryMetrics
