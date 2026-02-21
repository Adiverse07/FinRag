import { Star, Plus, TrendingUp, TrendingDown, Bell, X, Search } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface WatchlistStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  alert?: { type: 'above' | 'below', price: number };
  chartData: Array<{ value: number }>;
}

export default function WatchlistPage() {
  const [watchlist, setWatchlist] = useState<WatchlistStock[]>([
    { 
      symbol: 'AAPL', 
      name: 'Apple Inc.', 
      price: 178.45, 
      change: 4.12, 
      changePercent: 2.36,
      alert: { type: 'above', price: 180 },
      chartData: Array.from({ length: 20 }, (_, i) => ({ value: 170 + Math.sin(i / 3) * 8 + i * 0.4 }))
    },
    { 
      symbol: 'MSFT', 
      name: 'Microsoft Corp.', 
      price: 412.80, 
      change: -2.15, 
      changePercent: -0.52,
      chartData: Array.from({ length: 20 }, (_, i) => ({ value: 410 + Math.sin(i / 2) * 6 - i * 0.1 }))
    },
    { 
      symbol: 'GOOGL', 
      name: 'Alphabet Inc.', 
      price: 142.65, 
      change: 5.23, 
      changePercent: 3.80,
      alert: { type: 'below', price: 140 },
      chartData: Array.from({ length: 20 }, (_, i) => ({ value: 135 + Math.sin(i / 4) * 5 + i * 0.35 }))
    },
    { 
      symbol: 'NVDA', 
      name: 'NVIDIA Corp.', 
      price: 489.20, 
      change: 18.50, 
      changePercent: 3.93,
      chartData: Array.from({ length: 20 }, (_, i) => ({ value: 470 + Math.sin(i / 3) * 10 + i * 0.9 }))
    },
    { 
      symbol: 'TSLA', 
      name: 'Tesla Inc.', 
      price: 248.90, 
      change: -3.20, 
      changePercent: -1.27,
      chartData: Array.from({ length: 20 }, (_, i) => ({ value: 250 + Math.sin(i / 2) * 8 - i * 0.2 }))
    },
  ]);

  const [showAddStock, setShowAddStock] = useState(false);
  const [newStock, setNewStock] = useState('');
  const [showAlertModal, setShowAlertModal] = useState<string | null>(null);

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(watchlist.filter(s => s.symbol !== symbol));
  };

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Watchlist
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Track your favorite stocks with real-time updates and alerts
          </p>
        </div>
        <Button 
          onClick={() => setShowAddStock(!showAddStock)}
          className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00] shrink-0"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Stock
        </Button>
      </div>

      {/* Add Stock Form */}
      {showAddStock && (
        <Card className="border border-[#00ff00] bg-black p-4">
          <div className="flex gap-3">
            <Input
              placeholder="Enter stock symbol (e.g., AAPL)"
              value={newStock}
              onChange={(e) => setNewStock(e.target.value.toUpperCase())}
              className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
              style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
            />
            <Button 
              className="border border-[#00ff00] bg-[#00ff00] text-black shrink-0"
              style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
            >
              <Search className="h-5 w-5 mr-2" />
              Add
            </Button>
            <Button 
              onClick={() => setShowAddStock(false)}
              className="border border-[#ff0000] bg-black text-[#ff0000] shrink-0"
              style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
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
            {watchlist.filter(s => s.change > 0).length}
          </p>
        </Card>
        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Losers Today
          </p>
          <p className="text-[#ff0000] font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {watchlist.filter(s => s.change < 0).length}
          </p>
        </Card>
        <Card className="border border-chart-4 bg-black p-4 overflow-hidden">
          <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Active Alerts
          </p>
          <p className="text-chart-4 font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {watchlist.filter(s => s.alert).length}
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

            <div className="flex items-start justify-between mb-4">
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
                  ${stock.price.toFixed(2)}
                </p>
                <div className={`flex items-center gap-1 justify-end ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`}>
                  {stock.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Mini Chart */}
            <div className="mb-3 border border-[#00ff00]/30 p-2">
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

            {/* Alert Section */}
            <div className="flex gap-2">
              {stock.alert ? (
                <div className="flex-1 border border-chart-4/50 bg-[#1a1a00] p-2 flex items-center justify-between min-w-0">
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#ffff00]" />
                    <span className="text-[#ffff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      Alert: {stock.alert.type === 'above' ? '>' : '<'} ${stock.alert.price}
                    </span>
                  </div>
                  <button className="text-[#ff0000]">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowAlertModal(stock.symbol)}
                  className="flex-1 border border-[#00ffff]/50 bg-black text-[#00ffff] hover:bg-[#001a1a]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Set Alert
                </Button>
              )}
              <Button
                className="border border-chart-3/50 bg-black text-chart-3 hover:bg-[#1a001a] shrink-0"
                style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
              >
                Analyze →
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {watchlist.length === 0 && (
        <Card className="border border-[#00ffff] bg-black p-8 text-center">
          <Star className="h-12 w-12 text-[#00ffff] mx-auto mb-3" />
          <h3 className="text-[#00ffff] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            No Stocks in Watchlist
          </h3>
          <p className="text-[#ffffff] mb-4 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Add stocks to track their performance and set price alerts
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
