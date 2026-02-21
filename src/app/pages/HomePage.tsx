import { TrendingUp, Sparkles, MessageSquare, Wallet, Brain, Star, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useEffect, useState } from 'react';
import { LineChart as RechartsLine, Line, ResponsiveContainer } from 'recharts';

const miniChartData = Array.from({ length: 20 }, (_, i) => ({
  value: 100 + Math.sin(i / 3) * 10 + Math.random() * 5
}));

export default function HomePage() {
  const [portfolioValue, setPortfolioValue] = useState(103919);
  const [portfolioChange, setPortfolioChange] = useState(2.4);

  useEffect(() => {
    const interval = setInterval(() => {
      setPortfolioValue(prev => prev + (Math.random() - 0.48) * 200);
      setPortfolioChange(prev => prev + (Math.random() - 0.48) * 0.1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const recentQueries = [
    { query: 'What were Q4 earnings highlights?', time: '2 min ago', confidence: 94 },
    { query: 'Compare AAPL vs MSFT revenue growth', time: '15 min ago', confidence: 91 },
    { query: 'Risk factors in tech sector', time: '1 hour ago', confidence: 88 },
  ];

  const topInsights = [
    { text: 'AI adoption accelerating 45% faster than predicted', impact: 'High', color: '#00ff00' },
    { text: 'Fed signals potential rate cuts in Q2 2026', impact: 'Critical', color: '#ff00ff' },
    { text: 'Tech earnings beat rate declining to 68%', impact: 'Medium', color: '#ffff00' },
  ];

  const watchlistPreview = [
    { symbol: 'AAPL', price: 178.45, change: 2.3 },
    { symbol: 'NVDA', price: 489.20, change: 3.8 },
    { symbol: 'TSLA', price: 248.90, change: -1.2 },
  ];

  return (
    <div className="p-4 space-y-4 bg-black max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <div className="border border-[#00ff00]/60 bg-black p-4">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-8 w-8 text-[#00ff00] animate-pulse shrink-0" />
              <div className="min-w-0">
                <h1 className="text-[#00ff00] mb-1 text-base" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                  Welcome Back
                </h1>
                <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  Your intelligent financial command center
                </p>
              </div>
            </div>
            <div className="flex gap-2 mb-2 flex-wrap">
              <Link to="/analysis">
                <Button className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00] text-xs px-3 py-1" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                  Start Query →
                </Button>
              </Link>
              <Link to="/documents">
                <Button className="border border-[#00ffff] bg-black text-[#00ffff] hover:bg-[#001a1a] text-xs px-3 py-1" style={{ fontFamily: "'VT323', monospace" }}>
                  Upload Document
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Portfolio Quick View */}
          <Card className="border border-chart-3/60 bg-black p-3 w-full lg:w-80 shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-chart-3 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                Portfolio Value
              </span>
              <Link to="/portfolio" className="text-[#00ffff] hover:text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                View →
              </Link>
            </div>
            <p className="text-xl text-[#ffffff] font-bold mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
              ${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className={`flex items-center gap-1.5 mb-2 ${portfolioChange >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`}>
              <TrendingUp className={`h-3.5 w-3.5 ${portfolioChange < 0 ? 'rotate-180' : ''}`} />
              <span className="text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                {portfolioChange >= 0 ? '+' : ''}{portfolioChange.toFixed(2)}% Today
              </span>
            </div>
            <ResponsiveContainer width="100%" height={30}>
              <RechartsLine data={miniChartData}>
                <Line type="monotone" dataKey="value" stroke="#00ff00" strokeWidth={2} dot={false} />
              </RechartsLine>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Queries */}
        <Card className="border border-[#00ffff]/60 bg-black p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#00ffff]" />
              <h2 className="text-[#00ffff] text-sm" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                Recent Queries
              </h2>
            </div>
            <Link to="/analysis" className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {recentQueries.map((item, idx) => (
              <div key={idx} className="border border-[#00ff00] bg-[#001a00] p-2 cursor-pointer hover:bg-[#002a00] transition-colors">
                <p className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                  {item.query}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#00ff00] text-[10px]" style={{ fontFamily: "'VT323', monospace" }}>
                    {item.time}
                  </span>
                  <span className="text-chart-4 text-[10px]" style={{ fontFamily: "'VT323', monospace" }}>
                    {item.confidence}% confidence
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Insights */}
        <Card className="border border-chart-3/60 bg-black p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Brain className="h-4 w-4 text-chart-3" />
              <h2 className="text-chart-3 text-sm" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                Top Insights
              </h2>
            </div>
            <Link to="/insights" className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {topInsights.map((insight, idx) => (
              <div key={idx} className="border p-2" style={{ borderColor: insight.color, backgroundColor: `${insight.color}11` }}>
                <p className="text-[#ffffff] mb-1.5 text-xs leading-snug" style={{ fontFamily: "'VT323', monospace" }}>
                  {insight.text}
                </p>
                <span className="text-[10px] px-1.5 py-0.5 border inline-block" style={{ borderColor: insight.color, color: insight.color, fontFamily: "'VT323', monospace" }}>
                  {insight.impact} Impact
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Watchlist Preview */}
        <Card className="border border-chart-4/60 bg-black p-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-chart-4" />
              <h2 className="text-chart-4 text-sm" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                Watchlist
              </h2>
            </div>
            <Link to="/watchlist" className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {watchlistPreview.map((stock, idx) => (
              <div key={idx} className="border border-[#00ffff] bg-[#001a1a] p-2 flex items-center justify-between">
                <span className="text-[#00ffff] font-bold text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  {stock.symbol}
                </span>
                <div className="text-right">
                  <p className="text-[#ffffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                    ${stock.price.toFixed(2)}
                  </p>
                  <p className={`text-xs ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace" }}>
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/watchlist">
            <Button className="w-full mt-3 border border-chart-4 bg-black text-chart-4 hover:bg-[#1a1a00] text-xs py-1" style={{ fontFamily: "'VT323', monospace" }}>
              Manage Watchlist →
            </Button>
          </Link>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Link to="/analysis">
          <Card className="border border-[#00ff00] bg-black p-3 hover:scale-105 transition-transform cursor-pointer h-full">
            <MessageSquare className="h-8 w-8 text-[#00ff00] mb-2" />
            <h3 className="text-[#00ff00] mb-1 text-xs" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              RAG Analysis
            </h3>
            <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Query documents with natural language
            </p>
          </Card>
        </Link>

        <Link to="/compare">
          <Card className="border border-[#00ffff] bg-black p-3 hover:scale-105 transition-transform cursor-pointer h-full">
            <Zap className="h-8 w-8 text-[#00ffff] mb-2" />
            <h3 className="text-[#00ffff] mb-1 text-xs" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              Compare
            </h3>
            <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Side-by-side stock comparison
            </p>
          </Card>
        </Link>

        <Link to="/screener">
          <Card className="border border-chart-3 bg-black p-3 hover:scale-105 transition-transform cursor-pointer h-full">
            <Star className="h-8 w-8 text-chart-3 mb-2" />
            <h3 className="text-chart-3 mb-1 text-xs" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              Screener
            </h3>
            <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Find stocks by criteria
            </p>
          </Card>
        </Link>

        <Link to="/alerts">
          <Card className="border border-chart-4 bg-black p-3 hover:scale-105 transition-transform cursor-pointer h-full">
            <Brain className="h-8 w-8 text-chart-4 mb-2" />
            <h3 className="text-chart-4 mb-1 text-xs" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              Alerts
            </h3>
            <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Price and document alerts
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
