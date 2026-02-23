import { Brain, TrendingUp, AlertTriangle, Target, Zap, FileText } from 'lucide-react';
import { Card } from '../components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

const sentimentData = [
  { date: '02/10', positive: 65, negative: 35 },
  { date: '02/11', positive: 72, negative: 28 },
  { date: '02/12', positive: 58, negative: 42 },
  { date: '02/13', positive: 68, negative: 32 },
  { date: '02/14', positive: 75, negative: 25 },
  { date: '02/17', positive: 81, negative: 19 },
];

const riskMetrics = [
  { metric: 'Volatility', value: 75, fullMark: 100 },
  { metric: 'Liquidity', value: 90, fullMark: 100 },
  { metric: 'Concentration', value: 45, fullMark: 100 },
  { metric: 'Correlation', value: 68, fullMark: 100 },
  { metric: 'Beta', value: 72, fullMark: 100 },
];

const keyInsights = [
  {
    title: 'AI Sector Growth Acceleration',
    category: 'Market Trend',
    confidence: 94,
    icon: TrendingUp,
    color: '#00ff00',
    description: 'Enterprise AI adoption accelerating 45% faster than predicted. Cloud infrastructure companies with AI capabilities showing strongest revenue growth (avg +38% YoY). Our RAG analysis of 150+ earnings transcripts reveals "AI" mentioned 3.2x more frequently vs Q4 2024.',
    implications: ['Bullish signal for MSFT, GOOGL cloud divisions', 'Infrastructure plays (NVDA) remain strong', 'Legacy tech facing disruption risk'],
    sources: ['Q4-2025-Earnings-Report.pdf', 'Market-Analysis-Tech-Sector.pdf']
  },
  {
    title: 'Regulatory Scrutiny Intensifying',
    category: 'Risk Factor',
    confidence: 87,
    icon: AlertTriangle,
    color: '#ff0000',
    description: 'Analysis of regulatory filings shows 34% increase in compliance mentions across big tech. Antitrust concerns particularly focused on AI model dominance and data practices. Potential margin impact: 2-5% across sector.',
    implications: ['Monitor GOOGL, MSFT regulatory headlines', 'Diversification into smaller caps recommended', 'Compliance costs may pressure margins'],
    sources: ['Investment-Strategy-2026.pdf', 'Market-Analysis-Tech-Sector.pdf']
  },
  {
    title: 'Interest Rate Sensitivity Peak',
    category: 'Macro Factor',
    confidence: 91,
    icon: Target,
    color: '#ffff00',
    description: 'Fed signaling potential rate cuts in Q2 2026. Tech sector historically shows -12% correlation with rates. Current positioning suggests market has priced in 2 cuts. Duration analysis of fixed income holdings indicates optimal 5-7yr exposure.',
    implications: ['Growth stocks benefit from rate cuts', 'Tech valuation multiples may expand', 'Fixed income rebalancing opportunity'],
    sources: ['Investment-Strategy-2026.pdf']
  },
  {
    title: 'Earnings Beat Rate Declining',
    category: 'Performance Alert',
    confidence: 83,
    icon: TrendingUp,
    color: '#ff00ff',
    description: 'Only 68% of tech companies beat earnings estimates in Q4 vs 81% historical average. Margin pressures from AI investment and slower enterprise spending evident. However, companies with positive FCF growth outperforming by 14%.',
    implications: ['Increased earnings volatility expected', 'Focus on FCF positive companies', 'Defensive positioning warranted near-term'],
    sources: ['Q4-2025-Earnings-Report.pdf', 'Market-Analysis-Tech-Sector.pdf']
  },
];

const documentInsights = [
  { doc: 'Q4-2025-Earnings-Report.pdf', insights: 24, sentiment: 'Bullish', confidence: 92 },
  { doc: 'Market-Analysis-Tech-Sector.pdf', insights: 31, sentiment: 'Bullish', confidence: 88 },
  { doc: 'Investment-Strategy-2026.pdf', insights: 19, sentiment: 'Neutral', confidence: 85 },
];

export default function InsightsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
          AI-Powered Insights
        </h1>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Advanced analytics combining RAG, sentiment analysis, and predictive models
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <Card className="border border-[#00ff00] bg-black p-4 text-center overflow-hidden">
          <Brain className="h-8 w-8 text-[#00ff00] mx-auto mb-2" />
          <p className="font-bold text-[#00ff00]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            247
          </p>
          <p className="text-[#00ffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Documents Analyzed
          </p>
        </Card>

        <Card className="border border-[#00ffff] bg-black p-4 text-center overflow-hidden">
          <Zap className="h-8 w-8 text-[#00ffff] mx-auto mb-2" />
          <p className="font-bold text-[#00ffff]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            1,834
          </p>
          <p className="text-[#00ffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Insights Generated
          </p>
        </Card>

        <Card className="border border-chart-3 bg-black p-4 text-center overflow-hidden">
          <TrendingUp className="h-8 w-8 text-chart-3 mx-auto mb-2" />
          <p className="font-bold text-chart-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            89%
          </p>
          <p className="text-[#00ffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Avg Confidence Score
          </p>
        </Card>

        <Card className="border border-chart-4 bg-black p-4 text-center overflow-hidden">
          <Target className="h-8 w-8 text-chart-4 mx-auto mb-2" />
          <p className="font-bold text-chart-4" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
            12.5K
          </p>
          <p className="text-[#00ffff] mt-1 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Vector Embeddings
          </p>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sentiment Analysis */}
        <Card className="border border-[#00ff00] bg-black p-4 overflow-hidden">
          <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Market Sentiment Trend
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#00ff00" opacity={0.2} />
              <XAxis 
                dataKey="date" 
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
                }}
              />
              <Line 
                type="monotone" 
                dataKey="positive" 
                stroke="#00ff00" 
                strokeWidth={3}
                name="Positive Sentiment %"
              />
              <Line 
                type="monotone" 
                dataKey="negative" 
                stroke="#ff0000" 
                strokeWidth={3}
                name="Negative Sentiment %"
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-[#00ffff] mt-4" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
            Sentiment improving: +16pts vs last week. AI earnings driving positive momentum.
          </p>
        </Card>

        {/* Risk Profile */}
        <Card className="border border-chart-3 bg-black p-4 overflow-hidden">
          <h2 className="text-chart-3 mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
            Portfolio Risk Profile
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={riskMetrics}>
              <PolarGrid stroke="#ff00ff" />
              <PolarAngleAxis 
                dataKey="metric"
                stroke="#00ffff"
                style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
              />
              <PolarRadiusAxis 
                stroke="#00ffff"
                style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
              />
              <Radar 
                name="Risk Score" 
                dataKey="value" 
                stroke="#ff00ff" 
                fill="#ff00ff" 
                fillOpacity={0.5}
                strokeWidth={2}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#000', 
                  border: '2px solid #ff00ff',
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                  color: '#00ffff'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-[#00ffff] mt-4" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
            Overall risk: MODERATE. High concentration in tech sector. Good liquidity.
          </p>
        </Card>
      </div>

      {/* Key Insights */}
      <div className="space-y-3">
        <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
          Key Market Insights
        </h2>
        {keyInsights.map((insight, idx) => {
          const Icon = insight.icon;
          return (
            <Card key={idx} className="border bg-black p-4 overflow-hidden" style={{ borderColor: insight.color }}>
              <div className="flex items-start gap-3 min-w-0">
                <div className="shrink-0">
                  <div className="h-10 w-10 border flex items-center justify-center" style={{ borderColor: insight.color, backgroundColor: `${insight.color}15` }}>
                    <Icon className="h-5 w-5" style={{ color: insight.color }} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-2">
                    <div className="min-w-0">
                      <h3 className="mb-0.5 break-words" style={{ fontFamily: "'Press Start 2P', cursive", color: insight.color, fontSize: '12px' }}>
                        {insight.title}
                      </h3>
                      <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                        {insight.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-[#ffff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                          Confidence:
                        </span>
                        <span className="text-[#00ff00] font-bold" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                          {insight.confidence}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-[#ffffff] mb-3 text-sm leading-relaxed break-words" style={{ fontFamily: "'VT323', monospace" }}>
                    {insight.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-[#00ffff] mb-2" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      Key Implications:
                    </p>
                    <ul className="space-y-1">
                      {insight.implications.map((imp, i) => (
                        <li key={i} className="text-[#ffff00] flex items-start gap-2" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                          <span>→</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-4 pt-3 border-t-2 border-[#00ff00]">
                    <span className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                      Sources:
                    </span>
                    {insight.sources.map((source, i) => (
                      <div key={i} className="flex items-center gap-1 text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}>
                        <FileText className="h-3 w-3" />
                        <span>{source}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Document Analysis Summary */}
      <Card className="border border-[#00ffff] bg-black p-4 overflow-hidden">
        <h2 className="text-[#00ffff] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
          Document Analysis Summary
        </h2>
        <div className="space-y-3">
          {documentInsights.map((doc, idx) => (
            <div key={idx} className="border-2 border-[#00ff00] bg-[#001a00] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <FileText className="h-6 w-6 text-[#00ff00]" />
                <div className="flex-1">
                  <p className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                    {doc.doc}
                  </p>
                  <p className="text-[#00ff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                    {doc.insights} insights extracted • Sentiment: {doc.sentiment}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#ffff00]" style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}>
                  Confidence
                </p>
                <p className="text-[#00ff00] font-bold" style={{ fontFamily: "'Press Start 2P', cursive" }}>
                  {doc.confidence}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
