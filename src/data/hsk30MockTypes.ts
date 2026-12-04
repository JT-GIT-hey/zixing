export type Hsk30Level = 1 | 2 | 3;

export type MockSection = 'listening' | 'reading' | 'writing';

export type MockQuestionKind =
  | 'true-false'
  | 'single-choice'
  | 'sentence-order'
  | 'hanzi-write';

export interface Hsk30ExamSpec {
  level: Hsk30Level;
  label: string;
  chineseLabel: string;
  stage: string;
  cefr: string;
  testCount: number;
  cumulativeWords: number;
  newWords: number;
  recognitionChars: number;
  writingChars: number;
  grammarPoints: number;
  durationMinutes: number;
  totalQuestions: number;
  listeningCount: number;
  readingCount: number;
  writingCount: number;
  maxScore: number;
  passScore: number;
  showPinyinInExam: boolean;
  requiresSpeakingCompanion: boolean;
  syllabusNote: string;
}

export interface MockQuestion {
  id: string;
  number: number;
  section: MockSection;
  partNumber: number;
  partTitle: string;
  partInstructions: string;
  kind: MockQuestionKind;
  /** Audio text spoken by TTS for Listening questions */
  audioScript?: string;
  audioPinyin?: string;
  /** Displayed statement, dialogue, passage, or blank prompt */
  prompt: string;
  promptPinyin?: string;
  /** Secondary question line (e.g. "男的想做什么？") */
  subQuestion?: string;
  subQuestionPinyin?: string;
  /** Options for single-choice or True/False */
  options?: { key: string; text: string; pinyin?: string }[];
  /** Scrambled word tiles for sentence-order (连词成句) */
  orderTokens?: string[];
  /** Pinyin cue for hanzi-write (看拼音写汉字) */
  targetPinyinCue?: string;
  /** Correct answer key ('T'/'F', 'A'/'B'/'C'/'D', ordered sentence, or target Hanzi) */
  correctAnswer: string;
  /** Optional alternate grammatical answers for writing questions */
  alternateAnswers?: string[];
  /** Concise English translation + grammar/vocab note revealed in Review Mode */
  englishMeaning: string;
  explanation: string;
  /** Official HSK 3.0 vocabulary word(s) targeted by this item */
  targetWords: string[];
}

export interface SpeakingPrompt {
  part: 1 | 2 | 3;
  partLabel: string;
  instruction: string;
  audioPrompt: string;
  pinyin: string;
  modelAnswer: string;
  modelAnswerPinyin: string;
  english: string;
}

export interface Hsk30MockTest {
  id: string;
  level: Hsk30Level;
  testNumber: number;
  title: string;
  chineseTitle: string;
  themeFocus: string;
  spec: Hsk30ExamSpec;
  questions: MockQuestion[];
  speakingPrompts?: SpeakingPrompt[];
}

export type MockTestAnswers = Record<string, string>;

export interface SectionScoreSummary {
  section: MockSection;
  label: string;
  correct: number;
  total: number;
  score: number;
  maxScore: number;
}

export interface PartAccuracySummary {
  section: MockSection;
  partNumber: number;
  partTitle: string;
  correct: number;
  total: number;
}

export interface GradedQuestionResult {
  question: MockQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

export interface MockTestGradeResult {
  testId: string;
  level: Hsk30Level;
  testNumber: number;
  totalScore: number;
  maxScore: number;
  passScore: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
  accuracyPct: number;
  sections: SectionScoreSummary[];
  parts: PartAccuracySummary[];
  items: GradedQuestionResult[];
}

export interface SavedMockResult {
  testId: string;
  level: Hsk30Level;
  testNumber: number;
  bestScore: number;
  lastScore: number;
  maxScore: number;
  passed: boolean;
  attempts: number;
  updatedAt: string;
}

// ============================================================
// COMPACT AUTHORING TUPLES FOR AUTHENTIC QUESTION BANKS
// ============================================================

/** [audioOrStem, displayedClaim, 'T'|'F', englishMeaning, explanation, targetWord] */
export type CompactTfTuple = [string, string, 'T' | 'F', string, string, string];

/** [audioOrPassage, questionLine, [optA, optB, optC, optD?], answerIdx, englishMeaning, explanation, targetWord] */
export type CompactMcTuple = [
  string,
  string,
  string[],
  number,
  string,
  string,
  string
];

/** [tokensInCorrectOrder, englishMeaning, explanation, targetWord, alternateOrder?] */
export type CompactOrderTuple = [string[], string, string, string, string?];

/** [sentenceWithBlank, targetPinyinCue, correctHanzi, englishMeaning, explanation, targetWord] */
export type CompactWriteTuple = [string, string, string, string, string, string];
