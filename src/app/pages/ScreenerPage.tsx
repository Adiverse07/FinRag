import { Zap, TrendingUp, TrendingDown, Search, Filter, X } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useState } from 'react';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  pe: number;
  marketCap: string;
  volume: string;
  dividend: number;
  sector: string;
}

const allStocks: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.45, change: 2.36, pe: 28.5, marketCap: '2.8T', volume: '54.2M', dividend: 0.52, sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.80, change: -0.52, pe: 35.2, marketCap: '3.1T', volume: '32.5M', dividend: 2.72, sector: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.65, change: 3.80, pe: 24.8, marketCap: '1.8T', volume: '28.9M', dividend: 0, sector: 'Technology' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 489.20, change: 3.93, pe: 68.4, marketCap: '1.2T', volume: '65.3M', dividend: 0.16, sector: 'Technology' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, change: -1.27, pe: 72.1, marketCap: '790B', volume: '128.4M', dividend: 0, sector: 'Automotive' },
  { symbol: 'META', name: 'Meta Platforms', price: 502.30, change: 1.85, pe: 31.2, marketCap: '1.3T', volume: '18.7M', dividend: 0, sector: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com', price: 178.25, change: 2.12, pe: 58.3, marketCap: '1.9T', volume: '42.8M', dividend: 0, sector: 'E-commerce' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 198.45, change: 0.89, pe: 11.2, marketCap: '580B', volume: '12.3M', dividend: 4.00, sector: 'Finance' },
  { symbol: 'V', name: 'Visa Inc.', price: 285.30, change: 1.24, pe: 33.5, marketCap: '590B', volume: '8.5M', dividend: 1.80, sector: 'Finance' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 158.90, change: -0.35, pe: 18.6, marketCap: '420B', volume: '6.2M', dividend: 4.76, sector: 'Healthcare' },
];

export default function ScreenerPage() {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minPE: '',
    maxPE: '',
    minDiv: '',
    sector: '',
  });
  const [results, setResults] = useState(allStocks);

  const applyFilters = () => {
    let filtered = allStocks.filter(stock => {
      if (filters.minPrice && stock.price < parseFloat(filters.minPrice)) return false;
      if (filters.maxPrice && stock.price > parseFloat(filters.maxPrice)) return false;
      if (filters.minPE && stock.pe < parseFloat(filters.minPE)) return false;
      if (filters.maxPE && stock.pe > parseFloat(filters.maxPE)) return false;
      if (filters.minDiv && stock.dividend < parseFloat(filters.minDiv)) return false;
      if (filters.sector && stock.sector !== filters.sector) return false;
      return true;
    });
    setResults(filtered);
  };

  const resetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      minPE: '',
      maxPE: '',
      minDiv: '',
      sector: '',
    });
    setResults(allStocks);
  };

  const quickFilters = [
    { name: 'Tech Giants', filter: () => setResults(allStocks.filter(s => s.sector === 'Technology' && parseFloat(s.marketCap) > 1000)) },
    { name: 'Dividend Stocks', filter: () => setResults(allStocks.filter(s => s.dividend > 2)) },
    { name: 'Growth Stocks', filter: () => setResults(allStocks.filter(s => s.pe > 40)) },
    { name: 'Value Stocks', filter: () => setResults(allStocks.filter(s => s.pe < 20)) },
  ];

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          Stock Screener
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Filter and discover stocks based on your investment criteria
        </p>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {quickFilters.map((qf, idx) => (
          <Button
            key={idx}
            onClick={qf.filter}
            className="border border-chart-3/50 bg-black text-chart-3 hover:bg-[#1a001a] text-xs"
            style={{ fontFamily: "'VT323', monospace" }}
          >
            {qf.name}
          </Button>
        ))}
        <Button
          onClick={resetFilters}
          className="border border-chart-4/50 bg-black text-chart-4 hover:bg-[#1a1a00] text-xs"
          style={{ fontFamily: "'VT323', monospace" }}
        >
          <X className="h-3 w-3 mr-1" />
          Reset
        </Button>
      </div>

      {/* Advanced Filters */}
      <Card className="border border-[#00ff00] bg-black p-4">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-[#00ff00]" />
          <h2 className="text-[#00ff00]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Advanced Filters
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3">
          <Input
            placeholder="Min Price"
            type="number"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <Input
            placeholder="Min P/E"
            type="number"
            value={filters.minPE}
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <Input
            placeholder="Min P/E"
            type="number"
            value={filters.minPE}
            onChange={(e) => setFilters({ ...filters, minPE: e.target.value })}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <Input
            placeholder="Max P/E"
            type="number"
            value={filters.maxPE}
            onChange={(e) => setFilters({ ...filters, maxPE: e.target.value })}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <Input
            placeholder="Min Dividend"
            type="number"
            value={filters.minDiv}
            onChange={(e) => setFilters({ ...filters, minDiv: e.target.value })}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          />
          <select
            value={filters.sector}
            onChange={(e) => setFilters({ ...filters, sector: e.target.value })}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff] p-2"
            style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
          >
            <option value="">All Sectors</option>
            <option value="Technology">Technology</option>
            <option value="Finance">Finance</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Automotive">Automotive</option>
            <option value="E-commerce">E-commerce</option>
          </select>
        </div>

        <Button
          onClick={applyFilters}
          className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00]"
          style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
        >
          <Search className="h-4 w-4 mr-1" />
          Apply Filters
        </Button>
      </Card>

      {/* Results */}
      <Card className="border border-[#00ffff] bg-black p-4 overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[#00ffff]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Results ({results.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#00ff00]">
                <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Symbol</th>
                <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Name</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Price</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Change</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>P/E</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Mkt Cap</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Volume</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Dividend</th>
                <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Sector</th>
              </tr>
            </thead>
            <tbody>
              {results.map((stock) => (
                <tr key={stock.symbol} className="border-b border-[#00ffff]/30 hover:bg-[#001a1a] cursor-pointer">
                  <td className="py-3 px-2 text-[#00ffff] font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    {stock.symbol}
                  </td>
                  <td className="py-3 px-2 text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.name}
                  </td>
                  <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    ${stock.price.toFixed(2)}
                  </td>
                  <td className={`py-3 px-2 text-right ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    <div className="flex items-center justify-end gap-1">
                      {stock.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.pe.toFixed(1)}
                  </td>
                  <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    ${stock.marketCap}
                  </td>
                  <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.volume}
                  </td>
                  <td className="py-3 px-2 text-right text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.dividend > 0 ? `$${stock.dividend.toFixed(2)}` : '-'}
                  </td>
                  <td className="py-3 px-2 text-chart-3" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {stock.sector}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {results.length === 0 && (
          <div className="text-center py-8">
            <Zap className="h-12 w-12 text-chart-4 mx-auto mb-3" />
            <p className="text-chart-4" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
              No Results Found
            </p>
            <p className="text-[#00ffff] mt-1.5 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
              Try adjusting your filter criteria
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
