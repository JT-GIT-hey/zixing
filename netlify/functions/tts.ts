import { Buffer } from 'node:buffer';
import process from 'node:process';
import { GoogleGenAI } from '@google/genai';

const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
const MAX_TEXT_LENGTH = 500;
const MAX_CACHE_ENTRIES = 200;

const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Zephyr', 'Charon', 'Fenrir']);
type AllowedVoice = 'Kore' | 'Puck' | 'Zephyr' | 'Charon' | 'Fenrir';

const audioCache = new Map<string, Uint8Array>();

function getCachedAudio(key: string): Uint8Array | undefined {
  const hit = audioCache.get(key);
  if (!hit) return undefined;
  audioCache.delete(key);
  audioCache.set(key, hit);
  return hit;
}

function setCachedAudio(key: string, wavBytes: Uint8Array): void {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, wavBytes);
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

function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return jsonError(405, 'Method not allowed. Use POST.');
  }

  try {
    const body = (await req.json()) as {
      text?: unknown;
      rate?: unknown;
      speed?: unknown;
      voice?: unknown;
    };

    const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      return jsonError(400, 'Text is required for Mandarin pronunciation.');
    }
    if (rawText.length > MAX_TEXT_LENGTH) {
      return jsonError(400, `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters.`);
    }

    const rawRate = typeof body?.rate === 'number' ? body.rate : 0.9;
    const isSlow = body?.speed === 'slow' || rawRate <= 0.78;
    const speedKey = isSlow ? 'slow' : 'normal';

    const requestedVoice = typeof body?.voice === 'string' ? body.voice : 'Kore';
    const voiceName: AllowedVoice = ALLOWED_VOICES.has(requestedVoice)
      ? (requestedVoice as AllowedVoice)
      : 'Kore';

    const cacheKey = `${voiceName}|${speedKey}|${rawText}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      return new Response(cached.slice(), {
        status: 200,
        headers: {
          'Content-Type': 'audio/wav',
          'Cache-Control': 'public, max-age=86400',
          'X-TTS-Cache': 'HIT',
        },
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return jsonError(
        503,
        'Mandarin audio service is not configured. Add GEMINI_API_KEY in Netlify Environment Variables.'
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const style = buildMandarinStylePrompt(rawText, isSlow);

    let base64Audio: string | undefined;
    let lastError: unknown;

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: TTS_MODEL,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: rawText,
                  speechMetadata: { style },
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
        base64Audio = audioPart?.inlineData?.data;
        if (!base64Audio) {
          throw new Error('TTS model returned an empty audio payload.');
        }
        break;
      } catch (err) {
        lastError = err;
        const status = (err as { status?: number })?.status;
        if (status && status >= 400 && status < 500 && status !== 429) {
          throw err;
        }
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 400));
        }
      }
    }

    if (!base64Audio) {
      throw lastError ?? new Error('Unable to generate Mandarin pronunciation audio.');
    }

    const wavBytes = new Uint8Array(Buffer.from(base64Audio, 'base64'));
    setCachedAudio(cacheKey, wavBytes);

    return new Response(wavBytes.slice(), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
        'X-TTS-Cache': 'MISS',
      },
    });
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 403 || status === 401) {
      return jsonError(
        status,
        'Audio API key permission denied. Please verify GEMINI_API_KEY in Netlify Environment Variables.'
      );
    }
    if (status === 429) {
      return jsonError(429, 'Audio service rate limit reached. Please wait a moment and try again.');
    }
    return jsonError(502, 'Could not synthesize Mandarin audio right now. Please try again.');
  }
}
