import { useState, useEffect } from 'react';
import { Calculator, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { generateForecast } from '../utils/forecastGenerator';

export default function PositionCalculator() {
  const [asset, setAsset] = useState('ETH');
  const [capital, setCapital] = useState('');
  const [riskTolerance, setRiskTolerance] = useState('moderate');
  const [result, setResult] = useState(null);
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    setForecast(generateForecast(asset));
  }, [asset]);

  const calculatePosition = () => {
    if (!capital || !forecast) return;

    const capitalAmount = parseFloat(capital);
    const riskMultipliers = {
      conservative: 0.5,
      moderate: 0.7,
      aggressive: 0.9,
    };

    const confidenceAdjustment = forecast.confidenceScore / 100;
    const positionSize = capitalAmount * riskMultipliers[riskTolerance] * confidenceAdjustment;
    
    const expectedReturn = positionSize * ((forecast.predicted30Day - forecast.currentPrice) / forecast.currentPrice);
    const worstCase = positionSize * -0.15; // Assume 15% worst case loss
    const probability = forecast.confidenceScore;

    setResult({
      positionSize: positionSize.toFixed(2),
      expectedReturn: expectedReturn.toFixed(2),
      worstCase: worstCase.toFixed(2),
      probability,
      remainingCapital: (capitalAmount - positionSize).toFixed(2),
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Position Size Calculator</h2>
        <p className="text-text-secondary">Calculate optimal investment based on AI forecast confidence</p>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-border shadow-card space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Select Asset</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setAsset('ETH')}
              className={`py-3 rounded-lg font-semibold transition-all ${
                asset === 'ETH'
                  ? 'bg-primary text-bg shadow-glow'
                  : 'bg-surface-elevated text-text-secondary hover:bg-border'
              }`}
            >
              Ethereum (ETH)
            </button>
            <button
              onClick={() => setAsset('BTC')}
              className={`py-3 rounded-lg font-semibold transition-all ${
                asset === 'BTC'
                  ? 'bg-primary text-bg shadow-glow'
                  : 'bg-surface-elevated text-text-secondary hover:bg-border'
              }`}
            >
              Bitcoin (BTC)
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Available Capital ($)</label>
          <input
            type="number"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
            placeholder="Enter amount (e.g., 1000)"
            className="w-full bg-surface-elevated border border-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Risk Tolerance</label>
          <div className="grid grid-cols-3 gap-3">
            {['conservative', 'moderate', 'aggressive'].map((level) => (
              <button
                key={level}
                onClick={() => setRiskTolerance(level)}
                className={`py-3 rounded-lg font-semibold capitalize transition-all ${
                  riskTolerance === level
                    ? 'bg-primary text-bg shadow-glow'
                    : 'bg-surface-elevated text-text-secondary hover:bg-border'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={calculatePosition}
          disabled={!capital || !forecast}
          className="w-full bg-primary hover:bg-primary-dark disabled:bg-border disabled:cursor-not-allowed text-bg font-semibold py-4 rounded-lg transition-colors shadow-glow flex items-center justify-center gap-2"
        >
          <Calculator className="w-5 h-5" />
          Calculate Position
        </button>
      </div>

      {result && (
        <div className="bg-surface rounded-xl p-6 border border-border shadow-card space-y-4 animate-fadeIn">
          <h3 className="text-lg font-semibold mb-4">Recommended Position</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard
              label="Position Size"
              value={`$${parseFloat(result.positionSize).toLocaleString()}`}
              icon={<Calculator className="w-5 h-5 text-primary" />}
            />
            <ResultCard
              label="Expected Return (30d)"
              value={`$${parseFloat(result.expectedReturn).toLocaleString()}`}
              icon={<TrendingUp className="w-5 h-5 text-success" />}
              positive={parseFloat(result.expectedReturn) > 0}
            />
            <ResultCard
              label="Worst Case Scenario"
              value={`$${parseFloat(result.worstCase).toLocaleString()}`}
              icon={<TrendingDown className="w-5 h-5 text-danger" />}
            />
            <ResultCard
              label="Success Probability"
              value={`${result.probability}%`}
              icon={<AlertCircle className="w-5 h-5 text-accent" />}
            />
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-text-secondary">Remaining Capital</span>
              <span className="font-semibold">${parseFloat(result.remainingCapital).toLocaleString()}</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(parseFloat(result.positionSize) / parseFloat(capital)) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-primary/10 border border-primary rounded-lg p-4">
            <p className="text-sm">
              <strong>Recommendation:</strong> Based on {riskTolerance} risk tolerance and {result.probability}% model confidence, 
              invest ${parseFloat(result.positionSize).toLocaleString()} in {asset}. Keep ${parseFloat(result.remainingCapital).toLocaleString()} in reserve.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultCard({ label, value, icon, positive }) {
  return (
    <div className="bg-surface-elevated rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-secondary">{label}</span>
        {icon}
      </div>
      <p className={`text-xl font-bold ${positive !== undefined ? (positive ? 'text-success' : 'text-danger') : ''}`}>
        {value}
      </p>
    </div>
  );
}