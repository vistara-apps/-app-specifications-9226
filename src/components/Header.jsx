import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-glow">
              <TrendingUp className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">CryptoCompass</h1>
              <p className="text-xs text-text-secondary hidden sm:block">AI-Powered Trading Signals</p>
            </div>
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}