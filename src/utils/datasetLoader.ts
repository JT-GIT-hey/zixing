/**
 * Lazy loader & in-memory cache for the complete static Hanzi datasets:
 * - /data/hanzi-dict.json: 9,574 characters (pinyin, meaning, radical, decomposition, etymology, S<->T pair, HSK 3.0 & 2.0)
 * - /data/hsk-vocab.json: 11,470 official HSK 2.0 & 3.0 entries
 * - /data/radicals.json: 293 Kangxi radicals & components covering all 9,574 characters
 */

export type CompactHanziTuple = [
  pinyin: string,
  definition: string,
  radical: string,
  decomposition: string,
  etymology: string,
  counterpart: string,
  hsk3: number,
  hsk2: number
];

export type FullHanziDict = Record<string, CompactHanziTuple>;

export type CompactHskTuple = [
  simplified: string,
  traditional: string, // empty string if identical to simplified
  pinyin: string,
  meaning: string,
  hsk3: number,
  hsk2: number,
  radical: string
];

export interface HskVocabEntry {
  simplified: string;
  traditional: string;
  pinyin: string;
  meaning: string;
  hsk3: number;
  hsk2: number;
  radical: string;
}

export interface FullRadicalGroup {
  r: string;
  p: string;
  m: string;
  c: number;
  chars: string;
}

let cachedDict: FullHanziDict | null = null;
let dictPromise: Promise<FullHanziDict> | null = null;

let cachedHsk: HskVocabEntry[] | null = null;
let hskPromise: Promise<HskVocabEntry[]> | null = null;

let cachedRadicals: FullRadicalGroup[] | null = null;
let radicalsPromise: Promise<FullRadicalGroup[]> | null = null;

const dictListeners = new Set<() => void>();
const vocabListeners = new Set<() => void>();

export function subscribeDictReady(listener: () => void): () => void {
  dictListeners.add(listener);
  return () => {
    dictListeners.delete(listener);
  };
}

export function subscribeVocabReady(listener: () => void): () => void {
  vocabListeners.add(listener);
  return () => {
    vocabListeners.delete(listener);
  };
}

export function getLoadedHanziDict(): FullHanziDict | null {
  return cachedDict;
}

export function getLoadedHskVocab(): HskVocabEntry[] | null {
  return cachedHsk;
}

export function getLoadedRadicals(): FullRadicalGroup[] | null {
  return cachedRadicals;
}

export function loadFullHanziDict(): Promise<FullHanziDict> {
  if (cachedDict) return Promise.resolve(cachedDict);
  if (dictPromise) return dictPromise;

  dictPromise = fetch('/data/hanzi-dict.json')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load full character dictionary.');
      return res.json() as Promise<FullHanziDict>;
    })
    .then((data) => {
      cachedDict = data;
      for (const fn of dictListeners) fn();
      return data;
    })
    .catch((err) => {
      dictPromise = null;
      throw err;
    });

  return dictPromise;
}

export function loadFullHskVocab(): Promise<HskVocabEntry[]> {
  if (cachedHsk) return Promise.resolve(cachedHsk);
  if (hskPromise) return hskPromise;

  hskPromise = fetch('/data/hsk-vocab.json')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load complete HSK vocabulary.');
      return res.json() as Promise<CompactHskTuple[]>;
    })
    .then((tuples) => {
      const mapped: HskVocabEntry[] = tuples.map((t) => ({
        simplified: t[0],
        traditional: t[1] || t[0],
        pinyin: t[2],
        meaning: t[3],
        hsk3: t[4],
        hsk2: t[5],
        radical: t[6],
      }));
      cachedHsk = mapped;
      for (const fn of vocabListeners) fn();
      return mapped;
    })
    .catch((err) => {
      hskPromise = null;
      throw err;
    });

  return hskPromise;
}

export function loadFullRadicals(): Promise<FullRadicalGroup[]> {
  if (cachedRadicals) return Promise.resolve(cachedRadicals);
  if (radicalsPromise) return radicalsPromise;

  radicalsPromise = fetch('/data/radicals.json')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load Kangxi radical index.');
      return res.json() as Promise<FullRadicalGroup[]>;
    })
    .then((data) => {
      cachedRadicals = data;
      return data;
    })
    .catch((err) => {
      radicalsPromise = null;
      throw err;
    });

  return radicalsPromise;
}

export {
  buildAuthenticTextbookLessons as buildFullTextbookLessons,
  type GeneratedTextbookLesson,
} from '../data/textbookCourses';

