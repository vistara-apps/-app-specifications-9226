import { useState } from 'react';
import { TrendingUp, TrendingDown, Lock, Check } from 'lucide-react';
import { usePaymentContext } from '../contexts/PaymentContext';

const mockSignals = [
  {
    id: 1,
    asset: 'ETH',
    action: 'BUY',
    confidence: 85,
    targetPrice: '2650-2800',
    timeframe: '14 days',
    reasoning: 'Strong bullish momentum detected. Model predicts 12% upside with high confidence.',
    isPremium: false,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 2,
    asset: 'BTC',
    action: 'HOLD',
    confidence: 72,
    targetPrice: '45000-47000',
    timeframe: '7 days',
    reasoning: 'Consolidation phase. Wait for clearer directional signal before entering.',
    isPremium: false,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: 3,
    asset: 'ETH',
    action: 'SELL',
    confidence: 78,
    targetPrice: '2400-2500',
    timeframe: '21 days',
    reasoning: 'Resistance at $2800 likely to trigger profit-taking. Model suggests 8% downside risk.',
    isPremium: true,
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
];

export default function SignalAlerts() {
  const [unlockedSignals, setUnlockedSignals] = useState(new Set());
  const { createSession } = usePaymentContext();

  const handleUnlock = async (signalId) => {
    try {
      await createSession();
      setUnlockedSignals(prev => new Set([...prev, signalId]));
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Signal Alerts</h2>
          <p className="text-sm text-text-secondary mt-1">High-confidence trading opportunities</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Free Credits</p>
          <p className="text-xl font-bold text-primary">2 / 3</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockSignals.map(signal => (
          <SignalCard 
            key={signal.id} 
            signal={signal} 
            isUnlocked={!signal.isPremium || unlockedSignals.has(signal.id)}
            onUnlock={() => handleUnlock(signal.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SignalCard({ signal, isUnlocked, onUnlock }) {
  const actionColors = {
    BUY: 'border-success bg-success/10 text-success',
    SELL: 'border-danger bg-danger/10 text-danger',
    HOLD: 'border-warning bg-warning/10 text-warning',
  };

  const ActionIcon = signal.action === 'BUY' ? TrendingUp : signal.action === 'SELL' ? TrendingDown : Check;

  return (
    <div className={`bg-surface rounded-xl p-6 border-2 ${actionColors[signal.action].split(' ')[0]} shadow-card hover:shadow-card-hover transition-all`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl ${actionColors[signal.action]} flex items-center justify-center`}>
            <ActionIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{signal.action} {signal.asset}</h3>
            <p className="text-sm text-text-secondary">
              {new Date(signal.timestamp).toLocaleTimeString()} • {signal.timeframe}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Confidence</p>
          <p className="text-xl font-bold">{signal.confidence}%</p>
        </div>
      </div>

      {isUnlocked ? (
        <>
          <div className="space-y-3 mb-4">
            <div>
              <p className="text-sm text-text-secondary mb-1">Target Price Range</p>
              <p className="font-semibold">${signal.targetPrice}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-1">Analysis</p>
              <p className="text-sm leading-relaxed">{signal.reasoning}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-primary hover:bg-primary-dark text-bg font-semibold py-3 rounded-lg transition-colors shadow-glow">
              {signal.action === 'BUY' ? 'Buy Now' : signal.action === 'SELL' ? 'Sell Now' : 'Set Alert'}
            </button>
            <button className="px-6 bg-surface-elevated hover:bg-border text-text-primary font-semibold py-3 rounded-lg transition-colors border border-border">
              Calculate Position
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-8">
          <Lock className="w-12 h-12 text-text-secondary mx-auto mb-3" />
          <p className="text-text-secondary mb-4">Premium signal - Unlock to view full analysis</p>
          <button 
            onClick={onUnlock}
            className="bg-primary hover:bg-primary-dark text-bg font-semibold px-6 py-3 rounded-lg transition-colors shadow-glow"
          >
            Unlock for $0.50
          </button>
        </div>
      )}
    </div>
  );
}