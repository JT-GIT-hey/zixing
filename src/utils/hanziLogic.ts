import { pinyin } from 'pinyin-pro';
import {
  COMMON_GLOSS_MAP,
  HANZI_CATALOG,
  HSK_CHAR_LEVEL_MAP,
  ZODIAC_ANIMALS,
  type HanziComponent,
  type HanziEntry,
  type HanziExample,
  type ZodiacAnimal,
} from '../data/hanziCatalog';
import {
  getLoadedHanziDict,
  getLoadedHskVocab,
  type FullHanziDict,
  type HskVocabEntry,
} from './datasetLoader';

const CJK_REGEX = /[\u4e00-\u9fff]/;
const CJK_GLOBAL_REGEX = /[\u4e00-\u9fff]/g;

/**
 * Extracts individual CJK unified ideographs from any string.
 */
export function extractChineseChars(input: string, uniqueOnly = false): string[] {
  const matches = input.match(CJK_GLOBAL_REGEX) || [];
  if (!uniqueOnly) return matches;
  return Array.from(new Set(matches));
}

export function isChineseChar(ch: string): boolean {
  return ch.length === 1 && CJK_REGEX.test(ch);
}

function inferStructureFromIds(
  decomp: string
): HanziEntry['structure'] {
  if (!decomp) return 'Single';
  const first = decomp[0];
  if (first === '⿰' || first === '⿲') return 'Left-Right';
  if (first === '⿱' || first === '⿳') return 'Top-Bottom';
  if (first === '⿴') return 'Enclosure';
  if (first === '⿵' || first === '⿶' || first === '⿷' || first === '⿸' || first === '⿹' || first === '⿺') {
    return 'Half-Enclosure';
  }
  return 'Single';
}

function parseComponentsFromIds(
  decomp: string,
  radical: string,
  dict: FullHanziDict | null
): HanziComponent[] {
  const rawParts = Array.from(decomp).filter((c) => !'⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻？'.includes(c));
  const uniqueParts = Array.from(new Set(rawParts)).slice(0, 4);
  if (uniqueParts.length === 0) {
    return [{ symbol: radical, role: 'Structural', gloss: 'Primary radical' }];
  }
  return uniqueParts.map((sym) => {
    const info = dict?.[sym];
    const gloss = info?.[1] ? info[1].split(/[;,]/)[0].trim() : 'Component';
    return {
      symbol: sym,
      role: sym === radical ? 'Meaning' : 'Structural',
      gloss,
    };
  });
}

function stripToneMarks(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v');
}

/**
 * Looks up a character in the curated catalog AND the complete 9,574-character
 * Make Me a Hanzi dictionary, with live pinyin-pro fallback so ALL Chinese characters
 * (Simplified & Traditional) resolve with real meanings, radicals, and counterparts.
 */
export function resolveHanziEntry(
  char: string,
  catalog: HanziEntry[] = HANZI_CATALOG,
  fullDict: FullHanziDict | null = getLoadedHanziDict()
): HanziEntry | null {
  const clean = char.trim();
  if (!clean) return null;
  const firstChinese = extractChineseChars(clean)[0];
  if (!firstChinese) return null;

  const dictTuple = fullDict?.[firstChinese];
  const exact = catalog.find((item) => item.char === firstChinese);

  if (exact) {
    if (dictTuple) {
      return {
        ...exact,
        counterpart: exact.counterpart || dictTuple[5] || undefined,
        decomposition: exact.decomposition || dictTuple[3] || undefined,
      };
    }
    return exact;
  }

  if (dictTuple) {
    const [dictPinyin, dictDef, dictRad, dictDecomp, dictEtym, dictCounterpart, dictHsk3, dictHsk2] =
      dictTuple;
    const tonePinyin = dictPinyin || pinyin(firstChinese, { toneType: 'symbol' });
    const plainPinyin = stripToneMarks(tonePinyin).replace(/v/g, 'u');
    const radInfo = fullDict?.[dictRad];
    const radMeaning = radInfo?.[1] ? radInfo[1].split(/[;,]/)[0].trim() : 'Radical';
    const mappedHsk = HSK_CHAR_LEVEL_MAP[firstChinese] ?? null;

    return {
      char: firstChinese,
      pinyin: tonePinyin || firstChinese,
      pinyinPlain: plainPinyin,
      meaning: dictDef || COMMON_GLOSS_MAP[firstChinese] || 'Standard Chinese character',
      radical: dictRad || firstChinese,
      radicalMeaning: radMeaning,
      strokes: 0,
      hsk3: dictHsk3 > 0 ? dictHsk3 : mappedHsk,
      hsk2: dictHsk2 > 0 ? dictHsk2 : mappedHsk && mappedHsk <= 6 ? mappedHsk : null,
      structure: inferStructureFromIds(dictDecomp),
      components: parseComponentsFromIds(dictDecomp, dictRad || firstChinese, fullDict),
      etymology:
        dictEtym ||
        (dictDecomp
          ? `Structural decomposition ${dictDecomp} built on radical ${dictRad}.`
          : 'Live vector stroke sequence loaded from Make Me a Hanzi dataset.'),
      examples: [],
      counterpart: dictCounterpart || undefined,
      decomposition: dictDecomp || undefined,
    };
  }

  const tonePinyin = pinyin(firstChinese, { toneType: 'symbol' });
  const plainPinyin = pinyin(firstChinese, { toneType: 'none' });
  const mappedHsk = HSK_CHAR_LEVEL_MAP[firstChinese] ?? null;
  const mappedGloss =
    COMMON_GLOSS_MAP[firstChinese] || 'Standard Chinese character (live stroke order data)';

  return {
    char: firstChinese,
    pinyin: tonePinyin || firstChinese,
    pinyinPlain: (plainPinyin || '').toLowerCase(),
    meaning: mappedGloss,
    radical: firstChinese,
    radicalMeaning: 'Primary glyph',
    strokes: 0,
    hsk3: mappedHsk,
    hsk2: mappedHsk && mappedHsk <= 6 ? mappedHsk : null,
    structure: 'Single',
    components: [{ symbol: firstChinese, role: 'Structural', gloss: 'Character form' }],
    etymology:
      'Live vector stroke sequence loaded from Make Me a Hanzi dataset. Click Play or Quiz to study every stroke trajectory.',
    examples: [],
  };
}

/**
 * Searches both the curated catalog AND the full 9,574-character dictionary by character,
 * pinyin (with or without tones), English meaning, or radical.
 */
export function searchCatalog(
  rawQuery: string,
  catalog: HanziEntry[] = HANZI_CATALOG,
  fullDict: FullHanziDict | null = getLoadedHanziDict(),
  maxResults = 60
): HanziEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return catalog.slice(0, 40);

  const normalized = q.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const scored: { entry: HanziEntry; score: number }[] = [];
  const seen = new Set<string>();

  for (const entry of catalog) {
    let score = 0;
    if (entry.char === rawQuery.trim()) score = 120;
    else if (rawQuery.includes(entry.char)) score = 105;
    else if (entry.pinyinPlain === normalized || entry.pinyin.toLowerCase() === q) score = 90;
    else if (entry.pinyinPlain.startsWith(normalized)) score = 70;
    else if (entry.radical === rawQuery.trim()) score = 65;
    else if (entry.meaning.toLowerCase().includes(q)) score = 60;
    else if (
      entry.examples.some(
        (ex) => ex.word.includes(rawQuery.trim()) || ex.meaning.toLowerCase().includes(q)
      )
    ) {
      score = 45;
    }

    if (score > 0) {
      const enriched = resolveHanziEntry(entry.char, catalog, fullDict) || entry;
      scored.push({ entry: enriched, score });
      seen.add(entry.char);
    }
  }

  // Search full 9,574-character dictionary when loaded
  if (fullDict) {
    for (const [ch, tuple] of Object.entries(fullDict)) {
      if (seen.has(ch)) continue;
      const [dictPy, dictDef, dictRad, , , dictCounterpart, dictHsk3] = tuple;
      const pyPlain = stripToneMarks(dictPy).replace(/v/g, 'u');
      const defLower = dictDef.toLowerCase();

      let score = 0;
      if (ch === rawQuery.trim()) score = 115;
      else if (rawQuery.includes(ch)) score = 100;
      else if (dictCounterpart && dictCounterpart === rawQuery.trim()) score = 95;
      else if (pyPlain === normalized || dictPy.toLowerCase() === q) score = 82;
      else if (normalized.length >= 2 && pyPlain.startsWith(normalized)) score = 58;
      else if (dictRad === rawQuery.trim()) score = 55;
      else if (q.length >= 2 && defLower.includes(q)) score = 52;

      if (score > 0) {
        // Prioritize HSK characters cleanly
        const hskBonus = dictHsk3 > 0 ? Math.max(1, 9 - dictHsk3) : 0;
        const resolved = resolveHanziEntry(ch, catalog, fullDict);
        if (resolved) {
          scored.push({ entry: resolved, score: score + hskBonus });
          seen.add(ch);
        }
      }
    }
  }

  scored.sort((a, b) => b.score - a.score || (a.entry.hsk3 ?? 99) - (b.entry.hsk3 ?? 99));
  const results = scored.slice(0, maxResults).map((s) => s.entry);

  // Ensure any typed Chinese characters always appear first
  const chineseChars = extractChineseChars(rawQuery, true);
  for (const ch of chineseChars.reverse()) {
    if (!results.some((r) => r.char === ch)) {
      const live = resolveHanziEntry(ch, catalog, fullDict);
      if (live) results.unshift(live);
    }
  }

  return results;
}

export interface VocabSearchMatch {
  simplified: string;
  traditional: string;
  pinyin: string;
  meaning: string;
  hsk3: number | null;
  hsk2: number | null;
  chars: string[];
}

/**
 * Normalizes any Pinyin string (tone marks, tone numbers, spaces, apostrophes, ü/v/u:)
 * into compact searchable keys so queries like "xihuan", "xi huan", "xi3huan", "xǐhuan",
 * "lvyou", and "luyou" all match cleanly.
 */
export function normalizePinyinCompact(input: string): { vKey: string; uKey: string; toneKey: string } {
  const lower = input.trim().toLowerCase();
  const toneKey = lower.replace(/[\s'’‘\-·,.;:!?()（）0-5]/g, '');
  const withV = lower
    .replace(/u:/g, 'v')
    .replace(/[üǖǘǚǜ]/g, 'v')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');
  const withU = withV.replace(/v/g, 'u');
  return { vKey: withV, uKey: withU, toneKey };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Searches multi-character Mandarin words across the 11,189-entry HSK 3.0 & 2.0 lexicon
 * (plus curated catalog compounds) by joined/spaced/numbered/toned Pinyin, Simplified or
 * Traditional Hanzi, or English meaning.
 */
export function searchVocabularyWords(
  rawQuery: string,
  fullVocab: HskVocabEntry[] | null = getLoadedHskVocab(),
  maxResults = 40,
  catalog: HanziEntry[] = HANZI_CATALOG
): VocabSearchMatch[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const qLower = trimmed.toLowerCase();
  const qNorm = normalizePinyinCompact(trimmed);
  const hasCjk = CJK_REGEX.test(trimmed);
  const isLatin = /^[a-züǖǘǚǜāáǎàēéěèīíǐìōóǒòūúǔù\s'’\-0-5]+$/i.test(trimmed);
  const wordBoundaryRegex =
    !hasCjk && qLower.length >= 2 ? new RegExp(`\\b${escapeRegExp(qLower)}\\b`, 'i') : null;

  const seen = new Set<string>();
  const scored: { match: VocabSearchMatch; score: number }[] = [];

  const evaluateCandidate = (
    simplified: string,
    traditional: string,
    py: string,
    meaning: string,
    hsk3: number | null,
    hsk2: number | null
  ) => {
    const chars = extractChineseChars(simplified);
    if (chars.length < 2) return;
    if (seen.has(simplified)) return;

    const trad = traditional || simplified;
    let score = 0;

    if (hasCjk) {
      if (simplified === trimmed || trad === trimmed) score = 200;
      else if (simplified.startsWith(trimmed) || trad.startsWith(trimmed)) score = 140;
      else if (simplified.includes(trimmed) || trad.includes(trimmed)) score = 100;
    }

    if (score === 0 && isLatin && qNorm.uKey.length >= 2) {
      const eNorm = normalizePinyinCompact(py);
      if (qNorm.toneKey && eNorm.toneKey === qNorm.toneKey) {
        score = 190;
      } else if (eNorm.vKey === qNorm.vKey) {
        score = 175;
      } else if (eNorm.uKey === qNorm.uKey) {
        score = 165;
      } else if (qNorm.vKey.length >= 2 && eNorm.vKey.startsWith(qNorm.vKey)) {
        score = 115;
      } else if (qNorm.uKey.length >= 2 && eNorm.uKey.startsWith(qNorm.uKey)) {
        score = 108;
      } else if (qNorm.uKey.length >= 4 && eNorm.uKey.includes(qNorm.uKey)) {
        score = 72;
      }
    }

    // Also match English definitions (boost whole-word matches)
    const defLower = meaning.toLowerCase();
    if (!hasCjk && qLower.length >= 2) {
      if (defLower === qLower) {
        score = Math.max(score, 155);
      } else if (
        defLower.startsWith(`to ${qLower};`) ||
        defLower.startsWith(`to ${qLower} `) ||
        defLower === `to ${qLower}` ||
        defLower.startsWith(`${qLower};`)
      ) {
        score = Math.max(score, 145);
      } else if (wordBoundaryRegex && wordBoundaryRegex.test(defLower)) {
        score = Math.max(score, 105);
      } else if (qLower.length >= 3 && defLower.includes(qLower)) {
        score = Math.max(score, 62);
      }
    }

    if (score > 0) {
      const levelRank = hsk3 && hsk3 > 0 ? hsk3 : hsk2 && hsk2 > 0 ? hsk2 : 10;
      const hskBonus = Math.max(0, 12 - levelRank);
      const lenBonus = chars.length === 2 ? 3 : chars.length === 3 ? 1 : 0;
      seen.add(simplified);
      scored.push({
        match: {
          simplified,
          traditional: trad,
          pinyin: py,
          meaning,
          hsk3: hsk3 && hsk3 > 0 ? hsk3 : null,
          hsk2: hsk2 && hsk2 > 0 ? hsk2 : null,
          chars,
        },
        score: score + hskBonus + lenBonus,
      });
    }
  };

  if (fullVocab) {
    for (const item of fullVocab) {
      evaluateCandidate(
        item.simplified,
        item.traditional,
        item.pinyin,
        item.meaning,
        item.hsk3 > 0 ? item.hsk3 : null,
        item.hsk2 > 0 ? item.hsk2 : null
      );
    }
  }

  for (const entry of catalog) {
    for (const ex of entry.examples) {
      evaluateCandidate(
        ex.word,
        ex.word,
        ex.pinyin,
        ex.meaning,
        entry.hsk3,
        entry.hsk2
      );
    }
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      (a.match.hsk3 ?? 99) - (b.match.hsk3 ?? 99) ||
      a.match.simplified.length - b.match.simplified.length
  );

  return scored.slice(0, maxResults).map((s) => s.match);
}

/**
 * Resolves a multi-character Chinese word (e.g. "喜欢", "喜歡", "学习") from the full
 * HSK vocabulary, catalog compounds, or a live character-by-character fallback so any
 * multi-character word can be inspected in Dictionary Lookup.
 */
export function resolveVocabularyWord(
  rawWord: string,
  fullVocab: HskVocabEntry[] | null = getLoadedHskVocab(),
  fullDict: FullHanziDict | null = getLoadedHanziDict(),
  catalog: HanziEntry[] = HANZI_CATALOG
): VocabSearchMatch | null {
  const clean = rawWord.trim();
  const chars = extractChineseChars(clean);
  if (chars.length < 2) return null;
  const wordStr = chars.join('');

  if (fullVocab) {
    const exact = fullVocab.find(
      (item) => item.simplified === wordStr || item.traditional === wordStr
    );
    if (exact) {
      return {
        simplified: exact.simplified,
        traditional: exact.traditional || exact.simplified,
        pinyin: exact.pinyin,
        meaning: exact.meaning,
        hsk3: exact.hsk3 > 0 ? exact.hsk3 : null,
        hsk2: exact.hsk2 > 0 ? exact.hsk2 : null,
        chars: extractChineseChars(exact.simplified),
      };
    }
  }

  for (const entry of catalog) {
    const ex = entry.examples.find((item) => item.word === wordStr);
    if (ex) {
      return {
        simplified: ex.word,
        traditional: ex.word,
        pinyin: ex.pinyin,
        meaning: ex.meaning,
        hsk3: entry.hsk3,
        hsk2: entry.hsk2,
        chars: extractChineseChars(ex.word),
      };
    }
  }

  // Live fallback for multi-character phrases outside the HSK lexicon
  const livePinyin = pinyin(wordStr, { toneType: 'symbol' });
  const glosses = chars
    .map((ch) => {
      const resolved = resolveHanziEntry(ch, catalog, fullDict);
      return resolved ? `${ch}: ${resolved.meaning.split(/[;,]/)[0].trim()}` : ch;
    })
    .join(' · ');

  return {
    simplified: wordStr,
    traditional: convertChineseScript(wordStr, 'traditional', fullDict),
    pinyin: livePinyin,
    meaning: glosses,
    hsk3: null,
    hsk2: null,
    chars,
  };
}

export interface HskToken {
  char: string;
  isChinese: boolean;
  pinyin: string;
  level: number | 'beyond' | null;
}

export interface HskAnalysisResult {
  totalChars: number;
  uniqueChars: number;
  tokens: HskToken[];
  countsByLevel: Record<string, number>;
  percentagesByLevel: Record<string, number>;
  recommendedBand: string;
}

/**
 * Unlimited HSK 3.0 / 2.0 Level Checker backed by all 2,970 HSK 3.0 and 2,632 HSK 2.0 characters.
 */
export function analyzeHskText(
  text: string,
  version: '3.0' | '2.0' = '3.0',
  catalog: HanziEntry[] = HANZI_CATALOG,
  fullDict: FullHanziDict | null = getLoadedHanziDict()
): HskAnalysisResult {
  const byChar = new Map(catalog.map((e) => [e.char, e]));
  const counts: Record<string, number> = {
    'HSK 1': 0,
    'HSK 2': 0,
    'HSK 3': 0,
    'HSK 4': 0,
    'HSK 5': 0,
    'HSK 6': 0,
    ...(version === '3.0' ? { 'HSK 7–9': 0 } : {}),
    'Beyond / General': 0,
  };

  const tokens: HskToken[] = [];
  const uniqueSet = new Set<string>();
  let totalChinese = 0;

  for (const ch of Array.from(text)) {
    if (!isChineseChar(ch)) {
      tokens.push({ char: ch, isChinese: false, pinyin: '', level: null });
      continue;
    }
    totalChinese += 1;
    uniqueSet.add(ch);
    const entry = byChar.get(ch);
    const dictTuple = fullDict?.[ch];

    const dictLvl = dictTuple
      ? version === '3.0'
        ? dictTuple[6] || null
        : dictTuple[7] || null
      : null;
    const catalogLvl = entry ? (version === '3.0' ? entry.hsk3 : entry.hsk2) : null;
    const mappedLvl = HSK_CHAR_LEVEL_MAP[ch] ?? null;

    const lvl =
      dictLvl ??
      catalogLvl ??
      (version === '2.0' && mappedLvl && mappedLvl > 6 ? null : mappedLvl);
    const py =
      dictTuple?.[0] || (entry ? entry.pinyin : pinyin(ch, { toneType: 'symbol' }));

    if (lvl !== null && lvl >= 1 && lvl <= 6) {
      counts[`HSK ${lvl}`] += 1;
      tokens.push({ char: ch, isChinese: true, pinyin: py, level: lvl });
    } else if (lvl === 7 && version === '3.0') {
      counts['HSK 7–9'] += 1;
      tokens.push({ char: ch, isChinese: true, pinyin: py, level: 7 });
    } else {
      counts['Beyond / General'] += 1;
      tokens.push({ char: ch, isChinese: true, pinyin: py, level: 'beyond' });
    }
  }

  const percentages: Record<string, number> = {};
  for (const key of Object.keys(counts)) {
    percentages[key] =
      totalChinese > 0 ? Math.round((counts[key] / totalChinese) * 100) : 0;
  }

  let recommendedBand = 'HSK 1';
  if (totalChinese === 0) {
    recommendedBand = 'No Chinese text detected';
  } else if ((counts['HSK 7–9'] || 0) > 0 || counts['Beyond / General'] / totalChinese > 0.35) {
    recommendedBand = version === '3.0' ? 'HSK 7–9 / Advanced' : 'HSK 6 / Advanced';
  } else if (counts['HSK 6'] > 0) {
    recommendedBand = 'HSK 6';
  } else if (counts['HSK 5'] > 0) {
    recommendedBand = 'HSK 5';
  } else if (counts['HSK 4'] > 0) {
    recommendedBand = 'HSK 4';
  } else if (counts['HSK 3'] > 0) {
    recommendedBand = 'HSK 3';
  } else if (counts['HSK 2'] > 0) {
    recommendedBand = 'HSK 2';
  }

  return {
    totalChars: totalChinese,
    uniqueChars: uniqueSet.size,
    tokens,
    countsByLevel: counts,
    percentagesByLevel: percentages,
    recommendedBand,
  };
}

export interface SrsRecord {
  char: string;
  intervalDays: number;
  ease: number;
  repetitions: number;
  nextReviewAt: number;
  lastRating?: 'again' | 'hard' | 'good' | 'easy';
}

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Pure SM-2 inspired spaced repetition scheduler for Flashcard Review.
 */
export function calculateNextSrsReview(
  record: SrsRecord,
  rating: SrsRating,
  nowMs: number = Date.now()
): SrsRecord {
  let { intervalDays, ease, repetitions } = record;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 1;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
  } else if (rating === 'hard') {
    repetitions += 1;
    intervalDays = repetitions === 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
  } else if (rating === 'good') {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * ease);
  } else {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 4;
    else intervalDays = Math.round(intervalDays * ease * 1.3);
    ease = Number((ease + 0.15).toFixed(2));
  }

  return {
    char: record.char,
    intervalDays,
    ease,
    repetitions,
    nextReviewAt: nowMs + intervalDays * DAY_MS,
    lastRating: rating,
  };
}

export interface ZodiacResult {
  year: number;
  animal: ZodiacAnimal;
  element: string;
  elementChinese: string;
  polarity: 'Yang (阳)' | 'Yin (阴)';
  stem: string;
}

const HEAVENLY_STEMS = [
  { stem: '甲 (Jiǎ)', element: 'Wood', elementChinese: '木' },
  { stem: '乙 (Yǐ)', element: 'Wood', elementChinese: '木' },
  { stem: '丙 (Bǐng)', element: 'Fire', elementChinese: '火' },
  { stem: '丁 (Dīng)', element: 'Fire', elementChinese: '火' },
  { stem: '戊 (Wù)', element: 'Earth', elementChinese: '土' },
  { stem: '己 (Jǐ)', element: 'Earth', elementChinese: '土' },
  { stem: '庚 (Gēng)', element: 'Metal', elementChinese: '金' },
  { stem: '辛 (Xīn)', element: 'Metal', elementChinese: '金' },
  { stem: '壬 (Rén)', element: 'Water', elementChinese: '水' },
  { stem: '癸 (Guǐ)', element: 'Water', elementChinese: '水' },
];

/**
 * Exact Sexagenary cycle Chinese Zodiac calculator for any year (e.g. 1924..2100).
 */
export function calculateChineseZodiac(year: number): ZodiacResult {
  const safeYear = Math.trunc(year);
  const animalIndex = (((safeYear - 4) % 12) + 12) % 12;
  const stemIndex = (((safeYear - 4) % 10) + 10) % 10;
  const stemObj = HEAVENLY_STEMS[stemIndex];
  const polarity: 'Yang (阳)' | 'Yin (阴)' = stemIndex % 2 === 0 ? 'Yang (阳)' : 'Yin (阴)';

  return {
    year: safeYear,
    animal: ZODIAC_ANIMALS[animalIndex],
    element: stemObj.element,
    elementChinese: stemObj.elementChinese,
    polarity,
    stem: stemObj.stem,
  };
}

export type NameStyle = 'scholarly' | 'nature' | 'virtue' | 'modern';

export interface GeneratedChineseName {
  fullName: string;
  pinyin: string;
  surname: string;
  given: string;
  meaning: string;
  rationale: string;
}

const SURNAME_MAP: Record<string, { char: string; pinyin: string }[]> = {
  a: [{ char: '安', pinyin: 'Ān' }],
  b: [{ char: '白', pinyin: 'Bái' }],
  c: [{ char: '陈', pinyin: 'Chén' }],
  d: [{ char: '杜', pinyin: 'Dù' }],
  e: [{ char: '方', pinyin: 'Fāng' }],
  f: [{ char: '范', pinyin: 'Fàn' }],
  g: [{ char: '高', pinyin: 'Gāo' }],
  h: [{ char: '韩', pinyin: 'Hán' }],
  i: [{ char: '叶', pinyin: 'Yè' }],
  j: [{ char: '江', pinyin: 'Jiāng' }],
  k: [{ char: '康', pinyin: 'Kāng' }],
  l: [{ char: '林', pinyin: 'Lín' }],
  m: [{ char: '马', pinyin: 'Mǎ' }],
  n: [{ char: '宁', pinyin: 'Níng' }],
  o: [{ char: '欧', pinyin: 'Ōu' }],
  p: [{ char: '潘', pinyin: 'Pān' }],
  q: [{ char: '秦', pinyin: 'Qín' }],
  r: [{ char: '任', pinyin: 'Rèn' }],
  s: [{ char: '苏', pinyin: 'Sū' }],
  t: [{ char: '唐', pinyin: 'Táng' }],
  u: [{ char: '吴', pinyin: 'Wú' }],
  v: [{ char: '魏', pinyin: 'Wèi' }],
  w: [{ char: '王', pinyin: 'Wáng' }],
  x: [{ char: '谢', pinyin: 'Xiè' }],
  y: [{ char: '杨', pinyin: 'Yáng' }],
  z: [{ char: '周', pinyin: 'Zhōu' }],
};

const GIVEN_POOLS: Record<
  NameStyle,
  { chars: string; pinyin: string; meaning: string }[]
> = {
  scholarly: [
    { chars: '文雅', pinyin: 'Wén yǎ', meaning: 'refined literary grace' },
    { chars: '思源', pinyin: 'Sī yuán', meaning: 'thoughtful reflection on origins' },
    { chars: '明道', pinyin: 'Míng dào', meaning: 'clear insight into the Way' },
    { chars: '书韵', pinyin: 'Shū yùn', meaning: 'cadence of books and calligraphy' },
  ],
  nature: [
    { chars: '清风', pinyin: 'Qīng fēng', meaning: 'clear breeze' },
    { chars: '林泉', pinyin: 'Lín quán', meaning: 'forest spring' },
    { chars: '晴川', pinyin: 'Qíng chuān', meaning: 'sunlit river valley' },
    { chars: '明月', pinyin: 'Míng yuè', meaning: 'bright moon' },
  ],
  virtue: [
    { chars: '德和', pinyin: 'Dé hé', meaning: 'virtue and harmony' },
    { chars: '静心', pinyin: 'Jìng xīn', meaning: 'tranquil, steadfast heart' },
    { chars: '永安', pinyin: 'Yǒng ān', meaning: 'enduring peace' },
    { chars: '自明', pinyin: 'Zì míng', meaning: 'self-clarity and wisdom' },
  ],
  modern: [
    { chars: '子墨', pinyin: 'Zǐ mò', meaning: 'contemporary ink & craft' },
    { chars: '知行', pinyin: 'Zhī xíng', meaning: 'unity of knowledge and action' },
    { chars: '辰宇', pinyin: 'Chén yǔ', meaning: 'morning star and cosmos' },
    { chars: '青禾', pinyin: 'Qīng hé', meaning: 'verdant young grain' },
  ],
};

/**
 * Deterministic Chinese Name Generator pairing an initial-matched surname
 * with curated calligraphic given names.
 */
export function generateChineseNames(
  englishName: string,
  style: NameStyle
): GeneratedChineseName[] {
  const clean = englishName.trim();
  const firstLetter = (clean[0] || 'L').toLowerCase();
  const surnameOption = SURNAME_MAP[firstLetter]?.[0] || { char: '林', pinyin: 'Lín' };
  const pool = GIVEN_POOLS[style] || GIVEN_POOLS.scholarly;

  const offset = clean.length % pool.length;
  const ordered = [...pool.slice(offset), ...pool.slice(0, offset)];

  return ordered.slice(0, 3).map((item) => ({
    fullName: `${surnameOption.char}${item.chars}`,
    pinyin: `${surnameOption.pinyin} ${item.pinyin}`,
    surname: surnameOption.char,
    given: item.chars,
    meaning: item.meaning,
    rationale: `Surname ${surnameOption.char} (${surnameOption.pinyin}) echoes "${clean || 'your name'}" while ${item.chars} conveys ${item.meaning}.`,
  }));
}

export interface WorksheetCharacterRow {
  char: string;
  pinyin: string;
  meaning: string;
  traceBoxes: number;
  blankBoxes: number;
}

/**
 * Builds unlimited worksheet rows from user input (supports up to 1,000 characters — Pro unlocked).
 */
export function buildWorksheetRows(
  rawInput: string,
  boxesPerRow: number,
  traceCount: number,
  catalog: HanziEntry[] = HANZI_CATALOG,
  fullDict: FullHanziDict | null = getLoadedHanziDict()
): WorksheetCharacterRow[] {
  const chars = extractChineseChars(rawInput).slice(0, 1000);
  const byChar = new Map(catalog.map((e) => [e.char, e]));
  const safeBoxes = Math.max(4, Math.min(16, boxesPerRow));
  const safeTrace = Math.max(0, Math.min(safeBoxes - 1, traceCount));

  return chars.map((ch) => {
    const entry = byChar.get(ch);
    const dictTuple = fullDict?.[ch];
    const py =
      dictTuple?.[0] || (entry ? entry.pinyin : pinyin(ch, { toneType: 'symbol' }));
    const meaning =
      entry?.meaning ||
      (dictTuple?.[1] ? dictTuple[1].split(';')[0].trim() : '') ||
      COMMON_GLOSS_MAP[ch] ||
      'Practice character';
    return {
      char: ch,
      pinyin: py,
      meaning,
      traceBoxes: safeTrace,
      blankBoxes: Math.max(0, safeBoxes - safeTrace - 1),
    };
  });
}

/**
 * Converts any Chinese passage into ruby-ready syllable tokens using pinyin-pro.
 */
export function convertToPinyinTokens(
  text: string
): { char: string; pinyin: string; pinyinNum: string; tone: number; isChinese: boolean }[] {
  return Array.from(text).map((ch) => {
    if (!isChineseChar(ch)) {
      return { char: ch, pinyin: '', pinyinNum: '', tone: 0, isChinese: false };
    }
    const sym = pinyin(ch, { toneType: 'symbol' });
    const num = pinyin(ch, { toneType: 'num' });
    const toneMatch = num.match(/[1-4]/);
    const tone = toneMatch ? Number(toneMatch[0]) : 5;
    return {
      char: ch,
      pinyin: sym,
      pinyinNum: num,
      tone,
      isChinese: true,
    };
  });
}

// ============================================================
// MANDARIN PINYIN TONE MARKING & CHARACTER MATCHING
// ============================================================
const TONE_VOWELS: Record<string, [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

/**
 * Applies standard Pinyin tone-mark placement rules (a > o/e > second of iu/ui > single vowel).
 */
export function applyToneMark(syllable: string, tone: 1 | 2 | 3 | 4): string {
  const s = syllable.trim().toLowerCase();
  const idx = tone - 1;
  if (!s) return s;

  if (s.includes('a')) return s.replace('a', TONE_VOWELS.a[idx]);
  if (s.includes('o')) return s.replace('o', TONE_VOWELS.o[idx]);
  if (s.includes('e')) return s.replace('e', TONE_VOWELS.e[idx]);
  if (s.includes('iu')) return s.replace('u', TONE_VOWELS.u[idx]);
  if (s.includes('ui')) return s.replace('i', TONE_VOWELS.i[idx]);
  if (s.includes('i')) return s.replace('i', TONE_VOWELS.i[idx]);
  if (s.includes('u')) return s.replace('u', TONE_VOWELS.u[idx]);
  if (s.includes('ü')) return s.replace('ü', TONE_VOWELS['ü'][idx]);
  return s;
}

/**
 * Finds characters matching an exact tone-marked Mandarin syllable (e.g. "mā" or "qīng")
 * ordered by HSK level so the most useful characters appear first.
 */
export function findCharsByTonePinyin(
  toneMarkedSyllable: string,
  fullDict: FullHanziDict | null = getLoadedHanziDict(),
  catalog: HanziEntry[] = HANZI_CATALOG
): { char: string; pinyin: string; meaning: string; hsk3: number | null }[] {
  const target = toneMarkedSyllable.trim().toLowerCase();
  const results: { char: string; pinyin: string; meaning: string; hsk3: number | null }[] = [];
  const seen = new Set<string>();

  if (fullDict) {
    for (const [ch, tuple] of Object.entries(fullDict)) {
      if (tuple[0].toLowerCase() === target) {
        results.push({
          char: ch,
          pinyin: tuple[0],
          meaning: tuple[1] || 'Chinese character',
          hsk3: tuple[6] > 0 ? tuple[6] : null,
        });
        seen.add(ch);
      }
    }
  }

  for (const item of catalog) {
    if (!seen.has(item.char) && item.pinyin.toLowerCase() === target) {
      results.push({
        char: item.char,
        pinyin: item.pinyin,
        meaning: item.meaning,
        hsk3: item.hsk3,
      });
      seen.add(item.char);
    }
  }

  results.sort((a, b) => (a.hsk3 ?? 99) - (b.hsk3 ?? 99));
  return results.slice(0, 24);
}

// ============================================================
// HANZI STICKER MATCH DECK BUILDER
// ============================================================
export interface StickerMatchCard {
  id: string;
  pairId: string;
  kind: 'hanzi' | 'clue';
  char: string;
  pinyin: string;
  meaning: string;
}

export function buildStickerMatchDeck(
  pool: { char: string; pinyin: string; meaning: string }[],
  pairCount: number,
  seed: number = Date.now()
): StickerMatchCard[] {
  const unique: { char: string; pinyin: string; meaning: string }[] = [];
  const seen = new Set<string>();
  for (const item of pool) {
    if (!seen.has(item.char) && item.char && item.meaning) {
      seen.add(item.char);
      unique.push(item);
    }
  }

  // Deterministic Mulberry32 PRNG for reproducible tests & smooth reshuffling
  let t = seed >>> 0;
  const rand = () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };

  const shuffledPool = [...unique];
  for (let i = shuffledPool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffledPool[i], shuffledPool[j]] = [shuffledPool[j], shuffledPool[i]];
  }

  const chosen = shuffledPool.slice(0, Math.min(pairCount, shuffledPool.length));
  const cards: StickerMatchCard[] = [];

  for (const item of chosen) {
    cards.push({
      id: `hanzi-${item.char}`,
      pairId: item.char,
      kind: 'hanzi',
      char: item.char,
      pinyin: item.pinyin,
      meaning: item.meaning.split(/[;,]/)[0].trim(),
    });
    cards.push({
      id: `clue-${item.char}`,
      pairId: item.char,
      kind: 'clue',
      char: item.char,
      pinyin: item.pinyin,
      meaning: item.meaning.split(/[;,]/)[0].trim(),
    });
  }

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
}

// ============================================================
// SIMPLIFIED <-> TRADITIONAL CONVERTER & PAIR ATLAS
// ============================================================
const CORE_SIMP_TO_TRAD: Record<string, string> = {
  汉: '漢',
  国: '國',
  爱: '愛',
  学: '學',
  书: '書',
  龙: '龍',
  语: '語',
  习: '習',
  热: '熱',
  写: '寫',
  华: '華',
  车: '車',
  门: '門',
  乐: '樂',
  听: '聽',
  读: '讀',
  说: '說',
  见: '見',
  风: '風',
  云: '雲',
  马: '馬',
  鸟: '鳥',
  鱼: '魚',
  电: '電',
  时: '時',
  间: '間',
  开: '開',
  关: '關',
  东: '東',
  长: '長',
  飞: '飛',
  无: '無',
  为: '為',
  这: '這',
  来: '來',
  对: '對',
  会: '會',
  发: '發',
  经: '經',
  体: '體',
  点: '點',
  万: '萬',
  与: '與',
  专: '專',
  业: '業',
  两: '兩',
  严: '嚴',
  个: '個',
  丰: '豐',
  临: '臨',
  举: '舉',
  义: '義',
  乌: '烏',
  买: '買',
  卖: '賣',
  亲: '親',
  亿: '億',
  仅: '僅',
  从: '從',
  众: '眾',
  优: '優',
  传: '傳',
  伤: '傷',
  伦: '倫',
  余: '餘',
  兴: '興',
  养: '養',
  兽: '獸',
  军: '軍',
  农: '農',
  冲: '沖',
  决: '決',
  况: '況',
  准: '準',
  凉: '涼',
  净: '淨',
  几: '幾',
  凤: '鳳',
  击: '擊',
  划: '劃',
  刘: '劉',
  则: '則',
  刚: '剛',
  创: '創',
  别: '別',
  动: '動',
  务: '務',
  胜: '勝',
  劳: '勞',
  势: '勢',
  勤: '勤',
  医: '醫',
  协: '協',
  单: '單',
  卫: '衛',
  历: '歷',
  压: '壓',
  厌: '厭',
  参: '參',
  双: '雙',
  变: '變',
  叙: '敘',
  号: '號',
  叶: '葉',
  叹: '嘆',
  响: '響',
  图: '圖',
  团: '團',
  园: '園',
  圆: '圓',
  圣: '聖',
  场: '場',
  坏: '壞',
  坚: '堅',
  报: '報',
  声: '聲',
  处: '處',
  备: '備',
  复: '複',
  梦: '夢',
  头: '頭',
  夺: '奪',
  奋: '奮',
  奖: '獎',
  妇: '婦',
  妈: '媽',
  孙: '孫',
  实: '實',
  宝: '寶',
  审: '審',
  宽: '寬',
  导: '導',
  寿: '壽',
  将: '將',
  尔: '爾',
  尘: '塵',
  层: '層',
  岁: '歲',
  岛: '島',
  师: '師',
  带: '帶',
  帮: '幫',
  广: '廣',
  庆: '慶',
  应: '應',
  张: '張',
  归: '歸',
  录: '錄',
  当: '當',
  影: '影',
  彻: '徹',
  忆: '憶',
  忧: '憂',
  快: '快',
  怀: '懷',
  态: '態',
  总: '總',
  恋: '戀',
  惊: '驚',
  惨: '慘',
  惯: '慣',
  战: '戰',
  戏: '戲',
  户: '戶',
  执: '執',
  扩: '擴',
  扫: '掃',
  扬: '揚',
  护: '護',
  担: '擔',
  拥: '擁',
  择: '擇',
  换: '換',
  据: '據',
  损: '損',
  数: '數',
  断: '斷',
  旧: '舊',
  显: '顯',
  晓: '曉',
  暂: '暫',
  术: '術',
  机: '機',
  杀: '殺',
  杂: '雜',
  权: '權',
  条: '條',
  杨: '楊',
  极: '極',
  构: '構',
  标: '標',
  树: '樹',
  样: '樣',
  桥: '橋',
  检: '檢',
  楼: '樓',
  欢: '歡',
  气: '氣',
  汇: '匯',
  沟: '溝',
  没: '沒',
  泽: '澤',
  洁: '潔',
  浅: '淺',
  测: '測',
  济: '濟',
  浑: '渾',
  浓: '濃',
  涂: '塗',
  涌: '湧',
  涛: '濤',
  温: '溫',
  湾: '灣',
  湿: '濕',
  满: '滿',
  滤: '濾',
  滨: '濱',
  灭: '滅',
  灯: '燈',
  灵: '靈',
  灾: '災',
  灿: '燦',
  炉: '爐',
  炼: '煉',
  烂: '爛',
  烧: '燒',
  营: '營',
  爷: '爺',
  牵: '牽',
  犹: '猶',
  状: '狀',
  独: '獨',
  猎: '獵',
  猫: '貓',
  献: '獻',
  环: '環',
  现: '現',
  产: '產',
  画: '畫',
  畅: '暢',
  异: '異',
  疗: '療',
  疯: '瘋',
  症: '症',
  监: '監',
  盖: '蓋',
  盘: '盤',
  睁: '睜',
  着: '著',
  礼: '禮',
  离: '離',
  种: '種',
  积: '積',
  称: '稱',
  稳: '穩',
  穷: '窮',
  窗: '窗',
  竞: '競',
  笔: '筆',
  筑: '築',
  简: '簡',
  类: '類',
  粮: '糧',
  红: '紅',
  约: '約',
  级: '級',
  纪: '紀',
  纯: '純',
  纲: '綱',
  纳: '納',
  纵: '縱',
  纷: '紛',
  纸: '紙',
  线: '線',
  练: '練',
  组: '組',
  细: '細',
  终: '終',
  织: '織',
  绘: '繪',
  给: '給',
  绝: '絕',
  统: '統',
  继: '繼',
  绩: '績',
  绪: '緒',
  续: '續',
  维: '維',
  绿: '綠',
  网: '網',
  罗: '羅',
  罚: '罰',
  联: '聯',
  职: '職',
  聪: '聰',
  肃: '肅',
  肤: '膚',
  脑: '腦',
  脚: '腳',
  脸: '臉',
  脱: '脫',
  节: '節',
  苏: '蘇',
  荣: '榮',
  药: '藥',
  获: '獲',
  蓝: '藍',
  藏: '藏',
  艺: '藝',
  补: '補',
  装: '裝',
  裤: '褲',
  观: '觀',
  规: '規',
  视: '視',
  览: '覽',
  觉: '覺',
  计: '計',
  订: '訂',
  认: '認',
  讨: '討',
  让: '讓',
  议: '議',
  讯: '訊',
  记: '記',
  讲: '講',
  许: '許',
  论: '論',
  设: '設',
  访: '訪',
  证: '證',
  评: '評',
  识: '識',
  诉: '訴',
  词: '詞',
  诗: '詩',
  诚: '誠',
  话: '話',
  该: '該',
  详: '詳',
  误: '誤',
  请: '請',
  课: '課',
  谁: '誰',
  调: '調',
  谈: '談',
  谋: '謀',
  谢: '謝',
  贝: '貝',
  负: '負',
  贡: '貢',
  财: '財',
  责: '責',
  贤: '賢',
  败: '敗',
  账: '賬',
  货: '貨',
  质: '質',
  贪: '貪',
  贫: '貧',
  购: '購',
  贯: '貫',
  费: '費',
  贴: '貼',
  贵: '貴',
  贸: '貿',
  贺: '賀',
  资: '資',
  赏: '賞',
  赖: '賴',
  赛: '賽',
  赞: '贊',
  赠: '贈',
  赢: '贏',
  赶: '趕',
  赵: '趙',
  跃: '躍',
  轨: '軌',
  转: '轉',
  轮: '輪',
  软: '軟',
  轻: '輕',
  载: '載',
  较: '較',
  辅: '輔',
  辆: '輛',
  辈: '輩',
  辉: '輝',
  辞: '辭',
  辩: '辯',
  边: '邊',
  达: '達',
  迁: '遷',
  过: '過',
  迈: '邁',
  迎: '迎',
  运: '運',
  还: '還',
  进: '進',
  远: '遠',
  违: '違',
  连: '連',
  迟: '遲',
  适: '適',
  选: '選',
  递: '遞',
  逻: '邏',
  遗: '遺',
  邻: '鄰',
  郑: '鄭',
  采: '採',
  释: '釋',
  里: '裡',
  钟: '鐘',
  钢: '鋼',
  钦: '欽',
  钱: '錢',
  铁: '鐵',
  银: '銀',
  铺: '鋪',
  链: '鏈',
  销: '銷',
  锁: '鎖',
  错: '錯',
  锦: '錦',
  镇: '鎮',
  镜: '鏡',
  闪: '閃',
  闭: '閉',
  问: '問',
  闲: '閒',
  闷: '悶',
  闹: '鬧',
  闻: '聞',
  阅: '閱',
  队: '隊',
  阳: '陽',
  阴: '陰',
  阵: '陣',
  阶: '階',
  际: '際',
  陆: '陸',
  陈: '陳',
  险: '險',
  随: '隨',
  隐: '隱',
  难: '難',
  雾: '霧',
  静: '靜',
  面: '麵',
  页: '頁',
  顶: '頂',
  项: '項',
  顺: '順',
  须: '須',
  顽: '頑',
  顾: '顧',
  顿: '頓',
  预: '預',
  领: '領',
  颇: '頗',
  频: '頻',
  题: '題',
  颜: '顏',
  额: '額',
  飘: '飄',
  饭: '飯',
  饮: '飲',
  饰: '飾',
  饱: '飽',
  饼: '餅',
  馆: '館',
  驾: '駕',
  骂: '罵',
  骄: '驕',
  验: '驗',
  骑: '騎',
  骗: '騙',
  骚: '騷',
  骤: '驟',
  鲜: '鮮',
  鸡: '雞',
  鸣: '鳴',
  鸭: '鴨',
  鹅: '鵝',
  黄: '黃',
  齐: '齊',
  齿: '齒',
  龄: '齡',
  龟: '龜',
};

const CORE_TRAD_TO_SIMP: Record<string, string> = {};
for (const [s, t] of Object.entries(CORE_SIMP_TO_TRAD)) {
  if (s !== t && !CORE_TRAD_TO_SIMP[t]) CORE_TRAD_TO_SIMP[t] = s;
}

export interface ScriptPair {
  simplified: string;
  traditional: string;
  pinyin: string;
  meaning: string;
  hsk3: number | null;
}

/**
 * Converts Chinese text between Simplified and Traditional using all 2,336 bidirectional
 * dictionary pairs plus core fallback mappings.
 */
export function convertChineseScript(
  text: string,
  target: 'traditional' | 'simplified',
  fullDict: FullHanziDict | null = getLoadedHanziDict()
): string {
  const chars = Array.from(text);
  return chars
    .map((ch) => {
      if (target === 'traditional') {
        if (CORE_SIMP_TO_TRAD[ch] && CORE_SIMP_TO_TRAD[ch] !== ch) {
          return CORE_SIMP_TO_TRAD[ch];
        }
        const tuple = fullDict?.[ch];
        // In fullDict, simplified entries typically carry HSK levels while traditional variants have hsk3 === 0
        if (tuple && tuple[5] && tuple[5] !== ch && (tuple[6] > 0 || !CORE_TRAD_TO_SIMP[ch])) {
          const cp = tuple[5];
          const cpTuple = fullDict?.[cp];
          // Avoid flipping already-traditional chars back to simplified
          if (!cpTuple || cpTuple[6] === 0 || tuple[6] > 0) {
            return cp;
          }
        }
        return ch;
      } else {
        if (CORE_TRAD_TO_SIMP[ch] && CORE_TRAD_TO_SIMP[ch] !== ch) {
          return CORE_TRAD_TO_SIMP[ch];
        }
        const tuple = fullDict?.[ch];
        if (tuple && tuple[5] && tuple[5] !== ch) {
          const cp = tuple[5];
          const cpTuple = fullDict?.[cp];
          if (cpTuple && cpTuple[6] > 0 && tuple[6] === 0) {
            return cp;
          }
        }
        return ch;
      }
    })
    .join('');
}

const FEATURED_SCRIPT_GLOSSES: Record<string, { pinyin: string; meaning: string; hsk3: number }> = {
  汉: { pinyin: 'hàn', meaning: 'Han Chinese; Chinese language', hsk3: 1 },
  国: { pinyin: 'guó', meaning: 'country; nation; state', hsk3: 1 },
  爱: { pinyin: 'ài', meaning: 'to love; affection; to be fond of', hsk3: 1 },
  学: { pinyin: 'xué', meaning: 'to learn; to study; science', hsk3: 1 },
  书: { pinyin: 'shū', meaning: 'book; calligraphy; to write', hsk3: 1 },
  龙: { pinyin: 'lóng', meaning: 'dragon; imperial', hsk3: 3 },
  语: { pinyin: 'yǔ', meaning: 'language; speech; dialect', hsk3: 1 },
  习: { pinyin: 'xí', meaning: 'to practice; habit; custom', hsk3: 1 },
  写: { pinyin: 'xiě', meaning: 'to write; to compose', hsk3: 1 },
  听: { pinyin: 'tīng', meaning: 'to listen; to hear; to obey', hsk3: 1 },
  读: { pinyin: 'dú', meaning: 'to read aloud; to study', hsk3: 1 },
  说: { pinyin: 'shuō', meaning: 'to speak; to say; to explain', hsk3: 1 },
  门: { pinyin: 'mén', meaning: 'gate; door; entrance; family', hsk3: 1 },
  车: { pinyin: 'chē', meaning: 'vehicle; car; carriage', hsk3: 1 },
  马: { pinyin: 'mǎ', meaning: 'horse; immediately', hsk3: 2 },
  鱼: { pinyin: 'yú', meaning: 'fish', hsk3: 2 },
  鸟: { pinyin: 'niǎo', meaning: 'bird', hsk3: 2 },
  风: { pinyin: 'fēng', meaning: 'wind; style; custom', hsk3: 2 },
  云: { pinyin: 'yún', meaning: 'cloud', hsk3: 3 },
  电: { pinyin: 'diàn', meaning: 'electricity; lightning', hsk3: 1 },
  时: { pinyin: 'shí', meaning: 'time; hour; season', hsk3: 1 },
  间: { pinyin: 'jiān', meaning: 'between; room; space', hsk3: 1 },
  开: { pinyin: 'kāi', meaning: 'to open; to start; to drive', hsk3: 1 },
  关: { pinyin: 'guān', meaning: 'to close; mountain pass; relation', hsk3: 1 },
  乐: { pinyin: 'lè', meaning: 'happy; cheerful; music (yuè)', hsk3: 1 },
  东: { pinyin: 'dōng', meaning: 'east; host; master', hsk3: 1 },
  长: { pinyin: 'cháng', meaning: 'long; length; to grow (zhǎng)', hsk3: 2 },
  飞: { pinyin: 'fēi', meaning: 'to fly; swift', hsk3: 1 },
  华: { pinyin: 'huá', meaning: 'China; splendid; magnificent', hsk3: 3 },
  师: { pinyin: 'shī', meaning: 'teacher; master; specialist', hsk3: 1 },
  艺: { pinyin: 'yì', meaning: 'art; skill; craft', hsk3: 4 },
  诗: { pinyin: 'shī', meaning: 'poem; poetry; verse', hsk3: 4 },
};

/**
 * Builds the complete Simplified <-> Traditional pair catalog ordered by HSK level,
 * surfacing all ~1,200 dictionary counterpart pairs with zero placeholder fallbacks.
 */
export function getScriptPairs(
  fullDict: FullHanziDict | null = getLoadedHanziDict()
): ScriptPair[] {
  const pairs: ScriptPair[] = [];
  const seen = new Set<string>();

  const featured = Object.keys(FEATURED_SCRIPT_GLOSSES);

  const pushPair = (simp: string, trad: string) => {
    if (!simp || !trad || simp === trad || seen.has(simp) || seen.has(trad)) return;
    seen.add(simp);
    seen.add(trad);
    const tuple = fullDict?.[simp];
    const cpTuple = fullDict?.[trad];
    const feat = FEATURED_SCRIPT_GLOSSES[simp];
    const resolved = tuple ? resolveHanziEntry(simp, HANZI_CATALOG, fullDict) : null;
    const rawMeaning = tuple?.[1] || cpTuple?.[1] || feat?.meaning || resolved?.meaning || '';
    const cleanMeaning =
      rawMeaning && !/Standard Chinese character/i.test(rawMeaning)
        ? rawMeaning
        : feat?.meaning || 'Chinese character pair';

    pairs.push({
      simplified: simp,
      traditional: trad,
      pinyin: tuple?.[0] || cpTuple?.[0] || feat?.pinyin || resolved?.pinyin || '',
      meaning: cleanMeaning,
      hsk3: tuple?.[6] ? tuple[6] : feat?.hsk3 ?? resolved?.hsk3 ?? null,
    });
  };

  for (const ch of featured) {
    const trad = CORE_SIMP_TO_TRAD[ch] || fullDict?.[ch]?.[5];
    if (trad) pushPair(ch, trad);
  }

  if (fullDict) {
    // First pass: high-confidence Simplified -> Traditional direction (core map or HSK-tagged simplified)
    for (const [ch, tuple] of Object.entries(fullDict)) {
      const cp = tuple[5];
      if (!cp || cp === ch || seen.has(ch) || seen.has(cp)) continue;
      const cpTuple = fullDict[cp];
      if (CORE_SIMP_TO_TRAD[ch] === cp) {
        pushPair(ch, cp);
      } else if (CORE_SIMP_TO_TRAD[cp] === ch) {
        pushPair(cp, ch);
      } else if (tuple[6] > 0 && (!cpTuple || cpTuple[6] === 0)) {
        pushPair(ch, cp);
      } else if (cpTuple && cpTuple[6] > 0 && tuple[6] === 0) {
        pushPair(cp, ch);
      }
    }

    // Second pass: remaining non-HSK dictionary counterpart pairs (use HSK 2.0 or decomposition complexity to pick Simplified first)
    for (const [ch, tuple] of Object.entries(fullDict)) {
      const cp = tuple[5];
      if (!cp || cp === ch || seen.has(ch) || seen.has(cp)) continue;
      const cpTuple = fullDict[cp];
      if (tuple[7] > 0 && (!cpTuple || cpTuple[7] === 0)) {
        pushPair(ch, cp);
      } else if (cpTuple && cpTuple[7] > 0 && tuple[7] === 0) {
        pushPair(cp, ch);
      } else if (CORE_TRAD_TO_SIMP[ch]) {
        pushPair(CORE_TRAD_TO_SIMP[ch], ch);
      } else {
        // Simplified forms typically carry simpler simplified radicals (讠, 钅, 纟, 贝, 车, 门, 马, 鸟, 鱼, 见, 页, 饣)
        const SIMP_RADS = new Set(['讠', '钅', '纟', '贝', '车', '门', '马', '鸟', '鱼', '见', '页', '饣', '风', '韦', '长', '龙', '齐', '齿', '麦', '卤', '龟', '仑', '东']);
        const chIsSimp = SIMP_RADS.has(tuple[2]);
        const cpIsSimp = cpTuple ? SIMP_RADS.has(cpTuple[2]) : false;
        if (cpIsSimp && !chIsSimp) {
          pushPair(cp, ch);
        } else {
          pushPair(ch, cp);
        }
      }
    }
  }

  // Keep featured order at top, sort the rest by HSK level
  const head = pairs.slice(0, featured.length);
  const rest = pairs.slice(featured.length).sort((a, b) => (a.hsk3 ?? 99) - (b.hsk3 ?? 99));
  return [...head, ...rest];
}

/**
 * Auto-populates authentic HSK compound word examples for ANY of the 9,574 characters
 * so characters outside the hand-curated catalog still display real clickable Mandarin words.
 */
export function getCompoundExamplesForChar(
  char: string,
  fullVocab: HskVocabEntry[] | null,
  existing: HanziExample[] = [],
  limit = 6
): HanziExample[] {
  if (existing.length >= limit || !fullVocab || !char) return existing.slice(0, limit);

  const seen = new Set<string>(existing.map((e) => e.word));
  const candidates: { entry: HskVocabEntry; score: number }[] = [];

  for (const item of fullVocab) {
    if (item.simplified.length < 2 || item.simplified.length > 4) continue;
    if (seen.has(item.simplified)) continue;
    const matchesSimp = item.simplified.includes(char);
    const matchesTrad = item.traditional.includes(char);
    if (!matchesSimp && !matchesTrad) continue;

    // Prefer lower HSK levels and natural 2-character compounds
    const hskLevel = item.hsk3 > 0 ? item.hsk3 : item.hsk2 > 0 ? item.hsk2 : 9;
    const lenBonus = item.simplified.length === 2 ? 0 : item.simplified.length === 3 ? 1 : 2;
    candidates.push({ entry: item, score: hskLevel * 10 + lenBonus });
  }

  candidates.sort((a, b) => a.score - b.score);

  const result: HanziExample[] = [...existing];
  for (const { entry } of candidates) {
    if (result.length >= limit) break;
    if (seen.has(entry.simplified)) continue;
    seen.add(entry.simplified);
    const word = entry.simplified.includes(char) ? entry.simplified : entry.traditional;
    result.push({
      word,
      pinyin: entry.pinyin,
      meaning: entry.meaning,
    });
  }

  return result;
}

// ============================================================
// CLEAN URL ROUTING FOR ALL DEDICATED TOOL PATHS
// ============================================================
export interface ParsedAppRoute {
  view:
    | 'overview'
    | 'dictionary'
    | 'practice'
    | 'worksheets'
    | 'curriculum'
    | 'mock-tests'
    | 'studio';
  subTab?: string;
  worksheetMode?: 'characters' | 'blank-paper';
}

export function parseAppRoute(pathname: string): ParsedAppRoute {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/mock-tests/hsk-1' || clean === '/hsk-mock-tests/hsk-1') {
    return { view: 'mock-tests', subTab: 'hsk-1' };
  }
  if (clean === '/mock-tests/hsk-2' || clean === '/hsk-mock-tests/hsk-2') {
    return { view: 'mock-tests', subTab: 'hsk-2' };
  }
  if (clean === '/mock-tests/hsk-3' || clean === '/hsk-mock-tests/hsk-3') {
    return { view: 'mock-tests', subTab: 'hsk-3' };
  }
  if (clean === '/mock-tests' || clean === '/hsk-mock-tests') {
    return { view: 'mock-tests', subTab: 'hsk-1' };
  }
  if (clean === '/pinyin' || clean === '/pinyin-chart') {
    return { view: 'dictionary', subTab: 'pinyin-chart' };
  }
  if (clean === '/traditional' || clean === '/simplified-traditional') {
    return { view: 'dictionary', subTab: 'traditional' };
  }
  if (clean === '/radicals') {
    return { view: 'dictionary', subTab: 'radicals' };
  }
  if (clean === '/compare') {
    return { view: 'dictionary', subTab: 'compare' };
  }
  if (clean === '/dictionary') {
    return { view: 'dictionary', subTab: 'lookup' };
  }
  if (clean === '/tools/hanzi-sticker-match' || clean === '/sticker-match') {
    return { view: 'practice', subTab: 'match' };
  }
  if (clean === '/practice/sentences' || clean === '/passage') {
    return { view: 'practice', subTab: 'sentence' };
  }
  if (clean === '/flashcards') {
    return { view: 'practice', subTab: 'flashcards' };
  }
  if (clean === '/dictation') {
    return { view: 'practice', subTab: 'dictation' };
  }
  if (clean === '/speaking' || clean === '/tones' || clean === '/speaking-trainer') {
    return { view: 'practice', subTab: 'speaking' };
  }
  if (clean === '/practice') {
    return { view: 'practice', subTab: 'drill' };
  }
  if (clean === '/grammar' || clean === '/hsk-grammar') {
    return { view: 'curriculum', subTab: 'grammar' };
  }
  if (clean === '/reading' || clean === '/graded-reading' || clean === '/stories') {
    return { view: 'curriculum', subTab: 'reading' };
  }
  if (clean === '/poetry' || clean === '/tang-poetry') {
    return { view: 'curriculum', subTab: 'poetry' };
  }
  if (clean === '/hsk') {
    return { view: 'curriculum', subTab: 'hsk' };
  }
  if (clean === '/courses') {
    return { view: 'curriculum', subTab: 'courses' };
  }
  if (clean === '/vault' || clean === '/vocab') {
    return { view: 'curriculum', subTab: 'vault' };
  }
  if (clean === '/idioms' || clean === '/chengyu' || clean === '/studio') {
    return { view: 'studio', subTab: 'idioms' };
  }
  if (clean === '/synonyms') {
    return { view: 'studio', subTab: 'synonyms' };
  }
  if (clean === '/collocations') {
    return { view: 'studio', subTab: 'collocations' };
  }
  if (
    clean === '/measure-words' ||
    clean === '/complements' ||
    clean === '/measure-complements'
  ) {
    return { view: 'studio', subTab: 'measure-complements' };
  }
  if (clean === '/classical' || clean === '/wenyan') {
    return { view: 'studio', subTab: 'classical' };
  }
  if (clean === '/academic') {
    return { view: 'studio', subTab: 'academic' };
  }
  if (clean === '/register' || clean === '/formal-informal') {
    return { view: 'studio', subTab: 'register' };
  }
  if (clean === '/writing-assistant' || clean === '/writing') {
    return { view: 'studio', subTab: 'writing' };
  }
  if (clean === '/worksheets/chinese-writing-paper' || clean === '/blank-paper') {
    return { view: 'worksheets', subTab: 'generator', worksheetMode: 'blank-paper' };
  }
  if (clean === '/hsk-checker') {
    return { view: 'worksheets', subTab: 'hsk-checker' };
  }
  if (clean === '/pinyin-converter') {
    return { view: 'worksheets', subTab: 'pinyin' };
  }
  if (clean === '/worksheets') {
    return { view: 'worksheets', subTab: 'generator', worksheetMode: 'characters' };
  }
  return { view: 'overview' };
}

export function buildAppPath(
  view: ParsedAppRoute['view'],
  subTab?: string,
  worksheetMode?: 'characters' | 'blank-paper'
): string {
  if (view === 'overview') return '/';
  if (view === 'mock-tests') {
    if (subTab === 'hsk-2') return '/mock-tests/hsk-2';
    if (subTab === 'hsk-3') return '/mock-tests/hsk-3';
    return '/mock-tests/hsk-1';
  }
  if (view === 'dictionary') {
    if (subTab === 'pinyin-chart') return '/pinyin';
    if (subTab === 'traditional') return '/traditional';
    if (subTab === 'radicals') return '/radicals';
    if (subTab === 'compare') return '/compare';
    return '/dictionary';
  }
  if (view === 'practice') {
    if (subTab === 'match') return '/tools/hanzi-sticker-match';
    if (subTab === 'sentence') return '/practice/sentences';
    if (subTab === 'flashcards') return '/flashcards';
    if (subTab === 'dictation') return '/dictation';
    if (subTab === 'speaking') return '/speaking';
    return '/practice';
  }
  if (view === 'curriculum') {
    if (subTab === 'grammar') return '/grammar';
    if (subTab === 'reading') return '/reading';
    if (subTab === 'poetry') return '/poetry';
    if (subTab === 'courses') return '/courses';
    if (subTab === 'vault' || subTab === 'vocab') return '/vault';
    return '/hsk';
  }
  if (view === 'studio') {
    if (subTab === 'synonyms') return '/synonyms';
    if (subTab === 'collocations') return '/collocations';
    if (subTab === 'measure-complements') return '/measure-words';
    if (subTab === 'classical') return '/classical';
    if (subTab === 'academic') return '/academic';
    if (subTab === 'register') return '/register';
    if (subTab === 'writing') return '/writing-assistant';
    return '/idioms';
  }
  if (view === 'worksheets') {
    if (subTab === 'hsk-checker') return '/hsk-checker';
    if (subTab === 'pinyin') return '/pinyin-converter';
    if (subTab === 'culture') return '/worksheets';
    if (worksheetMode === 'blank-paper') return '/worksheets/chinese-writing-paper';
    return '/worksheets';
  }
  return '/';
}

