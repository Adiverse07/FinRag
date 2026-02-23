"""Chat / Query routes."""

import logging
from fastapi import APIRouter

from models.schemas import QueryRequest, QueryResponse
from services.rag_chain import answer_query

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["chat"])


@router.post("/query", response_model=QueryResponse)
async def query_chat(request: QueryRequest):
    """Run a RAG query against uploaded documents + optional market data."""
    logger.info(f"Query: {request.query[:80]}...")
    response = await answer_query(request.query)
    logger.info(
        f"Response generated — {len(response.citations)} citations, "
        f"confidence: {response.metrics.confidence}"
    )
    return response
