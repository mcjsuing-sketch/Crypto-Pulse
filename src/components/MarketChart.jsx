import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useCrypto } from '../context/CryptoContext';

const MarketChart = () => {
  const { coins } = useCrypto();

  if (!coins || coins.length === 0) return (
    <div className="h-80 w-full flex items-center justify-center text-slate-400 rounded-xl border border-slate-700/50 bg-slate-800/20">
      Loading market data...
    </div>
  );

  const chartData = coins.map(coin => ({
    name: coin.symbol?.toUpperCase() || 'N/A',
    price: coin.current_price || 0
  }));

  return (
    <div className="relative p-6 bg-gradient-to-br from-slate-800/60 to-slate-800/30 border border-slate-700/50 rounded-xl">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f97316" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 23, 42, 0.5)" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#64748b" 
            style={{ fontSize: '11px' }}
            tick={{ fill: '#64748b' }}
          />
          <YAxis 
            stroke="#64748b" 
            style={{ fontSize: '11px' }}
            tick={{ fill: '#64748b' }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #fbbf24',
              borderRadius: '8px',
              boxShadow: '0 0 20px rgba(251, 191, 36, 0.2)'
            }}
            labelStyle={{ color: '#fbbf24', fontSize: '12px' }}
            formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
            contentClassName="rounded"
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#fbbf24"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={false}
            fill="url(#colorPrice)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;