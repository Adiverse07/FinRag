"""FinRAG Backend — FastAPI application entry point."""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.documents import router as documents_router
from routes.chat import router as chat_router

# ─── Logging ──────────────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s │ %(name)-28s │ %(levelname)-7s │ %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger("finrag")


# ─── Lifespan (startup / shutdown) ───────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Pre-load expensive models on startup."""
    logger.info("═══ FinRAG Backend starting ═══")

    # Pre-load the embedding model so the first upload is fast
    from services.embeddings import get_model
    get_model()

    # Initialise ChromaDB collection
    from services.vector_store import _get_collection
    _get_collection()

    logger.info("═══ FinRAG Backend ready ═══")
    yield
    logger.info("═══ FinRAG Backend shutting down ═══")


# ─── App ──────────────────────────────────────────────────────────────

app = FastAPI(
    title="FinRAG API",
    description="RAG-powered financial analysis backend",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS — allow Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Routes ───────────────────────────────────────────────────────────

app.include_router(documents_router)
app.include_router(chat_router)


@app.get("/api/health")
async def health():
    from services.vector_store import get_total_chunks
    return {
        "status": "ok",
        "vectors": get_total_chunks(),
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
