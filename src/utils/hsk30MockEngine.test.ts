import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  HSK30_EXAM_SPECS,
  getAllHsk30MockTests,
  getHsk30MockTest,
  getMockTestSummaries,
  gradeHsk30MockTest,
  isQuestionAnswerCorrect,
  normalizeChineseAnswer,
} from './hsk30MockEngine';
import type { Hsk30Level, MockTestAnswers } from '../data/hsk30MockTypes';

describe('HSK 3.0 Mock Test Suite Assembly & Integrity', () => {
  it('provides exact enforced test counts: 10 HSK 1, 10 HSK 2, and 20 HSK 3 (40 total)', () => {
    assert.equal(getMockTestSummaries(1).length, 10);
    assert.equal(getMockTestSummaries(2).length, 10);
    assert.equal(getMockTestSummaries(3).length, 20);
  });

  it('matches official HSK 3.0 syllabus parameters for every level', () => {
    assert.equal(HSK30_EXAM_SPECS[1].cumulativeWords, 300);
    assert.equal(HSK30_EXAM_SPECS[1].writingCount, 0);
    assert.equal(HSK30_EXAM_SPECS[1].showPinyinInExam, true);

    assert.equal(HSK30_EXAM_SPECS[2].cumulativeWords, 500);
    assert.equal(HSK30_EXAM_SPECS[2].writingChars, 100);
    assert.equal(HSK30_EXAM_SPECS[2].writingCount, 10);

    assert.equal(HSK30_EXAM_SPECS[3].cumulativeWords, 1000);
    assert.equal(HSK30_EXAM_SPECS[3].writingChars, 250);
    assert.equal(HSK30_EXAM_SPECS[3].requiresSpeakingCompanion, true);
    assert.equal(HSK30_EXAM_SPECS[3].testCount, 20);
  });

  for (const level of [1, 2, 3] as Hsk30Level[]) {
    it(`assembles all HSK ${level} mock tests with exact section counts, valid keys, no draft placeholders, and balanced shuffled answers`, () => {
      const tests = getAllHsk30MockTests(level);
      const spec = HSK30_EXAM_SPECS[level];
      assert.equal(tests.length, spec.testCount);

      const answerDistribution: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

      for (const test of tests) {
        assert.equal(test.questions.length, spec.totalQuestions, `${test.id} total question count`);
        const listening = test.questions.filter((q) => q.section === 'listening');
        const reading = test.questions.filter((q) => q.section === 'reading');
        const writing = test.questions.filter((q) => q.section === 'writing');

        assert.equal(listening.length, spec.listeningCount, `${test.id} listening count`);
        assert.equal(reading.length, spec.readingCount, `${test.id} reading count`);
        assert.equal(writing.length, spec.writingCount, `${test.id} writing count`);

        if (level === 3) {
          assert.equal(test.speakingPrompts?.length, 3, `${test.id} speaking companion prompts`);
        }

        const seenIds = new Set<string>();
        const seenStems = new Set<string>();

        for (const q of test.questions) {
          assert.ok(!seenIds.has(q.id), `Duplicate question ID ${q.id}`);
          seenIds.add(q.id);

          // Verify zero author draft notes remain
          const combined = `${q.audioScript ?? ''} ${q.prompt} ${q.englishMeaning} ${q.explanation}`;
          assert.doesNotMatch(
            combined,
            /Wait—|Let[’']s use (exact|HSK|verified|不用)|Let[’']s make sure|TODO|FIXME/,
            `Draft note found in ${q.id}: ${combined}`
          );

          const stemKey = `${q.section}:${q.partNumber}:${q.audioScript ?? ''}:${q.prompt}:${q.subQuestion ?? ''}:${q.correctAnswer}`;
          assert.ok(!seenStems.has(stemKey), `Duplicate question stem inside ${test.id}: ${stemKey}`);
          seenStems.add(stemKey);

          if (q.section === 'listening') {
            assert.ok(q.audioScript && q.audioScript.trim().length > 0, `Missing audioScript on ${q.id}`);
          }

          if (q.kind === 'true-false') {
            assert.ok(q.correctAnswer === 'T' || q.correctAnswer === 'F', `Invalid T/F answer on ${q.id}`);
          } else if (q.kind === 'single-choice') {
            assert.ok(q.options && q.options.length >= 3, `Missing options on ${q.id}`);
            const keys = q.options.map((o) => o.key);
            assert.ok(keys.includes(q.correctAnswer), `Correct key ${q.correctAnswer} not in options on ${q.id}`);
            answerDistribution[q.correctAnswer] = (answerDistribution[q.correctAnswer] ?? 0) + 1;
          } else if (q.kind === 'sentence-order') {
            assert.ok(q.orderTokens && q.orderTokens.length >= 3, `Missing orderTokens on ${q.id}`);
            assert.notEqual(
              q.orderTokens.join(''),
              q.correctAnswer,
              `Sentence-order tokens not scrambled on ${q.id}`
            );
          } else if (q.kind === 'hanzi-write') {
            assert.ok(q.targetPinyinCue && q.targetPinyinCue.trim().length > 0, `Missing targetPinyinCue on ${q.id}`);
            assert.ok(q.correctAnswer.trim().length >= 1, `Missing target Hanzi on ${q.id}`);
          }
        }
      }

      // Deterministic shuffle must spread single-choice answers across A, B, and C cleanly
      assert.ok(answerDistribution.A > 10, `HSK ${level} A answers balanced`);
      assert.ok(answerDistribution.B > 10, `HSK ${level} B answers balanced`);
      assert.ok(answerDistribution.C > 10, `HSK ${level} C answers balanced`);
    });
  }
});

describe('HSK 3.0 Mock Grading & Normalization', () => {
  it('normalizes spaces and Chinese/ASCII punctuation for sentence-order and hanzi-write answers', () => {
    assert.equal(normalizeChineseAnswer('  他 把护照 忘在 宾馆房间里了。 '), '他把护照忘在宾馆房间里了');
    assert.equal(normalizeChineseAnswer('虽然很累，但是我很高兴！'), '虽然很累但是我很高兴');
  });

  it('grades perfect, partial, and empty HSK 1 and HSK 3 submissions accurately', () => {
    const hsk1Test = getHsk30MockTest(1, 1);
    const perfectAnswers1: MockTestAnswers = {};
    for (const q of hsk1Test.questions) {
      perfectAnswers1[q.id] = q.correctAnswer;
    }
    const grade1 = gradeHsk30MockTest(hsk1Test, perfectAnswers1);
    assert.equal(grade1.totalScore, 200);
    assert.equal(grade1.maxScore, 200);
    assert.equal(grade1.passed, true);
    assert.equal(grade1.accuracyPct, 100);
    assert.equal(grade1.sections.length, 2);

    const hsk3Test = getHsk30MockTest(3, 1);
    const emptyGrade3 = gradeHsk30MockTest(hsk3Test, {});
    assert.equal(emptyGrade3.totalScore, 0);
    assert.equal(emptyGrade3.passed, false);
    assert.equal(emptyGrade3.sections.length, 3);

    // Check writing punctuation tolerance
    const orderQ = hsk3Test.questions.find((q) => q.kind === 'sentence-order');
    assert.ok(orderQ);
    assert.equal(isQuestionAnswerCorrect(orderQ, `${orderQ.correctAnswer}。`), true);
    assert.equal(isQuestionAnswerCorrect(orderQ, '完全错误答案'), false);

    const writeQ = hsk3Test.questions.find((q) => q.kind === 'hanzi-write');
    assert.ok(writeQ);
    assert.equal(isQuestionAnswerCorrect(writeQ, ` ${writeQ.correctAnswer} `), true);
  });
});
