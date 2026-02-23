"""RAG chain — orchestrates retrieval, market data, and LLM generation."""

from __future__ import annotations

import logging
from typing import Optional
from langchain_ollama import ChatOllama
from langchain_core.messages import SystemMessage, HumanMessage

import config
from services import embeddings, vector_store, finnhub_tool
from models.schemas import QueryResponse, Citation, QueryMetrics

logger = logging.getLogger(__name__)

_llm: Optional[ChatOllama] = None


def get_llm() -> ChatOllama:
    """Lazy-initialize the Ollama LLM."""
    global _llm
    if _llm is None:
        logger.info(f"Connecting to Ollama model: {config.OLLAMA_MODEL}")
        _llm = ChatOllama(
            model=config.OLLAMA_MODEL,
            base_url=config.OLLAMA_BASE_URL,
            temperature=0.3,
        )
        logger.info("Ollama LLM ready")
    return _llm


SYSTEM_PROMPT = """You are FinRAG, an expert financial analyst AI assistant. Your job is to answer the user's financial questions accurately using the provided context.

RULES:
1. ONLY use information from the document context and market data provided below. Do not hallucinate or make up data.
2. When citing information, mention which document and page it came from.
3. If the context doesn't contain enough information to fully answer, say so clearly.
4. Format your response clearly with bullet points, bold text, and sections as needed.
5. If live market data is provided, incorporate it naturally into your analysis.
6. Be precise with numbers — don't round unless asked.
7. If asked to compare uploaded document data with live market data, do so analytically.

DOCUMENT CONTEXT:
{context}

{market_data}
"""


async def answer_query(query: str) -> QueryResponse:
    """Run the full RAG pipeline: embed → retrieve → augment → generate."""

    # 1. Check if any documents are in the store
    total_chunks = vector_store.get_total_chunks()
    if total_chunks == 0:
        return QueryResponse(
            content="No documents have been uploaded yet. Please upload financial documents (PDF, DOCX, or XLSX) first, then I can answer your questions based on their content.",
            citations=[],
            metrics=QueryMetrics(confidence=0.0, sources=0),
        )

    # 2. Embed the query
    query_embedding = embeddings.embed_query(query)

    # 3. Retrieve relevant chunks from ChromaDB
    results = vector_store.query(query_embedding, n_results=6)

    documents = results.get("documents", [[]])[0]
    metadatas = results.get("metadatas", [[]])[0]
    distances = results.get("distances", [[]])[0]

    if not documents:
        return QueryResponse(
            content="I couldn't find any relevant information in the uploaded documents for your query. Try rephrasing your question or uploading more relevant documents.",
            citations=[],
            metrics=QueryMetrics(confidence=0.0, sources=0),
        )

    # 4. Build context from retrieved chunks
    context_parts: list[str] = []
    citations: list[Citation] = []
    seen_citations: set[tuple[str, int]] = set()

    for doc_text, meta, dist in zip(documents, metadatas, distances):
        doc_name = meta.get("doc_name", "Unknown")
        page = meta.get("page", 0)
        context_parts.append(
            f"[Source: {doc_name}, Page {page}]\n{doc_text}"
        )
        key = (doc_name, page)
        if key not in seen_citations:
            seen_citations.add(key)
            citations.append(Citation(doc=doc_name, page=page))

    context = "\n\n---\n\n".join(context_parts)

    # 5. Optionally fetch live market data
    market_data = ""
    if finnhub_tool.is_market_query(query):
        symbols = finnhub_tool.detect_symbols(query)
        if symbols:
            try:
                market_data = await finnhub_tool.fetch_market_context(symbols)
            except Exception as e:
                logger.warning(f"Failed to fetch market data: {e}")
                market_data = "(Live market data temporarily unavailable)"

    # 6. Build the prompt
    system_text = SYSTEM_PROMPT.format(
        context=context,
        market_data=market_data if market_data else "(No live market data requested)",
    )

    # 7. Call the LLM
    llm = get_llm()
    try:
        response = await llm.ainvoke([
            SystemMessage(content=system_text),
            HumanMessage(content=query),
        ])
        answer = response.content
    except Exception as e:
        logger.error(f"LLM generation failed: {e}")
        return QueryResponse(
            content=f"I encountered an error generating a response. Please make sure Ollama is running (`ollama serve`) with the model `{config.OLLAMA_MODEL}` pulled. Error: {str(e)}",
            citations=[],
            metrics=QueryMetrics(confidence=0.0, sources=0),
        )

    # 8. Calculate confidence based on retrieval distances (cosine: 0=identical, 2=opposite)
    if distances:
        avg_distance = sum(distances) / len(distances)
        # Convert cosine distance to confidence: 0 dist → 1.0, 1.0 dist → 0.5, 2.0 dist → 0.0
        confidence = max(0.0, min(1.0, 1.0 - (avg_distance / 2.0)))
    else:
        confidence = 0.5

    return QueryResponse(
        content=answer,
        citations=citations,
        metrics=QueryMetrics(
            confidence=round(confidence, 2),
            sources=len(seen_citations),
        ),
    )
