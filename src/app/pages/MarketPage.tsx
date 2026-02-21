import { MarketData } from '../components/MarketData';
import { Card } from '../components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { time: '9:30', value: 4200 },
  { time: '10:00', value: 4215 },
  { time: '10:30', value: 4198 },
  { time: '11:00', value: 4225 },
  { time: '11:30', value: 4240 },
  { time: '12:00', value: 4235 },
  { time: '12:30', value: 4248 },
  { time: '1:00', value: 4260 },
];

export default function MarketPage() {
  return (
    <div className="p-4 md:p-6 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          Live Market Data
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Real-time stock market intelligence and analytics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4 min-w-0">
          <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
            <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
              S&P 500 Today
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00ff00" opacity={0.3} />
                <XAxis 
                  dataKey="time" 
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
                    fontSize: '22px',
                    color: '#00ffff'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#00ff00" 
                  strokeWidth={3}
                  dot={{ fill: '#00ff00', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
            <h2 className="text-chart-3 mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
              Market News
            </h2>
            <div className="space-y-3">
              {[
                { title: 'Tech Stocks Rally on AI Earnings Beat', time: '2 hours ago' },
                { title: 'Federal Reserve Holds Rates Steady', time: '4 hours ago' },
                { title: 'Energy Sector Sees Mixed Results', time: '6 hours ago' },
              ].map((news, idx) => (
                <div key={idx} className="border-2 border-[#00ffff] bg-[#001a1a] p-4">
                  <p className="text-[#00ffff] mb-1" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    {news.title}
                  </p>
                  <p className="text-[#00ff00] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                    {news.time}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <MarketData />
        </div>
      </div>
    </div>
  );
}
