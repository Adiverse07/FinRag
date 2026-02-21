import { ChatInterface } from '../components/ChatInterface';

export default function AnalysisPage() {
  return (
    <div className="p-4 md:p-6 h-[calc(100vh-160px)] max-w-full overflow-hidden">
      <div className="h-full max-w-6xl mx-auto flex flex-col min-w-0">
        <div className="mb-4 shrink-0">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Financial Analysis
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Query your documents with natural language and get cited responses
          </p>
        </div>
        <div className="flex-1 min-h-0 min-w-0">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
