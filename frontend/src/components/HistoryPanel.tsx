import { Trash2, History, AlertOctagon, CheckCircle2 } from 'lucide-react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

export default function HistoryPanel({ history, onSelect, onClear }: HistoryPanelProps) {
  if (history.length === 0) return null;

  return (
    <div className="glass-panel p-6 animate-fade-in-up font-mono">
      <div className="flex items-center justify-between mb-6 border-b border-matrix-green/20 pb-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-matrix-green flex items-center gap-2">
          <History className="w-4 h-4" />
          Recent Scans
        </h3>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-matrix-green/20 text-text-secondary hover:text-accent-red hover:border-accent-red/50 hover:bg-accent-red/10 transition-all font-bold tracking-widest uppercase"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>
      
      <div className="space-y-3">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="w-full text-left p-4 transition-all group bg-background/50 border border-matrix-green/10 hover:border-matrix-green hover:bg-matrix-green/5 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-matrix-green opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
            
            <div className="flex items-start gap-4">
              <div className={`mt-1 flex-shrink-0 ${item.result.is_fake ? 'text-accent-red' : 'text-matrix-green'}`}>
                {item.result.is_fake ? <AlertOctagon className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-text-primary truncate pr-4">
                  {item.text.slice(0, 90)}{item.text.length > 90 ? '...' : ''}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 border uppercase tracking-widest ${item.result.is_fake ? 'bg-accent-red/10 text-accent-red border-accent-red/30' : 'bg-matrix-green/10 text-matrix-green border-matrix-green/30'}`}>
                    {item.result.label}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-text-secondary bg-background px-2 py-0.5 border border-matrix-green/20">
                    {item.result.confidence}% Confidence
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-text-secondary ml-auto flex items-center gap-1">
                    {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
