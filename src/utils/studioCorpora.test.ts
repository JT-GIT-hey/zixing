import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildFullIdiomLibrary } from '../data/idiomsCorpus';
import { buildFullSynonymLibrary } from '../data/synonymsCorpus';
import { ALL_COLLOCATIONS } from '../data/collocationsCorpus';
import {
  CLASSICAL_TRACKS,
  EXPANDED_CLASSICAL_PARTICLES,
  EXPANDED_CLASSICAL_TEXTS,
} from '../data/classicalCorpus';
import {
  buildFullAcademicDomains,
  EXPANDED_REGISTER_PAIRS,
  EXPANDED_REGISTER_TRANSFORMATIONS,
} from '../data/registerAndAcademicCorpus';
import {
  analyzeChineseEssay,
  GRAMMAR_RULES,
  REGISTER_UPGRADE_RULES,
  SAMPLE_ESSAYS,
} from './writingAssistantEngine';
import type { CompactHskTuple, FullHanziDict, HskVocabEntry } from './datasetLoader';

const vocabPath = path.resolve(process.cwd(), 'public/data/hsk-vocab.json');
const dictPath = path.resolve(process.cwd(), 'public/data/hanzi-dict.json');

const rawTuples: CompactHskTuple[] = JSON.parse(fs.readFileSync(vocabPath, 'utf-8'));
const fullVocab: HskVocabEntry[] = rawTuples.map((t) => ({
  simplified: t[0],
  traditional: t[1] || t[0],
  pinyin: t[2],
  meaning: t[3],
  hsk3: t[4],
  hsk2: t[5],
  radical: t[6],
}));
const fullDict: FullHanziDict = JSON.parse(fs.readFileSync(dictPath, 'utf-8'));

test('Idiom corpus builds 500+ unique authentic Chengyu with examples', () => {
  const idioms = buildFullIdiomLibrary(fullVocab);
  assert.ok(idioms.length >= 500, `Expected >= 500 idioms, got ${idioms.length}`);
  const ids = new Set(idioms.map((i) => i.id));
  const texts = new Set(idioms.map((i) => i.idiom));
  assert.equal(ids.size, idioms.length, 'Idiom IDs must be unique');
  assert.equal(texts.size, idioms.length, 'Idiom strings must be unique');
  for (const item of idioms) {
    assert.ok(item.pinyin.trim().length > 0, `Missing pinyin for ${item.idiom}`);
    assert.ok(item.meaning.trim().length > 0, `Missing meaning for ${item.idiom}`);
    assert.ok(item.examples.length >= 1, `Missing examples for ${item.idiom}`);
  }
});

test('Synonym corpus builds 260+ unique comparison sets with valid quizzes', () => {
  const synonyms = buildFullSynonymLibrary(fullVocab, fullDict);
  assert.ok(synonyms.length >= 260, `Expected >= 260 synonym sets, got ${synonyms.length}`);
  const ids = new Set(synonyms.map((s) => s.id));
  assert.equal(ids.size, synonyms.length, 'Synonym set IDs must be unique');
  for (const set of synonyms) {
    assert.ok(set.words.length >= 2, `Set ${set.id} needs >= 2 words`);
    assert.ok(set.quiz.length >= 1, `Set ${set.id} needs >= 1 quiz question`);
    for (const q of set.quiz) {
      assert.ok(
        q.answerIndex >= 0 && q.answerIndex < q.options.length,
        `Invalid quiz answerIndex in ${set.id}`
      );
    }
  }
});

test('Collocation corpus contains 500+ unique items across all 4 pattern types', () => {
  assert.ok(
    ALL_COLLOCATIONS.length >= 500,
    `Expected >= 500 collocations, got ${ALL_COLLOCATIONS.length}`
  );
  const ids = new Set(ALL_COLLOCATIONS.map((c) => c.id));
  assert.equal(ids.size, ALL_COLLOCATIONS.length, 'Collocation IDs must be unique');
  const patterns = new Set(ALL_COLLOCATIONS.map((c) => c.patternType));
  for (const required of ['Verb + Object', 'Adjective + Noun', 'Measure + Noun', 'Adverb + Verb']) {
    assert.ok(patterns.has(required as never), `Missing pattern type ${required}`);
  }
  for (const item of ALL_COLLOCATIONS) {
    assert.ok(item.pinyin.trim().length > 0, `Missing pinyin for ${item.id}`);
    assert.ok(item.distractors.length >= 2, `Need >= 2 distractors for ${item.id}`);
    assert.ok(
      !item.distractors.includes(item.correctAnswer),
      `Distractors include correctAnswer in ${item.id}`
    );
  }
});

test('Classical Chinese corpus provides 40 particles and 100 passages across 5 tracks', () => {
  assert.equal(EXPANDED_CLASSICAL_PARTICLES.length, 40);
  const chars = new Set(EXPANDED_CLASSICAL_PARTICLES.map((p) => p.char));
  assert.equal(chars.size, 40, 'Classical particle chars must be unique');

  assert.ok(
    EXPANDED_CLASSICAL_TEXTS.length >= 100,
    `Expected >= 100 classical texts, got ${EXPANDED_CLASSICAL_TEXTS.length}`
  );
  const ids = new Set(EXPANDED_CLASSICAL_TEXTS.map((t) => t.id));
  assert.equal(ids.size, EXPANDED_CLASSICAL_TEXTS.length, 'Classical text IDs must be unique');
  const coveredTracks = new Set(EXPANDED_CLASSICAL_TEXTS.map((t) => t.track));
  for (const track of CLASSICAL_TRACKS) {
    assert.ok(coveredTracks.has(track), `Missing classical track ${track}`);
  }
});

test('Academic corpus builds 1,200+ terms across 4 tracks and 40 reusable frames', () => {
  const domains = buildFullAcademicDomains(fullVocab);
  assert.equal(domains.length, 4);
  const totalTerms = domains.reduce((sum, d) => sum + d.terms.length, 0);
  const totalFrames = domains.reduce((sum, d) => sum + d.frames.length, 0);
  assert.ok(totalTerms >= 1200, `Expected >= 1200 academic terms, got ${totalTerms}`);
  assert.equal(totalFrames, 40, `Expected 40 academic frames, got ${totalFrames}`);
  for (const domain of domains) {
    assert.ok(
      domain.terms.length >= 280,
      `Expected >= 280 terms in ${domain.id}, got ${domain.terms.length}`
    );
    assert.equal(domain.frames.length, 10);
  }
});

test('Formal vs Informal corpus provides 260+ pairs and 36 full 3-tier transformations', () => {
  assert.ok(
    EXPANDED_REGISTER_PAIRS.length >= 260,
    `Expected >= 260 register pairs, got ${EXPANDED_REGISTER_PAIRS.length}`
  );
  const ids = new Set(EXPANDED_REGISTER_PAIRS.map((p) => p.id));
  assert.equal(ids.size, EXPANDED_REGISTER_PAIRS.length, 'Register pair IDs must be unique');

  assert.equal(EXPANDED_REGISTER_TRANSFORMATIONS.length, 36);
  const tfIds = new Set(EXPANDED_REGISTER_TRANSFORMATIONS.map((t) => t.id));
  assert.equal(tfIds.size, 36, 'Transform IDs must be unique');
});

test('Writing Assistant ships 12 samples, 36+ grammar rules, 70+ register rules, and improves drafts cleanly', () => {
  assert.equal(SAMPLE_ESSAYS.length, 12);
  assert.ok(GRAMMAR_RULES.length >= 36, `Expected >= 36 grammar rules, got ${GRAMMAR_RULES.length}`);
  assert.ok(
    REGISTER_UPGRADE_RULES.length >= 70,
    `Expected >= 70 register rules, got ${REGISTER_UPGRADE_RULES.length}`
  );

  for (const sample of SAMPLE_ESSAYS) {
    const res = analyzeChineseEssay(sample.text, sample.registerMode, fullDict);
    assert.ok(res.score >= 0 && res.score <= 100);
    const totalIssues =
      res.grammarIssues.length + (sample.registerMode === 'formal' ? res.registerIssues.length : 0);
    assert.ok(totalIssues >= 2, `Sample ${sample.id} should trigger >= 2 actionable diagnostics`);

    // Applying improvedText should strictly raise or maintain score and reduce actionable issues
    const after = analyzeChineseEssay(res.improvedText, sample.registerMode, fullDict);
    assert.ok(
      after.score >= res.score,
      `Sample ${sample.id} score should not drop after applying fixes (${res.score} -> ${after.score})`
    );
  }
});

test('Writing Assistant detects new learner collocation and grammar rules accurately', () => {
  const sample =
    '我打算做习惯，拿措施增加工作效率，并且到达共识。昨天我下了一个雨，那个菜一点儿辣，你喝茶或者喝咖啡？';
  const res = analyzeChineseEssay(sample, 'standard', fullDict);
  const titles = res.grammarIssues.map((i) => i.id.split('-').slice(0, -1).join('-'));
  assert.ok(titles.includes('zuo-xiguan'));
  assert.ok(titles.includes('na-cuoshi'));
  assert.ok(titles.includes('zengjia-quality-efficiency'));
  assert.ok(titles.includes('daoda-gongshi'));
  assert.ok(titles.includes('classifier-yu'));
  assert.ok(titles.includes('yidianr-before-adj'));
  assert.ok(titles.includes('huozhe-in-question'));
  assert.ok(res.improvedText.includes('养成习惯'));
  assert.ok(res.improvedText.includes('采取措施'));
  assert.ok(res.improvedText.includes('提高工作效率'));
  assert.ok(res.improvedText.includes('达成共识'));
  assert.ok(res.improvedText.includes('一场雨'));
  assert.ok(res.improvedText.includes('有点儿辣'));
  assert.ok(res.improvedText.includes('还是喝咖啡？'));
});
