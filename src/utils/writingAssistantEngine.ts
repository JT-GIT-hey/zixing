import type { FullHanziDict } from './datasetLoader';
import {
  analyzeHskText,
  extractChineseChars,
  type HskAnalysisResult,
} from './hanziLogic';

export type WritingRegisterMode = 'standard' | 'formal';

export interface WritingIssue {
  id: string;
  severity: 'error' | 'warning' | 'style';
  category: 'Grammar' | 'Word Choice' | 'Punctuation' | 'Formal Register';
  title: string;
  matchedText: string;
  replacement: string;
  explanation: string;
  startIndex: number;
  endIndex: number;
}

export interface CohesionTip {
  id: string;
  title: string;
  detail: string;
  suggestion: string;
}

export interface WritingAnalysisResult {
  originalText: string;
  improvedText: string;
  registerMode: WritingRegisterMode;
  score: number;
  grammarIssues: WritingIssue[];
  registerIssues: WritingIssue[];
  cohesionTips: CohesionTip[];
  stats: {
    chineseCharCount: number;
    uniqueCharCount: number;
    sentenceCount: number;
    avgSentenceLength: number;
    lexicalDiversityPct: number;
    hskSummary: HskAnalysisResult;
  };
}

export interface SampleEssay {
  id: string;
  title: string;
  level: string;
  registerMode: WritingRegisterMode;
  description: string;
  text: string;
}

export const SAMPLE_ESSAYS: SampleEssay[] = [
  {
    id: 'hsk2-weekend',
    title: 'My Weekend Plan (HSK 2)',
    level: 'HSK 2',
    registerMode: 'standard',
    description: 'Contains classic beginner mistakes: 是+很, 没+V+了, 二个, and 什么...吗.',
    text: '昨天我没去了图书馆，因为我是很累。我在家吃了二个苹果，然后看了中文电影。我觉得这部电影比那部很长。你想周末去哪里玩吗？',
  },
  {
    id: 'hsk4-study',
    title: 'Learning Chinese Reflections (HSK 4)',
    level: 'HSK 4',
    registerMode: 'standard',
    description: 'Contains 认真的学习 (的 vs 地), 越来越很, 只有...就, and 适合 vs 合适.',
    text: '刚开始学汉语的时候，我以为学汉字非常难。后来我每天认真的学习，汉语水平越来越很高。只有每天坚持练习，就能提高水平。我觉得这个方法很合适我，所以我每天都在复习，然后所以进步很快。',
  },
  {
    id: 'hsk5-city',
    title: 'Urban Green Mobility (HSK 5 Formal)',
    level: 'HSK 5',
    registerMode: 'formal',
    description: 'Formal essay with casual expressions (很多, 但是, 因为, 觉得, 马上) and English punctuation.',
    text: '现在很多大城市都有交通拥堵问题,我觉得政府应该马上解决。因为私家车非常多，但是地铁线路还不够，所以市民出行不方便。如果大家都能多坐公共交通，就可以帮城市减少污染。',
  },
  {
    id: 'hsk6-global',
    title: 'International Economic Cooperation (HSK 6)',
    level: 'HSK 6',
    registerMode: 'formal',
    description: 'Policy draft mixing formal terms with casual phrasing & a collocation error.',
    text: '在全球化背景下，各国在新能源领域保持合作极为重要。可是因为地缘因素，很多跨国企业面临挑战，他们需要增加自己的竞争水平。我以为只要各国秉持互利共赢原则，才能够达成广泛共识。',
  },
];

interface PatternRule {
  id: string;
  severity: 'error' | 'warning';
  category: 'Grammar' | 'Word Choice' | 'Punctuation';
  title: string;
  regex: RegExp;
  buildReplacement: (match: RegExpExecArray) => string;
  explanation: string;
}

const GRAMMAR_RULES: PatternRule[] = [
  {
    id: 'copula-shi-hen',
    severity: 'error',
    category: 'Grammar',
    title: 'Avoid 是 before 很 + Adjective',
    regex: /是(很|非常|特别|十分)([\u4e00-\u9fff]{1,2})(?=[，。！？、\s]|$)/g,
    buildReplacement: (m) => `${m[1]}${m[2]}`,
    explanation:
      'Chinese adjectives act as predicates with 很/非常 directly—do not insert 是 (say 我很累, not 我是很累).',
  },
  {
    id: 'mei-verb-le',
    severity: 'error',
    category: 'Grammar',
    title: 'Drop 了 when negating past actions with 没',
    regex: /(没|没有)(去|来|看|吃|买|写|学|做|说|听|喝|读|找|见|收到|参加|完成)了/g,
    buildReplacement: (m) => `${m[1]}${m[2]}`,
    explanation:
      'Because 没/没有 already indicates an action did not happen, remove the completion particle 了 (昨天我没去, not 没去了).',
  },
  {
    id: 'bu-you',
    severity: 'error',
    category: 'Grammar',
    title: 'Negate 有 with 没, never 不',
    regex: /不有/g,
    buildReplacement: () => '没有',
    explanation: 'The verb 有 is ALWAYS negated with 没 (没有), never 不有.',
  },
  {
    id: 'er-classifier',
    severity: 'error',
    category: 'Grammar',
    title: 'Use 两 (not 二) before measure words',
    regex: /(?<![一二三四五六七八九十百千万第])二(个|本|张|位|件|次|天|年|家|杯|瓶|条|座|篇|只|辆)/g,
    buildReplacement: (m) => `两${m[1]}`,
    explanation:
      'Before classifiers/measure words (个, 本, 天, 次, etc.), Chinese uses 两 rather than 二 (两个苹果, not 二个苹果).',
  },
  {
    id: 'bi-hen-adj',
    severity: 'error',
    category: 'Grammar',
    title: 'Do not use 很 inside a 比 comparison',
    regex: /(比[\u4e00-\u9fff]{1,6})很([\u4e00-\u9fff]{1,2})/g,
    buildReplacement: (m) => `${m[1]}${m[2]}得多`,
    explanation:
      '比 comparisons do not take 很 directly before the adjective—use 得多, 多了, or 更 instead (e.g. 比那部长得多).',
  },
  {
    id: 'yuelaiyue-hen',
    severity: 'error',
    category: 'Grammar',
    title: 'Drop 很 after 越来越',
    regex: /越来越(很|非常|特别)([\u4e00-\u9fff]{1,2})/g,
    buildReplacement: (m) => `越来越${m[2]}`,
    explanation:
      '越来越 already expresses progressive degree ("more and more")—do not stack 很 or 非常 after it.',
  },
  {
    id: 'de-before-verb',
    severity: 'error',
    category: 'Grammar',
    title: 'Use adverbial 地 (not 的) before verbs',
    regex: /(认真|仔细|努力|积极|耐心|热情|慢慢|静静|悄悄|迅速|顺利|严格|冷静)的(学习|工作|阅读|思考|练习|准备|听|看|写|说|讨论|分析|完成|处理)/g,
    buildReplacement: (m) => `${m[1]}地${m[2]}`,
    explanation:
      'Adverbs modifying verbs use 地 (土壤的“地”), whereas 的 modifies nouns (认真地学习).',
  },
  {
    id: 'zhiyou-jiu',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 只有 with 才 (not 就)',
    regex: /(只有[^，。！？；]{2,20}[，,]?)就/g,
    buildReplacement: (m) => `${m[1]}才`,
    explanation:
      '只有...才... marks a necessary condition ("only if... then..."). Use 才, not 就.',
  },
  {
    id: 'zhiyao-cai',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 只要 with 就 (not 才)',
    regex: /(只要[^，。！？；]{2,20}[，,]?)才/g,
    buildReplacement: (m) => `${m[1]}就`,
    explanation:
      '只要...就... marks a sufficient condition ("as long as... then..."). Use 就, not 才.',
  },
  {
    id: 'wh-question-ma',
    severity: 'error',
    category: 'Grammar',
    title: 'Remove 吗 from question-word sentences',
    regex: /((?:什么|哪里|哪儿|谁|怎么|为什么|多少)[^，。！？；]{0,10})吗([？?])/g,
    buildReplacement: (m) => `${m[1]}呢${m[2]}`,
    explanation:
      'Sentences containing a question word (哪里, 什么, 谁, 怎么) are already questions—do not add 吗 at the end (use 呢 or omit it).',
  },
  {
    id: 'heshi-object',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 适合 (verb) instead of 合适 (adj) before an object',
    regex: /合适(我|你|他|她|我们|你们|他们|大家|学生|初学者|中国|这里)/g,
    buildReplacement: (m) => `适合${m[1]}`,
    explanation:
      '合适 is an adjective and cannot directly take a noun/pronoun object. Use the verb 适合 (很适合我).',
  },
  {
    id: 'zengjia-shuiping',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: pair 水平 with 提高 (not 增加)',
    regex: /增加([^，。！？；]{0,6}水平)/g,
    buildReplacement: (m) => `提高${m[1]}`,
    explanation:
      'In natural Mandarin, 水平 (proficiency/level) pairs with 提高 or 提升, whereas 增加 is for countable quantities.',
  },
  {
    id: 'double-degree',
    severity: 'warning',
    category: 'Grammar',
    title: 'Redundant degree adverb stacking',
    regex: /(很非常|非常很|特别非常|太非常)/g,
    buildReplacement: () => '非常',
    explanation: 'Avoid stacking two degree adverbs back-to-back; pick one (非常 or 特别).',
  },
  {
    id: 'ranhou-suoyi',
    severity: 'warning',
    category: 'Grammar',
    title: 'Redundant connector stacking (然后所以)',
    regex: /然后所以/g,
    buildReplacement: () => '因此',
    explanation: 'Avoid chaining 然后 and 所以 together directly; use 所以 or 因此.',
  },
  {
    id: 'english-punct-in-zh',
    severity: 'warning',
    category: 'Punctuation',
    title: 'Use full-width Chinese punctuation',
    regex: /([\u4e00-\u9fff])([,?!])(?=[\u4e00-\u9fff\s]|$)/g,
    buildReplacement: (m) => {
      const map: Record<string, string> = { ',': '，', '?': '？', '!': '！' };
      return `${m[1]}${map[m[2]] || m[2]}`;
    },
    explanation:
      'Chinese prose uses full-width punctuation marks (，。？！) rather than half-width ASCII punctuation.',
  },
];

interface RegisterRule {
  id: string;
  informal: string;
  formal: string;
  note: string;
}

const REGISTER_UPGRADE_RULES: RegisterRule[] = [
  {
    id: 'reg-henduo',
    informal: '很多',
    formal: '诸多',
    note: 'In formal writing, 诸多 or 众多 sounds more polished than spoken 很多.',
  },
  {
    id: 'reg-keshi',
    informal: '可是',
    formal: '然而',
    note: 'Replace conversational 可是 with 然而 for stronger written cohesion.',
  },
  {
    id: 'reg-danshi',
    informal: '但是',
    formal: '然而',
    note: '然而 elevates formal essays compared with everyday 但是.',
  },
  {
    id: 'reg-yinwei',
    informal: '因为',
    formal: '由于',
    note: '由于 (often paired with 因此) fits academic and policy essays.',
  },
  {
    id: 'reg-juede',
    informal: '觉得',
    formal: '认为',
    note: 'Academic and professional prose prefers 认为 (reasoned judgment) over personal 觉得.',
  },
  {
    id: 'reg-mashang',
    informal: '马上',
    formal: '立即',
    note: 'Use 立即 or 尽快 in formal proposals and official notices.',
  },
  {
    id: 'reg-xianzai',
    informal: '现在',
    formal: '当前',
    note: '当前 ("at present") is the standard opening register for essays and reports.',
  },
  {
    id: 'reg-bang',
    informal: '帮',
    formal: '协助',
    note: 'Use 协助 or 助力 instead of colloquial 帮 in formal writing.',
  },
  {
    id: 'reg-gaosu',
    informal: '告诉',
    formal: '告知',
    note: '告知 sounds crisp and formal in business and academic contexts.',
  },
  {
    id: 'reg-yaoshi',
    informal: '要是',
    formal: '倘若',
    note: '要是 is strictly spoken; upgrade to 若 or 倘若 in essays.',
  },
];

function applyNonOverlappingFixes(text: string, issues: WritingIssue[]): string {
  if (issues.length === 0) return text;
  const sorted = [...issues].sort((a, b) => a.startIndex - b.startIndex);
  const selected: WritingIssue[] = [];
  let lastEnd = -1;
  for (const issue of sorted) {
    if (issue.startIndex >= lastEnd) {
      selected.push(issue);
      lastEnd = issue.endIndex;
    }
  }
  let result = text;
  for (let i = selected.length - 1; i >= 0; i -= 1) {
    const item = selected[i];
    result = result.slice(0, item.startIndex) + item.replacement + result.slice(item.endIndex);
  }
  return result;
}

/**
 * Deterministic, zero-API Mandarin writing assistant.
 * Detects learner grammar errors, collocation slips, punctuation mismatches,
 * formal/informal register opportunities, cohesion patterns, and HSK 3.0 lexical depth.
 */
export function analyzeChineseEssay(
  text: string,
  registerMode: WritingRegisterMode = 'standard',
  fullDict?: FullHanziDict | null
): WritingAnalysisResult {
  const trimmed = text.trim();
  const grammarIssues: WritingIssue[] = [];
  const registerIssues: WritingIssue[] = [];

  if (trimmed.length > 0) {
    // 1. Run deterministic grammar & punctuation rules
    for (const rule of GRAMMAR_RULES) {
      rule.regex.lastIndex = 0;
      let match: RegExpExecArray | null = rule.regex.exec(trimmed);
      let count = 0;
      while (match && count < 10) {
        const matchedText = match[0];
        const replacement = rule.buildReplacement(match);
        if (replacement !== matchedText) {
          grammarIssues.push({
            id: `${rule.id}-${match.index}`,
            severity: rule.severity,
            category: rule.category,
            title: rule.title,
            matchedText,
            replacement,
            explanation: rule.explanation,
            startIndex: match.index,
            endIndex: match.index + matchedText.length,
          });
        }
        count += 1;
        match = rule.regex.exec(trimmed);
      }
    }

    // 2. Run formal register upgrade checks
    for (const reg of REGISTER_UPGRADE_RULES) {
      const re = new RegExp(reg.informal, 'g');
      let match: RegExpExecArray | null = re.exec(trimmed);
      let count = 0;
      while (match && count < 5) {
        // Avoid upgrading 帮 when it is already part of 帮助
        if (reg.informal === '帮' && trimmed.slice(match.index, match.index + 2) === '帮助') {
          match = re.exec(trimmed);
          continue;
        }
        registerIssues.push({
          id: `${reg.id}-${match.index}`,
          severity: registerMode === 'formal' ? 'warning' : 'style',
          category: 'Formal Register',
          title: `Upgrade "${reg.informal}" → "${reg.formal}"`,
          matchedText: reg.informal,
          replacement: reg.formal,
          explanation: reg.note,
          startIndex: match.index,
          endIndex: match.index + reg.informal.length,
        });
        count += 1;
        match = re.exec(trimmed);
      }
    }
  }

  grammarIssues.sort((a, b) => a.startIndex - b.startIndex);
  registerIssues.sort((a, b) => a.startIndex - b.startIndex);

  // 3. Cohesion & structure tips
  const cohesionTips: CohesionTip[] = [];
  const zhChars = extractChineseChars(trimmed);
  const uniqueChars = extractChineseChars(trimmed, true);
  const sentences = trimmed
    .split(/[。！？!?]+/)
    .map((s) => s.trim())
    .filter((s) => extractChineseChars(s).length > 0);
  const sentenceCount = sentences.length;
  const avgSentenceLength =
    sentenceCount > 0 ? Math.round(zhChars.length / sentenceCount) : 0;
  const lexicalDiversityPct =
    zhChars.length > 0 ? Math.round((uniqueChars.length / zhChars.length) * 100) : 0;

  const ranhouCount = (trimmed.match(/然后/g) || []).length;
  if (ranhouCount >= 2) {
    cohesionTips.push({
      id: 'repeat-ranhou',
      title: `Repeated "然后" (${ranhouCount} times)`,
      detail: 'Overusing 然后 makes paragraphs sound like a spoken list.',
      suggestion: 'Vary transitions with 接着 (next), 随后 (subsequently), 此外 (in addition), or 最终 (ultimately).',
    });
  }

  const suoyiCount = (trimmed.match(/所以/g) || []).length;
  if (suoyiCount >= 2) {
    cohesionTips.push({
      id: 'repeat-suoyi',
      title: `Repeated "所以" (${suoyiCount} times)`,
      detail: 'Using 所以 repeatedly flattens cause-and-effect arguments.',
      suggestion: 'Alternate with 因此 (therefore), 因而 (consequently), or 由此可见 (from this we can see).',
    });
  }

  if (avgSentenceLength > 34) {
    cohesionTips.push({
      id: 'long-sentences',
      title: 'Long sentence rhythm detected',
      detail: `Average sentence length is ${avgSentenceLength} characters.`,
      suggestion: 'Break dense clauses with crisp periods (。) and signposts like 首先 / 其次 / 综上所述.',
    });
  } else if (zhChars.length >= 25 && !/[。！？]/.test(trimmed)) {
    cohesionTips.push({
      id: 'missing-period',
      title: 'Missing terminal Chinese punctuation',
      detail: 'Your draft contains over 25 characters without a Chinese sentence-ending period (。).',
      suggestion: 'Close complete thoughts with 。, ？, or ！ to improve readability.',
    });
  }

  if (zhChars.length >= 30 && cohesionTips.length === 0) {
    cohesionTips.push({
      id: 'cohesion-good',
      title: 'Clean sentence pacing',
      detail: 'Your connector variety and sentence length look well balanced.',
      suggestion:
        registerMode === 'formal'
          ? 'Consider opening your concluding sentence with 综上所述 (In summary) or 总而言之.'
          : 'Try adding a contrast or example marker such as 比如 (for example) or 不过 (however).',
    });
  }

  // 4. HSK 3.0 lexical profile
  const hskSummary = analyzeHskText(trimmed, '3.0', undefined, fullDict);

  // 5. Compute quality score (0-100)
  let score = zhChars.length === 0 ? 0 : 96;
  const errorCount = grammarIssues.filter((i) => i.severity === 'error').length;
  const warningCount = grammarIssues.filter((i) => i.severity === 'warning').length;
  score -= errorCount * 9;
  score -= warningCount * 4;
  if (registerMode === 'formal') {
    score -= Math.min(20, registerIssues.length * 4);
  }
  if (zhChars.length > 0 && zhChars.length < 15) {
    score -= 8;
  }
  score = Math.max(0, Math.min(100, score));

  // 6. Build improved text (apply grammar fixes always + register upgrades when formal mode)
  const fixesToApply =
    registerMode === 'formal' ? [...grammarIssues, ...registerIssues] : grammarIssues;
  const improvedText = applyNonOverlappingFixes(trimmed, fixesToApply);

  return {
    originalText: trimmed,
    improvedText,
    registerMode,
    score,
    grammarIssues,
    registerIssues,
    cohesionTips,
    stats: {
      chineseCharCount: zhChars.length,
      uniqueCharCount: uniqueChars.length,
      sentenceCount,
      avgSentenceLength,
      lexicalDiversityPct,
      hskSummary,
    },
  };
}
