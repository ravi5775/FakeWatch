import axios from 'axios';
import type { PredictionResult } from '../types';

const API_BASE = 'http://127.0.0.1:8000';

export const predictNews = async (text: string): Promise<PredictionResult> => {
  const response = await axios.post<PredictionResult>(`${API_BASE}/predict`, { text });
  return response.data;
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return res.ok;
  } catch {
    return false;
  }
};