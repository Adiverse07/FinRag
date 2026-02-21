import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-4">
      <div className="text-center">
        <AlertTriangle className="h-16 w-16 text-[#ff0000] mx-auto mb-4 animate-pulse" />
        <h1 className="text-[#ff0000] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '32px' }}>
          404
        </h1>
        <h2 className="text-[#00ff00] mb-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '20px' }}>
          Page Not Found
        </h2>
        <p className="text-[#00ffff] text-sm mb-6" style={{ fontFamily: "'VT323', monospace" }}>
          The page you're looking for doesn't exist in our database.
        </p>
        <Link to="/">
          <Button 
            className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00]"
            style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
          >
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
