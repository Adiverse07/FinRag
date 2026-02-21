import { Outlet } from 'react-router';
import { Header } from './components/Header';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-black flex flex-col overflow-x-hidden w-full max-w-full">
      <Header />

      <main className="flex-1 overflow-x-hidden overflow-y-auto min-w-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#00ff00]/40 bg-black px-4 py-2 shrink-0">
        <div className="flex flex-col md:flex-row items-center justify-between gap-1">
          <p className="text-[#00ff00] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Powered by RAG Architecture • LangChain • ChromaDB • FastAPI
          </p>
          <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
            Making Financial Analysis Powerful & Intuitive
          </p>
        </div>
      </footer>
    </div>
  );
}
