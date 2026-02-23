// RAG API service — talks to the FastAPI backend via /api proxy

// ─── Types ───────────────────────────────────────────────────────────

export interface DocumentInfo {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'processing' | 'ready' | 'error';
  uploadedAt: string;
  pages: number;
  chunks: number;
}

export interface Citation {
  doc: string;
  page: number;
}

export interface QueryMetrics {
  confidence: number;
  sources: number;
}

export interface QueryResponse {
  content: string;
  citations: Citation[];
  metrics: QueryMetrics;
}

// ─── Document API ────────────────────────────────────────────────────

export async function uploadDocuments(files: FileList | File[]): Promise<DocumentInfo[]> {
  const formData = new FormData();
  for (const file of files) {
    formData.append('files', file);
  }

  // OCR on scanned PDFs can take several minutes
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10 * 60 * 1000); // 10 min

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
    signal: controller.signal,
  });
  clearTimeout(timeoutId);

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || 'Upload failed');
  }

  return res.json();
}

export async function getDocuments(): Promise<DocumentInfo[]> {
  const res = await fetch('/api/documents');
  if (!res.ok) throw new Error('Failed to fetch documents');
  return res.json();
}

export async function deleteDocument(docId: string): Promise<void> {
  const res = await fetch(`/api/documents/${docId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete document');
}

// ─── Chat / Query API ───────────────────────────────────────────────

export async function queryChat(query: string): Promise<QueryResponse> {
  // LLM inference can take 30-90 seconds on CPU
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5 * 60 * 1000); // 5 min

  const res = await fetch('/api/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
    signal: controller.signal,
  });
  clearTimeout(timeoutId);

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || 'Query failed');
  }

  return res.json();
}

// ─── Health Check ────────────────────────────────────────────────────

export async function checkHealth(): Promise<{ status: string; vectors: number }> {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error('Backend not reachable');
  return res.json();
}

// ─── Helpers ─────────────────────────────────────────────────────────

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
