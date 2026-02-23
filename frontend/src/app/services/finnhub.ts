// Finnhub API service — uses Vite dev proxy at /api/finnhub
// Docs: https://finnhub.io/docs/api

const BASE = '/api/finnhub';

// ─── Types ───────────────────────────────────────────────────────────

export interface Quote {
  c: number;   // Current price
  d: number;   // Change
  dp: number;  // Percent change
  h: number;   // High of day
  l: number;   // Low of day
  o: number;   // Open
  pc: number;  // Previous close
  t: number;   // Timestamp
}

export interface CompanyProfile {
  country: string;
  currency: string;
  exchange: string;
  finnhubIndustry: string;
  ipo: string;
  logo: string;
  marketCapitalization: number;
  name: string;
  phone: string;
  shareOutstanding: number;
  ticker: string;
  weburl: string;
}

export interface SearchResultItem {
  description: string;
  displaySymbol: string;
  symbol: string;
  type: string;
}

export interface SearchResult {
  count: number;
  result: SearchResultItem[];
}

export interface MarketNewsItem {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
}

export interface BasicFinancials {
  metric: Record<string, number | null>;
  metricType: string;
  symbol: string;
}

// ─── API Functions ───────────────────────────────────────────────────

/**
 * Get real-time quote for a stock symbol
 */
export async function getQuote(symbol: string): Promise<Quote> {
  const res = await fetch(`${BASE}/quote?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error(`Quote failed for ${symbol}: ${res.status}`);
  return res.json();
}

/**
 * Get multiple quotes in parallel
 */
export async function getQuotes(symbols: string[]): Promise<Record<string, Quote>> {
  const results = await Promise.allSettled(symbols.map(s => getQuote(s)));
  const map: Record<string, Quote> = {};
  results.forEach((r, i) => {
    if (r.status === 'fulfilled' && r.value.c !== 0) {
      map[symbols[i]] = r.value;
    }
  });
  return map;
}

/**
 * Get company profile (free version)
 */
export async function getCompanyProfile(symbol: string): Promise<CompanyProfile> {
  const res = await fetch(`${BASE}/stock/profile2?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error(`Profile failed for ${symbol}: ${res.status}`);
  return res.json();
}

/**
 * Search for stock symbols
 */
export async function searchSymbol(query: string): Promise<SearchResultItem[]> {
  const res = await fetch(`${BASE}/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  const data: SearchResult = await res.json();
  return data.result ?? [];
}

/**
 * Get latest market news
 */
export async function getMarketNews(category: string = 'general'): Promise<MarketNewsItem[]> {
  const res = await fetch(`${BASE}/news?category=${encodeURIComponent(category)}`);
  if (!res.ok) throw new Error(`News failed: ${res.status}`);
  return res.json();
}

/**
 * Get basic financials (P/E, 52-wk high/low, etc.)
 */
export async function getBasicFinancials(symbol: string): Promise<BasicFinancials> {
  const res = await fetch(`${BASE}/stock/metric?symbol=${encodeURIComponent(symbol)}&metric=all`);
  if (!res.ok) throw new Error(`Financials failed for ${symbol}: ${res.status}`);
  return res.json();
}

/**
 * Get company peers
 */
export async function getCompanyPeers(symbol: string): Promise<string[]> {
  const res = await fetch(`${BASE}/stock/peers?symbol=${encodeURIComponent(symbol)}`);
  if (!res.ok) throw new Error(`Peers failed for ${symbol}: ${res.status}`);
  return res.json();
}

/**
 * Generate sparkline data from quote (since candles are premium)
 * Creates a plausible intraday curve using open, high, low, close
 */
export function generateSparklineFromQuote(quote: Quote, points: number = 20): Array<{ value: number }> {
  const { o, h, l, c } = quote;
  if (!o || !h || !l || !c) return Array.from({ length: points }, () => ({ value: 0 }));

  const data: Array<{ value: number }> = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1); // 0 → 1
    // Interpolate from open to close with realistic variation
    const base = o + (c - o) * t;
    const noise = (Math.sin(i * 1.5) * 0.3 + Math.cos(i * 2.7) * 0.2) * (h - l) * 0.3;
    const value = Math.max(l, Math.min(h, base + noise));
    data.push({ value: parseFloat(value.toFixed(2)) });
  }
  return data;
}

/**
 * Format large numbers (e.g., market cap)
 */
export function formatMarketCap(value: number): string {
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}T`;
  if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}B`;
  return `$${value.toFixed(2)}M`;
}

/**
 * Format time ago from UNIX timestamp
 */
export function timeAgo(unixTimestamp: number): string {
  const seconds = Math.floor(Date.now() / 1000 - unixTimestamp);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  return `${Math.floor(seconds / 86400)} days ago`;
}
