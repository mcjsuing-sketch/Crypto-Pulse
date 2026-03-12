import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CryptoProvider } from './context/CryptoContext';
import Home from './pages/Home';
import Analysis from './pages/Analysis';

function App() {
  return (
    <CryptoProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/20 to-slate-950 text-slate-100">
          {/* Animated Background Orbs */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
            <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
          </div>

          {/* Navigation Bar */}
          <nav className="relative z-20 border-b border-yellow-500/10 backdrop-blur-xl bg-slate-900/40 sticky top-0">
            <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 group-hover:shadow-lg group-hover:shadow-yellow-500/50 transition">
                  <span className="text-xl font-bold text-slate-900">₿</span>
                </div>
                <div>
                  <span className="text-xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent">CRYPTO</span>
                  <span className="text-xl font-black text-slate-300">PULSE</span>
                </div>
              </Link>
              <div className="flex gap-12">
                <Link to="/" className="text-slate-300 hover:text-yellow-400 transition text-sm font-semibold relative group">
                  Market
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link to="/analysis" className="text-slate-300 hover:text-yellow-400 transition text-sm font-semibold relative group">
                  Analysis
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/analysis" element={<Analysis />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="relative z-10 border-t border-slate-700/50 mt-20 py-8 text-center">
            <p className="text-slate-400 text-sm">CryptoPulse © 2026 | Powered by CoinGecko API</p>
          </footer>
        </div>
      </Router>
    </CryptoProvider>
  );
}

export default App;