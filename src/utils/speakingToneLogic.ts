import { pinyin } from 'pinyin-pro';
import type { ToneNumber } from '../data/speakingToneData';

export type SpeechCharStatus = 'exact' | 'tone-mismatch' | 'missed';

export interface SpeechDiffToken {
  targetChar: string;
  targetPinyin: string;
  targetTone: ToneNumber;
  spokenChar: string | null;
  spokenPinyin: string | null;
  spokenTone: ToneNumber | null;
  status: SpeechCharStatus;
}

export interface SpeechEvaluationResult {
  targetClean: string;
  spokenClean: string;
  charAccuracyPct: number;
  syllableAccuracyPct: number;
  toneAccuracyPct: number;
  overallScore: number;
  exactCount: number;
  toneMismatchCount: number;
  missedCount: number;
  tokens: SpeechDiffToken[];
  coachingTip: string;
}

const CJK_CHAR_RE = /[\u4e00-\u9fff]/g;

export function extractHanziSequence(text: string): string[] {
  return text.match(CJK_CHAR_RE) ?? [];
}

function parseToneNumber(numPinyin: string): ToneNumber {
  const match = numPinyin.match(/([1-4])$/);
  if (!match) return 0;
  return Number(match[1]) as ToneNumber;
}

function stripToneDigits(numPinyin: string): string {
  return numPinyin.toLowerCase().replace(/[0-5]/g, '').replace(/ü/g, 'v');
}

function getCharPinyinMeta(chars: string[]): { display: string; base: string; tone: ToneNumber }[] {
  if (chars.length === 0) return [];
  const joined = chars.join('');
  const displayArr = pinyin(joined, { toneType: 'symbol', type: 'array' });
  const numArr = pinyin(joined, { toneType: 'num', type: 'array' });

  return chars.map((ch, idx) => {
    const disp = displayArr[idx] ?? ch;
    const num = numArr[idx] ?? '';
    return {
      display: disp,
      base: stripToneDigits(num),
      tone: parseToneNumber(num),
    };
  });
}

/**
 * Evaluates a spoken Mandarin transcript (from Web Speech API or manual check) against a
 * target Chinese sentence. Uses LCS alignment on syllable bases so homophones with identical
 * tones count cleanly, while same-syllable / wrong-tone slips are flagged as tone drift.
 */
export function evaluateMandarinSpeech(
  targetText: string,
  spokenText: string
): SpeechEvaluationResult {
  const targetChars = extractHanziSequence(targetText);
  const spokenChars = extractHanziSequence(spokenText);

  const targetMeta = getCharPinyinMeta(targetChars);
  const spokenMeta = getCharPinyinMeta(spokenChars);

  const m = targetChars.length;
  const n = spokenChars.length;

  // Dynamic programming alignment scoring: exact char = 3, exact syllable+tone = 2, same base syllable = 1
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));

  const pairScore = (i: number, j: number): number => {
    if (targetChars[i] === spokenChars[j]) return 3;
    if (targetMeta[i].base === spokenMeta[j].base && targetMeta[i].tone === spokenMeta[j].tone) {
      return 2;
    }
    if (targetMeta[i].base && targetMeta[i].base === spokenMeta[j].base) {
      return 1;
    }
    return 0;
  };

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const s = pairScore(i - 1, j - 1);
      dp[i][j] = Math.max(
        dp[i - 1][j],
        dp[i][j - 1],
        s > 0 ? dp[i - 1][j - 1] + s : -1
      );
    }
  }

  // Backtrack matched indices
  const matchedSpokenForTarget = new Map<number, number>();
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    const s = pairScore(i - 1, j - 1);
    if (s > 0 && dp[i][j] === dp[i - 1][j - 1] + s) {
      matchedSpokenForTarget.set(i - 1, j - 1);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  let exactCount = 0;
  let toneMismatchCount = 0;
  let missedCount = 0;
  let exactHanziCount = 0;

  const tokens: SpeechDiffToken[] = targetChars.map((ch, idx) => {
    const tMeta = targetMeta[idx];
    const spIdx = matchedSpokenForTarget.get(idx);

    if (spIdx === undefined) {
      missedCount += 1;
      return {
        targetChar: ch,
        targetPinyin: tMeta.display,
        targetTone: tMeta.tone,
        spokenChar: null,
        spokenPinyin: null,
        spokenTone: null,
        status: 'missed',
      };
    }

    const spChar = spokenChars[spIdx];
    const sMeta = spokenMeta[spIdx];
    if (spChar === ch) exactHanziCount += 1;

    if (spChar === ch || (sMeta.base === tMeta.base && sMeta.tone === tMeta.tone)) {
      exactCount += 1;
      return {
        targetChar: ch,
        targetPinyin: tMeta.display,
        targetTone: tMeta.tone,
        spokenChar: spChar,
        spokenPinyin: sMeta.display,
        spokenTone: sMeta.tone,
        status: 'exact',
      };
    }

    toneMismatchCount += 1;
    return {
      targetChar: ch,
      targetPinyin: tMeta.display,
      targetTone: tMeta.tone,
      spokenChar: spChar,
      spokenPinyin: sMeta.display,
      spokenTone: sMeta.tone,
      status: 'tone-mismatch',
    };
  });

  const denom = Math.max(1, m);
  const charAccuracyPct = Math.round((exactHanziCount / denom) * 100);
  const syllableAccuracyPct = Math.round(((exactCount + toneMismatchCount) / denom) * 100);
  const toneAccuracyPct = Math.round((exactCount / denom) * 100);
  const overallScore = Math.round(toneAccuracyPct * 0.75 + syllableAccuracyPct * 0.25);

  let coachingTip = 'Speak steadily at a natural pace and hold each tone contour clearly.';
  if (spokenChars.length === 0) {
    coachingTip = 'No Mandarin speech detected yet. Press Start Speaking and read the sentence clearly.';
  } else if (overallScore >= 92) {
    coachingTip = 'Excellent clarity and tone accuracy! Try shadowing again at full native speed.';
  } else if (toneMismatchCount >= 2) {
    coachingTip = `Your syllables are recognizable, but ${toneMismatchCount} syllables drifted in tone (marked in amber). Replay the Slow 0.7x audio and exaggerate the tone contours.`;
  } else if (missedCount > Math.ceil(m * 0.35)) {
    coachingTip = 'Several syllables were missed. Listen once at 0.7x speed, break the sentence into two short phrases, and try again.';
  } else {
    coachingTip = 'Good fluency! Focus on the highlighted syllables below to sharpen tone precision.';
  }

  return {
    targetClean: targetChars.join(''),
    spokenClean: spokenChars.join(''),
    charAccuracyPct,
    syllableAccuracyPct,
    toneAccuracyPct,
    overallScore,
    exactCount,
    toneMismatchCount,
    missedCount,
    tokens,
    coachingTip,
  };
}

/**
 * Returns 5-level Chao pitch contour SVG polyline points (inside a 48x32 viewBox)
 * for visualizing Mandarin tones 1 (55), 2 (35), 3 (214), 4 (51), and neutral (0).
 */
export function getToneContourPath(tone: ToneNumber): {
  path: string;
  label: string;
  chao: string;
  isDot?: boolean;
} {
  switch (tone) {
    case 1:
      return { path: 'M 6 7 L 42 7', label: '1st · High Level', chao: '55' };
    case 2:
      return { path: 'M 6 20 Q 24 14 42 6', label: '2nd · Rising', chao: '35' };
    case 3:
      return { path: 'M 6 20 Q 20 29 42 13', label: '3rd · Dipping', chao: '214' };
    case 4:
      return { path: 'M 6 6 Q 24 16 42 27', label: '4th · Falling', chao: '51' };
    case 0:
    default:
      return { path: 'M 21 17 L 27 17', label: 'Neutral · Light', chao: '·', isDot: true };
  }
}
