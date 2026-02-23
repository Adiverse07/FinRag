import { Upload, FileText, CheckCircle, Trash2, AlertCircle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { uploadDocuments, getDocuments, deleteDocument, formatFileSize, type DocumentInfo } from '../services/rag';

export function DocumentUpload() {
  const [documents, setDocuments] = useState<DocumentInfo[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load existing documents on mount
  useEffect(() => {
    getDocuments()
      .then(setDocuments)
      .catch(() => {/* backend may not be running yet */});
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const results = await uploadDocuments(files);
      setDocuments(prev => [...results, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Is the backend running?');
    } finally {
      setUploading(false);
      // Reset file input
      e.target.value = '';
    }
  };

  const handleDelete = async (docId: string) => {
    try {
      await deleteDocument(docId);
      setDocuments(prev => prev.filter(d => d.id !== docId));
    } catch {
      setError('Failed to delete document');
    }
  };

  return (
    <Card className="border border-[#00ff00] bg-black p-4">
      <div className="mb-3">
        <h2 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
          Document Library
        </h2>
        <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
          Upload financial documents for RAG analysis — PDF, DOCX, XLSX
        </p>
      </div>

      {error && (
        <div className="mb-3 border border-[#ff0000] bg-[#1a0000] p-3 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-[#ff0000] shrink-0" />
          <p className="text-[#ff0000] text-sm" style={{ fontFamily: "'VT323', monospace" }}>{error}</p>
          <button onClick={() => setError(null)} className="ml-auto text-[#ff0000] text-xs">✕</button>
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="file-upload" className={`cursor-pointer ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
          <div className="border-2 border-dashed border-chart-3 bg-[#1a001a] p-6 text-center hover:bg-[#2a002a] transition-colors">
            {uploading ? (
              <>
                <Loader2 className="h-8 w-8 text-chart-3 mx-auto mb-2 animate-spin" />
                <p className="text-chart-3 mb-1 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  Processing & embedding document...
                </p>
                <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                  This may take a moment for large files
                </p>
              </>
            ) : (
              <>
                <Upload className="h-8 w-8 text-chart-3 mx-auto mb-2" />
                <p className="text-chart-3 mb-1 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
                  Click to upload or drag and drop
                </p>
                <p className="text-[#00ffff] text-xs" style={{ fontFamily: "'VT323', monospace" }}>
                  PDF, DOCX, XLSX up to 50MB
                </p>
              </>
            )}
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept=".pdf,.docx,.xlsx"
            onChange={handleFileUpload}
            multiple
            disabled={uploading}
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
                  {formatFileSize(doc.size)} · {doc.pages} pages · {doc.chunks} chunks
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {doc.status === 'ready' ? (
                <CheckCircle className="h-5 w-5 text-[#00ff00]" />
              ) : doc.status === 'error' ? (
                <AlertCircle className="h-5 w-5 text-[#ff0000]" />
              ) : (
                <Loader2 className="h-5 w-5 text-[#ffff00] animate-spin" />
              )}
              <button
                onClick={() => handleDelete(doc.id)}
                className="text-[#ff0000]/60 hover:text-[#ff0000] transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
        {documents.length === 0 && !uploading && (
          <div className="text-center py-4">
            <p className="text-[#00ffff]/50 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
              No documents uploaded yet. Upload financial reports to start querying.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
