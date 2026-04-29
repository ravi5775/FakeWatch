export interface PredictionResult {
  label: 'REAL' | 'FAKE';
  confidence: number;
  is_fake: boolean;
  fake_probability: number;
  real_probability: number;
}

export interface HistoryItem {
  id: string;
  text: string;
  result: PredictionResult;
  timestamp: Date;
}
