"""Finnhub market data tool — server-side API calls for the RAG chatbot."""

from __future__ import annotations

import re
import logging
from typing import Optional
import httpx

import config

logger = logging.getLogger(__name__)

BASE_URL = "https://finnhub.io/api/v1"

# Common stock symbols the detector should recognize
KNOWN_SYMBOLS = {
    "AAPL", "MSFT", "GOOGL", "GOOG", "AMZN", "NVDA", "TSLA", "META",
    "BRK.B", "JPM", "V", "UNH", "JNJ", "WMT", "PG", "MA", "HD", "XOM",
    "DIS", "NFLX", "ADBE", "CRM", "AMD", "INTC", "PYPL", "BA", "GS",
    "SPY", "QQQ", "DIA", "IWM", "COST", "PEP", "KO", "MCD", "NKE",
}

MARKET_KEYWORDS = [
    "stock", "price", "market", "share", "trade", "trading", "ticker",
    "valuation", "cap", "pe ratio", "p/e", "eps", "dividend", "yield",
    "52-week", "52 week", "high", "low", "volume", "quote",
]


def detect_symbols(text: str) -> list[str]:
    """Detect stock ticker symbols in user query text."""
    # Look for explicit tickers (1-5 uppercase letters)
    potential = re.findall(r"\b([A-Z]{1,5}(?:\.[A-Z])?)\b", text.upper())
    found = [s for s in potential if s in KNOWN_SYMBOLS]

    # Also check for company names mapped to tickers
    name_map = {
        "apple": "AAPL", "microsoft": "MSFT", "google": "GOOGL",
        "alphabet": "GOOGL", "amazon": "AMZN", "nvidia": "NVDA",
        "tesla": "TSLA", "meta": "META", "facebook": "META",
        "netflix": "NFLX", "disney": "DIS", "boeing": "BA",
        "intel": "INTC", "amd": "AMD", "paypal": "PYPL",
        "jpmorgan": "JPM", "goldman": "GS", "walmart": "WMT",
    }
    lower = text.lower()
    for name, ticker in name_map.items():
        if name in lower and ticker not in found:
            found.append(ticker)

    return list(dict.fromkeys(found))  # dedupe preserving order


def is_market_query(text: str) -> bool:
    """Check if a query is related to market/stock data."""
    lower = text.lower()
    if detect_symbols(text):
        return True
    return any(kw in lower for kw in MARKET_KEYWORDS)


async def _get(endpoint: str, params: Optional[dict] = None) -> dict:
    """Make an authenticated GET request to Finnhub."""
    params = params or {}
    params["token"] = config.FINNHUB_API_KEY
    async with httpx.AsyncClient(timeout=10.0) as client:
        resp = await client.get(f"{BASE_URL}{endpoint}", params=params)
        resp.raise_for_status()
        return resp.json()


async def get_quote(symbol: str) -> dict:
    return await _get("/quote", {"symbol": symbol})


async def get_company_profile(symbol: str) -> dict:
    return await _get("/stock/profile2", {"symbol": symbol})


async def get_basic_financials(symbol: str) -> dict:
    return await _get("/stock/metric", {"symbol": symbol, "metric": "all"})


async def fetch_market_context(symbols: list[str]) -> str:
    """Fetch quotes + profiles for symbols and format as text context for LLM."""
    if not symbols:
        return ""

    parts: list[str] = ["=== LIVE MARKET DATA ==="]

    for sym in symbols[:4]:  # cap at 4 symbols to avoid rate limits
        try:
            quote = await get_quote(sym)
            parts.append(
                f"\n--- {sym} ---\n"
                f"Current Price: ${quote.get('c', 'N/A')}\n"
                f"Change: {quote.get('d', 'N/A')} ({quote.get('dp', 'N/A')}%)\n"
                f"Day High: ${quote.get('h', 'N/A')}\n"
                f"Day Low: ${quote.get('l', 'N/A')}\n"
                f"Open: ${quote.get('o', 'N/A')}\n"
                f"Previous Close: ${quote.get('pc', 'N/A')}"
            )
        except Exception as e:
            logger.warning(f"Failed to fetch quote for {sym}: {e}")
            parts.append(f"\n--- {sym} ---\n(Data unavailable)")

        try:
            profile = await get_company_profile(sym)
            if profile.get("name"):
                parts.append(
                    f"Company: {profile.get('name', sym)}\n"
                    f"Industry: {profile.get('finnhubIndustry', 'N/A')}\n"
                    f"Market Cap: ${profile.get('marketCapitalization', 'N/A')}M\n"
                    f"Exchange: {profile.get('exchange', 'N/A')}"
                )
        except Exception:
            pass  # profile is supplementary

        try:
            fin = await get_basic_financials(sym)
            metric = fin.get("metric", {})
            if metric:
                pe = metric.get("peNormalizedAnnual", "N/A")
                high52 = metric.get("52WeekHigh", "N/A")
                low52 = metric.get("52WeekLow", "N/A")
                beta = metric.get("beta", "N/A")
                parts.append(
                    f"P/E Ratio: {pe}\n"
                    f"52-Week High: ${high52}\n"
                    f"52-Week Low: ${low52}\n"
                    f"Beta: {beta}"
                )
        except Exception:
            pass

    parts.append("\n=== END MARKET DATA ===")
    return "\n".join(parts)
