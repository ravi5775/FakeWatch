import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { TerminalSquare, Info } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';

function Nav() {
  const { pathname } = useLocation();
  return (
    <nav className="border-b border-matrix-green/20 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50 bg-background/90 backdrop-blur-xl">
      <Link to="/" className="flex items-center gap-3 font-bold text-lg font-mono tracking-widest group">
        <div className="w-8 h-8 flex items-center justify-center border border-matrix-green bg-matrix-green/10 shadow-[0_0_15px_rgba(0,255,65,0.2)] group-hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all">
          <TerminalSquare className="w-5 h-5 text-matrix-green" />
        </div>
        <span className="text-matrix-green uppercase">FakeWatch</span>
      </Link>
      <div className="flex gap-6 text-xs font-mono font-bold tracking-widest uppercase">
        <Link
          to="/"
          className={`flex items-center gap-2 px-3 py-1.5 transition-all border ${pathname === '/' ? 'bg-matrix-green text-background border-matrix-green shadow-[0_0_10px_rgba(0,255,65,0.5)]' : 'text-text-secondary border-transparent hover:text-matrix-green hover:border-matrix-green/30'}`}
        >
          <TerminalSquare className="w-4 h-4" />
          Intel
        </Link>
        <Link
          to="/about"
          className={`flex items-center gap-2 px-3 py-1.5 transition-all border ${pathname === '/about' ? 'bg-matrix-green text-background border-matrix-green shadow-[0_0_10px_rgba(0,255,65,0.5)]' : 'text-text-secondary border-transparent hover:text-matrix-green hover:border-matrix-green/30'}`}
        >
          <Info className="w-4 h-4" />
          Sys.Arch
        </Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col relative selection:bg-matrix-green/30 selection:text-matrix-green">
        <div className="bg-mesh-gradient"></div>
        <div className="noise-overlay"></div>
        <Nav />
        <main className="flex-1 flex flex-col items-center justify-start pt-12 pb-24 px-4 w-full relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
