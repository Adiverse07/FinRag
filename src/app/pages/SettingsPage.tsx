import { Settings as SettingsIcon, Database, Zap, Shield, Bell } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6 max-w-full overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <h1 className="text-[#00ff00] mb-1" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '22px' }}>
            Settings
          </h1>
          <p className="text-[#00ffff] text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            Configure your FinRAG platform
          </p>
        </div>

        <div className="space-y-4">
          {/* LLM Configuration */}
          <Card className="border border-[#00ff00] bg-black p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-4 w-4 text-[#00ff00]" />
              <h2 className="text-[#00ff00]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                LLM Configuration
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Model Provider
                </Label>
                <select className="w-full border border-[#00ffff]/50 bg-black text-[#00ffff] p-2" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  <option>OpenAI GPT-4</option>
                  <option>Anthropic Claude</option>
                  <option>Google Gemini</option>
                </select>
              </div>
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Temperature
                </Label>
                <Input 
                  type="number" 
                  defaultValue="0.7" 
                  step="0.1"
                  className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                />
              </div>
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Max Tokens
                </Label>
                <Input 
                  type="number" 
                  defaultValue="2048"
                  className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                />
              </div>
            </div>
          </Card>

          {/* Vector Database */}
          <Card className="border border-chart-3 bg-black p-4">
            <div className="flex items-center gap-2 mb-3">
              <Database className="h-4 w-4 text-chart-3" />
              <h2 className="text-chart-3" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Vector Database
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  ChromaDB Collection
                </Label>
                <Input 
                  defaultValue="financial_documents"
                  className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                />
              </div>
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Embedding Model
                </Label>
                <select className="w-full border border-[#00ffff]/50 bg-black text-[#00ffff] p-2" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  <option>text-embedding-ada-002</option>
                  <option>text-embedding-3-small</option>
                  <option>text-embedding-3-large</option>
                </select>
              </div>
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Chunk Size
                </Label>
                <Input 
                  type="number" 
                  defaultValue="1000"
                  className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                />
              </div>
            </div>
          </Card>

          {/* Market Data API */}
          <Card className="border border-chart-4 bg-black p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="h-4 w-4 text-chart-4" />
              <h2 className="text-chart-4" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Market Data API
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  API Provider
                </Label>
                <select className="w-full border border-[#00ffff]/50 bg-black text-[#00ffff] p-2" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  <option>Alpha Vantage</option>
                  <option>Yahoo Finance</option>
                  <option>IEX Cloud</option>
                </select>
              </div>
              <div>
                <Label className="text-[#00ffff] mb-2 block" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  API Key
                </Label>
                <Input 
                  type="password" 
                  placeholder="YOUR_API_KEY_HERE"
                  className="border border-[#00ffff]/50 bg-black text-[#00ffff]"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Real-time Updates
                </Label>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="border border-[#00ffff] bg-black p-4">
            <div className="flex items-center gap-2 mb-3">
              <Bell className="h-4 w-4 text-[#00ffff]" />
              <h2 className="text-[#00ffff]" style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '18px' }}>
                Notifications
              </h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Document Processing Complete
                </Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  Market Alerts
                </Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-[#00ffff]" style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}>
                  System Status Updates
                </Label>
                <Switch />
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <Button 
              variant="outline"
              className="border border-[#ff0000]/50 text-[#ff0000] hover:bg-[#1a0000] text-xs"
              style={{ fontFamily: "'VT323', monospace" }}
            >
              Reset to Defaults
            </Button>
            <Button 
              className="border border-[#00ff00] bg-[#00ff00] text-black hover:bg-[#00cc00]"
              style={{ fontFamily: "'Press Start 2P', cursive", fontSize: '14px' }}
            >
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
