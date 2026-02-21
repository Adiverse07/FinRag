import { TrendingUp, Sparkles, FileText, MessageSquare, Wallet, Brain, Bell, Search, Star } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useState } from 'react';

export function Header() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Sparkles },
    { path: '/analysis', label: 'Analysis', icon: MessageSquare },
    { path: '/documents', label: 'Documents', icon: FileText },
    { path: '/portfolio', label: 'Portfolio', icon: Wallet },
    { path: '/watchlist', label: 'Watchlist', icon: Star },
    { path: '/insights', label: 'Insights', icon: Brain },
  ];

  return (
    <header className="border-b border-[#00ff00]/40 bg-black px-4 py-3 shrink-0 w-full max-w-full overflow-hidden">
      <div className="flex items-center justify-between mb-3 min-w-0">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0">
          <Sparkles className="h-5 w-5 text-[#00ff00] animate-pulse" />
          <h1 className="font-bold text-[#00ff00]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            FinRAG
          </h1>
        </Link>
        
        <div className="flex items-center gap-2 shrink-0">
          {/* Search */}
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-1.5 border border-[#00ffff]/50 text-[#00ffff] hover:bg-[#001a1a] transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Notifications */}
          <Link to="/alerts" className="relative p-1.5 border border-chart-3/50 text-chart-3 hover:bg-[#1a001a] transition-colors">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-[#ff0000] rounded-full flex items-center justify-center text-[8px] text-white" style={{ fontFamily: "'Press Start 2P', cursive" }}>
              3
            </span>
          </Link>

          {/* Status Indicator */}
          <div className="flex items-center gap-1.5 px-2 py-1 border border-[#00ff00]/50">
            <div className="h-2 w-2 animate-pulse bg-[#00ff00] rounded-full"></div>
            <span className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
              LIVE
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="mb-3">
          <input
            type="text"
            placeholder="Search documents, queries, stocks..."
            className="w-full border border-[#00ffff]/50 bg-black text-[#00ffff] p-2 placeholder:text-[#00ffff]/40 text-sm"
            style={{ fontFamily: "'VT323', monospace" }}
            autoFocus
          />
        </div>
      )}

      <nav className="flex gap-1 overflow-x-auto pb-1 -mx-1 px-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#00ff00 #000' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-1.5 px-3 py-1.5 border transition-all whitespace-nowrap text-xs shrink-0 ${
                isActive
                  ? 'border-[#00ff00] bg-[#00ff00] text-black'
                  : 'border-[#00ffff]/40 bg-black text-[#00ffff] hover:bg-[#001a1a]'
              }`}
              style={{ fontFamily: "'VT323', monospace" }}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
