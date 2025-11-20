import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function ForecastChart({ forecast, asset }) {
  const data = [
    { day: 'Now', price: forecast.currentPrice, lower: forecast.currentPrice, upper: forecast.currentPrice },
    { day: '7d', price: forecast.predicted7Day, lower: forecast.lowerBound, upper: forecast.upperBound },
    { day: '30d', price: forecast.predicted30Day, lower: forecast.predicted30Day * 0.92, upper: forecast.predicted30Day * 1.08 },
    { day: '90d', price: forecast.predicted90Day, lower: forecast.predicted90Day * 0.88, upper: forecast.predicted90Day * 1.12 },
    { day: '6mo', price: forecast.predicted6Month, lower: forecast.predicted6Month * 0.85, upper: forecast.predicted6Month * 1.15 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`gradient-${asset}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 20%)" />
        <XAxis 
          dataKey="day" 
          stroke="hsl(240, 5%, 64%)"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="hsl(240, 5%, 64%)"
          style={{ fontSize: '12px' }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(240, 8%, 12%)', 
            border: '1px solid hsl(240, 6%, 20%)',
            borderRadius: '8px',
            color: 'hsl(0, 0%, 98%)'
          }}
          formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
        />
        <Area 
          type="monotone" 
          dataKey="upper" 
          stroke="none" 
          fill="hsl(142, 76%, 45%)" 
          fillOpacity={0.1}
        />
        <Area 
          type="monotone" 
          dataKey="lower" 
          stroke="none" 
          fill="hsl(142, 76%, 45%)" 
          fillOpacity={0.1}
        />
        <Line 
          type="monotone" 
          dataKey="price" 
          stroke="hsl(142, 76%, 45%)" 
          strokeWidth={3}
          dot={{ fill: 'hsl(142, 76%, 45%)', r: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}