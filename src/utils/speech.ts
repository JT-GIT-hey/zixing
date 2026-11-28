/**
 * 100% Free, Zero-API Authentic Mandarin Chinese (Putonghua) Audio Engine.
 *
 * Audio sources (no API key, no rate limits, $0 forever):
 * 1. Pre-recorded native Mandarin studio MP3s hosted on jsDelivr CDN:
 *    - HSK multi-character word recordings (`hugolpz/audio-cmn` CC-BY-SA)
 *    - Full 4-tone + neutral-tone syllable banks (`hugolpz/audio-cmn` & `davinfifield/mp3-chinese-pinyin-sound`)
 *    Cached persistently across sessions via browser Cache Storage + in-memory LRU Blob cache.
 * 2. Built-in browser `zh-CN` SpeechSynthesis for full sentences, Tang poems,
 *    and compounds outside the HSK word audio bank — with automatic sequential
 *    human-syllable MP3 fallback on devices without a Mandarin OS voice.
 */

import { pinyin } from 'pinyin-pro';

export type MandarinVoice = 'Kore' | 'Puck';

export interface SpeechState {
  status: 'idle' | 'loading' | 'playing' | 'error';
  activeText: string;
  errorMessage: string | null;
  voice: MandarinVoice;
}

const MAX_CLIENT_CACHE = 320;
const VOICE_STORAGE_KEY = 'hanzistroke_tts_voice_v1';
const PERSISTENT_CACHE_NAME = 'zixing-free-audio-v1';

const HUGOLPZ_BASE = 'https://cdn.jsdelivr.net/gh/hugolpz/audio-cmn@master/64k';
const DAVIN_BASE = 'https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3';

const blobUrlCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string | null>>();
const missingUrlCache = new Set<string>();
const listeners = new Set<(state: SpeechState) => void>();

let currentAudio: HTMLAudioElement | null = null;
let activePlaybackId = 0;

const TONE_VOWEL_MAP: Record<string, [string, number]> = {
  ā: ['a', 1],
  á: ['a', 2],
  ǎ: ['a', 3],
  à: ['a', 4],
  ē: ['e', 1],
  é: ['e', 2],
  ě: ['e', 3],
  è: ['e', 4],
  ī: ['i', 1],
  í: ['i', 2],
  ǐ: ['i', 3],
  ì: ['i', 4],
  ō: ['o', 1],
  ó: ['o', 2],
  ǒ: ['o', 3],
  ò: ['o', 4],
  ū: ['u', 1],
  ú: ['u', 2],
  ǔ: ['u', 3],
  ù: ['u', 4],
  ǖ: ['v', 1],
  ǘ: ['v', 2],
  ǚ: ['v', 3],
  ǜ: ['v', 4],
  ń: ['n', 2],
  ň: ['n', 3],
  ǹ: ['n', 4],
  ḿ: ['m', 2],
};

// Warm up browser SpeechSynthesis voice list when available
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      window.speechSynthesis.getVoices();
    });
  } catch {
    // Ignore environments where speechSynthesis is restricted
  }
}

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

/**
 * Normalize a single Pinyin syllable (tone-marked like "nǚ", "lüè", "mā" or numeric
 * like "nv3", "ma0", "lu:4") into canonical numeric format with `v` for `ü` and
 * tone `1`-`5` (where `5` is neutral tone).
 */
export function normalizePinyinTokenToNumeric(token: string): string | null {
  const cleaned = token
    .trim()
    .toLowerCase()
    .replace(/u:/g, 'v')
    .replace(/['’]/g, '');

  if (!cleaned) return null;

  let tone = 0;
  let base = '';

  for (const ch of cleaned) {
    const mapped = TONE_VOWEL_MAP[ch];
    if (mapped) {
      base += mapped[0];
      tone = mapped[1];
    } else if (ch === 'ü') {
      base += 'v';
    } else if (ch >= 'a' && ch <= 'z') {
      base += ch;
    } else if (ch >= '0' && ch <= '5') {
      tone = Number(ch);
    }
  }

  if (!base) return null;

  // After j/q/x/y, standard pinyin writes `u` rather than `v`/`ü`
  if (/^[jqxy]v/.test(base)) {
    base = base[0] + 'u' + base.slice(2);
  }

  const normalizedTone = tone >= 1 && tone <= 4 ? tone : 5;
  return `${base}${normalizedTone}`;
}

/**
 * Convert any Chinese text or tone-marked Pinyin string into canonical numeric
 * Pinyin syllables (e.g., "女" -> ["nv3"], "学习" -> ["xue2", "xi2"], "lǜ" -> ["lv4"]).
 */
export function textToNumericSyllables(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const cjkChars = trimmed.match(/[\u3400-\u9fff]/g);
  if (cjkChars && cjkChars.length > 0) {
    const onlyCjk = cjkChars.join('');
    const rawSyllables = pinyin(onlyCjk, {
      toneType: 'num',
      type: 'array',
      v: true,
    });
    return rawSyllables
      .map((s) => normalizePinyinTokenToNumeric(s))
      .filter((s): s is string => Boolean(s));
  }

  // Tone-marked or numeric Pinyin string (e.g., Pinyin Chart "mā", "nǚ", "lǜ")
  const tokens = trimmed.split(/[\s,/·\-]+/).filter(Boolean);
  return tokens
    .map((t) => normalizePinyinTokenToNumeric(t))
    .filter((s): s is string => Boolean(s));
}

/**
 * Build ordered CDN URLs for a canonical numeric syllable (e.g. "nv3", "ma5", "qing1").
 * Both sources are CORS-enabled native Putonghua studio MP3 banks hosted on jsDelivr.
 */
export function buildSyllableAudioUrls(numericSyllable: string, voice: MandarinVoice): string[] {
  const match = /^([a-z]+)([1-5])$/.exec(numericSyllable);
  if (!match) return [];

  const [, base, tone] = match;
  const davinBase = base.replace(/v/g, 'uu');
  const davinUrl = `${DAVIN_BASE}/${davinBase}${tone}.mp3`;
  const hugoUrl = `${HUGOLPZ_BASE}/syllabs/cmn-${base}${tone}.mp3`;

  // Neutral tone (5): hugolpz only carries tones 1-4, while davinfifield carries tone 5
  if (tone === '5') {
    const davinFallback1 = `${DAVIN_BASE}/${davinBase}1.mp3`;
    const hugoFallback1 = `${HUGOLPZ_BASE}/syllabs/cmn-${base}1.mp3`;
    return voice === 'Puck'
      ? [davinUrl, davinFallback1, hugoFallback1]
      : [davinUrl, hugoFallback1, davinFallback1];
  }

  return voice === 'Puck' ? [davinUrl, hugoUrl] : [hugoUrl, davinUrl];
}

export function buildHskWordAudioUrl(word: string): string {
  return `${HUGOLPZ_BASE}/hsk/cmn-${encodeURIComponent(word)}.mp3`;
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
  return `/__zixing_free_audio__/${encodeURIComponent(cacheKey)}`;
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
      new Response(blob, { headers: { 'Content-Type': blob.type || 'audio/mpeg' } })
    );
  } catch {
    // Ignore storage quota or private-mode cache errors
  }
}

async function fetchFirstAvailableAudioBlobUrl(
  candidateUrls: string[],
  cacheKey: string
): Promise<string | null> {
  const cached = getCachedBlobUrl(cacheKey);
  if (cached) return cached;

  const persistedBlob = await readPersistentAudioBlob(cacheKey);
  if (persistedBlob) {
    const persistedUrl = URL.createObjectURL(persistedBlob);
    cacheBlobUrl(cacheKey, persistedUrl);
    return persistedUrl;
  }

  const inflight = inflightRequests.get(cacheKey);
  if (inflight) return inflight;

  const promise = (async (): Promise<string | null> => {
    for (const url of candidateUrls) {
      if (missingUrlCache.has(url)) continue;
      try {
        const res = await fetch(url, { mode: 'cors' });
        if (!res.ok) {
          if (res.status === 404 || res.status === 403) {
            missingUrlCache.add(url);
          }
          continue;
        }
        const blob = await res.blob();
        if (!blob.size) continue;

        void writePersistentAudioBlob(cacheKey, blob);
        const objectUrl = URL.createObjectURL(blob);
        cacheBlobUrl(cacheKey, objectUrl);
        return objectUrl;
      } catch {
        // Network error — try next mirror
      }
    }
    return null;
  })();

  inflightRequests.set(cacheKey, promise);
  try {
    return await promise;
  } finally {
    inflightRequests.delete(cacheKey);
  }
}

function computeAudioPlaybackRate(rate: number): number {
  // Callers use 0.9 as standard natural speed and ~0.62-0.75 for slow study mode
  if (rate <= 0.78) {
    return Math.max(0.72, Math.min(0.88, rate + 0.14));
  }
  return Math.max(0.85, Math.min(1.18, rate / 0.9));
}

function playSingleBlobUrl(
  blobUrl: string,
  playbackRate: number,
  playbackId: number
): Promise<boolean> {
  return new Promise((resolve) => {
    if (playbackId !== activePlaybackId) {
      resolve(false);
      return;
    }

    const audio = new Audio(blobUrl);
    audio.playbackRate = playbackRate;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = true;
    }
    currentAudio = audio;

    const cleanup = () => {
      if (currentAudio === audio) {
        currentAudio = null;
      }
    };

    audio.onended = () => {
      cleanup();
      resolve(playbackId === activePlaybackId);
    };

    audio.onerror = () => {
      cleanup();
      resolve(false);
    };

    audio.play().catch(() => {
      cleanup();
      resolve(false);
    });
  });
}

async function playSyllableSequence(
  syllables: string[],
  rate: number,
  voice: MandarinVoice,
  activeText: string,
  playbackId: number
): Promise<boolean> {
  const limited = syllables.slice(0, 32);
  if (limited.length === 0) return false;

  // Fetch all syllable clips in parallel (browser deduplicates & caches repeats)
  const blobUrls = await Promise.all(
    limited.map((syl) =>
      fetchFirstAvailableAudioBlobUrl(buildSyllableAudioUrls(syl, voice), `syl:${voice}:${syl}`)
    )
  );

  if (playbackId !== activePlaybackId) return false;

  const playable = blobUrls.filter((u): u is string => Boolean(u));
  if (playable.length === 0) return false;

  const playbackRate = computeAudioPlaybackRate(rate);
  notify({ status: 'playing', activeText, errorMessage: null });

  for (const url of playable) {
    if (playbackId !== activePlaybackId) return false;
    const ok = await playSingleBlobUrl(url, playbackRate, playbackId);
    if (!ok) {
      if (playbackId === activePlaybackId) {
        notify({ status: 'idle', activeText: '' });
      }
      return false;
    }
  }

  if (playbackId === activePlaybackId) {
    notify({ status: 'idle', activeText: '' });
  }
  return true;
}

function pickBestMandarinVoice(preferred: MandarinVoice): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const zhVoices = voices.filter(
    (v) =>
      /^zh([-_](CN|Hans|SG|TW))?$/i.test(v.lang) || v.lang.toLowerCase().startsWith('zh-cn')
  );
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
 * Play authentic native Mandarin (Putonghua) audio for any Chinese character,
 * Pinyin syllable, HSK word, sentence, or Tang poem — 100% free with zero API keys.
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

  const cjkChars = clean.match(/[\u3400-\u9fff]/g) || [];
  const hasSentencePunctuation = /[，。！？；：、,.!?;:\n]/.test(clean);

  // 1. Single Hanzi or Pinyin syllable(s) (e.g., Character Studio, Pinyin Chart, Dictation)
  if (cjkChars.length <= 1) {
    const syllables = textToNumericSyllables(clean);
    if (syllables.length > 0 && syllables.length <= 4) {
      const played = await playSyllableSequence(syllables, rate, voice, clean, playbackId);
      if (played || playbackId !== activePlaybackId) {
        return played;
      }
    }
    // Fallback to browser zh-CN voice if CDN is unreachable offline
    const fallbackPlayed = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
    if (fallbackPlayed || playbackId !== activePlaybackId) return fallbackPlayed;
    notify({
      status: 'error',
      activeText: '',
      errorMessage: 'Unable to play Mandarin audio. Please check your internet connection.',
    });
    return false;
  }

  // 2. Short multi-character Chinese word (2–4 chars, no sentence punctuation)
  if (cjkChars.length <= 4 && !hasSentencePunctuation) {
    const word = cjkChars.join('');
    const hskUrl = buildHskWordAudioUrl(word);
    const wordBlobUrl = await fetchFirstAvailableAudioBlobUrl([hskUrl], `hsk-word:${word}`);

    if (playbackId !== activePlaybackId) return false;

    if (wordBlobUrl) {
      notify({ status: 'playing', activeText: clean, errorMessage: null });
      const ok = await playSingleBlobUrl(
        wordBlobUrl,
        computeAudioPlaybackRate(rate),
        playbackId
      );
      if (playbackId === activePlaybackId) {
        notify({ status: 'idle', activeText: '' });
      }
      if (ok) return true;
    }

    // Word not in HSK single-file MP3 bank: prefer native browser zh-CN if available
    if (pickBestMandarinVoice(voice)) {
      const spoken = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
      if (spoken || playbackId !== activePlaybackId) return spoken;
    }

    // Otherwise play real human studio syllables sequentially so every device has authentic voice
    const syllables = textToNumericSyllables(word);
    if (syllables.length > 0) {
      const seqPlayed = await playSyllableSequence(syllables, rate, voice, clean, playbackId);
      if (seqPlayed || playbackId !== activePlaybackId) return seqPlayed;
    }

    const lastResort = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
    if (lastResort || playbackId !== activePlaybackId) return lastResort;
    notify({
      status: 'error',
      activeText: '',
      errorMessage: 'Unable to play Mandarin audio on this browser.',
    });
    return false;
  }

  // 3. Full sentences, dialogues, and Tang poems: free built-in browser zh-CN speech
  if (pickBestMandarinVoice(voice)) {
    const spoken = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
    if (spoken || playbackId !== activePlaybackId) return spoken;
  }

  // Fallback for devices without a Mandarin OS voice: sequential human studio syllables
  const syllables = textToNumericSyllables(clean);
  if (syllables.length > 0) {
    const seqPlayed = await playSyllableSequence(syllables, rate, voice, clean, playbackId);
    if (seqPlayed || playbackId !== activePlaybackId) return seqPlayed;
  }

  // Final attempt via default SpeechSynthesis even if getVoices() hasn't populated yet
  const synthAttempt = await speakWithBrowserMandarin(clean, rate, voice, playbackId);
  if (synthAttempt || playbackId !== activePlaybackId) return synthAttempt;

  if (playbackId === activePlaybackId) {
    notify({
      status: 'error',
      activeText: '',
      errorMessage: 'Unable to play Mandarin audio on this browser.',
    });
  }
  return false;
}
