import { Sparkles, MessageSquare, TrendingUp, Clock, FileText } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function HomePage() {
  const recentQueries = [
    { query: 'What were Q4 earnings highlights?', time: '2 min ago', confidence: 94 },
    { query: 'Compare AAPL vs MSFT revenue growth', time: '15 min ago', confidence: 91 },
    { query: 'Risk factors in tech sector', time: '1 hour ago', confidence: 88 },
    { query: 'Summarize annual report key takeaways', time: '2 hours ago', confidence: 92 },
    { query: 'Debt-to-equity ratio analysis', time: '3 hours ago', confidence: 87 },
  ];

  const marketPreview = [
    { symbol: 'AAPL', price: 178.45, change: 2.3 },
    { symbol: 'NVDA', price: 489.20, change: 3.8 },
    { symbol: 'TSLA', price: 248.90, change: -1.2 },
    { symbol: 'MSFT', price: 412.35, change: 1.1 },
    { symbol: 'GOOGL', price: 141.80, change: -0.5 },
  ];

  return (
    <div className="p-4 space-y-4 bg-black max-w-full overflow-x-hidden">
      {/* Hero Section */}
      <div className="border border-[#00ff00]/60 bg-black p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="h-10 w-10 text-[#00ff00] animate-pulse shrink-0" />
          <div className="min-w-0">
            <h1 className="text-[#00ff00] mb-1 text-lg" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              Welcome Back
            </h1>
            <p className="text-[#00ffff] text-base" style={{ fontFamily: "'VT323', monospace" }}>
              Your intelligent financial analysis command center — upload documents, query with natural language, and get cited answers powered by RAG.
            </p>
          </div>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Link to="/analysis">
            <Button className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00] text-xs px-4 py-2" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              <MessageSquare className="h-4 w-4 mr-2" />
              Start Query →
            </Button>
          </Link>
          <Link to="/documents">
            <Button className="border border-[#00ffff] bg-black text-[#00ffff] hover:bg-[#001a1a] text-xs px-4 py-2" style={{ fontFamily: "'VT323', monospace" }}>
              <FileText className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Queries */}
        <Card className="border border-[#00ffff]/60 bg-black p-4">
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
              <div key={idx} className="border border-[#00ff00] bg-[#001a00] p-2.5 cursor-pointer hover:bg-[#002a00] transition-colors">
                <p className="text-[#00ffff] mb-1 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  {item.query}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                    {item.time}
                  </span>
                  <span className="text-chart-4 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                    {item.confidence}% confidence
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/analysis">
            <Button className="w-full mt-3 border border-[#00ffff] bg-black text-[#00ffff] hover:bg-[#001a1a] text-xs py-1" style={{ fontFamily: "'VT323', monospace" }}>
              New Query →
            </Button>
          </Link>
        </Card>

        {/* Market Overview */}
        <Card className="border border-chart-4/60 bg-black p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-chart-4" />
              <h2 className="text-chart-4 text-sm" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                Market Overview
              </h2>
            </div>
            <Link to="/market" className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {marketPreview.map((stock, idx) => (
              <div key={idx} className="border border-[#00ffff] bg-[#001a1a] p-2.5 flex items-center justify-between">
                <span className="text-[#00ffff] font-bold text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  {stock.symbol}
                </span>
                <div className="text-right">
                  <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                    ${stock.price.toFixed(2)}
                  </p>
                  <p className={`text-xs ${stock.change >= 0 ? 'text-[#00ff00]' : 'text-[#ff0000]'}`} style={{ fontFamily: "'VT323', monospace" }}>
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/market">
            <Button className="w-full mt-3 border border-chart-4 bg-black text-chart-4 hover:bg-[#1a1a00] text-xs py-1" style={{ fontFamily: "'VT323', monospace" }}>
              Open Market →
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}
