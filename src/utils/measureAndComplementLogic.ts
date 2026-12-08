import {
  COMPLEMENT_DRILL_QUESTIONS,
  MEASURE_DRILL_QUESTIONS,
  MEASURE_WORD_ENTRIES,
  VERB_COMPLEMENT_ENTRIES,
  type ComplementDrillQuestion,
  type ComplementFamily,
  type MeasureCategory,
  type MeasureDrillQuestion,
  type MeasureWordEntry,
  type VerbComplementEntry,
} from '../data/measureAndComplementData';

export interface LabMasteryProgress {
  masteredMeasureIds: string[];
  masteredComplementIds: string[];
  measureCorrect: number;
  measureAttempts: number;
  complementCorrect: number;
  complementAttempts: number;
}

const STORAGE_KEY = 'zixing_measure_complement_mastery_v1';

const DEFAULT_PROGRESS: LabMasteryProgress = {
  masteredMeasureIds: [],
  masteredComplementIds: [],
  measureCorrect: 0,
  measureAttempts: 0,
  complementCorrect: 0,
  complementAttempts: 0,
};

export function loadLabMasteryProgress(): LabMasteryProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<LabMasteryProgress>;
    return {
      masteredMeasureIds: Array.isArray(parsed.masteredMeasureIds) ? parsed.masteredMeasureIds : [],
      masteredComplementIds: Array.isArray(parsed.masteredComplementIds)
        ? parsed.masteredComplementIds
        : [],
      measureCorrect: typeof parsed.measureCorrect === 'number' ? parsed.measureCorrect : 0,
      measureAttempts: typeof parsed.measureAttempts === 'number' ? parsed.measureAttempts : 0,
      complementCorrect: typeof parsed.complementCorrect === 'number' ? parsed.complementCorrect : 0,
      complementAttempts:
        typeof parsed.complementAttempts === 'number' ? parsed.complementAttempts : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveLabMasteryProgress(progress: LabMasteryProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function filterMeasureWords(
  category: 'All' | MeasureCategory,
  query: string,
  entries: MeasureWordEntry[] = MEASURE_WORD_ENTRIES
): MeasureWordEntry[] {
  const q = query.trim().toLowerCase();
  return entries.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (!q) return true;
    const plainPy = item.pinyin
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return (
      item.char.includes(q) ||
      plainPy.includes(q) ||
      item.pinyin.toLowerCase().includes(q) ||
      item.coreMeaning.toLowerCase().includes(q) ||
      item.usageRule.toLowerCase().includes(q) ||
      item.collocations.some(
        (c) => c.phrase.includes(q) || c.english.toLowerCase().includes(q)
      )
    );
  });
}

export function filterVerbComplements(
  family: 'All' | ComplementFamily,
  query: string,
  entries: VerbComplementEntry[] = VERB_COMPLEMENT_ENTRIES
): VerbComplementEntry[] {
  const q = query.trim().toLowerCase();
  return entries.filter((item) => {
    if (family !== 'All' && item.family !== family) return false;
    if (!q) return true;
    const plainPy = item.pinyin
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return (
      item.complement.includes(q) ||
      plainPy.includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.formula.toLowerCase().includes(q) ||
      item.examples.some(
        (ex) => ex.sentence.includes(q) || ex.english.toLowerCase().includes(q)
      )
    );
  });
}

export function filterMeasureDrills(
  category: 'All' | MeasureCategory,
  questions: MeasureDrillQuestion[] = MEASURE_DRILL_QUESTIONS
): MeasureDrillQuestion[] {
  if (category === 'All') return questions;
  return questions.filter((q) => q.category === category);
}

export function filterComplementDrills(
  family: 'All' | ComplementFamily,
  questions: ComplementDrillQuestion[] = COMPLEMENT_DRILL_QUESTIONS
): ComplementDrillQuestion[] {
  if (family === 'All') return questions;
  return questions.filter((q) => q.family === family);
}

export function fillBlankSentence(sentenceWithBlank: string, answer: string): string {
  return sentenceWithBlank.replace(/____/g, answer);
}

export function recordDrillOutcome(
  current: LabMasteryProgress,
  kind: 'measure' | 'complement',
  questionId: string,
  isCorrect: boolean
): LabMasteryProgress {
  if (kind === 'measure') {
    const mastered = isCorrect
      ? Array.from(new Set([...current.masteredMeasureIds, questionId]))
      : current.masteredMeasureIds;
    return {
      ...current,
      masteredMeasureIds: mastered,
      measureCorrect: current.measureCorrect + (isCorrect ? 1 : 0),
      measureAttempts: current.measureAttempts + 1,
    };
  }
  const mastered = isCorrect
    ? Array.from(new Set([...current.masteredComplementIds, questionId]))
    : current.masteredComplementIds;
  return {
    ...current,
    masteredComplementIds: mastered,
    complementCorrect: current.complementCorrect + (isCorrect ? 1 : 0),
    complementAttempts: current.complementAttempts + 1,
  };
}
