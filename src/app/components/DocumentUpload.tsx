import { Upload, FileText, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface UploadedDoc {
  id: string;
  name: string;
  size: string;
  status: 'processing' | 'ready';
}

export function DocumentUpload() {
  const [documents, setDocuments] = useState<UploadedDoc[]>([
    { id: '1', name: 'Q4-2025-Earnings-Report.pdf', size: '2.4 MB', status: 'ready' },
    { id: '2', name: 'Market-Analysis-Tech-Sector.pdf', size: '1.8 MB', status: 'ready' },
    { id: '3', name: 'Investment-Strategy-2026.pdf', size: '3.1 MB', status: 'ready' },
  ]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newDoc: UploadedDoc = {
        id: Date.now().toString(),
        name: files[0].name,
        size: `${(files[0].size / 1024 / 1024).toFixed(1)} MB`,
        status: 'processing',
      };
      setDocuments([newDoc, ...documents]);
      
      setTimeout(() => {
        setDocuments(prev => 
          prev.map(doc => doc.id === newDoc.id ? { ...doc, status: 'ready' } : doc)
        );
      }, 2000);
    }
  };

  return (
    <Card className="border border-[#00ff00] bg-black p-4">
      <div className="mb-3">
        <h2 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
          Document Library
        </h2>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Upload PDFs and financial reports for RAG analysis
        </p>
      </div>

      <div className="mb-4">
        <label htmlFor="file-upload" className="cursor-pointer">
          <div className="border-2 border-dashed border-chart-3 bg-[#1a001a] p-6 text-center hover:bg-[#2a002a] transition-colors">
            <Upload className="h-8 w-8 text-chart-3 mx-auto mb-2" />
            <p className="text-chart-3 mb-1 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
              Click to upload or drag and drop
            </p>
            <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
              PDF, DOC, DOCX up to 50MB
            </p>
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept=".pdf,.doc,.docx"
            onChange={handleFileUpload}
          />
        </label>
      </div>

      <div className="space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="border border-[#00ffff]/50 bg-[#001a1a] p-3 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="h-5 w-5 text-[#00ffff] shrink-0" />
              <div className="min-w-0">
                <p className="text-[#00ffff] text-sm truncate" style={{ fontFamily: "'VT323', monospace" }}>
                  {doc.name}
                </p>
                <p className="text-[#00ff00] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  {doc.size}
                </p>
              </div>
            </div>
            {doc.status === 'ready' ? (
              <CheckCircle className="h-6 w-6 text-[#00ff00]" />
            ) : (
              <div className="text-[#ffff00]" style={{ fontFamily: "'VT323', monospace" }}>
                Processing...
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
