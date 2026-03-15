import { GoogleGenAI } from '@google/genai';
import { config } from '../utils/config.js';

export const ai = new GoogleGenAI({ apiKey: config.googleApiKey });

export const MODEL = 'gemini-2.0-flash';
