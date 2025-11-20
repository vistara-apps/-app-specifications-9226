import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Activity } from 'lucide-react';
import { generateForecast } from '../utils/forecastGenerator';
import ForecastChart from './ForecastChart';
import ConfidenceMeter from './ConfidenceMeter';

export default function Dashboard() {
  const [ethForecast, setEthForecast] = useState(null);
  const [btcForecast, setBtcForecast] = useState(null);

  useEffect(() => {
    setEthForecast(generateForecast('ETH'));
    setBtcForecast(generateForecast('BTC'));
  }, []);

  if (!ethForecast || !btcForecast) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="ETH Price"
          value={`$${ethForecast.currentPrice.toLocaleString()}`}
          change={ethForecast.predicted7Day > ethForecast.currentPrice ? 'up' : 'down'}
          percentage={((ethForecast.predicted7Day - ethForecast.currentPrice) / ethForecast.currentPrice * 100).toFixed(1)}
        />
        <StatCard
          label="BTC Price"
          value={`$${btcForecast.currentPrice.toLocaleString()}`}
          change={btcForecast.predicted7Day > btcForecast.currentPrice ? 'up' : 'down'}
          percentage={((btcForecast.predicted7Day - btcForecast.currentPrice) / btcForecast.currentPrice * 100).toFixed(1)}
        />
        <StatCard
          label="Active Signals"
          value="3"
          icon={<Activity className="w-5 h-5" />}
          iconColor="text-accent"
        />
        <StatCard
          label="Crash Risk"
          value={`${Math.max(ethForecast.crashProbability30Day, btcForecast.crashProbability30Day)}%`}
          icon={<AlertTriangle className="w-5 h-5" />}
          iconColor="text-warning"
        />
      </div>

      {/* Main Forecasts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ForecastCard forecast={ethForecast} asset="ETH" />
        <ForecastCard forecast={btcForecast} asset="BTC" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface rounded-xl p-6 border border-border shadow-card">
          <h3 className="text-lg font-semibold mb-4">ETH 6-Month Forecast</h3>
          <ForecastChart forecast={ethForecast} asset="ETH" />
        </div>
        <div className="bg-surface rounded-xl p-6 border border-border shadow-card">
          <h3 className="text-lg font-semibold mb-4">BTC 6-Month Forecast</h3>
          <ForecastChart forecast={btcForecast} asset="BTC" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, percentage, icon, iconColor }) {
  return (
    <div className="bg-surface rounded-xl p-4 border border-border shadow-card hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm text-text-secondary">{label}</p>
        {icon && <span className={iconColor}>{icon}</span>}
      </div>
      <p className="text-2xl font-bold mb-1">{value}</p>
      {change && (
        <div className={`flex items-center gap-1 text-sm ${change === 'up' ? 'text-success' : 'text-danger'}`}>
          {change === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{percentage}% (7d)</span>
        </div>
      )}
    </div>
  );
}

function ForecastCard({ forecast, asset }) {
  const signal = forecast.predicted7Day > forecast.currentPrice ? 'BUY' : 'SELL';
  const signalColor = signal === 'BUY' ? 'text-success' : 'text-danger';
  const bgColor = signal === 'BUY' ? 'bg-success/10' : 'bg-danger/10';

  return (
    <div className="bg-surface rounded-xl p-6 border border-border shadow-card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold mb-1">{asset} Forecast</h3>
          <p className="text-sm text-text-secondary">Next 7 days</p>
        </div>
        <div className={`px-3 py-1 rounded-lg ${bgColor} ${signalColor} font-semibold text-sm`}>
          {signal}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-text-secondary mb-1">Predicted Price (7d)</p>
          <p className="text-2xl font-bold">${forecast.predicted7Day.toLocaleString()}</p>
          <p className="text-sm text-text-secondary mt-1">
            Range: ${forecast.lowerBound.toLocaleString()} - ${forecast.upperBound.toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-sm text-text-secondary mb-2">Model Confidence</p>
          <ConfidenceMeter score={forecast.confidenceScore} />
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-text-secondary mb-1">30d</p>
            <p className="font-semibold">${(forecast.predicted30Day / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">90d</p>
            <p className="font-semibold">${(forecast.predicted90Day / 1000).toFixed(1)}k</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">6mo</p>
            <p className="font-semibold">${(forecast.predicted6Month / 1000).toFixed(1)}k</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-surface rounded-xl h-24 border border-border"></div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-surface rounded-xl h-64 border border-border"></div>
        ))}
      </div>
    </div>
  );
}