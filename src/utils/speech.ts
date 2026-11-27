/**
 * Authentic Mandarin Chinese (Putonghua) audio playback service.
 * Uses server-side Gemini 3.8 TTS (/api/tts) returning 24kHz WAV audio,
 * with client-side LRU Blob caching, in-flight request deduplication,
 * and instant cancellation on overlapping clicks.
 */

export type MandarinVoice = 'Kore' | 'Puck';

export interface SpeechState {
  status: 'idle' | 'loading' | 'playing' | 'error';
  activeText: string;
  errorMessage: string | null;
  voice: MandarinVoice;
}

const MAX_CLIENT_CACHE = 160;
const VOICE_STORAGE_KEY = 'hanzistroke_tts_voice_v1';

const blobUrlCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();
const listeners = new Set<(state: SpeechState) => void>();

let currentAudio: HTMLAudioElement | null = null;
let activePlaybackId = 0;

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

export function stopMandarinAudio(): void {
  activePlaybackId += 1;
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

async function fetchAuthenticMandarinUrl(
  text: string,
  rate: number,
  voice: MandarinVoice
): Promise<string> {
  const speed = rate <= 0.78 ? 'slow' : 'normal';
  const cacheKey = `${voice}|${speed}|${text}`;

  const cached = getCachedBlobUrl(cacheKey);
  if (cached) return cached;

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
      throw new Error(message);
    }

    const blob = await response.blob();
    if (!blob.size) {
      throw new Error('Received empty audio clip.');
    }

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

/**
 * Play authentic native Beijing Mandarin (Putonghua) audio for any Chinese character,
 * word, or passage. Automatically cancels overlapping playback and caches clips locally.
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

    // Ignore stale request if user triggered another clip while loading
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
        notify({
          status: 'error',
          activeText: '',
          errorMessage: 'Audio playback failed in this browser.',
        });
      }
    };

    notify({ status: 'playing', activeText: clean, errorMessage: null });
    await audio.play();
    return true;
  } catch (err) {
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
