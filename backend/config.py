"""Application configuration — loads .env from project root."""

import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from project root (one level up from backend/)
_env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(_env_path)

# ─── API Keys ─────────────────────────────────────────────────────────
HUGGINGFACE_TOKEN: str = os.getenv("HUGGINGFACEHUB_API_TOKEN", "")
FINNHUB_API_KEY: str = os.getenv("VITE_FINNHUB_API_KEY", "")

# ─── Ollama ───────────────────────────────────────────────────────────
OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "qwen2.5-coder:7b")

# ─── Embeddings ───────────────────────────────────────────────────────
EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2")

# ─── ChromaDB ─────────────────────────────────────────────────────────
CHROMA_DIR: str = os.getenv(
    "CHROMA_DIR",
    str(Path(__file__).resolve().parent / "data" / "chroma_db"),
)

# ─── Document Processing ─────────────────────────────────────────────
UPLOAD_DIR: str = os.getenv(
    "UPLOAD_DIR",
    str(Path(__file__).resolve().parent / "data" / "uploads"),
)
CHUNK_SIZE: int = int(os.getenv("CHUNK_SIZE", "1000"))
CHUNK_OVERLAP: int = int(os.getenv("CHUNK_OVERLAP", "200"))

# ─── Ensure data directories exist ───────────────────────────────────
os.makedirs(CHROMA_DIR, exist_ok=True)
os.makedirs(UPLOAD_DIR, exist_ok=True)
