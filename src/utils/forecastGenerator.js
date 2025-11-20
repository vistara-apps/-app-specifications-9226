// Mock AI forecast generator - simulates ML model predictions
export function generateForecast(asset) {
  const basePrice = asset === 'ETH' ? 2500 : 45000;
  const volatility = asset === 'ETH' ? 0.15 : 0.12;

  // Generate realistic price predictions with some randomness
  const currentPrice = basePrice + (Math.random() - 0.5) * basePrice * 0.05;
  
  const trend = Math.random() > 0.5 ? 1 : -1;
  const predicted7Day = currentPrice * (1 + trend * Math.random() * 0.08);
  const predicted30Day = predicted7Day * (1 + trend * Math.random() * 0.12);
  const predicted90Day = predicted30Day * (1 + trend * Math.random() * 0.15);
  const predicted6Month = predicted90Day * (1 + trend * Math.random() * 0.20);

  // Confidence score based on volatility and trend strength
  const confidenceScore = Math.floor(60 + Math.random() * 35);

  // Confidence bands
  const margin = currentPrice * volatility * (1 - confidenceScore / 100);
  const lowerBound = predicted7Day - margin;
  const upperBound = predicted7Day + margin;

  // Crash probabilities (inverse of confidence for simplicity)
  const crashProbability30Day = Math.floor(15 + Math.random() * 30);
  const crashProbability90Day = Math.floor(20 + Math.random() * 35);

  return {
    asset,
    timestamp: new Date(),
    currentPrice: Math.round(currentPrice),
    predicted7Day: Math.round(predicted7Day),
    predicted30Day: Math.round(predicted30Day),
    predicted90Day: Math.round(predicted90Day),
    predicted6Month: Math.round(predicted6Month),
    confidenceScore,
    lowerBound: Math.round(lowerBound),
    upperBound: Math.round(upperBound),
    crashProbability30Day,
    crashProbability90Day,
    modelVersion: '2.1.0',
  };
}