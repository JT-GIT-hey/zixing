import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const MAX_TEXT_LENGTH = 500;
const MAX_CACHE_ENTRIES = 300;

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Zephyr', 'Charon', 'Fenrir']);
type AllowedVoice = 'Kore' | 'Puck' | 'Zephyr' | 'Charon' | 'Fenrir';

const audioCache = new Map<string, Buffer>();

function getCachedAudio(key: string): Buffer | undefined {
  const hit = audioCache.get(key);
  if (!hit) return undefined;
  // Refresh LRU recency
  audioCache.delete(key);
  audioCache.set(key, hit);
  return hit;
}

function setCachedAudio(key: string, wavBuffer: Buffer): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) {
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, wavBuffer);
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildMandarinStylePrompt(text: string, isSlow: boolean): string {
  const hanziCount = (text.match(/[\u4E00-\u9FFF]/g) || []).length;
  if (hanziCount <= 1) {
    return isSlow
      ? 'Native Beijing Mandarin Chinese (Putonghua) language teacher pronouncing a single dictionary character slowly, clearly, and distinctly with exact standard lexical tone contour. Speak only the provided text.'
      : 'Native Beijing Mandarin Chinese (Putonghua) announcer pronouncing a single dictionary character cleanly, naturally, and authentically with exact standard lexical tone contour. Speak only the provided text.';
  }
  return isSlow
    ? 'Native Beijing Mandarin Chinese (Putonghua) language teacher reading slowly, clearly, and evenly with authentic standard Putonghua pronunciation, accurate lexical tones, and natural tone sandhi. Speak only the provided text.'
    : 'Native Beijing Mandarin Chinese (Putonghua) native speaker reading naturally, clearly, and fluidly with authentic standard Beijing Putonghua pronunciation, accurate tones, and natural rhythm. Speak only the provided text.';
}

async function synthesizeWithRetry(
  ai: GoogleGenAI,
  text: string,
  style: string,
  voiceName: AllowedVoice
): Promise<Buffer> {
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: TTS_MODEL,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      const audioPart = parts.find((p) => p.inlineData?.data);
      const base64Audio = audioPart?.inlineData?.data;

      if (!base64Audio) {
        throw new Error('TTS model returned an empty audio payload.');
      }

      return Buffer.from(base64Audio, 'base64');
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      // Do not retry client/auth/rate-limit errors (retrying 429 burns quota faster)
      if (status && status >= 400 && status < 500) {
        throw err;
      }
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
      }
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      ttsModel: TTS_MODEL,
      configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      if (!rawText) {
        res.status(400).json({ error: 'Text is required for Mandarin pronunciation.' });
        return;
      }
      if (rawText.length > MAX_TEXT_LENGTH) {
        res.status(400).json({
          error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters.`,
        });
        return;
      }

      const rawRate = typeof req.body?.rate === 'number' ? req.body.rate : 0.9;
      const isSlow = req.body?.speed === 'slow' || rawRate <= 0.78;
      const speedKey = isSlow ? 'slow' : 'normal';

      const requestedVoice = typeof req.body?.voice === 'string' ? req.body.voice : 'Kore';
      const voiceName: AllowedVoice = ALLOWED_VOICES.has(requestedVoice)
        ? (requestedVoice as AllowedVoice)
        : 'Kore';

      const cacheKey = `${voiceName}|${speedKey}|${rawText}`;
      const cached = getCachedAudio(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('X-TTS-Cache', 'HIT');
        res.send(cached);
        return;
      }

      const ai = getGenAIClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Mandarin audio service is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const style = buildMandarinStylePrompt(rawText, isSlow);
      const wavBuffer = await synthesizeWithRetry(ai, rawText, style, voiceName);
      setCachedAudio(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.send(wavBuffer);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      const message =
        err instanceof Error ? err.message : 'Unable to generate Mandarin pronunciation audio.';

      console.error('[api/tts] synthesis error:', message);

      if (status === 403 || status === 401) {
        res.status(status).json({
          error: 'Audio API key permission denied. Please verify your API key in Settings > Secrets.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'Audio service rate limit reached. Please wait a moment and try again.',
        });
        return;
      }

      res.status(502).json({
        error: 'Could not synthesize Mandarin audio right now. Please try again.',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.NODE_ENV !== 'development' && fs.existsSync(distIndex));

  if (isProd) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(distIndex);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zixing server listening on http://0.0.0.0:${PORT} (${isProd ? 'prod' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
