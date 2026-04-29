import { useState, useEffect } from 'react';
import { FileText, AlertTriangle, ShieldCheck, Activity, Terminal } from 'lucide-react';
import { predictNews, checkHealth } from '../api/predict';
import type { PredictionResult, HistoryItem } from '../types';
import ResultCard from './ResultCard';
import HistoryPanel from './HistoryPanel';

const SAMPLE_FAKE =
  'SHOCKING: Government secretly putting fluoride in water supply to control population. Whistleblowers reveal the truth that mainstream media refuses to cover. Share before this gets deleted!';

const SAMPLE_REAL =
  'Scientists have confirmed that 2023 was the hottest year on record globally, according to data released by NASA and NOAA. The findings align with broader climate trends observed over the past three decades, researchers said in a peer-reviewed study published Thursday.';

export default function NewsForm() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [serverOnline, setServerOnline] = useState<boolean | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    checkHealth().then(setServerOnline);
  }, []);

  const handleAnalyze = async () => {
    if (!text.trim() || text.trim().length < 10) {
      setError('Please enter at least 10 characters for a meaningful analysis.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await predictNews(text);
      setResult(res);
      const item: HistoryItem = {
        id: Date.now().toString(),
        text,
        result: res,
        timestamp: new Date(),
      };
      setHistory((prev) => [item, ...prev].slice(0, 10));
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { data?: { detail?: string } } };
        setError(axiosErr.response?.data?.detail || 'Server error. Please try again.');
      } else {
        setError('Cannot connect to backend. Make sure the server is running on port 8000.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSample = (sample: string) => {
    setText(sample);
    setCharCount(sample.length);
    setResult(null);
    setError('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 animate-fade-in-up font-body">
      {/* Header section */}
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-matrix-green/30 bg-matrix-green/5 text-matrix-green text-xs font-mono font-bold tracking-widest uppercase backdrop-blur-md shadow-[0_0_15px_rgba(0,255,65,0.1)]">
          <Terminal className="w-3.5 h-3.5" />
          AI-Powered Analysis
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight uppercase">
          Signal <span className="text-gradient text-gradient-green">Analysis</span>
        </h1>
        <p className="text-md text-text-secondary max-w-2xl mx-auto leading-relaxed font-mono">
          Paste an article, paragraph, or headline below. Our machine learning model will analyze patterns to detect fabrication.
        </p>

        {/* Server status indicator */}
        <div className="flex items-center justify-center gap-2.5 text-xs font-mono font-medium tracking-wide uppercase">
          <Activity className={`w-4 h-4 ${serverOnline ? 'text-matrix-green' : 'text-accent-red'} animate-pulse-slow`} />
          {serverOnline === null 
            ? <span className="text-text-secondary">Checking connection...</span> 
            : serverOnline 
              ? <span className="text-matrix-green shadow-matrix-green drop-shadow-md">Server Online</span> 
              : <span className="text-accent-red shadow-accent-red drop-shadow-md">Backend Offline — run: uvicorn backend.main:app --reload</span>}
        </div>
      </div>

      <div className="cyber-line w-full my-8"></div>

      {/* Main interaction card */}
      <div className="glass-panel p-1 relative group">
        <div className="relative p-5 md:p-8 space-y-6 bg-surface">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xs font-bold tracking-widest uppercase flex items-center gap-2 text-matrix-green font-mono">
              <FileText className="w-4 h-4" />
              Content to analyze
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSample(SAMPLE_FAKE)}
                className="glass-button flex items-center gap-1.5 text-xs px-3 py-1.5 text-accent-red border-accent-red/30 hover:bg-accent-red/10 hover:border-accent-red/60 font-mono uppercase"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Fake Sample
              </button>
              <button
                onClick={() => handleSample(SAMPLE_REAL)}
                className="glass-button flex items-center gap-1.5 text-xs px-3 py-1.5 font-mono uppercase"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Real Sample
              </button>
            </div>
          </div>

          <div className="relative group/textarea">
            <textarea
              className="premium-input w-full h-64 p-6 text-sm leading-relaxed"
              placeholder="Paste the news excerpt or URL content here..."
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setCharCount(e.target.value.length);
                if (error) setError('');
                if (result) setResult(null);
              }}
            />
            {loading && (
              <div className="absolute top-0 left-0 w-full h-1 bg-matrix-green/20 overflow-hidden">
                <div className="w-full h-full bg-matrix-green shadow-[0_0_10px_#00FF41] animate-scan"></div>
              </div>
            )}
            <div className="absolute bottom-4 right-4 flex items-center gap-4">
              <div className={`text-xs font-mono font-medium px-2 py-1 bg-background/80 border ${charCount > 5000 ? 'border-accent-red text-accent-red' : 'border-matrix-green/30 text-matrix-dim'}`}>
                {charCount.toLocaleString()} / 5000 chars
              </div>
            </div>
          </div>

          {error && (
            <div className="animate-fade-in-up flex items-start gap-3 p-4 bg-accent-red/10 border border-accent-red/30 text-accent-red text-sm font-mono">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading || !text.trim()}
            className="btn-primary w-full py-4 text-background text-lg flex items-center justify-center gap-3 font-mono font-bold tracking-widest uppercase"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Model...
              </>
            ) : (
              <>
                <Activity className="w-5 h-5" />
                Analyze Content
              </>
            )}
          </button>
        </div>
      </div>

      <div className="cyber-line w-full my-8"></div>

      {/* Result Display */}
      {result && <ResultCard result={result} text={text} />}

      {/* History panel */}
      {history.length > 0 && (
        <HistoryPanel
          history={history}
          onSelect={(item) => {
            setText(item.text);
            setCharCount(item.text.length);
            setResult(item.result);
            setError('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onClear={() => setHistory([])}
        />
      )}
    </div>
  );
}
