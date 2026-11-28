/**
 * Authentic Mandarin Chinese (Putonghua) audio playback service.
 * Primary: Server-side Gemini TTS (/api/tts) returning 24kHz WAV audio,
 * cached across page reloads via Cache Storage + in-memory LRU Blob cache.
 * Automatic Fallback: Instant native browser zh-CN SpeechSynthesis whenever
 * /api/tts hits rate limits (429), cooldown, offline mode, or missing key,
 * so audio playback never interrupts study.
 */

export type MandarinVoice = 'Kore' | 'Puck';

export interface SpeechState {
  status: 'idle' | 'loading' | 'playing' | 'error';
  activeText: string;
  errorMessage: string | null;
  voice: MandarinVoice;
}

const MAX_CLIENT_CACHE = 240;
const VOICE_STORAGE_KEY = 'hanzistroke_tts_voice_v1';
const PERSISTENT_CACHE_NAME = 'zixing-tts-audio-v1';
const RATE_LIMIT_COOLDOWN_MS = 60_000;

const blobUrlCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();
const listeners = new Set<(state: SpeechState) => void>();

let currentAudio: HTMLAudioElement | null = null;
let activePlaybackId = 0;
let cloudCooldownUntil = 0;

function loadStoredVoice(): MandarinVoice {
  if (typeof window === 'undefined') return 'Kore';
  try {
    const saved = window.localStorage.getItem(VOICE_STORAGE_KEY);
    if (saved === 'Kore' || saved === 'Puck') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'Kore';
}

let state: SpeechState = {
  status: 'idle',
  activeText: '',
  errorMessage: null,
  voice: loadStoredVoice(),
};

function notify(partial: Partial<SpeechState>): void {
  state = { ...state, ...partial };
  for (const listener of listeners) {
    listener(state);
  }
}

export function getSpeechState(): SpeechState {
  return state;
}

export function subscribeSpeechState(listener: (next: SpeechState) => void): () => void {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

export function getPreferredVoice(): MandarinVoice {
  return state.voice;
}

export function setPreferredVoice(voice: MandarinVoice): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(VOICE_STORAGE_KEY, voice);
    } catch {
      // Ignore storage access errors
    }
  }
  notify({ voice });
}

export function clearSpeechError(): void {
  if (state.errorMessage) {
    notify({ errorMessage: null, status: state.status === 'error' ? 'idle' : state.status });
  }
}

function cancelBrowserSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function stopMandarinAudio(): void {
  activePlaybackId += 1;
  cancelBrowserSpeech();
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // Ignore audio pause errors
    }
    currentAudio = null;
  }
  if (state.status !== 'idle') {
    notify({ status: 'idle', activeText: '' });
  }
}

function getCachedBlobUrl(key: string): string | undefined {
  const url = blobUrlCache.get(key);
  if (!url) return undefined;
  blobUrlCache.delete(key);
  blobUrlCache.set(key, url);
  return url;
}

function cacheBlobUrl(key: string, url: string): void {
  if (blobUrlCache.has(key)) {
    blobUrlCache.delete(key);
  } else if (blobUrlCache.size >= MAX_CLIENT_CACHE) {
    const oldestKey = blobUrlCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = blobUrlCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      blobUrlCache.delete(oldestKey);
    }
  }
  blobUrlCache.set(key, url);
}

function buildCacheRequestUrl(cacheKey: string): string {
  return `/__zixing_tts_cache__/${encodeURIComponent(cacheKey)}`;
}

async function readPersistentAudioBlob(cacheKey: string): Promise<Blob | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(PERSISTENT_CACHE_NAME);
    const match = await cache.match(buildCacheRequestUrl(cacheKey));
    if (!match) return null;
    const blob = await match.blob();
    return blob.size > 0 ? blob : null;
  } catch {
    return null;
  }
}

async function writePersistentAudioBlob(cacheKey: string, blob: Blob): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(PERSISTENT_CACHE_NAME);
    await cache.put(
      buildCacheRequestUrl(cacheKey),
      new Response(blob, { headers: { 'Content-Type': blob.type || 'audio/wav' } })
    );
  } catch {
    // Ignore storage quota or private-mode cache errors
  }
}

class CloudTtsError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function fetchAuthenticMandarinUrl(
  text: string,
  rate: number,
  voice: MandarinVoice
): Promise<string> {
  const speed = rate <= 0.78 ? 'slow' : 'normal';
  const cacheKey = `${voice}|${speed}|${text}`;

  const cached = getCachedBlobUrl(cacheKey);
  if (cached) return cached;

  // Check persistent browser Cache Storage first (survives reloads, zero API quota!)
  const persistedBlob = await readPersistentAudioBlob(cacheKey);
  if (persistedBlob) {
    const persistedUrl = URL.createObjectURL(persistedBlob);
    cacheBlobUrl(cacheKey, persistedUrl);
    return persistedUrl;
  }

  // Respect active rate-limit cooldown so clicks fall back instantly without hitting 429
  if (Date.now() < cloudCooldownUntil) {
    throw new CloudTtsError(429, 'Audio service rate limit cooldown active.');
  }

  const inflight = inflightRequests.get(cacheKey);
  if (inflight) return inflight;

  const requestPromise = (async () => {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, rate, speed, voice }),
    });

    if (!response.ok) {
      let message = 'Unable to load Mandarin audio.';
      try {
        const errJson = (await response.json()) as { error?: string };
        if (errJson.error) message = errJson.error;
      } catch {
        // Non-JSON error body
      }
      if (response.status === 429) {
        cloudCooldownUntil = Date.now() + RATE_LIMIT_COOLDOWN_MS;
      }
      throw new CloudTtsError(response.status, message);
    }

    const blob = await response.blob();
    if (!blob.size) {
      throw new CloudTtsError(502, 'Received empty audio clip.');
    }

    void writePersistentAudioBlob(cacheKey, blob);
    const objectUrl = URL.createObjectURL(blob);
    cacheBlobUrl(cacheKey, objectUrl);
    return objectUrl;
  })();

  inflightRequests.set(cacheKey, requestPromise);
  try {
    return await requestPromise;
  } finally {
    inflightRequests.delete(cacheKey);
  }
}

function pickBestMandarinVoice(preferred: MandarinVoice): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const zhVoices = voices.filter((v) => /^zh([-_](CN|Hans|SG|TW))?$/i.test(v.lang) || v.lang.toLowerCase().startsWith('zh-cn'));
  if (!zhVoices.length) {
    return voices.find((v) => v.lang.toLowerCase().startsWith('zh')) || null;
  }

  const mainland = zhVoices.filter((v) => /zh[-_]cn/i.test(v.lang));
  const pool = mainland.length > 0 ? mainland : zhVoices;

  const maleHints = /yunxi|yunyang|kangkang|male|yunjian|sinji/i;
  const femaleHints = /xiaoxiao|ting-?ting|yaoyao|huihui|meijia|female|google 普通话/i;
  const wantMale = preferred === 'Puck';

  const preferredMatch = pool.find((v) => (wantMale ? maleHints : femaleHints).test(v.name));
  return preferredMatch || pool[0];
}

function speakWithBrowserMandarin(
  text: string,
  rate: number,
  voice: MandarinVoice,
  playbackId: number
): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve(false);
      return;
    }

    try {
      cancelBrowserSpeech();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = Math.max(0.55, Math.min(1.25, rate));

      const chosenVoice = pickBestMandarinVoice(voice);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      utterance.onstart = () => {
        if (playbackId === activePlaybackId) {
          notify({ status: 'playing', activeText: text, errorMessage: null });
        }
      };

      utterance.onend = () => {
        if (playbackId === activePlaybackId) {
          notify({ status: 'idle', activeText: '' });
        }
        resolve(true);
      };

      utterance.onerror = () => {
        if (playbackId === activePlaybackId) {
          notify({ status: 'idle', activeText: '' });
        }
        resolve(false);
      };

      notify({ status: 'playing', activeText: text, errorMessage: null });
      window.speechSynthesis.speak(utterance);
    } catch {
      resolve(false);
    }
  });
}

/**
 * Play authentic native Beijing Mandarin (Putonghua) audio for any Chinese character,
 * word, or passage. Uses persisted Gemini HD TTS clips when available and falls back
 * seamlessly to native browser zh-CN speech if cloud rate limits are reached.
 */
export async function speakMandarin(
  text: string,
  rate = 0.9,
  voiceOverride?: MandarinVoice
): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  const clean = text.trim();
  if (!clean) return false;

  const voice = voiceOverride ?? state.voice;
  const playbackId = ++activePlaybackId;

  cancelBrowserSpeech();
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // Ignore pause error
    }
    currentAudio = null;
  }

  notify({ status: 'loading', activeText: clean, errorMessage: null });

  try {
    const audioUrl = await fetchAuthenticMandarinUrl(clean, rate, voice);

    if (playbackId !== activePlaybackId) {
      return false;
    }

    const audio = new Audio(audioUrl);
    currentAudio = audio;

    audio.onended = () => {
      if (playbackId === activePlaybackId) {
        currentAudio = null;
        notify({ status: 'idle', activeText: '' });
      }
    };

    audio.onerror = () => {
      if (playbackId === activePlaybackId) {
        currentAudio = null;
        void speakWithBrowserMandarin(clean, rate, voice, playbackId);
      }
    };

    notify({ status: 'playing', activeText: clean, errorMessage: null });
    await audio.play();
    return true;
  } catch (err) {
    if (playbackId !== activePlaybackId) {
      return false;
    }

    // Seamlessly fall back to built-in browser Mandarin voice on rate limits (429),
    // missing API key (503), or transient cloud errors so study is never interrupted.
    const fallbackPlayed = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
    if (fallbackPlayed) {
      return true;
    }

    if (playbackId === activePlaybackId) {
      const msg = err instanceof Error ? err.message : 'Unable to play Mandarin audio.';
      notify({
        status: 'error',
        activeText: '',
        errorMessage: msg,
      });
    }
    return false;
  }
}
