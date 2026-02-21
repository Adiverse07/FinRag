import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { Card } from './ui/card';
import { useEffect, useState } from 'react';

interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

const initialStocks: StockData[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.45, change: 2.34, changePercent: 1.33 },
  { symbol: 'MSFT', name: 'Microsoft', price: 412.80, change: -1.20, changePercent: -0.29 },
  { symbol: 'GOOGL', name: 'Alphabet', price: 142.65, change: 3.15, changePercent: 2.26 },
  { symbol: 'TSLA', name: 'Tesla', price: 248.90, change: 5.67, changePercent: 2.33 },
];

export function MarketData() {
  const [stocks, setStocks] = useState<StockData[]>(initialStocks);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prevStocks =>
        prevStocks.map(stock => {
          const change = (Math.random() - 0.5) * 2;
          const newPrice = stock.price + change;
          const newChange = stock.change + change;
          const newChangePercent = (newChange / (newPrice - newChange)) * 100;
          return {
            ...stock,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
          };
        })
      );
      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="border border-[#00ff00] bg-black p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Live Market
          </h2>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Real-time stock data integration
          </p>
        </div>
        <div className="flex items-center gap-2 text-[#ffff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
          <Activity className="h-4 w-4 animate-pulse" />
          <span>Updated: {lastUpdate.toLocaleTimeString()}</span>
        </div>
      </div>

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

      <div className="mt-3 p-3 border border-chart-3/50 bg-[#1a001a]">
        <div className="flex items-center gap-2 mb-1.5">
          <Activity className="h-4 w-4 text-chart-3" />
          <span className="text-chart-3 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Market Indices
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>S&P 500</p>
            <p className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>+1.24%</p>
          </div>
          <div>
            <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>NASDAQ</p>
            <p className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>+2.15%</p>
          </div>
          <div>
            <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>DOW</p>
            <p className="text-[#ff0000]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>-0.34%</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
