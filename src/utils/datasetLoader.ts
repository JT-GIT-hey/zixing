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

export function subscribeDictReady(listener: () => void): () => void {
  dictListeners.add(listener);
  return () => {
    dictListeners.delete(listener);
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

export interface GeneratedTextbookLesson {
  id: string;
  bookLabel: string;
  title: string;
  words: { word: string; traditional: string; pinyin: string; meaning: string }[];
}

interface TextbookTrackConfig {
  books: { label: string; hskMode: 'hsk3' | 'hsk2'; levels: number[]; offset: number; lessonCount: number; wordsPerLesson: number }[];
}

const TEXTBOOK_TRACK_MAP: Record<string, TextbookTrackConfig> = {
  'hsk-standard-course': {
    books: [
      { label: 'Book 1 (HSK 1)', hskMode: 'hsk2', levels: [1], offset: 0, lessonCount: 10, wordsPerLesson: 15 },
      { label: 'Book 2 (HSK 2)', hskMode: 'hsk2', levels: [2], offset: 0, lessonCount: 10, wordsPerLesson: 15 },
      { label: 'Book 3 (HSK 3)', hskMode: 'hsk2', levels: [3], offset: 0, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Book 4 (HSK 4)', hskMode: 'hsk2', levels: [4], offset: 0, lessonCount: 18, wordsPerLesson: 20 },
      { label: 'Book 5 (HSK 5)', hskMode: 'hsk2', levels: [5], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
      { label: 'Book 6 (HSK 6)', hskMode: 'hsk2', levels: [6], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
    ],
  },
  'new-hsk-course': {
    books: [
      { label: 'Band 1 (HSK 3.0)', hskMode: 'hsk3', levels: [1], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
      { label: 'Band 2 (HSK 3.0)', hskMode: 'hsk3', levels: [2], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
      { label: 'Band 3 (HSK 3.0)', hskMode: 'hsk3', levels: [3], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
      { label: 'Band 4 (HSK 3.0)', hskMode: 'hsk3', levels: [4], offset: 0, lessonCount: 20, wordsPerLesson: 20 },
      { label: 'Band 5–6 (HSK 3.0)', hskMode: 'hsk3', levels: [5, 6], offset: 0, lessonCount: 24, wordsPerLesson: 20 },
      { label: 'Band 7–9 Advanced', hskMode: 'hsk3', levels: [7], offset: 0, lessonCount: 24, wordsPerLesson: 20 },
    ],
  },
  'integrated-chinese': {
    books: [
      { label: 'Volume 1 (Lessons 1–10)', hskMode: 'hsk3', levels: [1], offset: 0, lessonCount: 10, wordsPerLesson: 20 },
      { label: 'Volume 2 (Lessons 11–20)', hskMode: 'hsk3', levels: [1, 2], offset: 200, lessonCount: 10, wordsPerLesson: 20 },
      { label: 'Volume 3 (Lessons 1–10)', hskMode: 'hsk3', levels: [2, 3], offset: 150, lessonCount: 10, wordsPerLesson: 20 },
      { label: 'Volume 4 (Lessons 11–20)', hskMode: 'hsk3', levels: [3, 4], offset: 250, lessonCount: 10, wordsPerLesson: 20 },
    ],
  },
  'hanyu-jiaocheng': {
    books: [
      { label: 'Book 1A', hskMode: 'hsk3', levels: [1], offset: 10, lessonCount: 15, wordsPerLesson: 16 },
      { label: 'Book 1B', hskMode: 'hsk3', levels: [1, 2], offset: 250, lessonCount: 15, wordsPerLesson: 16 },
      { label: 'Book 2A', hskMode: 'hsk3', levels: [2, 3], offset: 120, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Book 2B', hskMode: 'hsk3', levels: [3, 4], offset: 200, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Book 3A–3B', hskMode: 'hsk3', levels: [4, 5], offset: 180, lessonCount: 15, wordsPerLesson: 20 },
    ],
  },
  'developing-chinese': {
    books: [
      { label: 'Elementary Comprehensive I', hskMode: 'hsk3', levels: [1], offset: 20, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Elementary Comprehensive II', hskMode: 'hsk3', levels: [2], offset: 40, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Intermediate Comprehensive I–II', hskMode: 'hsk3', levels: [3, 4], offset: 60, lessonCount: 18, wordsPerLesson: 20 },
      { label: 'Advanced Comprehensive I–II', hskMode: 'hsk3', levels: [5, 6], offset: 80, lessonCount: 18, wordsPerLesson: 20 },
    ],
  },
  'bct-standard-course': {
    books: [
      { label: 'BCT Book 1 (Workplace Core)', hskMode: 'hsk3', levels: [2, 3], offset: 80, lessonCount: 12, wordsPerLesson: 18 },
      { label: 'BCT Book 2 (Operations & Trade)', hskMode: 'hsk3', levels: [4], offset: 100, lessonCount: 12, wordsPerLesson: 20 },
      { label: 'BCT Book 3 (Executive & Finance)', hskMode: 'hsk3', levels: [5, 6], offset: 120, lessonCount: 12, wordsPerLesson: 20 },
    ],
  },
  'kuaile-hanyu': {
    books: [
      { label: 'Book 1 (Units 1–8)', hskMode: 'hsk2', levels: [1], offset: 0, lessonCount: 10, wordsPerLesson: 14 },
      { label: 'Book 2 (Units 1–8)', hskMode: 'hsk2', levels: [2], offset: 0, lessonCount: 10, wordsPerLesson: 14 },
      { label: 'Book 3 (Units 1–8)', hskMode: 'hsk2', levels: [3], offset: 0, lessonCount: 12, wordsPerLesson: 16 },
    ],
  },
  'short-term-spoken': {
    books: [
      { label: 'Threshold & Elementary', hskMode: 'hsk3', levels: [1, 2], offset: 30, lessonCount: 15, wordsPerLesson: 16 },
      { label: 'Pre-Intermediate & Intermediate', hskMode: 'hsk3', levels: [3, 4], offset: 100, lessonCount: 15, wordsPerLesson: 18 },
      { label: 'Advanced Spoken', hskMode: 'hsk3', levels: [5, 6], offset: 140, lessonCount: 15, wordsPerLesson: 20 },
    ],
  },
};

const LESSON_THEMES = [
  'Greetings & Daily Exchange',
  'People, Family & Roles',
  'Numbers, Time & Schedules',
  'Food, Tea & Dining',
  'Study, School & Books',
  'Directions, Travel & City',
  'Weather, Nature & Seasons',
  'Home, Objects & Living',
  'Work, Plans & Meetings',
  'Shopping, Value & Choices',
  'Health, Rest & Wellbeing',
  'Culture, History & Language',
  'Opinions, Comparison & Logic',
  'Society, Media & Communication',
  'Travel Stories & Experience',
  'Science, Craft & Innovation',
  'Art, Literature & Expression',
  'Environment & Community',
  'Economics, Trade & Strategy',
  'Reflection & Mastery Review',
];

/**
 * Generates complete multi-book, multi-lesson vocabulary tracks for any textbook series
 * using the full 11,470-entry HSK dataset so no textbook series ends after 1-2 lessons.
 */
export function buildFullTextbookLessons(
  seriesId: string,
  vocab: HskVocabEntry[]
): GeneratedTextbookLesson[] {
  const cfg = TEXTBOOK_TRACK_MAP[seriesId] || TEXTBOOK_TRACK_MAP['hsk-standard-course'];
  const lessons: GeneratedTextbookLesson[] = [];

  for (const book of cfg.books) {
    const pool = vocab.filter((v) => {
      const lv = book.hskMode === 'hsk3' ? v.hsk3 : v.hsk2;
      return book.levels.includes(lv);
    });

    if (pool.length === 0) continue;

    for (let i = 0; i < book.lessonCount; i++) {
      const start = (book.offset + i * book.wordsPerLesson) % pool.length;
      const slice: HskVocabEntry[] = [];
      for (let j = 0; j < book.wordsPerLesson && j < pool.length; j++) {
        slice.push(pool[(start + j) % pool.length]);
      }

      const theme = LESSON_THEMES[i % LESSON_THEMES.length];
      lessons.push({
        id: `${seriesId}-${book.label}-l${i + 1}`,
        bookLabel: book.label,
        title: `Lesson ${i + 1} · ${theme}`,
        words: slice.map((item) => ({
          word: item.simplified,
          traditional: item.traditional,
          pinyin: item.pinyin,
          meaning: item.meaning || 'Core curriculum vocabulary',
        })),
      });
    }
  }

  return lessons;
}
