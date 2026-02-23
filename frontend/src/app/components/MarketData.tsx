import { TrendingUp, TrendingDown, Activity, RefreshCw } from 'lucide-react';
import { Card } from './ui/card';
import { useEffect, useState, useCallback } from 'react';
import { getQuotes, type Quote } from '../services/finnhub';

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

const TRACKED_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft' },
  { symbol: 'GOOGL', name: 'Alphabet' },
  { symbol: 'NVDA', name: 'NVIDIA' },
  { symbol: 'TSLA', name: 'Tesla' },
  { symbol: 'AMZN', name: 'Amazon' },
];

const INDEX_SYMBOLS = [
  { symbol: 'SPY', label: 'S&P 500' },
  { symbol: 'QQQ', label: 'NASDAQ' },
  { symbol: 'DIA', label: 'DOW' },
];

export function MarketData() {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [indices, setIndices] = useState<Record<string, Quote>>({});
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const allSymbols = [
        ...TRACKED_STOCKS.map(s => s.symbol),
        ...INDEX_SYMBOLS.map(s => s.symbol),
      ];
      const quotes = await getQuotes(allSymbols);

      const stockData: StockData[] = TRACKED_STOCKS.map(s => {
        const q = quotes[s.symbol];
        return {
          symbol: s.symbol,
          name: s.name,
          price: q?.c ?? 0,
          change: q?.d ?? 0,
          changePercent: q?.dp ?? 0,
        };
      }).filter(s => s.price > 0);

      setStocks(stockData);

      const idxQuotes: Record<string, Quote> = {};
      INDEX_SYMBOLS.forEach(idx => {
        if (quotes[idx.symbol]) idxQuotes[idx.symbol] = quotes[idx.symbol];
      });
      setIndices(idxQuotes);

      setLastUpdate(new Date());
    } catch (err) {
      setError('Failed to fetch market data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <Card className="border border-[#00ff00] bg-black p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Live Market
          </h2>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Real-time stock data from Finnhub
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchData}
            className="p-1 text-[#00ffff] hover:text-[#00ff00] transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {lastUpdate && (
            <div className="flex items-center gap-2 text-[#ffff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '16px' }}>
              <Activity className="h-4 w-4 animate-pulse" />
              <span>{lastUpdate.toLocaleTimeString()}</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="border border-[#ff0000] bg-[#1a0000] p-2 mb-3 text-[#ff0000] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          {error}
        </div>
      )}

      {loading && stocks.length === 0 ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="border border-[#00ffff]/20 bg-[#001a1a] p-3 animate-pulse h-16" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {stocks.map((stock) => (
            <div
              key={stock.symbol}
              className="border border-[#00ffff]/50 bg-[#001a1a] p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[#00ffff] font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    {stock.symbol}
                  </p>
                  <p className="text-[#00ff00] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                    {stock.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#ffffff] font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    ${stock.price.toFixed(2)}
                  </p>
                  <div className={`flex items-center gap-1 justify-end ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`}>
                    {stock.change >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-[#003300] border border-[#00ff00]">
                <div
                  className={`h-full ${stock.change >= 0 ? 'bg-[#00ff00]' : 'bg-[#ff0000]'}`}
                  style={{ width: `${Math.min(Math.abs(stock.changePercent) * 20, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Market Indices */}
      <div className="mt-3 p-3 border border-chart-3/50 bg-[#1a001a]">
        <div className="flex items-center gap-2 mb-1.5">
          <Activity className="h-4 w-4 text-chart-3" />
          <span className="text-chart-3 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Market Indices (ETF Proxies)
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {INDEX_SYMBOLS.map(idx => {
            const q = indices[idx.symbol];
            const dp = q?.dp ?? 0;
            return (
              <div key={idx.symbol}>
                <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>{idx.label}</p>
                {q ? (
                  <p className={dp >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'} style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    {dp >= 0 ? '+' : ''}{dp.toFixed(2)}%
                  </p>
                ) : (
                  <p className="text-[#00ffff]/40" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    --
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
