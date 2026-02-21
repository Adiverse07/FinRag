import { Bell, TrendingUp, FileText, Brain, Check, X, Clock } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useState } from 'react';

interface Alert {
  id: string;
  type: 'price' | 'document' | 'insight';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'price',
      title: 'AAPL Price Alert',
      message: 'Apple Inc. crossed $180.00 target price',
      timestamp: '2 minutes ago',
      read: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'document',
      title: 'Document Processing Complete',
      message: 'Q4-2025-Earnings-Report.pdf has been analyzed and indexed',
      timestamp: '15 minutes ago',
      read: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'insight',
      title: 'New AI Insight Available',
      message: 'High confidence insight: Tech sector AI adoption accelerating',
      timestamp: '1 hour ago',
      read: false,
      priority: 'high'
    },
    {
      id: '4',
      type: 'price',
      title: 'NVDA Volatility Alert',
      message: 'NVIDIA experiencing higher than normal volatility (+3.8%)',
      timestamp: '2 hours ago',
      read: true,
      priority: 'medium'
    },
    {
      id: '5',
      type: 'document',
      title: 'New Document Uploaded',
      message: 'Investment-Strategy-2026.pdf ready for analysis',
      timestamp: '3 hours ago',
      read: true,
      priority: 'low'
    },
  ]);

  const markAsRead = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, read: true })));
  };

  const clearAll = () => {
    setAlerts([]);
  };

  const unreadCount = alerts.filter(a => !a.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'price': return TrendingUp;
      case 'document': return FileText;
      case 'insight': return Brain;
      default: return Bell;
    }
  };

  const getColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ff0000';
      case 'medium': return '#ffff00';
      case 'low': return '#00ffff';
      default: return '#ffffff';
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Alerts & Notifications
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Stay updated with price alerts, document processing, and AI insights
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="border border-[#00ffff]/50 bg-black text-[#00ffff] hover:bg-[#001a1a] disabled:opacity-50 text-xs"
            style={{ fontFamily: "'VT323', monospace" }}
          >
            <Check className="h-4 w-4 mr-1" />
            Mark All Read
          </Button>
          <Button
            onClick={clearAll}
            disabled={alerts.length === 0}
            className="border border-[#ff0000]/50 bg-black text-[#ff0000] hover:bg-[#1a0000] disabled:opacity-50 text-xs"
            style={{ fontFamily: "'VT323', monospace" }}
          >
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
          <Bell className="h-6 w-6 text-[#00ff00] mb-2" />
          <p className="text-[#00ff00] font-bold mb-0.5" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {alerts.length}
          </p>
          <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Total Alerts
          </p>
        </Card>

        <Card className="border border-[#ff0000] bg-black p-4 overflow-hidden">
          <div className="relative inline-block mb-2">
            <Bell className="h-6 w-6 text-[#ff0000]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#ff0000] rounded-full flex items-center justify-center text-white text-[8px]" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                {unreadCount}
              </span>
            )}
          </div>
          <p className="text-[#ff0000] font-bold mb-0.5" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {unreadCount}
          </p>
          <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Unread
          </p>
        </Card>

        <Card className="border border-chart-4 bg-black p-4 overflow-hidden">
          <TrendingUp className="h-6 w-6 text-chart-4 mb-2" />
          <p className="text-chart-4 font-bold mb-0.5" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {alerts.filter(a => a.type === 'price').length}
          </p>
          <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Price Alerts
          </p>
        </Card>

        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <Brain className="h-6 w-6 text-chart-3 mb-2" />
          <p className="text-chart-3 font-bold mb-0.5" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            {alerts.filter(a => a.type === 'insight').length}
          </p>
          <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            AI Insights
          </p>
        </Card>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {alerts.length === 0 ? (
          <Card className="border border-[#00ffff] bg-black p-8 text-center">
            <Bell className="h-12 w-12 text-[#00ffff] mx-auto mb-3" />
            <h3 className="text-[#00ffff] mb-2" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
              No Alerts
            </h3>
            <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
              You're all caught up! New alerts will appear here.
            </p>
          </Card>
        ) : (
          alerts.map((alert) => {
            const Icon = getIcon(alert.type);
            const color = getColor(alert.priority);
            
            return (
              <Card
                key={alert.id}
                className={`border bg-black p-4 transition-opacity ${alert.read ? 'opacity-50' : ''}`}
                style={{ borderColor: color }}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="shrink-0">
                    <div className="h-10 w-10 border flex items-center justify-center" style={{ borderColor: color }}>
                      <Icon className="h-5 w-5" style={{ color }} />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <h3 className="break-words" style={{ fontFamily: "'Press Start 2P', cursive", color, fontSize: '12px' }}>
                            {alert.title}
                          </h3>
                          {!alert.read && (
                            <span className="px-2 py-1 text-xs border border-[#ff0000] text-[#ff0000]" style={{ fontFamily: "'VT323', monospace" }}>
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="text-[#ffffff] mb-1 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-2 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                          <Clock className="h-4 w-4" />
                          <span>{alert.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    {!alert.read && (
                      <Button
                        onClick={() => markAsRead(alert.id)}
                        className="border border-[#00ff00] bg-black text-[#00ff00] hover:bg-[#001a00] p-1.5 h-auto"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      onClick={() => deleteAlert(alert.id)}
                      className="border border-[#ff0000] bg-black text-[#ff0000] hover:bg-[#1a0000] p-1.5 h-auto"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Configure Alerts */}
      <Card className="border border-[#00ff00] bg-black p-4">
        <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
          Alert Settings
        </h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 border-2 border-[#00ffff] bg-[#001a1a]">
            <div>
              <p className="text-[#00ffff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                Price Movement Alerts
              </p>
              <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                Get notified when stocks cross target prices
              </p>
            </div>
            <div className="h-6 w-12 border-2 border-[#00ff00] bg-[#00ff00] rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 h-4 w-4 bg-black rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 border-2 border-[#00ffff] bg-[#001a1a]">
            <div>
              <p className="text-[#00ffff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                Document Processing
              </p>
              <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                Notify when documents are analyzed and indexed
              </p>
            </div>
            <div className="h-6 w-12 border-2 border-[#00ff00] bg-[#00ff00] rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 h-4 w-4 bg-black rounded-full"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 border-2 border-[#00ffff] bg-[#001a1a]">
            <div>
              <p className="text-[#00ffff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                AI Insights
              </p>
              <p className="text-[#ffffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                Alert on high-confidence insights and market trends
              </p>
            </div>
            <div className="h-6 w-12 border-2 border-[#00ff00] bg-[#00ff00] rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 h-4 w-4 bg-black rounded-full"></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
