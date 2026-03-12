import { useRef, useEffect } from 'react';
import { useCrypto } from '../context/CryptoContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MarketChart from '../components/MarketChart';

const Home = () => {
  const { coins, loading, error } = useCrypto();
  const inputRef = useRef(null);
  const [search, setSearch] = useLocalStorage("search", "");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredCoins = (coins || []).filter(coin =>
    coin?.name?.toLowerCase().includes(search.toLowerCase()) ||
    coin?.symbol?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full animate-spin"></div>
          <div className="absolute inset-2 bg-black rounded-full"></div>
        </div>
        <p className="text-yellow-400 text-xl font-semibold animate-pulse">Scanning Blockchain...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-10 p-6 bg-red-500/10 border border-red-500/50 rounded-xl">
        <p className="text-red-400 text-lg">⚠️ Error: {error}</p>
        <p className="text-red-300/70 mt-2">Please refresh the page or try again later.</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-10">
      {/* Header - Centered */}
      <div className="w-full max-w-6xl px-6 pt-6">
        <div className="text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-3">
            Crypto Market
          </h1>
          <p className="text-slate-400 text-lg">Live price charts and market analytics</p>
        </div>
      </div>

      {/* Search Bar - Centered */}
      <div className="w-full max-w-6xl px-6 relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl blur opacity-0 group-focus-within:opacity-100 transition duration-300"></div>
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search cryptocurrencies..."
          className="relative w-full px-6 py-4 bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/30 transition backdrop-blur-sm"
        />
      </div>

      {/* Chart Section - Centered */}
      <div className="w-full max-w-6xl px-6 space-y-3">
        <h2 className="text-lg font-bold text-slate-100 text-center">Market Volatility Chart</h2>
        <MarketChart />
      </div>

      {/* Top Cryptocurrencies Box - Centered */}
      {filteredCoins.length > 0 && (
        <div className="w-full max-w-6xl px-6 relative p-8 bg-gradient-to-br from-slate-800/40 to-slate-800/10 border border-slate-700/50 rounded-2xl">
          <h2 className="text-lg font-bold text-slate-100 mb-6 text-center">Top Cryptocurrencies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
            {filteredCoins.map(coin => (
              <div key={coin.id} className="group relative overflow-hidden p-5 bg-gradient-to-br from-slate-800/80 to-slate-800/40 border border-slate-700/50 rounded-xl hover:border-yellow-400/40 hover:from-slate-800/95 transition duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/15 group-hover:to-orange-500/15 transition opacity-0 group-hover:opacity-100"></div>
                
                <div className="relative space-y-3">
                  {/* Logo and Ticker */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {coin.image && (
                        <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-slate-100 font-bold text-sm truncate">{coin.symbol?.toUpperCase()}</p>
                        <p className="text-slate-500 text-xs truncate">{coin.name}</p>
                      </div>
                    </div>
                    <div className={`flex-shrink-0 text-xs font-bold px-2.5 py-1.5 rounded-md whitespace-nowrap ${
                      (coin.price_change_percentage_24h || 0) >= 0
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {(coin.price_change_percentage_24h || 0) >= 0 ? '↑' : '↓'} {Math.abs(coin.price_change_percentage_24h || 0).toFixed(1)}%
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <p className="text-slate-500 text-xs font-medium mb-1">Price</p>
                    <p className="text-yellow-400 font-bold text-base">${coin.current_price?.toLocaleString(undefined, {maximumFractionDigits: 2}) || 'N/A'}</p>
                  </div>

                  {/* Market Info */}
                  <div className="pt-3 border-t border-slate-700/30 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-xs font-medium">Cap</span>
                      <span className="text-slate-300 text-xs font-semibold">${(coin.market_cap / 1e9)?.toFixed(1) || 'N/A'}B</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 text-xs font-medium">Rank</span>
                      <span className="text-slate-300 text-xs font-semibold">#{coin.market_cap_rank}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Overview - Centered */}
      {filteredCoins.length > 0 && (
        <div className="w-full max-w-6xl px-6 space-y-3 pt-6 border-t border-slate-700/50">
          <h2 className="text-lg font-bold text-slate-100 text-center">Market Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Assets', value: filteredCoins.length, icon: '📊' },
              { label: 'Top Coin', value: filteredCoins[0]?.symbol?.toUpperCase() || 'N/A', icon: '🏆' },
              { label: 'Avg Price', value: '$' + (filteredCoins.reduce((sum, c) => sum + (c.current_price || 0), 0) / filteredCoins.length || 0).toFixed(0), icon: '💰' },
              { label: 'Top Gainer', value: filteredCoins.reduce((max, c) => (c.price_change_percentage_24h || 0) > (max.price_change_percentage_24h || 0) ? c : max)?.symbol?.toUpperCase() || 'N/A', icon: '📈' }
            ].map((stat, idx) => (
              <div key={idx} className="group relative p-4 bg-gradient-to-br from-slate-800/60 to-slate-800/30 border border-slate-700/50 rounded-lg hover:border-yellow-400/30 hover:from-slate-800/80 transition">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10 rounded-lg transition opacity-0 group-hover:opacity-100"></div>
                <div className="relative">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{stat.icon}</span>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
                  </div>
                  <p className="text-yellow-400 text-base font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;