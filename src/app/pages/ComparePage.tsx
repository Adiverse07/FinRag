import { GitCompare, TrendingUp, TrendingDown, Plus, X } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface CompareStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  pe: number;
  marketCap: string;
  revenue: string;
  profit: string;
  roe: number;
  debtToEquity: number;
  currentRatio: number;
}

const stockData: Record<string, CompareStock> = {
  'AAPL': {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 178.45,
    change: 2.36,
    pe: 28.5,
    marketCap: '2.8T',
    revenue: '383B',
    profit: '97B',
    roe: 147.5,
    debtToEquity: 1.78,
    currentRatio: 0.98,
  },
  'MSFT': {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 412.80,
    change: -0.52,
    pe: 35.2,
    marketCap: '3.1T',
    revenue: '211B',
    profit: '72B',
    roe: 41.2,
    debtToEquity: 0.35,
    currentRatio: 1.77,
  },
  'GOOGL': {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.65,
    change: 3.80,
    pe: 24.8,
    marketCap: '1.8T',
    revenue: '307B',
    profit: '74B',
    roe: 28.9,
    debtToEquity: 0.11,
    currentRatio: 2.56,
  },
};

export default function ComparePage() {
  const [selectedStocks, setSelectedStocks] = useState<string[]>(['AAPL', 'MSFT']);
  const [searchSymbol, setSearchSymbol] = useState('');

  const addStock = () => {
    if (searchSymbol && stockData[searchSymbol.toUpperCase()] && !selectedStocks.includes(searchSymbol.toUpperCase())) {
      setSelectedStocks([...selectedStocks, searchSymbol.toUpperCase()]);
      setSearchSymbol('');
    }
  };

  const removeStock = (symbol: string) => {
    setSelectedStocks(selectedStocks.filter(s => s !== symbol));
  };

  const stocks = selectedStocks.map(symbol => stockData[symbol]).filter(Boolean);

  const valuationData = stocks.map(stock => ({
    name: stock.symbol,
    'P/E Ratio': stock.pe,
    'ROE': stock.roe / 5, // Scaled down for visualization
  }));

  const radarData = [
    { metric: 'Profitability', ...Object.fromEntries(stocks.map(s => [s.symbol, s.roe])) },
    { metric: 'Valuation', ...Object.fromEntries(stocks.map(s => [s.symbol, 100 - s.pe])) },
    { metric: 'Liquidity', ...Object.fromEntries(stocks.map(s => [s.symbol, s.currentRatio * 30])) },
    { metric: 'Debt Level', ...Object.fromEntries(stocks.map(s => [s.symbol, 100 - (s.debtToEquity * 20)])) },
    { metric: 'Growth', ...Object.fromEntries(stocks.map(s => [s.symbol, Math.abs(s.change) * 10])) },
  ];

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div>
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          Stock Comparison
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Compare multiple stocks side-by-side with key metrics and ratios
        </p>
      </div>

      {/* Add Stock */}
      <Card className="border border-[#00ff00] bg-black p-4">
        <div className="flex gap-2">
          <Input
            placeholder="Enter stock symbol (AAPL, MSFT, GOOGL)"
            value={searchSymbol}
            onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === 'Enter' && addStock()}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <Button
            onClick={addStock}
            className="border border-[#00ff00] bg-[#00ff00] text-black shrink-0"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        <p className="text-chart-4 mt-1.5 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
          Available: AAPL, MSFT, GOOGL (More coming soon!)
        </p>
      </Card>

      {stocks.length > 0 ? (
        <>
          {/* Selected Stocks Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {stocks.map((stock) => (
              <Card key={stock.symbol} className="border border-[#00ffff] bg-black p-4 relative overflow-hidden">
                <button
                  onClick={() => removeStock(stock.symbol)}
                  className="absolute top-3 right-3 text-[#ff0000] hover:text-[#ff3333]"
                >
                  <X className="h-4 w-4" />
                </button>
                <h3 className="text-lg text-[#00ffff] font-bold mb-0.5" style={{ fontFamily: "'VT323', monospace" }}>
                  {stock.symbol}
                </h3>
                <p className="text-[#00ff00] mb-2 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                  {stock.name}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Price:</span>
                    <span className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>${stock.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Change:</span>
                    <span className={stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'} style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                      {stock.change >= 0 ? '+' : ''}{stock.change}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Market Cap:</span>
                    <span className="text-chart-3" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>${stock.marketCap}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Comparison Table */}
          <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
            <h2 className="text-chart-3 mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
              Detailed Metrics
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-[#00ff00]">
                    <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Metric</th>
                    {stocks.map(stock => (
                      <th key={stock.symbol} className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                        {stock.symbol}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#00ffff]/30">
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>P/E Ratio</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        {stock.pe.toFixed(1)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#00ffff]/30">
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Revenue</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        ${stock.revenue}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#00ffff]/30">
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Profit</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        ${stock.profit}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#00ffff]/30">
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>ROE</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        {stock.roe.toFixed(1)}%
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-[#00ffff]/30">
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Debt/Equity</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        {stock.debtToEquity.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>Current Ratio</td>
                    {stocks.map(stock => (
                      <td key={stock.symbol} className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                        {stock.currentRatio.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
              <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Valuation Metrics
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={valuationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#00ff00" opacity={0.2} />
                  <XAxis dataKey="name" stroke="#00ffff" style={{ fontFamily: "'VT323', monospace" }} />
                  <YAxis stroke="#00ffff" style={{ fontFamily: "'VT323', monospace" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#000',
                      border: '2px solid #00ff00',
                      fontFamily: "'VT323', monospace",
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'VT323', monospace" }} />
                  <Bar dataKey="P/E Ratio" fill="#00ff00" />
                  <Bar dataKey="ROE" fill="#ff00ff" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
              <h2 className="text-chart-3 mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Financial Health
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#ff00ff" />
                  <PolarAngleAxis dataKey="metric" stroke="#00ffff" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }} />
                  <PolarRadiusAxis stroke="#00ffff" />
                  {stocks.map((stock, idx) => (
                    <Radar
                      key={stock.symbol}
                      name={stock.symbol}
                      dataKey={stock.symbol}
                      stroke={['#00ff00', '#00ffff', '#ff00ff'][idx % 3]}
                      fill={['#00ff00', '#00ffff', '#ff00ff'][idx % 3]}
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  ))}
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#000',
                      border: '2px solid #ff00ff',
                      fontFamily: "'VT323', monospace",
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "'VT323', monospace" }} />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </>
      ) : (
        <Card className="border border-[#00ffff] bg-black p-8 text-center">
          <GitCompare className="h-12 w-12 text-[#00ffff] mx-auto mb-3" />
          <h3 className="text-[#00ffff] mb-2" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            No Stocks Selected
          </h3>
          <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Add stocks above to start comparing
          </p>
        </Card>
      )}
    </div>
  );
}
