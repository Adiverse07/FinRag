import { Wallet, TrendingUp, TrendingDown, PieChart, DollarSign, Percent, AlertCircle } from 'lucide-react';
import { Card } from '../components/ui/card';
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, Area, AreaChart } from 'recharts';

const portfolioHoldings = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 150, avgCost: 165.20, currentPrice: 178.45, value: 26767.50, allocation: 28.5 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 75, avgCost: 385.50, currentPrice: 412.80, value: 30960.00, allocation: 32.9 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 100, avgCost: 135.80, currentPrice: 142.65, value: 14265.00, allocation: 15.2 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 50, avgCost: 455.30, currentPrice: 489.20, value: 24460.00, allocation: 26.0 },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 30, avgCost: 235.90, currentPrice: 248.90, value: 7467.00, allocation: 7.9 },
];

const sectorAllocation = [
  { name: 'Technology', value: 65, color: '#00ff00' },
  { name: 'Healthcare', value: 15, color: '#00ffff' },
  { name: 'Finance', value: 12, color: '#ff00ff' },
  { name: 'Consumer', value: 8, color: '#ffff00' },
];

const performanceData = [
  { month: 'Sep', portfolio: 95000, benchmark: 94000 },
  { month: 'Oct', portfolio: 97500, benchmark: 95500 },
  { month: 'Nov', portfolio: 99200, benchmark: 97000 },
  { month: 'Dec', portfolio: 102300, benchmark: 98500 },
  { month: 'Jan', portfolio: 105800, benchmark: 100200 },
  { month: 'Feb', portfolio: 103919, benchmark: 99800 },
];

export default function PortfolioPage() {
  const totalValue = portfolioHoldings.reduce((sum, h) => sum + h.value, 0);
  const totalCost = portfolioHoldings.reduce((sum, h) => sum + (h.shares * h.avgCost), 0);
  const totalGainLoss = totalValue - totalCost;
  const totalGainLossPercent = (totalGainLoss / totalCost) * 100;

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          Portfolio Manager
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Track your investments with real-time analytics and AI-powered insights
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="h-5 w-5 text-[#00ff00] shrink-0" />
            <span className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Total Value
            </span>
          </div>
          <p className="text-[#00ff00] font-bold truncate" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            ${totalValue.toLocaleString()}
          </p>
          <p className="text-[#ffffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Cost Basis: ${totalCost.toLocaleString()}
          </p>
        </Card>

        <Card className="border border-[#00ffff] bg-black p-4 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-[#00ffff] shrink-0" />
            <span className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Total Gain/Loss
            </span>
          </div>
          <p className={`font-bold truncate ${totalGainLoss >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {totalGainLoss >= 0 ? '+' : ''}{totalGainLoss.toFixed(2)}
          </p>
          <p className={`mt-1 text-xs ${totalGainLossPercent >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace" }}>
            {totalGainLossPercent >= 0 ? '+' : ''}{totalGainLossPercent.toFixed(2)}% Return
          </p>
        </Card>

        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="h-5 w-5 text-chart-3 shrink-0" />
            <span className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Holdings
            </span>
          </div>
          <p className="text-chart-3 font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {portfolioHoldings.length}
          </p>
          <p className="text-[#ffffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Across {sectorAllocation.length} sectors
          </p>
        </Card>

        <Card className="border border-chart-4 bg-black p-4 overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <Percent className="h-5 w-5 text-chart-4 shrink-0" />
            <span className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Day's Change
            </span>
          </div>
          <p className="text-[#00ff00] font-bold" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            +2.4%
          </p>
          <p className="text-[#00ff00] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            +$2,487.50 today
          </p>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Performance Chart */}
        <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
          <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Performance vs Benchmark
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#00ff00" opacity={0.2} />
              <XAxis 
                dataKey="month" 
                stroke="#00ffff"
                style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
              />
              <YAxis 
                stroke="#00ffff"
                style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#000', 
                  border: '2px solid #00ff00',
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                  color: '#00ffff'
                }}
              />
              <Legend 
                wrapperStyle={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                  color: '#00ffff'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="portfolio" 
                stroke="#00ff00" 
                fill="#00ff00"
                fillOpacity={0.3}
                strokeWidth={2}
                name="Your Portfolio"
              />
              <Area 
                type="monotone" 
                dataKey="benchmark" 
                stroke="#ff00ff" 
                fill="#ff00ff"
                fillOpacity={0.2}
                strokeWidth={2}
                name="S&P 500"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Sector Allocation */}
        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <h2 className="text-chart-3 mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Sector Allocation
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPie>
              <Pie
                data={sectorAllocation}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {sectorAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#000', 
                  border: '2px solid #ff00ff',
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                  color: '#00ffff'
                }}
              />
            </RechartsPie>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card className="border border-[#00ffff] bg-black p-4 overflow-hidden">
        <h2 className="text-[#00ffff] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
          Holdings
        </h2>
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#00ff00]">
                <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Symbol</th>
                <th className="text-left py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Name</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Shares</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Avg Cost</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Current</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Value</th>
                <th className="text-right py-3 px-2 text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>Gain/Loss</th>
              </tr>
            </thead>
            <tbody>
              {portfolioHoldings.map((holding) => {
                const gainLoss = holding.value - (holding.shares * holding.avgCost);
                const gainLossPercent = (gainLoss / (holding.shares * holding.avgCost)) * 100;
                return (
                  <tr key={holding.symbol} className="border-b border-[#00ffff]/30 hover:bg-[#001a1a]">
                    <td className="py-3 px-2 text-[#00ffff] font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                      {holding.symbol}
                    </td>
                    <td className="py-3 px-2 text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {holding.name}
                    </td>
                    <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {holding.shares}
                    </td>
                    <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      ${holding.avgCost.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      ${holding.currentPrice.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 text-right text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      ${holding.value.toFixed(2)}
                    </td>
                    <td className={`py-3 px-2 text-right ${gainLoss >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      {gainLoss >= 0 ? '+' : ''}{gainLoss.toFixed(2)}
                      <br/>
                      ({gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%)
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* AI Insights */}
      <Card className="border border-chart-4 bg-black p-4 overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="h-5 w-5 text-chart-4 shrink-0" />
          <h2 className="text-chart-4" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            AI-Powered Insights
          </h2>
        </div>
        <div className="space-y-3">
          <div className="border-2 border-[#00ff00] bg-[#001a00] p-4">
            <p className="text-[#00ff00] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
              ✓ Portfolio Diversification: Good
            </p>
            <p className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
              Your tech sector concentration (65%) is higher than recommended. Consider adding exposure to defensive sectors.
            </p>
          </div>
          <div className="border-2 border-[#00ffff] bg-[#001a1a] p-4">
            <p className="text-[#00ffff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
              ⚠ Risk Alert: Moderate
            </p>
            <p className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
              Portfolio beta at 1.23 indicates higher volatility than market. Consider protective puts on NVDA position.
            </p>
          </div>
          <div className="border-2 border-[#ff00ff] bg-[#1a001a] p-4">
            <p className="text-[#ff00ff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
              📈 Opportunity: GOOGL Undervalued
            </p>
            <p className="text-[#ffffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
              Based on DCF analysis and peer comparison, GOOGL shows 18% upside potential. Consider increasing position.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
