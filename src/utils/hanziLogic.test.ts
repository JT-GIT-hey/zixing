import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildAuthenticTextbookLessons } from '../data/textbookCourses';
import {
  analyzeHskText,
  applyToneMark,
  buildAppPath,
  buildStickerMatchDeck,
  buildWorksheetRows,
  calculateChineseZodiac,
  calculateNextSrsReview,
  convertChineseScript,
  convertToPinyinTokens,
  extractChineseChars,
  findCharsByTonePinyin,
  generateChineseNames,
  getCompoundExamplesForChar,
  getScriptPairs,
  normalizePinyinCompact,
  parseAppRoute,
  resolveHanziEntry,
  resolveVocabularyWord,
  searchCatalog,
  searchVocabularyWords,
} from './hanziLogic';
import type { FullHanziDict, HskVocabEntry } from './datasetLoader';
import {
  buildHskWordAudioUrl,
  buildSyllableAudioUrls,
  normalizePinyinTokenToNumeric,
  textToNumericSyllables,
} from './speech';
import {
  computeReadingCoverage,
  evaluateSentenceConstruction,
  isTokenUnfamiliar,
  scrambleExerciseTokens,
} from './grammarAndReadingLogic';
import { getExampleSentencesForChar } from '../data/dictionarySentences';
import {
  CHINESE_IDIOMS,
  COLLOCATION_ITEMS,
  SYNONYM_COMPARISONS,
} from '../data/idiomsAndSynonymsData';
import {
  ACADEMIC_DOMAINS,
  CLASSICAL_PARTICLES,
  CLASSICAL_TEXTS,
  REGISTER_PAIRS,
  REGISTER_TRANSFORMATIONS,
} from '../data/classicalAcademicRegisterData';
import { analyzeChineseEssay, SAMPLE_ESSAYS } from './writingAssistantEngine';
import { HSK_GRAMMAR_PATTERNS } from '../data/grammarData';
import { GRADED_READINGS } from '../data/readingLibrary';
import {
  getReadingsForHskLevel,
  READINGS_PER_HSK_LEVEL,
  TOTAL_GRADED_READINGS_COUNT,
} from '../data/readingCorpusEngine';

test('extractChineseChars extracts only CJK ideographs and respects uniqueOnly', () => {
  assert.deepEqual(extractChineseChars('Hello 汉字, 汉! 123'), ['汉', '字', '汉']);
  assert.deepEqual(extractChineseChars('Hello 汉字, 汉! 123', true), ['汉', '字']);
});

test('searchCatalog matches by character, tone-stripped pinyin, meaning, and arbitrary live Hanzi', () => {
  const byChar = searchCatalog('清');
  assert.equal(byChar[0]?.char, '清');

  const byPinyin = searchCatalog('qing');
  assert.ok(byPinyin.some((e) => e.char === '清'));
  assert.ok(byPinyin.some((e) => e.char === '请'));

  const byMeaning = searchCatalog('eternal');
  assert.equal(byMeaning[0]?.char, '永');

  // Dynamic synthesis for a character outside the curated list
  const live = searchCatalog('鹏');
  assert.equal(live[0]?.char, '鹏');
  assert.equal(live[0]?.pinyinPlain, 'peng');
});

test('resolveHanziEntry returns curated entry or dynamic entry', () => {
  const curated = resolveHanziEntry('国');
  assert.equal(curated?.strokes, 8);
  assert.equal(curated?.radical, '囗');

  const dynamic = resolveHanziEntry('翠');
  assert.equal(dynamic?.char, '翠');
  assert.ok(dynamic?.pinyin.length && dynamic.pinyin.length > 0);
});

test('analyzeHskText computes accurate HSK 3.0 character breakdown and percentages', () => {
  const res = analyzeHskText('我学习汉字清国是一很!', '3.0');
  assert.equal(res.totalChars, 10);
  assert.equal(res.uniqueChars, 10);
  assert.equal(res.countsByLevel['HSK 1'], 9);
  assert.equal(res.countsByLevel['HSK 2'], 1);
  assert.equal(res.countsByLevel['Beyond / General'], 0);
  assert.equal(res.recommendedBand, 'HSK 2');

  const bed = resolveHanziEntry('床');
  assert.equal(bed?.meaning, 'bed, couch');
  assert.equal(bed?.hsk3, 2);
});

test('calculateNextSrsReview updates intervals and ease cleanly across all 4 ratings', () => {
  const base = {
    char: '永',
    intervalDays: 0,
    ease: 2.5,
    repetitions: 0,
    nextReviewAt: 0,
  };
  const now = 1_700_000_000_000;

  const good1 = calculateNextSrsReview(base, 'good', now);
  assert.equal(good1.repetitions, 1);
  assert.equal(good1.intervalDays, 1);

  const good2 = calculateNextSrsReview(good1, 'good', now);
  assert.equal(good2.repetitions, 2);
  assert.equal(good2.intervalDays, 6);

  const easy = calculateNextSrsReview(base, 'easy', now);
  assert.equal(easy.intervalDays, 4);
  assert.ok(easy.ease > 2.5);

  const again = calculateNextSrsReview(good2, 'again', now);
  assert.equal(again.repetitions, 0);
  assert.equal(again.intervalDays, 1);
  assert.ok(again.ease < good2.ease);
});

test('calculateChineseZodiac computes exact Sexagenary cycle animals and elements', () => {
  const y2024 = calculateChineseZodiac(2024);
  assert.equal(y2024.animal.animal, 'Dragon');
  assert.equal(y2024.animal.char, '龙');
  assert.equal(y2024.element, 'Wood');
  assert.equal(y2024.polarity, 'Yang (阳)');

  const y2026 = calculateChineseZodiac(2026);
  assert.equal(y2026.animal.animal, 'Horse');
  assert.equal(y2026.element, 'Fire');
});

test('generateChineseNames returns 3 curated names matching initial surname', () => {
  const names = generateChineseNames('Clara', 'nature');
  assert.equal(names.length, 3);
  assert.equal(names[0].surname, '陈');
  assert.ok(names[0].fullName.startsWith('陈'));
});

test('buildWorksheetRows creates unlimited character rows with accurate box counts', () => {
  const rows = buildWorksheetRows('永汉爱国', 10, 3);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].char, '永');
  assert.equal(rows[0].traceBoxes, 3);
  assert.equal(rows[0].blankBoxes, 6); // 1 specimen + 3 trace + 6 blank = 10
});

test('convertToPinyinTokens annotates tone numbers and tone-marked symbols', () => {
  const tokens = convertToPinyinTokens('你好!');
  assert.equal(tokens.length, 3);
  assert.equal(tokens[0].isChinese, true);
  assert.equal(tokens[0].tone, 3);
  assert.equal(tokens[2].isChinese, false);
});

test('applyToneMark follows canonical Pinyin vowel precedence including iu/ui', () => {
  assert.equal(applyToneMark('ma', 1), 'mā');
  assert.equal(applyToneMark('ma', 2), 'má');
  assert.equal(applyToneMark('ma', 3), 'mǎ');
  assert.equal(applyToneMark('ma', 4), 'mà');
  assert.equal(applyToneMark('liu', 2), 'liú');
  assert.equal(applyToneMark('gui', 4), 'guì');
  assert.equal(applyToneMark('lü', 3), 'lǚ');
});

test('resolveHanziEntry and findCharsByTonePinyin integrate full dictionary tuples and Simplified/Traditional counterparts', () => {
  const mockDict: FullHanziDict = {
    龙: ['lóng', 'dragon; imperial', '龙', '⿻尤匕', 'Pictograph of a dragon', '龍', 4, 5],
    龍: ['lóng', 'dragon (traditional)', '龍', '⿰立月', 'Traditional form of 龙', '龙', 0, 0],
    汉: ['hàn', 'Han Chinese; Chinese language', '氵', '⿰氵又', '', '漢', 1, 1],
  };

  const dragon = resolveHanziEntry('龙', undefined, mockDict);
  assert.equal(dragon?.char, '龙');
  assert.equal(dragon?.pinyin, 'lóng');
  assert.equal(dragon?.counterpart, '龍');
  assert.equal(dragon?.hsk3, 4);
  assert.equal(dragon?.hsk2, 5);

  const han = resolveHanziEntry('汉', undefined, mockDict);
  assert.equal(han?.counterpart, '漢');
  assert.equal(han?.decomposition, '⿰氵又');

  const matches = findCharsByTonePinyin('lóng', mockDict);
  assert.ok(matches.some((m) => m.char === '龙' && m.hsk3 === 4));
  assert.ok(matches.some((m) => m.char === '龍'));
});

test('buildStickerMatchDeck creates deterministic paired hanzi and clue tiles', () => {
  const pool = [
    { char: '龙', pinyin: 'lóng', meaning: 'dragon; imperial' },
    { char: '凤', pinyin: 'fèng', meaning: 'phoenix' },
    { char: '山', pinyin: 'shān', meaning: 'mountain' },
    { char: '水', pinyin: 'shuǐ', meaning: 'water' },
  ];

  const deckA = buildStickerMatchDeck(pool, 3, 42);
  const deckB = buildStickerMatchDeck(pool, 3, 42);
  assert.equal(deckA.length, 6);
  assert.deepEqual(deckA, deckB);
  assert.equal(deckA.filter((c) => c.kind === 'hanzi').length, 3);
  assert.equal(deckA.filter((c) => c.kind === 'clue').length, 3);
  const dragonClue = deckA.find((c) => c.char === '龙' && c.kind === 'clue');
  if (dragonClue) {
    assert.equal(dragonClue.meaning, 'dragon');
  }
});

test('convertChineseScript converts accurately between Simplified and Traditional', () => {
  assert.equal(convertChineseScript('汉国爱学', 'traditional', null), '漢國愛學');
  assert.equal(convertChineseScript('漢國愛學', 'simplified', null), '汉国爱学');
  assert.equal(convertChineseScript('我学习汉语，热爱中国', 'traditional', null), '我學習漢語，熱愛中國');

  const pairs = getScriptPairs(null);
  assert.ok(pairs.some((p) => p.simplified === '汉' && p.traditional === '漢'));
  assert.ok(pairs.some((p) => p.simplified === '国' && p.traditional === '國'));
});

test('parseAppRoute and buildAppPath map all 5 dedicated feature URLs bidirectionally', () => {
  assert.deepEqual(parseAppRoute('/pinyin'), { view: 'dictionary', subTab: 'pinyin-chart' });
  assert.deepEqual(parseAppRoute('/tools/hanzi-sticker-match'), { view: 'practice', subTab: 'match' });
  assert.deepEqual(parseAppRoute('/poetry'), { view: 'curriculum', subTab: 'poetry' });
  assert.deepEqual(parseAppRoute('/traditional'), { view: 'dictionary', subTab: 'traditional' });
  assert.deepEqual(parseAppRoute('/worksheets/chinese-writing-paper'), {
    view: 'worksheets',
    subTab: 'generator',
    worksheetMode: 'blank-paper',
  });

  assert.equal(buildAppPath('dictionary', 'pinyin-chart'), '/pinyin');
  assert.equal(buildAppPath('practice', 'match'), '/tools/hanzi-sticker-match');
  assert.equal(buildAppPath('curriculum', 'poetry'), '/poetry');
  assert.equal(buildAppPath('dictionary', 'traditional'), '/traditional');
  assert.equal(
    buildAppPath('worksheets', 'generator', 'blank-paper'),
    '/worksheets/chinese-writing-paper'
  );
});

test('buildAuthenticTextbookLessons builds non-duplicating topic-accurate lessons across all 8 series', () => {
  const rawVocab = JSON.parse(readFileSync('public/data/hsk-vocab.json', 'utf8')) as [
    string,
    string,
    string,
    string,
    number,
    number,
    string,
  ][];
  const vocab: HskVocabEntry[] = rawVocab.map((t) => ({
    simplified: t[0],
    traditional: t[1],
    pinyin: t[2],
    meaning: t[3],
    hsk3: t[4],
    hsk2: t[5],
    radical: t[6],
  }));

  // 1. HSK Standard Course Book 1 Lesson 1 must open with 你好 greetings (not alphabetical 爱/八/爸爸)
  const hskStd = buildAuthenticTextbookLessons('hsk-standard-course', vocab);
  const hskBook1L1 = hskStd[0];
  assert.ok(hskBook1L1);
  assert.equal(hskBook1L1.chineseTitle, '你好');
  assert.ok(hskBook1L1.words.some((w) => w.word === '你好'));

  // Zero duplicate words within any single book across all 8 textbook series
  const allSeries = [
    'hsk-standard-course',
    'new-hsk-course',
    'integrated-chinese',
    'hanyu-jiaocheng',
    'developing-chinese',
    'bct-standard-course',
    'kuaile-hanyu',
    'short-term-spoken-chinese',
  ];

  for (const seriesId of allSeries) {
    const lessons = buildAuthenticTextbookLessons(seriesId, vocab);
    assert.ok(lessons.length >= 10, `${seriesId} should generate at least 10 lessons`);
    const byBook = new Map<string, Set<string>>();
    for (const lesson of lessons) {
      assert.ok(lesson.words.length > 0, `${seriesId} ${lesson.id} should not be empty`);
      const seen = byBook.get(lesson.bookLabel) ?? new Set<string>();
      for (const w of lesson.words) {
        assert.ok(!seen.has(w.word), `Duplicate word ${w.word} in ${seriesId} ${lesson.bookLabel}`);
        seen.add(w.word);
      }
      byBook.set(lesson.bookLabel, seen);
    }
  }

  // 2. New HSK Course Band 1 covers all 300 HSK 1 words (+ canonical lesson phrases), Band 2 covers all 200 HSK 2 words
  const newHsk = buildAuthenticTextbookLessons('new-hsk-course', vocab);
  const band1Count = newHsk
    .filter((l) => l.bookLabel === 'Band 1 · 300 Words')
    .reduce((acc, l) => acc + l.words.length, 0);
  const band2Count = newHsk
    .filter((l) => l.bookLabel === 'Band 2 · 200 Words')
    .reduce((acc, l) => acc + l.words.length, 0);
  assert.ok(band1Count >= 300 && band1Count <= 340, `Unexpected Band 1 count: ${band1Count}`);
  assert.ok(band2Count >= 190 && band2Count <= 240, `Unexpected Band 2 count: ${band2Count}`);

  // 3. Integrated Chinese Vol 1 Lesson 1 starts with Greetings (问好)
  const ic = buildAuthenticTextbookLessons('integrated-chinese', vocab);
  assert.equal(ic[0].chineseTitle, '问好');

  // 4. BCT Standard Course stays business-focused
  const bct = buildAuthenticTextbookLessons('bct-standard-course', vocab);
  const bctWords = bct.flatMap((l) => l.words.map((w) => w.word));
  assert.ok(bctWords.some((w) => ['公司', '合同', '市场', '经济', '工作', '银行'].includes(w)));
});

test('getCompoundExamplesForChar and getScriptPairs surface rich real dictionary data', () => {
  const rawVocab = JSON.parse(readFileSync('public/data/hsk-vocab.json', 'utf8')) as [
    string,
    string,
    string,
    string,
    number,
    number,
    string,
  ][];
  const vocab: HskVocabEntry[] = rawVocab.map((t) => ({
    simplified: t[0],
    traditional: t[1],
    pinyin: t[2],
    meaning: t[3],
    hsk3: t[4],
    hsk2: t[5],
    radical: t[6],
  }));
  const fullDict = JSON.parse(readFileSync('public/data/hanzi-dict.json', 'utf8')) as FullHanziDict;

  const dragonExamples = getCompoundExamplesForChar('龙', vocab, [], 6);
  assert.ok(dragonExamples.length >= 2, '龙 should auto-populate real HSK compound words');
  assert.ok(dragonExamples.every((ex) => ex.word.includes('龙') && ex.word.length >= 2));

  const pairs = getScriptPairs(fullDict);
  assert.ok(pairs.length > 1100, `Expected >1,100 S/T pairs, got ${pairs.length}`);
  assert.ok(
    pairs.every((p) => !p.meaning.includes('Standard Chinese character')),
    'No script pair should have a placeholder meaning'
  );
});

test('zero-API Mandarin audio normalizes Hanzi and tone-marked Pinyin syllables accurately', () => {
  assert.equal(normalizePinyinTokenToNumeric('mā'), 'ma1');
  assert.equal(normalizePinyinTokenToNumeric('nǚ'), 'nv3');
  assert.equal(normalizePinyinTokenToNumeric('lǜ'), 'lv4');
  assert.equal(normalizePinyinTokenToNumeric('lüè'), 'lve4');
  assert.equal(normalizePinyinTokenToNumeric('ma0'), 'ma5');
  assert.equal(normalizePinyinTokenToNumeric('jū'), 'ju1');
  assert.equal(normalizePinyinTokenToNumeric('jv1'), 'ju1');

  assert.deepEqual(textToNumericSyllables('永'), ['yong3']);
  assert.deepEqual(textToNumericSyllables('清'), ['qing1']);
  assert.deepEqual(textToNumericSyllables('女'), ['nv3']);
  assert.deepEqual(textToNumericSyllables('绿'), ['lv4']);
  assert.deepEqual(textToNumericSyllables('学习'), ['xue2', 'xi2']);
  assert.deepEqual(textToNumericSyllables('中国'), ['zhong1', 'guo2']);
  assert.deepEqual(textToNumericSyllables('nǐ hǎo'), ['ni3', 'hao3']);
});

test('zero-API Mandarin audio maps CDN URLs cleanly across tones, ü/uu, neutral tone 5, and voices', () => {
  const koreNv3 = buildSyllableAudioUrls('nv3', 'Kore');
  assert.equal(
    koreNv3[0],
    'https://cdn.jsdelivr.net/gh/hugolpz/audio-cmn@master/64k/syllabs/cmn-nv3.mp3'
  );
  assert.equal(
    koreNv3[1],
    'https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3/nuu3.mp3'
  );

  const puckLv4 = buildSyllableAudioUrls('lv4', 'Puck');
  assert.equal(
    puckLv4[0],
    'https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3/luu4.mp3'
  );
  assert.equal(
    puckLv4[1],
    'https://cdn.jsdelivr.net/gh/hugolpz/audio-cmn@master/64k/syllabs/cmn-lv4.mp3'
  );

  // Neutral tone 5 must route to davinfifield first and include tone-1 fallback
  const neutralMa = buildSyllableAudioUrls('ma5', 'Kore');
  assert.equal(
    neutralMa[0],
    'https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound@master/mp3/ma5.mp3'
  );
  assert.ok(neutralMa.some((u) => u.endsWith('/cmn-ma1.mp3')));

  assert.equal(
    buildHskWordAudioUrl('学习'),
    `https://cdn.jsdelivr.net/gh/hugolpz/audio-cmn@master/64k/hsk/cmn-${encodeURIComponent('学习')}.mp3`
  );
});

test('HSK grammar sentence construction evaluates primary, alternate, incomplete, and wrong orders accurately', () => {
  const correct = evaluateSentenceConstruction(
    ['我', '昨天', '写了', '二十个', '汉字', '。'],
    ['昨天', '我', '写了', '二十个', '汉字', '。'],
    [['我', '昨天', '写了', '二十个', '汉字', '。']]
  );
  assert.equal(correct.isComplete, true);
  assert.equal(correct.isCorrect, true);

  const wrong = evaluateSentenceConstruction(
    ['我', '把', '放在', '这杯茶', '桌子上', '。'],
    ['请', '把', '这杯茶', '放在', '桌子上', '。']
  );
  assert.equal(wrong.isComplete, true);
  assert.equal(wrong.isCorrect, false);

  const incomplete = evaluateSentenceConstruction(
    ['请', '把'],
    ['请', '把', '这杯茶', '放在', '桌子上', '。']
  );
  assert.equal(incomplete.isComplete, false);
  assert.equal(incomplete.isCorrect, false);

  const scrambled = scrambleExerciseTokens(['她', '是', '我的', '汉语老师', '。'], 'seed-1');
  assert.equal(scrambled.length, 5);
  assert.notDeepEqual(scrambled, ['她', '是', '我的', '汉语老师', '。']);
});

test('Graded reading unfamiliar vocabulary highlighting adapts to learner HSK mastery, known words, and SRS', () => {
  const story = GRADED_READINGS.find((r) => r.id === 'hsk1-morning-cafe');
  assert.ok(story);

  const hsk1MasterCtx = {
    masteredHskLevel: 1,
    knownWords: new Set<string>(),
    flaggedUnknownWords: new Set<string>(),
    srsMap: {},
  };

  // Words tagged HSK 2 inside an HSK 1 story (e.g., 旁边, 咖啡店, 安静) are automatically highlighted
  const covBefore = computeReadingCoverage(story, hsk1MasterCtx);
  assert.ok(covBefore.unfamiliarUniqueWords >= 3);
  assert.ok(covBefore.unfamiliarTokens.some((tok) => tok.text === '安静'));
  assert.ok(covBefore.knownPercentage > 50 && covBefore.knownPercentage < 100);

  // Marking 安静 as known immediately removes it from unfamiliar vocabulary
  const afterKnowCtx = {
    ...hsk1MasterCtx,
    knownWords: new Set(['安静']),
  };
  const covAfter = computeReadingCoverage(story, afterKnowCtx);
  assert.equal(covAfter.unfamiliarUniqueWords, covBefore.unfamiliarUniqueWords - 1);
  assert.equal(
    isTokenUnfamiliar(
      { text: '安静', pinyin: 'ānjìng', meaning: 'quiet', hsk: 2 },
      afterKnowCtx
    ),
    false
  );

  // Mature SRS characters (>= 2 repetitions) are treated as familiar
  const srsCtx = {
    ...hsk1MasterCtx,
    srsMap: {
      安: { char: '安', intervalDays: 6, ease: 2.5, repetitions: 2, nextReviewAt: 0 },
      静: { char: '静', intervalDays: 6, ease: 2.5, repetitions: 3, nextReviewAt: 0 },
    },
  };
  assert.equal(
    isTokenUnfamiliar({ text: '安静', pinyin: 'ānjìng', meaning: 'quiet', hsk: 2 }, srsCtx),
    false
  );
});

test('HSK grammar and graded reading datasets cover all 7 HSK bands with complete 112-pattern grammar syllabus', () => {
  assert.deepEqual(parseAppRoute('/grammar'), { view: 'curriculum', subTab: 'grammar' });
  assert.deepEqual(parseAppRoute('/reading'), { view: 'curriculum', subTab: 'reading' });
  assert.equal(buildAppPath('curriculum', 'grammar'), '/grammar');
  assert.equal(buildAppPath('curriculum', 'reading'), '/reading');

  assert.equal(HSK_GRAMMAR_PATTERNS.length, 112, 'Expected complete 112-pattern HSK 1–9 grammar syllabus');
  const seenPatternIds = new Set<string>();
  const seenExerciseIds = new Set<string>();
  const punctSet = new Set(['。', '？', '！', '，', '、', '；', '：']);

  for (let lv = 1; lv <= 7; lv += 1) {
    const grammarForBand = HSK_GRAMMAR_PATTERNS.filter((p) => p.hskLevel === lv);
    assert.equal(grammarForBand.length, 16, `Expected exactly 16 grammar patterns for HSK band ${lv}`);
    for (const p of grammarForBand) {
      assert.ok(!seenPatternIds.has(p.id), `Duplicate grammar pattern ID: ${p.id}`);
      seenPatternIds.add(p.id);
      assert.ok(p.category && p.category.trim().length > 0, `Missing category on ${p.id}`);
      assert.ok(p.explanation.trim().length > 20, `Explanation too short on ${p.id}`);
      assert.ok(p.formulaParts.length >= 2, `Missing formula parts on ${p.id}`);
      assert.ok(p.examples.length >= 2, `Expected >= 2 examples on ${p.id}`);
      assert.ok(p.commonMistakes.length >= 1, `Expected >= 1 common mistake on ${p.id}`);
      assert.ok(p.exercises.length >= 1, `Expected >= 1 exercise on ${p.id}`);
      for (const ex of p.exercises) {
        assert.ok(!seenExerciseIds.has(ex.id), `Duplicate exercise ID: ${ex.id}`);
        seenExerciseIds.add(ex.id);
        assert.ok(ex.correctOrder.length >= 3, `Too few blocks in ${ex.id}`);
        for (const chunk of ex.correctOrder) {
          assert.ok(
            chunk in ex.chunkPinyin,
            `Missing chunkPinyin key "${chunk}" in exercise ${ex.id}`
          );
          if (!punctSet.has(chunk)) {
            assert.ok(
              ex.chunkPinyin[chunk].trim().length > 0,
              `Empty pinyin for non-punctuation chunk "${chunk}" in ${ex.id}`
            );
          }
        }
        const scrambled = scrambleExerciseTokens(ex.correctOrder, ex.id);
        assert.equal(scrambled.length, ex.correctOrder.length);
        const evalRes = evaluateSentenceConstruction(
          ex.correctOrder,
          ex.correctOrder,
          ex.alternateOrders
        );
        assert.equal(evalRes.isComplete, true);
        assert.equal(evalRes.isCorrect, true);
      }
    }

    const readingsForBand = GRADED_READINGS.filter((r) => r.hskLevel === lv);
    assert.ok(readingsForBand.length >= 2, `Expected >= 2 graded readings for HSK band ${lv}`);
    for (const r of readingsForBand) {
      assert.ok(r.sentences.length >= 3);
      assert.ok(r.questions.length >= 3);
      for (const q of r.questions) {
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      }
    }
  }
});

test('readingCorpusEngine serves 100 progressively tougher graded readings per HSK level (700 total)', () => {
  assert.equal(READINGS_PER_HSK_LEVEL, 100);
  assert.equal(TOTAL_GRADED_READINGS_COUNT, 700);

  let totalReadings = 0;
  const globalIds = new Set<string>();

  for (let lv = 1; lv <= 7; lv += 1) {
    const stories = getReadingsForHskLevel(lv);
    assert.equal(stories.length, 100, `HSK band ${lv} must have exactly 100 readings`);
    totalReadings += stories.length;

    const titlesInBand = new Set<string>();
    const tierCharTotals: Record<string, number[]> = {
      'Warm-Up': [],
      Core: [],
      Expanding: [],
      Stretch: [],
      Mastery: [],
    };
    const tierSentenceTotals: Record<string, number[]> = {
      'Warm-Up': [],
      Core: [],
      Expanding: [],
      Stretch: [],
      Mastery: [],
    };

    stories.forEach((story, index) => {
      const expectedNum = index + 1;
      assert.equal(story.hskLevel, lv);
      assert.equal(story.storyNumber, expectedNum);
      assert.equal(story.difficultyScore, expectedNum);
      assert.ok(!globalIds.has(story.id), `Duplicate global story ID: ${story.id}`);
      globalIds.add(story.id);

      assert.ok(
        !titlesInBand.has(story.titleChinese),
        `Duplicate title in HSK ${lv}: ${story.titleChinese}`
      );
      titlesInBand.add(story.titleChinese);

      assert.ok(story.difficultyTier && story.difficultyTier in tierCharTotals);
      assert.ok((story.wordCount ?? 0) >= 30, `Story ${story.id} too short: ${story.wordCount}`);
      tierCharTotals[story.difficultyTier].push(story.wordCount ?? 0);
      tierSentenceTotals[story.difficultyTier].push(story.sentences.length);

      // Every sentence must have valid clickable tokens & English translation
      const minSentences = expectedNum <= 2 ? 3 : 4;
      assert.ok(
        story.sentences.length >= minSentences,
        `Story ${story.id} needs >= ${minSentences} sentences`
      );
      for (const s of story.sentences) {
        assert.ok(s.english.trim().length > 5);
        for (const tok of s.tokens) {
          if (!tok.isPunctuation) {
            assert.ok(tok.text.trim().length > 0);
            assert.ok(tok.pinyin.trim().length > 0, `Missing pinyin on ${tok.text} in ${story.id}`);
            assert.ok(
              tok.meaning.trim().length > 0,
              `Missing meaning on ${tok.text} in ${story.id}`
            );
            assert.ok(
              !tok.text.includes('“') && !tok.text.includes('”'),
              `Punctuation embedded in clickable token ${tok.text} in ${story.id}`
            );
          }
        }
      }

      // Every story must have 3 comprehension questions with 4 unique options
      assert.equal(story.questions.length, 3);
      for (const q of story.questions) {
        assert.equal(q.options.length, 4, `Expected 4 options in ${story.id} ${q.id}`);
        assert.equal(
          new Set(q.options).size,
          4,
          `Expected 4 distinct options in ${story.id} ${q.id}: ${q.options.join(' | ')}`
        );
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      }
    });

    // Verify monotonic toughness escalation across all 5 tiers (Warm-Up -> Core -> Expanding -> Stretch -> Mastery)
    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const tiers = ['Warm-Up', 'Core', 'Expanding', 'Stretch', 'Mastery'] as const;
    for (let i = 0; i < tiers.length - 1; i += 1) {
      const curr = tiers[i];
      const next = tiers[i + 1];
      assert.ok(
        avg(tierCharTotals[curr]) < avg(tierCharTotals[next]),
        `HSK ${lv} avg char count should rise from ${curr} (${avg(tierCharTotals[curr]).toFixed(1)}) to ${next} (${avg(tierCharTotals[next]).toFixed(1)})`
      );
      assert.ok(
        avg(tierSentenceTotals[curr]) < avg(tierSentenceTotals[next]),
        `HSK ${lv} avg sentence count should rise from ${curr} to ${next}`
      );
    }
  }

  assert.equal(totalReadings, 700);
});

test('getExampleSentencesForChar returns 5 diverse sentence types for curated, traditional, and arbitrary characters', () => {
  const fullDict = JSON.parse(readFileSync('public/data/hanzi-dict.json', 'utf8')) as FullHanziDict;

  // 1. Curated character 清
  const qingEntry = resolveHanziEntry('清', undefined, fullDict);
  assert.ok(qingEntry);
  const qingSentences = getExampleSentencesForChar(qingEntry, qingEntry.examples, fullDict);
  assert.equal(qingSentences.length, 5);
  assert.equal(new Set(qingSentences.map((s) => s.type)).size, 5);
  assert.ok(qingSentences.some((s) => s.type === 'Negative'));
  assert.ok(qingSentences.some((s) => s.type === 'Question'));
  assert.ok(qingSentences.every((s) => s.chinese.includes('清') && s.pinyin.length > 0 && s.english.length > 0));

  // 2. Traditional variant 龍 maps to curated 龙 set and converts cleanly to Traditional
  const tradLong = resolveHanziEntry('龍', undefined, fullDict);
  assert.ok(tradLong);
  const tradSentences = getExampleSentencesForChar(tradLong, [], fullDict);
  assert.equal(tradSentences.length, 5);
  assert.ok(tradSentences.every((s) => s.chinese.includes('龍')));

  // 3. Arbitrary non-curated character (e.g. 桥) synthesizes 5 natural sentences with tone-marked Pinyin
  const qiaoEntry = resolveHanziEntry('桥', undefined, fullDict);
  assert.ok(qiaoEntry);
  const qiaoSentences = getExampleSentencesForChar(
    qiaoEntry,
    [{ word: '桥梁', pinyin: 'qiáo liáng', meaning: 'bridge' }],
    fullDict
  );
  assert.equal(qiaoSentences.length, 5);
  assert.equal(new Set(qiaoSentences.map((s) => s.type)).size, 5);
  assert.ok(qiaoSentences.every((s) => s.pinyin.length > 0 && s.english.length > 0));
});

test('Language Studio datasets cover idioms, synonyms (觉得/认为/以为), collocations, classical, 4 academic tracks, and formal/informal', () => {
  assert.ok(CHINESE_IDIOMS.length >= 15);
  assert.ok(CHINESE_IDIOMS.every((i) => i.origin.length > 20 && i.examples.length === 2));

  const juedeSet = SYNONYM_COMPARISONS.find((s) => s.id === 'juede-renwei-yiwei');
  assert.ok(juedeSet, 'Must include 觉得 vs 认为 vs 以为 synonym set');
  assert.equal(juedeSet.words.length, 3);
  assert.ok(
    SYNONYM_COMPARISONS.every((set) =>
      set.quiz.every((q) => q.answerIndex >= 0 && q.answerIndex < q.options.length)
    )
  );

  assert.ok(COLLOCATION_ITEMS.length >= 18);
  assert.ok(COLLOCATION_ITEMS.every((c) => c.drillPrompt.includes('____') && c.distractors.length === 3));

  assert.equal(CLASSICAL_PARTICLES.length, 8);
  assert.ok(CLASSICAL_TEXTS.length >= 4);
  assert.ok(CLASSICAL_TEXTS.every((t) => t.lines.length >= 3 && t.keyGlosses.length >= 3));

  const domainIds = ACADEMIC_DOMAINS.map((d) => d.id);
  assert.deepEqual(domainIds, ['politics', 'economics', 'ir', 'research']);
  assert.ok(ACADEMIC_DOMAINS.every((d) => d.terms.length >= 6 && d.frames.length >= 2));

  assert.ok(REGISTER_PAIRS.length >= 16);
  assert.ok(REGISTER_TRANSFORMATIONS.length >= 6);
});

test('analyzeChineseEssay detects grammar mistakes, formal register upgrades, and generates clean improvedText', () => {
  const hsk2 = analyzeChineseEssay(SAMPLE_ESSAYS[0].text, 'standard');
  assert.ok(hsk2.grammarIssues.length >= 4, `Expected >=4 grammar issues in HSK 2 sample, got ${hsk2.grammarIssues.length}`);
  assert.ok(hsk2.improvedText.includes('我很累'), 'Should fix 我是很累 -> 我很累');
  assert.ok(hsk2.improvedText.includes('没去图书馆'), 'Should fix 没去了图书馆 -> 没去图书馆');
  assert.ok(hsk2.improvedText.includes('两个苹果'), 'Should fix 二个苹果 -> 两个苹果');
  assert.ok(!hsk2.improvedText.includes('比那部很长'), 'Should fix 比...很...');

  const formalEssay = analyzeChineseEssay(SAMPLE_ESSAYS[2].text, 'formal');
  assert.ok(formalEssay.registerIssues.length >= 4, 'Formal mode should flag casual expressions');
  assert.ok(formalEssay.improvedText.includes('诸多') || formalEssay.improvedText.includes('然而'));
  assert.ok(formalEssay.improvedText.includes('，'), 'Should replace ASCII comma with full-width ，');
  assert.ok(formalEssay.score < 90 && formalEssay.stats.chineseCharCount > 50);

  // Studio URL routing round-trips cleanly
  assert.deepEqual(parseAppRoute('/idioms'), { view: 'studio', subTab: 'idioms' });
  assert.deepEqual(parseAppRoute('/synonyms'), { view: 'studio', subTab: 'synonyms' });
  assert.deepEqual(parseAppRoute('/collocations'), { view: 'studio', subTab: 'collocations' });
  assert.deepEqual(parseAppRoute('/classical'), { view: 'studio', subTab: 'classical' });
  assert.deepEqual(parseAppRoute('/academic'), { view: 'studio', subTab: 'academic' });
  assert.deepEqual(parseAppRoute('/register'), { view: 'studio', subTab: 'register' });
  assert.deepEqual(parseAppRoute('/writing-assistant'), { view: 'studio', subTab: 'writing' });
  assert.equal(buildAppPath('studio', 'writing'), '/writing-assistant');
  assert.equal(buildAppPath('studio', 'synonyms'), '/synonyms');
});

test('searchVocabularyWords and resolveVocabularyWord find multi-character words like xihuan across pinyin, Hanzi, and English', () => {
  const rawVocab = JSON.parse(readFileSync('public/data/hsk-vocab.json', 'utf8')) as [
    string,
    string,
    string,
    string,
    number,
    number,
    string,
  ][];
  const vocab: HskVocabEntry[] = rawVocab.map((t) => ({
    simplified: t[0],
    traditional: t[1] || t[0],
    pinyin: t[2],
    meaning: t[3],
    hsk3: t[4],
    hsk2: t[5],
    radical: t[6],
  }));

  // 1. Joined, spaced, numbered-tone, tone-marked, Simplified, and Traditional queries for "喜欢"
  for (const query of ['xihuan', 'xi huan', 'xi3huan', 'xi3 huan', 'xǐhuan', '喜欢', '喜歡']) {
    const matches = searchVocabularyWords(query, vocab);
    assert.ok(matches.length > 0, `Expected matches for "${query}"`);
    assert.equal(matches[0].simplified, '喜欢', `Expected 喜欢 as #1 match for "${query}", got ${matches[0].simplified}`);
    assert.ok(matches[0].meaning.toLowerCase().includes('to like'), `Expected meaning for "${query}"`);
    assert.deepEqual(matches[0].chars, ['喜', '欢']);
  }

  // 2. Spaced pinyin with spaces in dataset ("nǐ hǎo" -> nihao / ni hao)
  assert.equal(searchVocabularyWords('nihao', vocab)[0]?.simplified, '你好');
  assert.equal(searchVocabularyWords('ni hao', vocab)[0]?.simplified, '你好');
  assert.equal(searchVocabularyWords('buhaoyisi', vocab)[0]?.simplified, '不好意思');

  // 3. ü / v / u normalization ("lvyou" and "luyou" both find "旅游")
  assert.equal(normalizePinyinCompact('lǚyóu').vKey, 'lvyou');
  assert.equal(normalizePinyinCompact('lǚyóu').uKey, 'luyou');
  assert.equal(searchVocabularyWords('lvyou', vocab)[0]?.simplified, '旅游');
  assert.equal(searchVocabularyWords('luyou', vocab)[0]?.simplified, '旅游');

  // 4. English meaning lookup returns multi-character words cleanly
  const likeMatches = searchVocabularyWords('like', vocab);
  assert.ok(likeMatches.some((m) => m.simplified === '喜欢'), 'English "like" should match 喜欢');

  // 5. resolveVocabularyWord returns exact lexicon entry and live fallback for non-HSK compounds
  const exact = resolveVocabularyWord('喜欢', vocab);
  assert.ok(exact);
  assert.equal(exact.traditional, '喜歡');
  assert.ok(exact.meaning.includes('to like'));

  const fallback = resolveVocabularyWord('奶茶', vocab, null);
  assert.ok(fallback);
  assert.equal(fallback.simplified, '奶茶');
  assert.deepEqual(fallback.chars, ['奶', '茶']);
  assert.ok(fallback.pinyin.length > 0);
});

