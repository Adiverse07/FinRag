import { MarketData } from '../components/MarketData';
import { Card } from '../components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useEffect, useState, useCallback } from 'react';
import { RefreshCw, ExternalLink } from 'lucide-react';
import { getQuote, getMarketNews, type Quote, type MarketNewsItem, timeAgo } from '../services/finnhub';

export default function MarketPage() {
  const [spyData, setSpyData] = useState<Array<{ time: string; value: number }>>([]);
  const [spyQuote, setSpyQuote] = useState<Quote | null>(null);
  const [news, setNews] = useState<MarketNewsItem[]>([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);

  // Generate chart points from SPY quote (open → current with variation)
  const generateChartFromQuote = useCallback((q: Quote) => {
    const { o, h, l, c } = q;
    if (!o || !c) return [];
    const points = 8;
    const times = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '1:00'];
    return times.map((time, i) => {
      const t = i / (points - 1);
      const base = o + (c - o) * t;
      const noise = (Math.sin(i * 1.8) * 0.3 + Math.cos(i * 2.5) * 0.2) * (h - l) * 0.25;
      const value = Math.max(l, Math.min(h, base + noise));
      return { time, value: parseFloat(value.toFixed(2)) };
    });
  }, []);

  const fetchChartData = useCallback(async () => {
    try {
      setChartLoading(true);
      const q = await getQuote('SPY');
      setSpyQuote(q);
      if (q.c > 0) {
        setSpyData(generateChartFromQuote(q));
      }
    } catch (err) {
      console.error('Failed to fetch SPY quote:', err);
    } finally {
      setChartLoading(false);
    }
  }, [generateChartFromQuote]);

  const fetchNews = useCallback(async () => {
    try {
      setNewsLoading(true);
      const items = await getMarketNews('general');
      setNews(items.slice(0, 6)); // Take top 6 news items
    } catch (err) {
      console.error('Failed to fetch news:', err);
    } finally {
      setNewsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChartData();
    fetchNews();
    const interval = setInterval(fetchChartData, 60000); // Refresh chart every 60s
    return () => clearInterval(interval);
  }, [fetchChartData, fetchNews]);

  return (
    <div className="p-4 md:p-6 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          Live Market Data
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Real-time stock market intelligence powered by Finnhub
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4 min-w-0">
          {/* S&P 500 Chart */}
          <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-[#00ff00]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                  S&P 500 (SPY) Today
                </h2>
                {spyQuote && spyQuote.c > 0 && (
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '24px' }}>
                      ${spyQuote.c.toFixed(2)}
                    </span>
                    <span className={`${(spyQuote.d ?? 0) >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {(spyQuote.d ?? 0) >= 0 ? '+' : ''}{(spyQuote.d ?? 0).toFixed(2)} ({(spyQuote.dp ?? 0) >= 0 ? '+' : ''}{(spyQuote.dp ?? 0).toFixed(2)}%)
                    </span>
                  </div>
                )}
              </div>
              <button onClick={fetchChartData} className="p-1.5 text-[#00ffff] hover:text-[#00ff00]">
                <RefreshCw className={`h-4 w-4 ${chartLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            {chartLoading && spyData.length === 0 ? (
              <div className="h-[300px] flex items-center justify-center">
                <p className="text-[#00ff00] animate-pulse" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                  Loading chart data...
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={spyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#00ff00" opacity={0.3} />
                  <XAxis
                    dataKey="time"
                    stroke="#00ffff"
                    style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                  />
                  <YAxis
                    stroke="#00ffff"
                    domain={['auto', 'auto']}
                    style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#000',
                      border: '2px solid #00ff00',
                      fontFamily: "'VT323', monospace",
                      fontSize: '22px',
                      color: '#00ffff'
                    }}
                    formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={(spyQuote?.d ?? 0) >= 0 ? '#00ff00' : '#ff0000'}
                    strokeWidth={3}
                    dot={{ fill: (spyQuote?.d ?? 0) >= 0 ? '#00ff00' : '#ff0000', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
            {spyQuote && spyQuote.c > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-3 border-t border-[#00ff00]/30 pt-3">
                <div>
                  <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>Open</p>
                  <p className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>${spyQuote.o.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>High</p>
                  <p className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>${spyQuote.h.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>Low</p>
                  <p className="text-[#ff0000]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>${spyQuote.l.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>Prev Close</p>
                  <p className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>${spyQuote.pc.toFixed(2)}</p>
                </div>
              </div>
            )}
          </Card>

          {/* Market News */}
          <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-chart-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Market News
              </h2>
              <button onClick={fetchNews} className="p-1.5 text-[#00ffff] hover:text-[#00ff00]">
                <RefreshCw className={`h-4 w-4 ${newsLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            {newsLoading && news.length === 0 ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="border border-[#00ffff]/20 bg-[#001a1a] p-4 animate-pulse h-20" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {news.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border-2 border-[#00ffff] bg-[#001a1a] p-4 hover:bg-[#002a2a] transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#00ffff] mb-1 group-hover:text-[#00ff00] transition-colors" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                          {item.headline}
                        </p>
                        <div className="flex items-center gap-3">
                          <span className="text-[#00ff00] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                            {item.source}
                          </span>
                          <span className="text-[#ffff00] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                            {timeAgo(item.datetime)}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#00ffff]/50 shrink-0 mt-1" />
                    </div>
                  </a>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="lg:col-span-1">
          <MarketData />
        </div>
      </div>
    </div>
  );
}
