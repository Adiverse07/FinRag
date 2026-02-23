import { Star, Plus, TrendingUp, TrendingDown, X, Search, RefreshCw, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useState, useEffect, useCallback, useRef } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { getQuote, searchSymbol, getCompanyProfile, generateSparklineFromQuote, type Quote, type SearchResultItem } from '../services/finnhub';

const STORAGE_KEY = 'finrag-watchlist';

interface WatchlistItem {
  symbol: string;
  name: string;
}

interface WatchlistStock extends WatchlistItem {
  price: number;
  change: number;
  changePercent: number;
  chartData: Array<{ value: number }>;
  loading?: boolean;
}

function loadWatchlistSymbols(): WatchlistItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corp.' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  ];
}

function saveWatchlistSymbols(items: WatchlistItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<WatchlistStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddStock, setShowAddStock] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [adding, setAdding] = useState(false);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const symbolsRef = useRef<WatchlistItem[]>(loadWatchlistSymbols());

  // Fetch quotes for all watchlist symbols
  const fetchQuotes = useCallback(async () => {
    const symbols = symbolsRef.current;
    if (symbols.length === 0) {
      setWatchlist([]);
      setLoading(false);
      return;
    }

    // Set loading placeholders
    setWatchlist(prev => {
      if (prev.length === 0) {
        return symbols.map(s => ({
          ...s, price: 0, change: 0, changePercent: 0, chartData: [], loading: true
        }));
      }
      return prev;
    });

    try {
      const results = await Promise.allSettled(
        symbols.map(async (s) => {
          const q: Quote = await getQuote(s.symbol);
          return {
            ...s,
            price: q.c,
            change: q.d ?? 0,
            changePercent: q.dp ?? 0,
            chartData: generateSparklineFromQuote(q, 20),
            loading: false,
          };
        })
      );

      const stocks: WatchlistStock[] = results.map((r, i) => {
        if (r.status === 'fulfilled') return r.value;
        return {
          ...symbols[i],
          price: 0, change: 0, changePercent: 0, chartData: [], loading: false,
        };
      });

      setWatchlist(stocks);
    } catch (err) {
      console.error('Failed to fetch watchlist quotes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuotes();
    const interval = setInterval(fetchQuotes, 30000);
    return () => clearInterval(interval);
  }, [fetchQuotes]);

  // Search handler with debounce
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    if (query.trim().length < 1) {
      setSearchResults([]);
      return;
    }
    searchTimeout.current = setTimeout(async () => {
      setSearching(true);
      try {
        const results = await searchSymbol(query.trim());
        // Filter out already-added symbols, and only show common stock types
        const existing = new Set(symbolsRef.current.map(s => s.symbol));
        setSearchResults(
          results
            .filter(r => !existing.has(r.symbol) && r.type === 'Common Stock')
            .slice(0, 6)
        );
      } catch (err) {
        console.error('Search failed:', err);
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 400);
  };

  const addStock = async (result: SearchResultItem) => {
    const newItem: WatchlistItem = { symbol: result.symbol, name: result.description };
    symbolsRef.current = [...symbolsRef.current, newItem];
    saveWatchlistSymbols(symbolsRef.current);

    // Add placeholder to UI immediately
    setWatchlist(prev => [...prev, {
      ...newItem, price: 0, change: 0, changePercent: 0, chartData: [], loading: true,
    }]);
    setSearchResults([]);
    setSearchQuery('');
    setShowAddStock(false);
    setAdding(true);

    // Fetch quote for the new stock
    try {
      const q = await getQuote(result.symbol);
      // Also try to get proper company name
      let name = result.description;
      try {
        const profile = await getCompanyProfile(result.symbol);
        if (profile.name) name = profile.name;
      } catch { /* use search description */ }

      const updated: WatchlistItem = { symbol: result.symbol, name };
      symbolsRef.current = symbolsRef.current.map(s => s.symbol === result.symbol ? updated : s);
      saveWatchlistSymbols(symbolsRef.current);

      setWatchlist(prev => prev.map(s =>
        s.symbol === result.symbol
          ? { ...updated, price: q.c, change: q.d ?? 0, changePercent: q.dp ?? 0, chartData: generateSparklineFromQuote(q, 20), loading: false }
          : s
      ));
    } catch (err) {
      console.error(`Failed to fetch quote for ${result.symbol}:`, err);
      setWatchlist(prev => prev.map(s =>
        s.symbol === result.symbol ? { ...s, loading: false } : s
      ));
    } finally {
      setAdding(false);
    }
  };

  const removeFromWatchlist = (symbol: string) => {
    symbolsRef.current = symbolsRef.current.filter(s => s.symbol !== symbol);
    saveWatchlistSymbols(symbolsRef.current);
    setWatchlist(prev => prev.filter(s => s.symbol !== symbol));
  };

  const gainers = watchlist.filter(s => s.change > 0).length;
  const losers = watchlist.filter(s => s.change < 0).length;

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Watchlist
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Track your favorite stocks with real-time quotes
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={fetchQuotes}
            className="p-2 border border-[#00ffff] text-[#00ffff] hover:text-[#00ff00] hover:border-[#00ff00] transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Button
            onClick={() => { setShowAddStock(!showAddStock); setSearchQuery(''); setSearchResults([]); }}
            className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00] shrink-0"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Stock
          </Button>
        </div>
      </div>

      {/* Add Stock Search */}
      {showAddStock && (
        <Card className="border border-[#00ff00] bg-black p-4">
          <div className="flex gap-3 mb-2">
            <div className="relative flex-1">
              <Input
                placeholder="Search stocks... (e.g. AAPL, Tesla)"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="border border-[#00ffff]/50 bg-black text-[#00ffff] pr-10"
                style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                autoFocus
              />
              {searching && (
                <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#00ffff] animate-spin" />
              )}
            </div>
            <Button
              onClick={() => { setShowAddStock(false); setSearchQuery(''); setSearchResults([]); }}
              className="border border-[#ff0000] bg-black text-[#ff0000] shrink-0"
              style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
            >
              Cancel
            </Button>
          </div>
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="border border-[#00ffff]/30 divide-y divide-[#00ffff]/20">
              {searchResults.map(result => (
                <button
                  key={result.symbol}
                  onClick={() => addStock(result)}
                  disabled={adding}
                  className="w-full text-left px-4 py-3 hover:bg-[#001a1a] transition-colors flex items-center justify-between disabled:opacity-50"
                >
                  <div>
                    <span className="text-[#00ff00] font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                      {result.symbol}
                    </span>
                    <span className="text-[#00ffff] ml-3" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
                      {result.description}
                    </span>
                  </div>
                  <Plus className="h-4 w-4 text-[#00ff00] shrink-0" />
                </button>
              ))}
            </div>
          )}
          {searchQuery.length > 0 && !searching && searchResults.length === 0 && (
            <p className="text-[#00ffff]/50 text-center py-3" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
              No results found for "{searchQuery}"
            </p>
          )}
        </Card>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
          <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Total Stocks
          </p>
          <p className="text-[#00ff00] font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {watchlist.length}
          </p>
        </Card>
        <Card className="border border-[#00ffff] bg-black p-4 overflow-hidden">
          <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Gainers Today
          </p>
          <p className="text-[#00ff00] font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {gainers}
          </p>
        </Card>
        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Losers Today
          </p>
          <p className="text-[#ff0000] font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {losers}
          </p>
        </Card>
      </div>

      {/* Watchlist Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {watchlist.map((stock) => (
          <Card key={stock.symbol} className="border border-[#00ffff] bg-black p-4 relative overflow-hidden">
            {/* Remove Button */}
            <button
              onClick={() => removeFromWatchlist(stock.symbol)}
              className="absolute top-4 right-4 text-[#ff0000] hover:text-[#ff3333] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {stock.loading ? (
              <div className="flex items-center justify-center h-40">
                <Loader2 className="h-6 w-6 text-[#00ff00] animate-spin" />
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-4 pr-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="h-5 w-5 text-[#ffff00] fill-[#ffff00]" />
                      <h3 className="text-2xl text-[#00ffff] font-bold" style={{ fontFamily: "'VT323', monospace" }}>
                        {stock.symbol}
                      </h3>
                    </div>
                    <p className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {stock.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl text-[#ffffff] font-bold" style={{ fontFamily: "'VT323', monospace" }}>
                      {stock.price > 0 ? `$${stock.price.toFixed(2)}` : '—'}
                    </p>
                    {stock.price > 0 && (
                      <div className={`flex items-center gap-1 justify-end ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`}>
                        {stock.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        <span style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mini Chart */}
                {stock.chartData.length > 0 && (
                  <div className="border border-[#00ff00]/30 p-2">
                    <ResponsiveContainer width="100%" height={80}>
                      <LineChart data={stock.chartData}>
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={stock.change >= 0 ? "#00ff00" : "#ff0000"}
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </>
            )}
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {!loading && watchlist.length === 0 && (
        <Card className="border border-[#00ffff] bg-black p-8 text-center">
          <Star className="h-12 w-12 text-[#00ffff] mx-auto mb-3" />
          <h3 className="text-[#00ffff] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            No Stocks in Watchlist
          </h3>
          <p className="text-[#ffffff] mb-4 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Add stocks to track their real-time performance
          </p>
          <Button
            onClick={() => setShowAddStock(true)}
            className="border border-[#00ff00] bg-[#00ff00] text-black"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
          >
            Add Your First Stock
          </Button>
        </Card>
      )}
    </div>
  );
}
