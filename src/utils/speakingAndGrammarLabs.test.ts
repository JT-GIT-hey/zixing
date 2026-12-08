import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MINIMAL_PAIRS,
  SPEAKING_SHADOW_PROMPTS,
  TONE_COMBINATION_MATRIX,
  TONE_SANDHI_RULES,
} from '../data/speakingToneData';
import {
  evaluateMandarinSpeech,
  getToneContourPath,
} from './speakingToneLogic';
import {
  COMPLEMENT_DRILL_QUESTIONS,
  MEASURE_DRILL_QUESTIONS,
  MEASURE_WORD_ENTRIES,
  VERB_COMPLEMENT_ENTRIES,
} from '../data/measureAndComplementData';
import {
  fillBlankSentence,
  filterComplementDrills,
  filterMeasureDrills,
  filterMeasureWords,
  filterVerbComplements,
  recordDrillOutcome,
} from './measureAndComplementLogic';

test('evaluateMandarinSpeech scores exact matches, tone mismatches, and missed syllables accurately', () => {
  const exact = evaluateMandarinSpeech('我很喜欢学习汉语。', '我很喜欢学习汉语');
  assert.equal(exact.overallScore, 100);
  assert.equal(exact.toneAccuracyPct, 100);
  assert.equal(exact.toneMismatchCount, 0);
  assert.equal(exact.missedCount, 0);

  // Tone drift: 买 (mǎi, tone 3) vs 卖 (mài, tone 4) -> same syllable base, different tone
  const toneSlip = evaluateMandarinSpeech('我想买一杯咖啡。', '我想卖一杯咖啡');
  assert.equal(toneSlip.toneMismatchCount, 1);
  assert.equal(toneSlip.missedCount, 0);
  const slipToken = toneSlip.tokens.find((t) => t.targetChar === '买');
  assert.ok(slipToken);
  assert.equal(slipToken.status, 'tone-mismatch');
  assert.equal(slipToken.spokenChar, '卖');

  // Empty spoken text
  const empty = evaluateMandarinSpeech('你好', '');
  assert.equal(empty.overallScore, 0);
  assert.equal(empty.missedCount, 2);

  // Chao tone contour helper returns valid SVG paths for all 5 tone values
  for (const t of [1, 2, 3, 4, 0] as const) {
    const c = getToneContourPath(t);
    assert.ok(c.path.startsWith('M '));
    assert.ok(c.label.length > 0);
  }
});

test('Speaking & Tone datasets have complete tone matrix, minimal pairs, prompts, and sandhi rules', () => {
  assert.equal(TONE_COMBINATION_MATRIX.length, 20);
  assert.equal(MINIMAL_PAIRS.length, 16);
  assert.ok(SPEAKING_SHADOW_PROMPTS.length >= 15);
  assert.equal(TONE_SANDHI_RULES.length, 3);
  assert.ok(TONE_COMBINATION_MATRIX.some((t) => t.word === '你好' && Boolean(t.sandhiNote)));
});

test('Measure Word and Verb-Complement corpora and drill logic are valid and complete', () => {
  assert.ok(MEASURE_WORD_ENTRIES.length >= 30);
  assert.ok(VERB_COMPLEMENT_ENTRIES.length >= 20);
  assert.ok(MEASURE_DRILL_QUESTIONS.length >= 20);
  assert.ok(COMPLEMENT_DRILL_QUESTIONS.length >= 16);

  for (const q of MEASURE_DRILL_QUESTIONS) {
    assert.ok(q.sentenceWithBlank.includes('____'), `Missing blank in ${q.id}`);
    assert.ok(q.options.includes(q.correct), `Correct option missing in ${q.id}`);
    assert.equal(new Set(q.options).size, 4, `Duplicate options in ${q.id}`);
    assert.ok(!fillBlankSentence(q.sentenceWithBlank, q.correct).includes('____'));
  }

  for (const q of COMPLEMENT_DRILL_QUESTIONS) {
    assert.ok(q.sentenceWithBlank.includes('____'), `Missing blank in ${q.id}`);
    assert.ok(q.options.includes(q.correct), `Correct option missing in ${q.id}`);
    assert.equal(new Set(q.options).size, 4, `Duplicate options in ${q.id}`);
  }

  // Filtering checks
  const ticketMatches = filterMeasureWords('All', 'ticket');
  assert.ok(ticketMatches.some((m) => m.char === '张'));
  const horseMatches = filterMeasureWords('People & Animals', 'horse');
  assert.equal(horseMatches[0]?.char, '匹');

  const potentialComplements = filterVerbComplements('Potential (可能补语)', '');
  assert.ok(potentialComplements.length >= 5);
  assert.ok(filterMeasureDrills('Flat & Bound').length >= 3);
  assert.ok(filterComplementDrills('Directional (趋向补语)').length >= 4);

  // Mastery progression
  const start = {
    masteredMeasureIds: [],
    masteredComplementIds: [],
    measureCorrect: 0,
    measureAttempts: 0,
    complementCorrect: 0,
    complementAttempts: 0,
  };
  const next1 = recordDrillOutcome(start, 'measure', 'md-01', true);
  assert.deepEqual(next1.masteredMeasureIds, ['md-01']);
  assert.equal(next1.measureCorrect, 1);
  assert.equal(next1.measureAttempts, 1);

  const next2 = recordDrillOutcome(next1, 'complement', 'cd-01', false);
  assert.deepEqual(next2.masteredComplementIds, []);
  assert.equal(next2.complementAttempts, 1);
});
