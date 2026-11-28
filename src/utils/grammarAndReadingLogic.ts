/**
 * Pure domain logic for HSK Grammar sentence construction and Graded Reading
 * unfamiliar-vocabulary highlighting & coverage calculations.
 */

import type { SrsRecord } from './hanziLogic';

export interface GrammarExample {
  chinese: string;
  pinyin: string;
  english: string;
  highlight?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  explanation: string;
}

export interface GrammarExercise {
  id: string;
  promptEnglish: string;
  /** Ordered Chinese chunks representing the primary natural answer */
  correctOrder: string[];
  /** Optional alternate acceptable chunk orders */
  alternateOrders?: string[][];
  /** Pinyin gloss for each chunk (keyed by chunk text) */
  chunkPinyin: Record<string, string>;
  explanation: string;
}

export type GrammarCategory =
  | 'Word Order & Core'
  | 'Questions & Negation'
  | 'Aspect & Time'
  | 'Complements'
  | 'Comparisons & Prepositions'
  | 'Conjunctions & Logic'
  | 'Emphasis & Modality'
  | 'Formal & Literary';

export interface GrammarPattern {
  id: string;
  hskLevel: number; // 1..6, 7 represents HSK 7-9
  category?: GrammarCategory;
  title: string;
  patternChinese: string;
  patternPinyin: string;
  summary: string;
  explanation: string;
  formulaParts: string[];
  secondaryFormula?: {
    label: string;
    parts: string[];
  };
  examples: GrammarExample[];
  commonMistakes: GrammarMistake[];
  exercises: GrammarExercise[];
}

export interface ReadingToken {
  text: string;
  pinyin: string;
  meaning: string;
  hsk: number; // 0 for punctuation/names, 1..7 for HSK level
  isPunctuation?: boolean;
}

export interface ReadingSentence {
  id: string;
  tokens: ReadingToken[];
  english: string;
}

export interface ReadingQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ReadingDifficultyTier = 'Warm-Up' | 'Core' | 'Expanding' | 'Stretch' | 'Mastery';

export interface GradedReading {
  id: string;
  hskLevel: number; // 1..6, 7 represents HSK 7-9
  storyNumber?: number; // 1..100 within each HSK level
  difficultyScore?: number; // 1..100 strictly increasing within each HSK level
  difficultyTier?: ReadingDifficultyTier;
  wordCount?: number;
  focusGrammar?: string;
  category: 'Short Story' | 'Culture & Life' | 'Dialogue' | 'Modern Essay';
  titleChinese: string;
  titlePinyin: string;
  titleEnglish: string;
  summary: string;
  readTimeMinutes: number;
  sentences: ReadingSentence[];
  questions: ReadingQuestion[];
}

export interface SentenceEvaluationResult {
  isComplete: boolean;
  isCorrect: boolean;
  builtSentence: string;
  expectedSentence: string;
  matchedPositionCount: number;
}

const STRIP_PUNCTUATION_RE = /[，。！？；：、,.!?;:\s]/g;

/**
 * Deterministic shuffle for sentence-construction word tiles so exercises render
 * in a consistent non-trivial order across renders and tests.
 */
export function scrambleExerciseTokens(tokens: string[], seedText: string): string[] {
  if (tokens.length <= 1) return [...tokens];
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const arr = [...tokens];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const j = Math.abs(hash) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Guarantee the scrambled order differs from the solution when possible
  const sameAsSolution = arr.every((tok, idx) => tok === tokens[idx]);
  if (sameAsSolution && arr.length >= 2) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

/**
 * Evaluate a learner's assembled sentence against primary and optional alternate
 * valid Mandarin word orders.
 */
export function evaluateSentenceConstruction(
  selectedTokens: string[],
  correctOrder: string[],
  alternateOrders: string[][] = []
): SentenceEvaluationResult {
  const builtSentence = selectedTokens.join('');
  const expectedSentence = correctOrder.join('');
  const normalizedBuilt = builtSentence.replace(STRIP_PUNCTUATION_RE, '');

  const isComplete = selectedTokens.length === correctOrder.length;
  const acceptedOrders = [correctOrder, ...alternateOrders];

  const isCorrect =
    isComplete &&
    acceptedOrders.some(
      (order) => order.join('').replace(STRIP_PUNCTUATION_RE, '') === normalizedBuilt
    );

  let matchedPositionCount = 0;
  for (let i = 0; i < Math.min(selectedTokens.length, correctOrder.length); i += 1) {
    if (selectedTokens[i] === correctOrder[i]) {
      matchedPositionCount += 1;
    }
  }

  return {
    isComplete,
    isCorrect,
    builtSentence,
    expectedSentence,
    matchedPositionCount,
  };
}

export interface FamiliarityContext {
  /** Learner's self-selected mastered HSK ceiling (0 = highlight all HSK 1+, 1 = knows HSK 1, etc.) */
  masteredHskLevel: number;
  /** Words explicitly marked as "Known" by the learner */
  knownWords: Set<string>;
  /** Words explicitly marked as "Unfamiliar / Study" by the learner */
  flaggedUnknownWords: Set<string>;
  /** Optional SRS records — characters reviewed >= 2 times count as familiar */
  srsMap?: Record<string, SrsRecord>;
}

/**
 * Determine whether a token inside a graded reading should be highlighted as
 * unfamiliar vocabulary for the current learner.
 */
export function isTokenUnfamiliar(token: ReadingToken, ctx: FamiliarityContext): boolean {
  if (token.isPunctuation) return false;
  const clean = token.text.replace(STRIP_PUNCTUATION_RE, '');
  if (!clean) return false;
  // Pure punctuation or non-CJK symbols
  if (!/[\u3400-\u9fff]/.test(clean)) return false;

  if (ctx.flaggedUnknownWords.has(clean)) return true;
  if (ctx.knownWords.has(clean)) return false;

  // Proper names / HSK 0 tokens are treated as contextual unless explicitly flagged
  if (token.hsk <= 0) return false;

  // If every CJK character in this word has matured in the learner's SRS deck, treat as known
  if (ctx.srsMap) {
    const chars = Array.from(clean).filter((ch) => /[\u3400-\u9fff]/.test(ch));
    if (
      chars.length > 0 &&
      chars.every((ch) => {
        const rec = ctx.srsMap?.[ch];
        return Boolean(rec && rec.repetitions >= 2);
      })
    ) {
      return false;
    }
  }

  return token.hsk > ctx.masteredHskLevel;
}

export interface ReadingCoverageStats {
  totalUniqueWords: number;
  knownUniqueWords: number;
  unfamiliarUniqueWords: number;
  knownPercentage: number;
  unfamiliarTokens: ReadingToken[];
}

/**
 * Compute unique vocabulary coverage and extract deduplicated unfamiliar tokens
 * for a graded reading passage.
 */
export function computeReadingCoverage(
  reading: GradedReading,
  ctx: FamiliarityContext
): ReadingCoverageStats {
  const seenWords = new Map<string, ReadingToken>();
  const unfamiliarMap = new Map<string, ReadingToken>();

  for (const sentence of reading.sentences) {
    for (const token of sentence.tokens) {
      if (token.isPunctuation) continue;
      const clean = token.text.replace(STRIP_PUNCTUATION_RE, '');
      if (!clean || !/[\u3400-\u9fff]/.test(clean)) continue;
      if (!seenWords.has(clean)) {
        seenWords.set(clean, token);
      }
      if (isTokenUnfamiliar(token, ctx) && !unfamiliarMap.has(clean)) {
        unfamiliarMap.set(clean, token);
      }
    }
  }

  const totalUniqueWords = seenWords.size;
  const unfamiliarUniqueWords = unfamiliarMap.size;
  const knownUniqueWords = Math.max(0, totalUniqueWords - unfamiliarUniqueWords);
  const knownPercentage =
    totalUniqueWords === 0 ? 100 : Math.round((knownUniqueWords / totalUniqueWords) * 100);

  return {
    totalUniqueWords,
    knownUniqueWords,
    unfamiliarUniqueWords,
    knownPercentage,
    unfamiliarTokens: Array.from(unfamiliarMap.values()),
  };
}

/**
 * Join a sentence's tokens into plain Chinese text for audio narration or practice export.
 */
export function sentenceTokensToChinese(tokens: ReadingToken[]): string {
  return tokens.map((t) => t.text).join('');
}

export function formatHskBandLabel(level: number): string {
  if (level <= 0) return 'Proper Name';
  if (level >= 7) return 'HSK 7–9';
  return `HSK ${level}`;
}
