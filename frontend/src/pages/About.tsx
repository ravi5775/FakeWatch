import { Link } from 'react-router-dom';
import { ArrowLeft, Cpu, Database, Layout, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in-up w-full font-body">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-text-secondary hover:text-matrix-green transition-colors bg-matrix-green/5 px-4 py-2 border border-matrix-green/20 hover:border-matrix-green/50"
      >
        <ArrowLeft className="w-4 h-4" />
        RETURN_TO_INTEL
      </Link>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-matrix-green/30 text-matrix-green bg-matrix-green/5 text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,65,0.1)]">
          <ShieldCheck className="w-3.5 h-3.5" />
          SYS_ARCH_OVERVIEW
        </div>
        <h1 className="text-5xl font-display font-bold tracking-tight uppercase text-text-primary drop-shadow-[0_0_10px_rgba(0,255,65,0.3)]">
          System <span className="text-matrix-green drop-shadow-[0_0_15px_rgba(0,255,65,0.6)]">Architecture</span>
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed max-w-2xl font-mono">
          &gt; Advanced neural network infrastructure designed to detect fabricated data streams and misleading signatures with high precision.
        </p>
      </div>

      <div className="cyber-line w-full my-8"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
            <Cpu className="w-32 h-32 text-matrix-green" />
          </div>
          <h2 className="text-xl font-display font-bold text-matrix-green mb-4 flex items-center gap-2 uppercase tracking-widest">
            <Zap className="w-5 h-5 text-matrix-green" />
            Neural Engine
          </h2>
          <p className="text-text-secondary text-sm leading-relaxed mb-6 relative z-10 font-mono">
            The core classification engine relies on a robust <strong className="text-matrix-dim font-bold">Logistic Regression</strong> model, optimized with <strong className="text-matrix-dim font-bold">TF-IDF vectorization</strong>. By analyzing word frequencies and contextual bigrams, the model effectively distinguishes semantic patterns indicative of deceit.
          </p>
          <div className="inline-block px-4 py-2 bg-matrix-green/10 border border-matrix-green/30 text-matrix-green text-xs font-mono font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(0,255,65,0.2)]">
            PERFORMANCE: 92–95% ACCURACY
          </div>
        </div>

        <div className="glass-panel p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity">
            <Layout className="w-32 h-32 text-matrix-dim" />
          </div>
          <h2 className="text-xl font-display font-bold text-matrix-dim mb-4 flex items-center gap-2 uppercase tracking-widest">
            <Layout className="w-5 h-5 text-matrix-dim" />
            Tech Stack
          </h2>
          <div className="grid grid-cols-1 gap-3 relative z-10 font-mono">
            {[
              ['Backend API', 'Python, FastAPI, Uvicorn'],
              ['Machine Learning', 'scikit-learn, TF-IDF, Pandas'],
              ['Frontend App', 'React 18, Vite, TypeScript'],
              ['UI / Styling', 'Tailwind CSS, Glassmorphism'],
            ].map(([k, v]) => (
              <div key={k} className="p-3 bg-background/50 border border-matrix-green/20 flex flex-col hover:border-matrix-green/50 transition-colors">
                <span className="text-[10px] uppercase tracking-widest text-matrix-green mb-1 font-bold">{k}</span>
                <span className="text-sm text-text-primary">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-panel p-8">
        <h2 className="text-xl font-display font-bold text-text-primary mb-6 flex items-center gap-2 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(0,255,65,0.2)]">
          <Database className="w-5 h-5 text-matrix-green" />
          Training Datasets
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
          <div className="p-5 bg-matrix-green/5 border border-matrix-green/20 hover:border-matrix-green/60 hover:bg-matrix-green/10 transition-colors group">
            <h3 className="font-bold text-matrix-green mb-2 text-sm uppercase tracking-widest">Kaggle Fake/Real</h3>
            <p className="text-xs text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">44,000+ curated articles with binary labels used for the primary model.</p>
          </div>
          <div className="p-5 bg-matrix-green/5 border border-matrix-green/20 hover:border-matrix-green/60 hover:bg-matrix-green/10 transition-colors group">
            <h3 className="font-bold text-matrix-green mb-2 text-sm uppercase tracking-widest">WELFake Dataset</h3>
            <p className="text-xs text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">72,134 combined articles for enhanced generalization and robustness.</p>
          </div>
          <div className="p-5 bg-matrix-green/5 border border-matrix-green/20 hover:border-matrix-green/60 hover:bg-matrix-green/10 transition-colors group">
            <h3 className="font-bold text-matrix-green mb-2 text-sm uppercase tracking-widest">LIAR Dataset</h3>
            <p className="text-xs text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors">12,836 short statements with 6-way labels for political fact-checking.</p>
          </div>
          <div className="p-5 bg-background border border-matrix-green/10 flex flex-col justify-center items-center text-center">
            <div className="text-[10px] text-text-secondary font-bold tracking-widest uppercase">
              // SYS.UPDATE_LOG: <br />
              Models regularly recalibrated to mitigate concept drift.
            </div>
          </div>
        </div>
      </div>

      <div className="cyber-line w-full my-8"></div>

      <div className="text-center pb-8 pt-4">
        <p className="text-[10px] text-text-secondary font-mono font-bold tracking-widest uppercase">
          SYS.TERMINAL // ML & FULL-STACK ARCHITECTURE DEMO // V2.0
        </p>
      </div>
    </div>
  );
}
