import { pinyin } from 'pinyin-pro';
import {
  HSK1_L1_TF,
  HSK1_L2_MC,
  HSK1_L3_MC,
  HSK1_L4_MC,
  HSK1_R1_TF,
  HSK1_R2_MC,
  HSK1_R3_MC,
  HSK1_R4_MC,
  HSK1_TEST_THEMES,
} from '../data/hsk30MockHsk1';
import {
  HSK2_L1_TF,
  HSK2_L2_MC,
  HSK2_L3_MC,
  HSK2_TEST_THEMES,
} from '../data/hsk30MockHsk2Listening';
import {
  HSK2_R1_TF,
  HSK2_R2_MC,
  HSK2_R3_MC,
  HSK2_R4_PASSAGES,
  HSK2_W1_ORDER,
  HSK2_W2_WRITE,
} from '../data/hsk30MockHsk2ReadingWriting';
import { HSK3_L1_TF, HSK3_TEST_THEMES } from '../data/hsk30MockHsk3L1';
import { HSK3_L2_MC } from '../data/hsk30MockHsk3L2';
import { HSK3_L3_MC } from '../data/hsk30MockHsk3L3';
import { HSK3_R1_MC } from '../data/hsk30MockHsk3R1';
import { HSK3_R2_MC } from '../data/hsk30MockHsk3R2';
import { HSK3_R3_MC } from '../data/hsk30MockHsk3R3';
import {
  HSK3_SPEAKING_BANK,
  HSK3_W1_ORDER,
  HSK3_W2_WRITE,
} from '../data/hsk30MockHsk3Writing';
import type {
  CompactMcTuple,
  CompactOrderTuple,
  CompactTfTuple,
  CompactWriteTuple,
  GradedQuestionResult,
  Hsk30ExamSpec,
  Hsk30Level,
  Hsk30MockTest,
  MockQuestion,
  MockSection,
  MockTestAnswers,
  MockTestGradeResult,
  PartAccuracySummary,
  SavedMockResult,
  SectionScoreSummary,
  SpeakingPrompt,
} from '../data/hsk30MockTypes';

export const HSK30_EXAM_SPECS: Record<Hsk30Level, Hsk30ExamSpec> = {
  1: {
    level: 1,
    label: 'HSK 1',
    chineseLabel: 'HSK 3.0 一级',
    stage: 'Elementary · Band 1',
    cefr: 'Pre-A1 – A1',
    testCount: 10,
    cumulativeWords: 300,
    newWords: 300,
    recognitionChars: 300,
    writingChars: 0,
    grammarPoints: 48,
    durationMinutes: 40,
    totalQuestions: 40,
    listeningCount: 20,
    readingCount: 20,
    writingCount: 0,
    maxScore: 200,
    passScore: 120,
    showPinyinInExam: true,
    requiresSpeakingCompanion: false,
    syllabusNote:
      'Enforced HSK 3.0 Level 1 assesses Listening & Reading across 300 words, 300 recognition characters, and 48 grammar points with full Pinyin support; handwriting is not tested.',
  },
  2: {
    level: 2,
    label: 'HSK 2',
    chineseLabel: 'HSK 3.0 二级',
    stage: 'Elementary · Band 2',
    cefr: 'A1 – A2',
    testCount: 10,
    cumulativeWords: 500,
    newWords: 200,
    recognitionChars: 600,
    writingChars: 100,
    grammarPoints: 129,
    durationMinutes: 60,
    totalQuestions: 60,
    listeningCount: 25,
    readingCount: 25,
    writingCount: 10,
    maxScore: 300,
    passScore: 180,
    showPinyinInExam: false,
    requiresSpeakingCompanion: false,
    syllabusNote:
      'Enforced HSK 3.0 Level 2 expands to 500 cumulative words, 600 recognition characters, and introduces Writing (Sentence Ordering & Pinyin-to-Hanzi across 100 required handwriting characters).',
  },
  3: {
    level: 3,
    label: 'HSK 3',
    chineseLabel: 'HSK 3.0 三级',
    stage: 'Elementary · Band 3',
    cefr: 'A2 – B1',
    testCount: 20,
    cumulativeWords: 1000,
    newWords: 500,
    recognitionChars: 900,
    writingChars: 250,
    grammarPoints: 210,
    durationMinutes: 85,
    totalQuestions: 70,
    listeningCount: 30,
    readingCount: 30,
    writingCount: 10,
    maxScore: 300,
    passScore: 180,
    showPinyinInExam: false,
    requiresSpeakingCompanion: true,
    syllabusNote:
      'Enforced HSK 3.0 Level 3 covers 1,000 cumulative words, 900 recognition characters, 250 handwriting characters, 210 grammar points, and pairs with the HSKK Elementary Speaking companion.',
  },
};

export interface MockTestMetaSummary {
  id: string;
  level: Hsk30Level;
  testNumber: number;
  title: string;
  chineseTitle: string;
  themeFocus: string;
  spec: Hsk30ExamSpec;
}

const OPTION_KEYS = ['A', 'B', 'C', 'D'] as const;

function hashString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const pinyinCache = new Map<string, string>();

export function toExamPinyin(text: string): string {
  const clean = text.trim();
  if (!clean) return '';
  const hit = pinyinCache.get(clean);
  if (hit !== undefined) return hit;

  const lines = clean.split('\n').map((line) => {
    const match = /^([男女AB]：)(.*)$/.exec(line);
    if (match) {
      const prefix = match[1];
      const body = match[2];
      const py = pinyin(body, { toneType: 'symbol', nonZh: 'consecutive' })
        .replace(/\s+([，。！？；：、,.!?;:）)])/g, '$1')
        .replace(/([（(])\s+/g, '$1');
      return `${prefix} ${py}`.trim();
    }
    return pinyin(line, { toneType: 'symbol', nonZh: 'consecutive' })
      .replace(/\s+([，。！？；：、,.!?;:）)])/g, '$1')
      .replace(/([（(])\s+/g, '$1');
  });

  const out = lines.join('\n');
  pinyinCache.set(clean, out);
  return out;
}

function shuffleWithSeed<T>(items: readonly T[], seedKey: string): T[] {
  const arr = [...items];
  const rand = createPrng(hashString(seedKey));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function scrambleTokensDeterministically(tokens: readonly string[], seedKey: string): string[] {
  if (tokens.length <= 1) return [...tokens];
  const original = tokens.join('\u0000');
  let scrambled = shuffleWithSeed(tokens, seedKey);
  if (scrambled.join('\u0000') === original) {
    // Rotate by 1 to guarantee scrambled order differs from answer order
    scrambled = [...tokens.slice(1), tokens[0]];
  }
  return scrambled;
}

function buildTfQuestion(
  tuple: CompactTfTuple,
  id: string,
  number: number,
  section: MockSection,
  partNumber: number,
  partTitle: string,
  partInstructions: string,
  withPinyin: boolean
): MockQuestion {
  const [stem, claim, answer, englishMeaning, explanation, targetWord] = tuple;
  const isListening = section === 'listening';
  return {
    id,
    number,
    section,
    partNumber,
    partTitle,
    partInstructions,
    kind: 'true-false',
    audioScript: isListening ? stem : undefined,
    audioPinyin: isListening && withPinyin ? toExamPinyin(stem) : undefined,
    prompt: isListening ? claim : stem,
    promptPinyin: withPinyin ? toExamPinyin(isListening ? claim : stem) : undefined,
    subQuestion: isListening ? undefined : `判断：${claim}`,
    subQuestionPinyin: !isListening && withPinyin ? toExamPinyin(claim) : undefined,
    options: [
      { key: 'T', text: '对 (True)', pinyin: 'duì' },
      { key: 'F', text: '错 (False)', pinyin: 'cuò' },
    ],
    correctAnswer: answer,
    englishMeaning,
    explanation,
    targetWords: targetWord ? [targetWord] : [],
  };
}

function buildMcQuestion(
  tuple: CompactMcTuple,
  id: string,
  number: number,
  section: MockSection,
  partNumber: number,
  partTitle: string,
  partInstructions: string,
  withPinyin: boolean
): MockQuestion {
  const [stem, questionLine, rawOptions, answerIdx, englishMeaning, explanation, targetWord] = tuple;
  const isListening = section === 'listening';
  const indexed = rawOptions.map((text, idx) => ({ text, isCorrect: idx === answerIdx }));
  const shuffled = shuffleWithSeed(indexed, `${id}:opts`);
  let correctKey: string = 'A';

  const options = shuffled.map((item, idx) => {
    const key = OPTION_KEYS[idx] ?? String.fromCharCode(65 + idx);
    if (item.isCorrect) correctKey = key;
    return {
      key,
      text: item.text,
      pinyin: withPinyin ? toExamPinyin(item.text) : undefined,
    };
  });

  return {
    id,
    number,
    section,
    partNumber,
    partTitle,
    partInstructions,
    kind: 'single-choice',
    audioScript: isListening ? stem : undefined,
    audioPinyin: isListening && withPinyin ? toExamPinyin(stem) : undefined,
    prompt: isListening ? questionLine : stem,
    promptPinyin: withPinyin ? toExamPinyin(isListening ? questionLine : stem) : undefined,
    subQuestion: isListening ? undefined : questionLine,
    subQuestionPinyin: !isListening && withPinyin ? toExamPinyin(questionLine) : undefined,
    options,
    correctAnswer: correctKey,
    englishMeaning,
    explanation,
    targetWords: targetWord ? [targetWord] : [],
  };
}

function buildOrderQuestion(
  tuple: CompactOrderTuple,
  id: string,
  number: number,
  partNumber: number,
  partTitle: string,
  partInstructions: string
): MockQuestion {
  const [tokensInOrder, englishMeaning, explanation, targetWord, alternateOrder] = tuple;
  const correctSentence = tokensInOrder.join('');
  return {
    id,
    number,
    section: 'writing',
    partNumber,
    partTitle,
    partInstructions,
    kind: 'sentence-order',
    prompt: '请将下列词语连成一个正确的句子：',
    orderTokens: scrambleTokensDeterministically(tokensInOrder, `${id}:order`),
    correctAnswer: correctSentence,
    alternateAnswers: alternateOrder ? [alternateOrder] : undefined,
    englishMeaning,
    explanation,
    targetWords: targetWord ? [targetWord] : [],
  };
}

function buildWriteQuestion(
  tuple: CompactWriteTuple,
  id: string,
  number: number,
  partNumber: number,
  partTitle: string,
  partInstructions: string
): MockQuestion {
  const [sentenceWithBlank, targetPinyinCue, correctHanzi, englishMeaning, explanation, targetWord] =
    tuple;
  return {
    id,
    number,
    section: 'writing',
    partNumber,
    partTitle,
    partInstructions,
    kind: 'hanzi-write',
    prompt: sentenceWithBlank,
    targetPinyinCue,
    correctAnswer: correctHanzi,
    englishMeaning,
    explanation,
    targetWords: targetWord ? [targetWord] : [],
  };
}

const SPEAKING_PART_META: Record<1 | 2 | 3, { label: string; instruction: string }> = {
  1: {
    label: 'HSKK Elementary · Part 1 (听后重复)',
    instruction: 'Listen to the Mandarin sentence and repeat it aloud with natural tones and rhythm.',
  },
  2: {
    label: 'HSKK Elementary · Part 2 (听后回答)',
    instruction: 'Listen to the question and respond concisely in 1–2 complete Mandarin sentences.',
  },
  3: {
    label: 'HSKK Elementary · Part 3 (回答问题)',
    instruction: 'Respond to the topic prompt in 3–5 connected Mandarin sentences using HSK 3 vocabulary.',
  },
};

const testCache = new Map<string, Hsk30MockTest>();

export function getMockTestId(level: Hsk30Level, testNumber: number): string {
  return `hsk30-l${level}-t${String(testNumber).padStart(2, '0')}`;
}

export function getMockTestSummaries(level: Hsk30Level): MockTestMetaSummary[] {
  const spec = HSK30_EXAM_SPECS[level];
  if (level === 1) {
    return HSK1_TEST_THEMES.map((meta, idx) => ({
      id: getMockTestId(1, idx + 1),
      level: 1,
      testNumber: idx + 1,
      title: meta.title,
      chineseTitle: meta.chineseTitle,
      themeFocus: meta.themeFocus,
      spec,
    }));
  }
  if (level === 2) {
    return HSK2_TEST_THEMES.map((meta, idx) => ({
      id: getMockTestId(2, idx + 1),
      level: 2,
      testNumber: idx + 1,
      title: meta.title,
      chineseTitle: meta.chineseTitle,
      themeFocus: meta.themeFocus,
      spec,
    }));
  }
  return HSK3_TEST_THEMES.map((meta, idx) => ({
    id: getMockTestId(3, idx + 1),
    level: 3,
    testNumber: idx + 1,
    title: meta.title,
    chineseTitle: `模拟卷${idx + 1} · ${meta.chineseTitle}`,
    themeFocus: meta.themeFocus,
    spec,
  }));
}

function sliceBank<T>(bank: readonly T[], testIndex: number, perTest: number): T[] {
  const start = testIndex * perTest;
  return bank.slice(start, start + perTest);
}

export function getHsk30MockTest(level: Hsk30Level, testNumber: number): Hsk30MockTest {
  const id = getMockTestId(level, testNumber);
  const cached = testCache.get(id);
  if (cached) return cached;

  const spec = HSK30_EXAM_SPECS[level];
  const idx = testNumber - 1;
  const summaries = getMockTestSummaries(level);
  const meta = summaries[idx];
  if (!meta) {
    throw new Error(`Invalid HSK 3.0 mock test: level=${level}, testNumber=${testNumber}`);
  }

  const questions: MockQuestion[] = [];
  let qNum = 1;

  if (level === 1) {
    const withPinyin = true;
    for (const t of sliceBank(HSK1_L1_TF, idx, 5)) {
      questions.push(
        buildTfQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          1,
          'Listening Part 1 · 听句子判断对错',
          'Listen to the statement and judge whether the displayed claim is True (对) or False (错).',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_L2_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          2,
          'Listening Part 2 · 听句子选答案',
          'Listen to the sentence and select the option that best answers the question.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_L3_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          3,
          'Listening Part 3 · 听简短对话',
          'Listen to the two-turn dialogue and choose the best answer.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_L4_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          4,
          'Listening Part 4 · 听对话理解细节',
          'Listen closely for time, place, or intention and choose the matching answer.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_R1_TF, idx, 5)) {
      questions.push(
        buildTfQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          1,
          'Reading Part 1 · 读句子判断对错',
          'Read the Chinese sentence with Pinyin and decide if the statement is True (对) or False (错).',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_R2_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          2,
          'Reading Part 2 · 读句子选场景/含义',
          'Read the sentence carefully and select the matching meaning or situation.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_R3_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          3,
          'Reading Part 3 · 问答配对',
          'Choose the most natural reply to complete the everyday Mandarin exchange.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK1_R4_MC, idx, 5)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          4,
          'Reading Part 4 · 选词填空',
          'Choose the official HSK 1 word that correctly completes the blank.',
          withPinyin
        )
      );
    }
  } else if (level === 2) {
    // Generate Pinyin metadata so Practice/Review mode can display it while Timed Exam hides it
    const withPinyin = true;
    for (const t of sliceBank(HSK2_L1_TF, idx, 8)) {
      questions.push(
        buildTfQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          1,
          'Listening Part 1 · 听句子判断对错',
          'Listen to the sentence and decide whether the claim is True (对) or False (错).',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_L2_MC, idx, 8)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          2,
          'Listening Part 2 · 听短对话选答案',
          'Listen to the short dialogue and select the best answer.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_L3_MC, idx, 9)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          3,
          'Listening Part 3 · 听长对话理解',
          'Listen to the multi-turn dialogue and answer the comprehension question.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_R1_TF, idx, 7)) {
      questions.push(
        buildTfQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          1,
          'Reading Part 1 · 读句子判断对错',
          'Read the sentence and judge if the statement matches the meaning.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_R2_MC, idx, 8)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          2,
          'Reading Part 2 · 对话情景配对',
          'Choose the most appropriate reply for the everyday conversation.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_R3_MC, idx, 8)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          3,
          'Reading Part 3 · 选词填空',
          'Select the HSK 2 vocabulary item or grammar marker that completes the sentence.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_R4_PASSAGES, idx, 2)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          4,
          'Reading Part 4 · 短文阅读理解',
          'Read the short passage carefully and answer the comprehension question.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK2_W1_ORDER, idx, 5)) {
      questions.push(
        buildOrderQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          1,
          'Writing Part 1 · 连词成句',
          'Arrange the given words in grammatical Mandarin order (tap tiles or type the sentence).'
        )
      );
    }
    for (const t of sliceBank(HSK2_W2_WRITE, idx, 5)) {
      questions.push(
        buildWriteQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          2,
          'Writing Part 2 · 看拼音写汉字',
          'Type the exact required HSK 3.0 Level 2 Chinese character for the Pinyin cue.'
        )
      );
    }
  } else {
    // HSK 3 (20 full tests × 70 questions + 3 HSKK Elementary speaking prompts each)
    const withPinyin = true;
    for (const t of sliceBank(HSK3_L1_TF, idx, 10)) {
      questions.push(
        buildTfQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          1,
          'Listening Part 1 · 听句子判断对错',
          'Listen to the statement and determine whether the displayed claim is True (对) or False (错).',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_L2_MC, idx, 10)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          2,
          'Listening Part 2 · 听短对话选答案',
          'Listen to the short two-turn conversation and choose the best answer.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_L3_MC, idx, 10)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'listening',
          3,
          'Listening Part 3 · 听长对话理解',
          'Listen to the extended four-turn dialogue and answer the comprehension question.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_R1_MC, idx, 10)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          1,
          'Reading Part 1 · 对话情景配对',
          'Choose the most coherent and natural response to the given statement or question.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_R2_MC, idx, 10)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          2,
          'Reading Part 2 · 选词填空',
          'Select the enforced HSK 3.0 Level 1–3 word or structure that fits the blank.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_R3_MC, idx, 10)) {
      questions.push(
        buildMcQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          'reading',
          3,
          'Reading Part 3 · 短文阅读理解',
          'Read the passage carefully and choose the answer supported by the text.',
          withPinyin
        )
      );
    }
    for (const t of sliceBank(HSK3_W1_ORDER, idx, 5)) {
      questions.push(
        buildOrderQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          1,
          'Writing Part 1 · 连词成句',
          'Assemble the given chunks into a grammatically accurate HSK 3 sentence.'
        )
      );
    }
    for (const t of sliceBank(HSK3_W2_WRITE, idx, 5)) {
      questions.push(
        buildWriteQuestion(
          t,
          `${id}-q${qNum}`,
          qNum++,
          2,
          'Writing Part 2 · 看拼音写汉字',
          'Write the exact enforced HSK 3.0 Level 3 character matching the Pinyin cue in context.'
        )
      );
    }
  }

  let speakingPrompts: SpeakingPrompt[] | undefined;
  if (level === 3) {
    const rawSpeaking = sliceBank(HSK3_SPEAKING_BANK, idx, 3);
    speakingPrompts = rawSpeaking.map((sp) => {
      const partMeta = SPEAKING_PART_META[sp.part];
      return {
        part: sp.part,
        partLabel: partMeta.label,
        instruction: partMeta.instruction,
        audioPrompt: sp.audioPrompt,
        pinyin: toExamPinyin(sp.audioPrompt),
        modelAnswer: sp.modelAnswer,
        modelAnswerPinyin: toExamPinyin(sp.modelAnswer),
        english: sp.english,
      };
    });
  }

  const assembled: Hsk30MockTest = {
    id,
    level,
    testNumber,
    title: meta.title,
    chineseTitle: meta.chineseTitle,
    themeFocus: meta.themeFocus,
    spec,
    questions,
    speakingPrompts,
  };

  testCache.set(id, assembled);
  return assembled;
}

export function getAllHsk30MockTests(level: Hsk30Level): Hsk30MockTest[] {
  const count = HSK30_EXAM_SPECS[level].testCount;
  const list: Hsk30MockTest[] = [];
  for (let i = 1; i <= count; i++) {
    list.push(getHsk30MockTest(level, i));
  }
  return list;
}

export function normalizeChineseAnswer(raw: string): string {
  return raw
    .trim()
    .replace(/[\s，。！？；：、,.!?;:（）()【】\[\]“”"'‘’\-—·]/g, '');
}

export function isQuestionAnswerCorrect(question: MockQuestion, rawUserAnswer: string): boolean {
  const user = (rawUserAnswer ?? '').trim();
  if (!user) return false;

  if (question.kind === 'true-false' || question.kind === 'single-choice') {
    return user.toUpperCase() === question.correctAnswer.trim().toUpperCase();
  }

  const normalizedUser = normalizeChineseAnswer(user);
  if (!normalizedUser) return false;

  const accepted = [question.correctAnswer, ...(question.alternateAnswers ?? [])].map(
    normalizeChineseAnswer
  );
  return accepted.includes(normalizedUser);
}

const SECTION_LABELS: Record<MockSection, string> = {
  listening: 'Listening · 听力',
  reading: 'Reading · 阅读',
  writing: 'Writing · 书写',
};

export function gradeHsk30MockTest(
  test: Hsk30MockTest,
  answers: MockTestAnswers
): MockTestGradeResult {
  const items: GradedQuestionResult[] = test.questions.map((question) => {
    const userAnswer = answers[question.id] ?? '';
    return {
      question,
      userAnswer,
      isCorrect: isQuestionAnswerCorrect(question, userAnswer),
    };
  });

  const activeSections: MockSection[] =
    test.spec.writingCount > 0 ? ['listening', 'reading', 'writing'] : ['listening', 'reading'];

  const sections: SectionScoreSummary[] = activeSections.map((section) => {
    const secItems = items.filter((item) => item.question.section === section);
    const correct = secItems.filter((item) => item.isCorrect).length;
    const total = secItems.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    return {
      section,
      label: SECTION_LABELS[section],
      correct,
      total,
      score,
      maxScore: 100,
    };
  });

  const partMap = new Map<string, PartAccuracySummary>();
  for (const item of items) {
    const key = `${item.question.section}-${item.question.partNumber}`;
    let entry = partMap.get(key);
    if (!entry) {
      entry = {
        section: item.question.section,
        partNumber: item.question.partNumber,
        partTitle: item.question.partTitle,
        correct: 0,
        total: 0,
      };
      partMap.set(key, entry);
    }
    entry.total += 1;
    if (item.isCorrect) entry.correct += 1;
  }

  const totalScore = sections.reduce((sum, s) => sum + s.score, 0);
  const correctCount = items.filter((i) => i.isCorrect).length;
  const totalQuestions = items.length;
  const accuracyPct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    testId: test.id,
    level: test.level,
    testNumber: test.testNumber,
    totalScore,
    maxScore: test.spec.maxScore,
    passScore: test.spec.passScore,
    passed: totalScore >= test.spec.passScore,
    correctCount,
    totalQuestions,
    accuracyPct,
    sections,
    parts: Array.from(partMap.values()),
    items,
  };
}

// ============================================================
// LOCAL STORAGE PERSISTENCE (RESULTS & IN-PROGRESS DRAFTS)
// ============================================================
const STORAGE_RESULTS_KEY = 'zixing_hsk30_mock_results_v1';
const STORAGE_DRAFT_PREFIX = 'zixing_hsk30_mock_draft_v1:';

export function loadSavedMockResults(): Record<string, SavedMockResult> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_RESULTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveMockResult(grade: MockTestGradeResult): Record<string, SavedMockResult> {
  const current = loadSavedMockResults();
  const prev = current[grade.testId];
  const updated: SavedMockResult = {
    testId: grade.testId,
    level: grade.level,
    testNumber: grade.testNumber,
    bestScore: prev ? Math.max(prev.bestScore, grade.totalScore) : grade.totalScore,
    lastScore: grade.totalScore,
    maxScore: grade.maxScore,
    passed: prev ? prev.passed || grade.passed : grade.passed,
    attempts: (prev?.attempts ?? 0) + 1,
    updatedAt: new Date().toISOString(),
  };
  const next = { ...current, [grade.testId]: updated };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function loadMockDraft(testId: string): MockTestAnswers {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(`${STORAGE_DRAFT_PREFIX}${testId}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveMockDraft(testId: string, answers: MockTestAnswers): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_DRAFT_PREFIX}${testId}`, JSON.stringify(answers));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearMockDraft(testId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${STORAGE_DRAFT_PREFIX}${testId}`);
  } catch {
    // Ignore storage errors
  }
}
