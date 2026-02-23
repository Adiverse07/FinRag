"""Document routes — upload, list, delete."""

import uuid
import shutil
import logging
from pathlib import Path
from datetime import datetime, timezone

from fastapi import APIRouter, UploadFile, File, HTTPException

import config
from models.schemas import DocumentInfo
from services import document_processor, embeddings, vector_store

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["documents"])

# In-memory document registry (persists as long as server runs;
# ChromaDB is the real source of truth for vectors)
_document_registry: dict[str, DocumentInfo] = {}

SUPPORTED_TYPES = {".pdf", ".docx", ".xlsx"}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB


@router.post("/upload", response_model=list[DocumentInfo])
async def upload_documents(files: list[UploadFile] = File(...)):
    """Upload one or more documents, process, embed, and store in ChromaDB."""
    results: list[DocumentInfo] = []

    for file in files:
        # Validate file type
        suffix = Path(file.filename or "").suffix.lower()
        if suffix not in SUPPORTED_TYPES:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type: {suffix}. Accepted: {', '.join(SUPPORTED_TYPES)}",
            )

        # Read and save file
        content = await file.read()
        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(status_code=400, detail=f"File too large: {file.filename}")

        doc_id = uuid.uuid4().hex[:12]
        save_path = Path(config.UPLOAD_DIR) / f"{doc_id}_{file.filename}"
        save_path.write_bytes(content)

        try:
            # 1. Parse & chunk
            processed = document_processor.process_document(save_path, doc_id)

            # 2. Embed chunks
            logger.info(f"Embedding {len(processed.chunks)} chunks for {file.filename}")
            chunk_embeddings = embeddings.embed_texts(processed.chunks)

            # 3. Store in ChromaDB
            vector_store.add_document(
                doc_id=doc_id,
                chunks=processed.chunks,
                metadatas=processed.metadatas,
                embeddings=chunk_embeddings,
            )

            doc_info = DocumentInfo(
                id=doc_id,
                name=file.filename or "unknown",
                size=len(content),
                type=suffix.lstrip("."),
                status="ready",
                uploadedAt=datetime.now(timezone.utc).isoformat(),
                pages=processed.pages,
                chunks=len(processed.chunks),
            )
            _document_registry[doc_id] = doc_info
            results.append(doc_info)
            logger.info(f"✓ {file.filename} uploaded: {processed.pages} pages, {len(processed.chunks)} chunks")

        except Exception as e:
            import traceback
            logger.error(f"Failed to process {file.filename}: {e}")
            logger.error(traceback.format_exc())
            # Clean up saved file on error
            save_path.unlink(missing_ok=True)
            doc_info = DocumentInfo(
                id=doc_id,
                name=file.filename or "unknown",
                size=len(content),
                type=suffix.lstrip("."),
                status="error",
                uploadedAt=datetime.now(timezone.utc).isoformat(),
                pages=0,
                chunks=0,
            )
            results.append(doc_info)

    return results


@router.get("/documents", response_model=list[DocumentInfo])
async def list_documents():
    """List all uploaded documents."""
    return list(_document_registry.values())


@router.delete("/documents/{doc_id}")
async def delete_document(doc_id: str):
    """Delete a document and its vectors from ChromaDB."""
    deleted = vector_store.delete_document(doc_id)
    _document_registry.pop(doc_id, None)

    # Also delete the file from disk
    upload_dir = Path(config.UPLOAD_DIR)
    for f in upload_dir.glob(f"{doc_id}_*"):
        f.unlink(missing_ok=True)

    return {"deleted": True, "chunks_removed": deleted}
