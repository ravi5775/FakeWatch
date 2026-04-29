import { AlertOctagon, CheckCircle2, TerminalSquare } from 'lucide-react';
import type { PredictionResult } from '../types';

interface ResultCardProps {
  result: PredictionResult;
  text: string;
}

export default function ResultCard({ result, text }: ResultCardProps) {
  const preview = text.length > 120 ? text.slice(0, 120) + '...' : text;
  const isFake = result.is_fake;

  return (
    <div className={`p-6 md:p-8 animate-fade-in-up relative overflow-hidden font-mono ${isFake ? 'result-card-fake' : 'result-card-real'}`}>
      {/* Background glow */}
      <div className={`absolute -right-20 -top-20 w-64 h-64 blur-3xl opacity-20 ${isFake ? 'bg-accent-red' : 'bg-matrix-green'}`}></div>

      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8 relative z-10">
        <div className="flex-shrink-0">
          <div className={`w-24 h-24 flex items-center justify-center border ${isFake ? 'pulse-red-fx bg-accent-red/10 text-accent-red border-accent-red/40 shadow-[0_0_20px_rgba(255,45,85,0.2)]' : 'pulse-green-fx bg-matrix-green/10 text-matrix-green border-matrix-green/40 shadow-[0_0_20px_rgba(0,255,65,0.2)]'}`}>
            {isFake ? <AlertOctagon className="w-12 h-12" /> : <CheckCircle2 className="w-12 h-12" />}
          </div>
        </div>
        
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">Analysis Result</span>
            <span className={`px-2 py-0.5 text-xs font-bold border ${isFake ? 'bg-accent-red/10 text-accent-red border-accent-red/30' : 'bg-matrix-green/10 text-matrix-green border-matrix-green/30'}`}>
              {result.confidence}% Confidence
            </span>
          </div>
          <div className={`text-5xl font-display font-bold tracking-tight uppercase ${isFake ? 'text-accent-red drop-shadow-[0_0_15px_rgba(255,45,85,0.6)]' : 'text-matrix-green drop-shadow-[0_0_15px_rgba(0,255,65,0.6)]'}`}>
            {result.label}
          </div>
        </div>
      </div>

      <div className="cyber-line w-full my-6 opacity-30"></div>

      {/* Probability bars */}
      <div className="space-y-6 mb-8 relative z-10">
        <div className="p-4 bg-background/50 border border-matrix-green/20">
          <div className="flex justify-between text-xs mb-3 font-bold tracking-widest uppercase">
            <span className="text-text-primary">Fabricated Probability</span>
            <span className="text-accent-red">{result.fake_probability}%</span>
          </div>
          <div className="h-4 progress-bg overflow-hidden relative">
            <div
              className="absolute top-0 bottom-0 left-0 progress-fill-fake transition-all duration-1000 ease-out"
              style={{ width: `${result.fake_probability}%` }}
            />
          </div>
        </div>

        <div className="p-4 bg-background/50 border border-matrix-green/20">
          <div className="flex justify-between text-xs mb-3 font-bold tracking-widest uppercase">
            <span className="text-text-primary">Authentic Probability</span>
            <span className="text-matrix-green">{result.real_probability}%</span>
          </div>
          <div className="h-4 progress-bg overflow-hidden relative">
            <div
              className="absolute top-0 bottom-0 left-0 progress-fill-real transition-all duration-1000 ease-out"
              style={{ width: `${result.real_probability}%` }}
            />
          </div>
        </div>
      </div>

      {/* Analyzed text preview */}
      <div className="p-4 bg-matrix-green/5 border border-matrix-green/20 relative z-10 flex gap-3">
        <TerminalSquare className="w-5 h-5 text-matrix-dim flex-shrink-0 mt-0.5" />
        <p className="text-sm text-matrix-dim leading-relaxed">
          {preview}
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 flex items-center justify-between border-t border-matrix-green/20 pt-4">
        <p className="text-[10px] font-bold tracking-widest text-text-secondary uppercase">
          Machine learning prediction. Cross-reference with authoritative sources.
        </p>
        <p className="text-[10px] font-bold tracking-widest text-text-secondary uppercase">
          Reference ID: {Math.random().toString(36).substring(7).toUpperCase()}
        </p>
      </div>
    </div>
  );
}
