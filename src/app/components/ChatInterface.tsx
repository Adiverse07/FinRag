import { Send, Bot, User, FileText, Lightbulb, TrendingUp } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Array<{ doc: string; page: number }>;
  metrics?: { confidence: number; sources: number };
}

const suggestedQueries = [
  "What were the key financial highlights in Q4 2025?",
  "Compare revenue growth across tech sector companies",
  "Analyze risk factors mentioned in recent reports",
  "What is the current P/E ratio trend for AAPL?",
];

const mockResponses = [
  {
    content: "Based on the Q4 2025 Earnings Report, the company's revenue increased by 23% year-over-year to $8.2B, driven primarily by strong performance in the cloud computing division (+35% YoY). Key highlights include:\n\n• Operating margin expanded to 28.5% (from 24.1% in Q4 2024)\n• Free cash flow reached $2.1B, up 41% YoY\n• Cloud ARR (Annual Recurring Revenue) hit $3.8B\n• Customer acquisition cost decreased by 18%\n\nReal-time market data shows the stock is currently trading at $342.50 (+2.3% today). The market has responded positively to these results with analyst price targets ranging from $380-420.",
    citations: [
      { doc: 'Q4-2025-Earnings-Report.pdf', page: 3 },
      { doc: 'Q4-2025-Earnings-Report.pdf', page: 12 },
      { doc: 'Q4-2025-Earnings-Report.pdf', page: 18 },
    ],
    metrics: { confidence: 0.94, sources: 5 }
  },
  {
    content: "The tech sector analysis indicates a strong bullish trend with AI and cloud infrastructure companies leading growth:\n\n**Sector Performance:**\n• NASDAQ Composite: +15.2% YTD\n• Tech sector P/E ratio: 28.3x (vs historical avg of 24.5x)\n• Institutional ownership: 72% (↑ from 68% last quarter)\n\n**Key Growth Drivers:**\n1. Enterprise AI adoption accelerating 45% faster than predicted\n2. Cloud migration continuing with 62% of workloads now cloud-based\n3. Cybersecurity spend increasing 31% annually\n\n**Risk Factors:**\n⚠️ Interest rate sensitivity remains elevated\n⚠️ Regulatory scrutiny on big tech intensifying\n\nCurrent VIX at 18.4 suggests moderate risk appetite is appropriate for sector rotation strategies.",
    citations: [
      { doc: 'Market-Analysis-Tech-Sector.pdf', page: 7 },
      { doc: 'Market-Analysis-Tech-Sector.pdf', page: 15 },
      { doc: 'Investment-Strategy-2026.pdf', page: 4 },
    ],
    metrics: { confidence: 0.89, sources: 7 }
  },
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to FinRAG Advanced Analysis! I'm your AI-powered financial analyst with access to your document library, real-time market data, and sophisticated analytical models. Ask me about:\n\n• Financial performance analysis\n• Market trends and sector comparisons\n• Risk assessment and portfolio optimization\n• Investment recommendations\n• Regulatory and compliance insights\n\nTry one of the suggested queries below or ask your own question!",
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (query?: string) => {
    const messageText = query || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: randomResponse.content,
        citations: randomResponse.citations,
        metrics: randomResponse.metrics,
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <Card className="border-2 border-[#00ff00] bg-black p-4 flex flex-col h-full max-w-full overflow-hidden">
      <div className="mb-3">
        <h2 className="text-[#00ff00] mb-1 text-sm" style={{ fontFamily: "'Press Start 2P', cursive" }}>
          RAG Query Interface
        </h2>
        <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
          Natural language queries with cited, context-aware responses
        </p>
      </div>

      {/* Suggested Queries */}
      {messages.length <= 1 && (
        <div className="mb-3 p-3 border border-chart-3 bg-[#1a001a]">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb className="h-4 w-4 text-chart-4" />
            <span className="text-chart-4 text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              Suggested Queries:
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
            {suggestedQueries.map((query, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(query)}
                className="text-left text-[#00ffff] border border-[#00ffff] p-2 hover:bg-[#001a1a] transition-colors text-xs"
                style={{ fontFamily: "'VT323', monospace" }}
              >
                → {query}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto mb-3 space-y-3 min-h-0 pr-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#00ff00 #000' }}>
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-2 ${message.role === 'user' ? 'justify-end' : ''}`}>
            {message.role === 'assistant' && (
              <div className="shrink-0">
                <div className="h-6 w-6 bg-[#00ff00] border border-[#00ff00] flex items-center justify-center">
                  <Bot className="h-4 w-4 text-black" />
                </div>
              </div>
            )}
            <div className={`flex-1 ${message.role === 'user' ? 'flex justify-end' : ''} min-w-0`}>
              <div className={`border p-3 max-w-[85%] ${
                message.role === 'user' 
                  ? 'border-chart-3 bg-[#1a001a]' 
                  : 'border-[#00ffff] bg-[#001a1a]'
              }`}>
                <p className={`${message.role === 'user' ? 'text-chart-3' : 'text-[#00ffff]'} whitespace-pre-line text-xs leading-relaxed wrap-break-word`} 
                   style={{ fontFamily: "'VT323', monospace" }}>
                  {message.content}
                </p>
                
                {message.metrics && (
                  <div className="mt-2 pt-2 border-t border-chart-4 flex gap-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-[#00ff00]" />
                      <span className="text-[#00ff00] text-[10px]" style={{ fontFamily: "'VT323', monospace" }}>
                        Confidence: {(message.metrics.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="h-3 w-3 text-[#00ffff]" />
                      <span className="text-[#00ffff] text-[10px]" style={{ fontFamily: "'VT323', monospace" }}>
                        {message.metrics.sources} sources analyzed
                      </span>
                    </div>
                  </div>
                )}

                {message.citations && message.citations.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[#00ff00] space-y-1">
                    <p className="text-[#00ff00] text-[10px]" style={{ fontFamily: "'VT323', monospace" }}>
                      Sources & Citations:
                    </p>
                    {message.citations.map((citation, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-chart-4 text-[10px] break-all" style={{ fontFamily: "'VT323', monospace" }}>
                        <FileText className="h-3 w-3 shrink-0" />
                        <span>{citation.doc} - Page {citation.page}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {message.role === 'user' && (
              <div className="shrink-0">
                <div className="h-6 w-6 bg-chart-3 border border-chart-3 flex items-center justify-center">
                  <User className="h-4 w-4 text-black" />
                </div>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="h-6 w-6 bg-[#00ff00] border border-[#00ff00] flex items-center justify-center">
              <Bot className="h-4 w-4 text-black animate-pulse" />
            </div>
            <div className="border border-[#00ffff] bg-[#001a1a] p-3">
              <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                🔍 Searching vector database...<br/>
                📊 Analyzing documents and market data...<br/>
                🤖 Generating response...
              </p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask about financial documents, market trends, risk analysis..."
          className="border border-[#00ffff] bg-black text-[#00ffff] placeholder:text-[#00ffff]/50 resize-none text-xs"
          style={{ fontFamily: "'VT323', monospace" }}
          rows={2}
        />
        <Button
          onClick={() => handleSend()}
          disabled={isTyping}
          className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00] px-4 disabled:opacity-50 text-xs"
          style={{ fontFamily: "'Press Start 2P', cursive" }}
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
