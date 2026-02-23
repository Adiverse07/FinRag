"""ChromaDB vector store wrapper — persistent storage for document embeddings."""

from __future__ import annotations

import logging
from typing import Optional
import chromadb

import config

logger = logging.getLogger(__name__)

_client: Optional[chromadb.PersistentClient] = None
_collection: Optional[chromadb.Collection] = None

COLLECTION_NAME = "finrag_documents"


def _get_collection() -> chromadb.Collection:
    """Get or create the ChromaDB collection (singleton)."""
    global _client, _collection
    if _collection is None:
        logger.info(f"Initialising ChromaDB at {config.CHROMA_DIR}")
        _client = chromadb.PersistentClient(path=config.CHROMA_DIR)
        _collection = _client.get_or_create_collection(
            name=COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"},
        )
        logger.info(
            f"ChromaDB collection '{COLLECTION_NAME}' ready — "
            f"{_collection.count()} vectors stored"
        )
    return _collection


def add_document(
    doc_id: str,
    chunks: list[str],
    metadatas: list[dict],
    embeddings: list[list[float]],
) -> None:
    """Store document chunks and their embeddings in ChromaDB."""
    collection = _get_collection()
    ids = [f"{doc_id}_chunk_{i}" for i in range(len(chunks))]
    collection.add(
        ids=ids,
        documents=chunks,
        metadatas=metadatas,
        embeddings=embeddings,
    )
    logger.info(f"Added {len(chunks)} chunks for doc {doc_id}")


def query(
    query_embedding: list[float],
    n_results: int = 5,
) -> dict:
    """Query ChromaDB for the most similar chunks."""
    collection = _get_collection()
    if collection.count() == 0:
        return {"documents": [[]], "metadatas": [[]], "distances": [[]]}
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=min(n_results, collection.count()),
        include=["documents", "metadatas", "distances"],
    )
    return results


def delete_document(doc_id: str) -> int:
    """Delete all chunks belonging to a document. Returns chunks deleted."""
    collection = _get_collection()
    # Get all IDs that belong to this document
    existing = collection.get(where={"doc_id": doc_id}, include=[])
    if existing["ids"]:
        collection.delete(ids=existing["ids"])
        logger.info(f"Deleted {len(existing['ids'])} chunks for doc {doc_id}")
        return len(existing["ids"])
    return 0


def list_document_ids() -> list[str]:
    """Get unique doc_ids stored in ChromaDB."""
    collection = _get_collection()
    if collection.count() == 0:
        return []
    all_meta = collection.get(include=["metadatas"])
    doc_ids = list({m["doc_id"] for m in all_meta["metadatas"]})
    return doc_ids


def get_total_chunks() -> int:
    """Total number of chunks in the store."""
    return _get_collection().count()
