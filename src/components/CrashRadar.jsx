import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, TrendingDown } from 'lucide-react';
import { generateForecast } from '../utils/forecastGenerator';
import ConfidenceMeter from './ConfidenceMeter';

export default function CrashRadar() {
  const [ethForecast, setEthForecast] = useState(null);
  const [btcForecast, setBtcForecast] = useState(null);

  useEffect(() => {
    setEthForecast(generateForecast('ETH'));
    setBtcForecast(generateForecast('BTC'));
  }, []);

  if (!ethForecast || !btcForecast) {
    return <div className="text-center py-12">Loading crash radar...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Crash Protection Radar</h2>
        <p className="text-text-secondary">Early warning system for major market downturns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CrashRadarCard forecast={ethForecast} asset="ETH" />
        <CrashRadarCard forecast={btcForecast} asset="BTC" />
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border shadow-card">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Suggested Hedge Strategies
        </h3>
        <div className="space-y-3">
          {ethForecast.crashProbability30Day > 30 && (
            <HedgeStrategy
              title="ETH High Risk Detected"
              actions={[
                'Move 30% of ETH holdings to USDC',
                'Set stop-loss at $2,200',
                'Consider put options for downside protection',
              ]}
            />
          )}
          {btcForecast.crashProbability90Day > 30 && (
            <HedgeStrategy
              title="BTC Medium-Term Risk"
              actions={[
                'Reduce BTC position size by 20%',
                'Diversify into stablecoins',
                'Monitor support level at $42,000',
              ]}
            />
          )}
          {ethForecast.crashProbability30Day <= 30 && btcForecast.crashProbability90Day <= 30 && (
            <div className="text-center py-8 text-text-secondary">
              <Shield className="w-12 h-12 mx-auto mb-3 text-success" />
              <p>No immediate crash risks detected. Markets appear stable.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CrashRadarCard({ forecast, asset }) {
  const getRiskLevel = (probability) => {
    if (probability >= 40) return { level: 'HIGH', color: 'text-danger', bg: 'bg-danger/10', border: 'border-danger' };
    if (probability >= 25) return { level: 'MEDIUM', color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning' };
    return { level: 'LOW', color: 'text-success', bg: 'bg-success/10', border: 'border-success' };
  };

  const risk30 = getRiskLevel(forecast.crashProbability30Day);
  const risk90 = getRiskLevel(forecast.crashProbability90Day);

  return (
    <div className="bg-surface rounded-xl p-6 border border-border shadow-card">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold mb-1">{asset} Crash Risk</h3>
          <p className="text-sm text-text-secondary">Probability of 30%+ drop</p>
        </div>
        <AlertTriangle className={`w-6 h-6 ${risk30.color}`} />
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-text-secondary">30-Day Risk</span>
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${risk30.bg} ${risk30.color}`}>
              {risk30.level}
            </span>
          </div>
          <div className="relative">
            <ConfidenceMeter score={forecast.crashProbability30Day} variant="radial" />
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-text-secondary">90-Day Risk</span>
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${risk90.bg} ${risk90.color}`}>
              {risk90.level}
            </span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div
              className={`h-full ${risk90.color.replace('text-', 'bg-')} transition-all duration-500`}
              style={{ width: `${forecast.crashProbability90Day}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-2">
            <span>0%</span>
            <span>{forecast.crashProbability90Day}%</span>
            <span>100%</span>
          </div>
        </div>

        {forecast.crashProbability30Day > 30 && (
          <div className={`p-4 rounded-lg ${risk30.bg} ${risk30.border} border-2`}>
            <p className="text-sm font-semibold mb-2 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              Action Required
            </p>
            <p className="text-sm">High crash probability detected. Review your positions and consider hedging strategies.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function HedgeStrategy({ title, actions }) {
  return (
    <div className="bg-surface-elevated rounded-lg p-4 border border-border">
      <h4 className="font-semibold mb-3 flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-warning" />
        {title}
      </h4>
      <ul className="space-y-2">
        {actions.map((action, index) => (
          <li key={index} className="text-sm text-text-secondary flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>{action}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}