import MarketChart from '../components/MarketChart';

const Analysis = () => {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-3">
          Market Analysis
        </h1>
        <p className="text-slate-400 text-lg">Real-time volatility metrics and insights</p>
      </div>

      {/* Chart Section */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-100">Price Volatility Chart</h2>
        <MarketChart />
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="group relative overflow-hidden p-6 bg-gradient-to-br from-slate-800/60 to-slate-800/30 border border-slate-700/50 rounded-xl hover:border-yellow-400/30 transition">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition opacity-0 group-hover:opacity-100"></div>
          <div className="relative">
            <h3 className="text-yellow-400 font-bold text-lg mb-3">📊 What is Volatility?</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Volatility measures how much a cryptocurrency's price fluctuates over time. High volatility means larger price swings, creating both opportunities and risks for traders. The chart above shows price movements across the top cryptocurrencies.
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden p-6 bg-gradient-to-br from-slate-800/60 to-slate-800/30 border border-slate-700/50 rounded-xl hover:border-yellow-400/30 transition">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 transition opacity-0 group-hover:opacity-100"></div>
          <div className="relative">
            <h3 className="text-yellow-400 font-bold text-lg mb-3">💡 How to Use This Data</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Analysts use volatility to identify trading patterns and market trends. Higher spikes indicate strong market activity. Use this data alongside fundamental analysis for better investment decisions. Always do your own research before trading.
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden p-6 bg-gradient-to-br from-rose-900/20 to-rose-900/5 border border-rose-700/30 rounded-xl md:col-span-2">
          <h3 className="text-rose-400 font-bold text-lg mb-3">⚠️ Risk Disclaimer</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Cryptocurrency markets are highly volatile and risky. Past performance does not guarantee future results. Never invest more than you can afford to lose. This analysis tool is for educational purposes only and should not be considered investment advice. Always conduct thorough research and consult with financial professionals before making investment decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analysis;