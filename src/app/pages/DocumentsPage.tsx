import { DocumentUpload } from '../components/DocumentUpload';

export default function DocumentsPage() {
  return (
    <div className="p-4 md:p-6 max-w-full overflow-x-hidden">
      <div className="max-w-4xl mx-auto min-w-0">
        <div className="mb-4">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Document Management
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Upload and manage your financial documents for RAG analysis
          </p>
        </div>
        <DocumentUpload />
      </div>
    </div>
  );
}
