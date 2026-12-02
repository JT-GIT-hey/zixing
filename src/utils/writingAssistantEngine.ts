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
  genre: string;
  registerMode: WritingRegisterMode;
  description: string;
  text: string;
}

export const SAMPLE_ESSAYS: SampleEssay[] = [
  {
    id: 'hsk2-weekend',
    title: 'My Weekend Plan',
    level: 'HSK 2',
    genre: 'Daily Diary',
    registerMode: 'standard',
    description: 'Beginner traps: 是+很, 没+V+了, 二个, 比...很, and 什么/哪里...吗.',
    text: '昨天我没去了图书馆，因为我是很累。我在家吃了二个苹果，然后看了中文电影。我觉得这部电影比那部很长。你想周末去哪里玩吗？',
  },
  {
    id: 'hsk4-study',
    title: 'Learning Chinese Reflections',
    level: 'HSK 4',
    genre: 'Personal Essay',
    registerMode: 'standard',
    description: 'Covers 认真的学习 (的 vs 地), 越来越很, 只有...就, 适合 vs 合适, and 然后所以.',
    text: '刚开始学汉语的时候，我以为学汉字非常难。后来我每天认真的学习，汉语水平越来越很高。只有每天坚持练习，就能提高水平。我觉得这个方法很合适我，所以我每天都在复习，然后所以进步很快。',
  },
  {
    id: 'hsk5-city',
    title: 'Urban Green Mobility',
    level: 'HSK 5',
    genre: 'Opinion Essay',
    registerMode: 'formal',
    description: 'Formal essay with casual expressions (现在, 很多, 觉得, 马上, 但是, 帮) and ASCII punctuation.',
    text: '现在很多大城市都有交通拥堵问题,我觉得政府应该马上解决。因为私家车非常多，但是地铁线路还不够，所以市民出行不方便。如果大家都能多坐公共交通，就可以帮城市减少污染。',
  },
  {
    id: 'hsk6-global',
    title: 'International Economic Cooperation',
    level: 'HSK 6',
    genre: 'Policy Brief',
    registerMode: 'formal',
    description: 'Policy draft mixing formal terms with casual phrasing, 只要...才, and 增加...水平.',
    text: '在全球化背景下，各国在新能源领域保持合作极为重要。可是因为地缘因素，很多跨国企业面临挑战，他们需要增加自己的竞争水平。我以为只要各国秉持互利共赢原则，才能够达成广泛共识。',
  },
  {
    id: 'hsk2-restaurant',
    title: 'Dining Out with Friends',
    level: 'HSK 2',
    genre: 'Daily Diary',
    registerMode: 'standard',
    description: 'Covers 不有, 二杯, 一点儿 vs 有点儿, and 或者 inside an alternative question.',
    text: '今天中午我跟朋友去饭馆吃饭，可是那里不有空位子。我们等了一会儿，点了二杯茶和几个菜。那个菜一点儿辣，但是很好吃。你喜欢喝茶或者喝咖啡？',
  },
  {
    id: 'hsk3-travel',
    title: 'Summer Trip to Hangzhou',
    level: 'HSK 3',
    genre: 'Travel Note',
    registerMode: 'standard',
    description: 'Covers 一个雨 classifier, 很非常, 明年+往往, and repeated 然后.',
    text: '上个月我去杭州旅游，第一天下了一个雨，所以我没去了西湖。第二天天气很非常好，我在湖边拍了照片，然后坐船，然后喝了龙井茶。明年我往往去那里看风景。',
  },
  {
    id: 'hsk4-habit',
    title: 'Building Healthy Habits',
    level: 'HSK 4',
    genre: 'Personal Essay',
    registerMode: 'standard',
    description: 'Covers collocation slips: 做习惯, 增加效率, 满意需求, and 因为...但是.',
    text: '大学生活很忙，很多人想做好习惯，可是常常半途而废。因为睡眠不足，但是白天精力不够，所以我们需要增加工作效率。只有合理安排时间，就可以满意日常学习的需要。',
  },
  {
    id: 'hsk4-email',
    title: 'Workplace Follow-Up Email',
    level: 'HSK 4',
    genre: 'Business Email',
    registerMode: 'formal',
    description: 'Casual workplace message needing spoken→formal upgrades (告诉, 马上, 看看, 帮, 谢谢).',
    text: '王经理您好，我想告诉您，昨天的项目报告我已经写完了，请您看看有没有问题。要是发现需要改的地方，我会马上处理，也请同事一起帮我们核对数据。谢谢您的支持。',
  },
  {
    id: 'hsk5-digital',
    title: 'Digital Reading vs Print Books',
    level: 'HSK 5',
    genre: 'Argumentative',
    registerMode: 'formal',
    description: 'Covers 虽然...所以 mismatch, 拿措施, 增加意识, and casual connectors in an essay.',
    text: '虽然电子书携带方便，所以纸质书依然有独特魅力。现在很多年轻人天天看手机，不太喜欢读长文章。我觉得学校应该拿措施，逐步增加青少年的深度阅读意识。',
  },
  {
    id: 'hsk5-review',
    title: 'Quarterly Team Review',
    level: 'HSK 5',
    genre: 'Business Report',
    registerMode: 'formal',
    description: 'Internal summary mixing formal targets with 学教训, 到达共识, and conversational verbs.',
    text: '这个季度我们跟客户开了好几次会，终于到达共识。可是因为前期准备不够，中间出了不少小问题，我们必须认真学教训。接下来大家要一块儿努力，把产品做得更好。',
  },
  {
    id: 'hsk6-abstract',
    title: 'Climate Policy Research Abstract',
    level: 'HSK 6',
    genre: 'Academic Abstract',
    registerMode: 'formal',
    description: 'Research abstract with spoken fillers (看看, 差不多, 非常大, 怎么, 所以) to polish.',
    text: '这篇论文主要看看碳排放政策怎么影响制造业转型。我们收集了差不多十年的数据，发现绿色补贴对企业创新的作用非常大。可是地区差异还是很明显，所以以后还要进一步研究。',
  },
  {
    id: 'hsk6-culture',
    title: 'Heritage Preservation Reflection',
    level: 'HSK 6',
    genre: 'Cultural Essay',
    registerMode: 'formal',
    description: 'Cultural commentary with collocation slips (增加质量) and spoken phrasing.',
    text: '最近几年，非物质文化遗产受到大家越来越多的关注。很多手艺人不怕吃苦，一直认真地把老手艺传给年轻人。我觉得不仅要增加文创产品的质量，还要让传统文化走进日常生活。',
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

export const GRAMMAR_RULES: PatternRule[] = [
  // --- Core Predicate & Negation ---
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
    regex: /(没|没有)(去|来|看|吃|买|写|学|做|说|听|喝|读|找|见|收到|参加|完成|发现|解决)了/g,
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
    id: 'bu-guo-experience',
    severity: 'error',
    category: 'Grammar',
    title: 'Negate experiential 过 with 没 (not 不)',
    regex: /不(去|看|吃|听|学|买|来|见|读|用)过/g,
    buildReplacement: (m) => `没${m[1]}过`,
    explanation:
      'Past experience marked by 过 is negated with 没/没有 (没去过), not 不.',
  },
  // --- Numbers & Classifiers ---
  {
    id: 'er-classifier',
    severity: 'error',
    category: 'Grammar',
    title: 'Use 两 (not 二) before measure words',
    regex: /(?<![一二三四五六七八九十百千万第])二(个|本|张|位|件|次|天|年|家|杯|瓶|条|座|篇|只|辆|门|份|项|种)/g,
    buildReplacement: (m) => `两${m[1]}`,
    explanation:
      'Before classifiers/measure words (个, 本, 天, 杯, 次, etc.), Chinese uses 两 rather than 二 (两个苹果, 两杯茶).',
  },
  {
    id: 'classifier-yu',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 场 (not 个) for rain/snow events',
    regex: /([一两三几每这那])个(大雨|小雨|雨|大雪|雪)/g,
    buildReplacement: (m) => `${m[1]}场${m[2]}`,
    explanation: 'Weather events like rain and snow take the classifier 场 (一场雨), not 个.',
  },
  {
    id: 'classifier-wenzhang',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 篇 (not 个) for essays & articles',
    regex: /([一两三几每这那])个(文章|论文|日记|报道|散文)/g,
    buildReplacement: (m) => `${m[1]}篇${m[2]}`,
    explanation: 'Written pieces (文章, 论文, 报道) take the classifier 篇, not 个.',
  },
  {
    id: 'classifier-gongzuo',
    severity: 'warning',
    category: 'Word Choice',
    title: 'Use 份 (not 个) for jobs and documents',
    regex: /([一两三几这那])个(工作|合同|报告|简历|文件)/g,
    buildReplacement: (m) => `${m[1]}份${m[2]}`,
    explanation: 'Jobs, reports, and formal documents pair naturally with 份 (一份工作/一份报告).',
  },
  // --- Comparisons & Degree Adverbs ---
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
    regex: /越来越(很|非常|特别|十分)([\u4e00-\u9fff]{1,2})/g,
    buildReplacement: (m) => `越来越${m[2]}`,
    explanation:
      '越来越 already expresses progressive degree ("more and more")—do not stack 很 or 非常 after it.',
  },
  {
    id: 'double-degree',
    severity: 'warning',
    category: 'Grammar',
    title: 'Redundant degree adverb stacking',
    regex: /(很非常|非常很|特别非常|太非常|最很|更很|比较很|十分非常|很很)/g,
    buildReplacement: () => '非常',
    explanation: 'Avoid stacking two degree adverbs back-to-back; pick one (非常, 特别, or 更).',
  },
  {
    id: 'yidianr-before-adj',
    severity: 'error',
    category: 'Grammar',
    title: 'Use 有点儿 (not 一点儿) before an adjective',
    regex: /(?<![这那有])一点儿?(辣|贵|难|累|忙|远|冷|热|酸|咸|苦|紧张|担心|失望|奇怪|不好意思)/g,
    buildReplacement: (m) => `有点儿${m[1]}`,
    explanation:
      'Before an adjective (often expressing mild complaint), use 有点儿 + Adj (有点儿辣); 一点儿 goes AFTER an adjective (辣一点儿) or before a noun.',
  },
  {
    id: 'hen-huran',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 突然 (adj) instead of 忽然 (adv) after 很',
    regex: /(很|非常|太|特别)忽然/g,
    buildReplacement: (m) => `${m[1]}突然`,
    explanation:
      '忽然 is strictly an adverb and cannot be modified by 很 or 太. Use the adjective 突然 (很突然).',
  },
  // --- Structural Particles (的 / 地 / 得) ---
  {
    id: 'de-before-verb',
    severity: 'error',
    category: 'Grammar',
    title: 'Use adverbial 地 (not 的) before verbs',
    regex: /(认真|仔细|努力|积极|耐心|热情|慢慢|静静|悄悄|迅速|顺利|严格|冷静|深入|全面|逐步|勇敢|愉快|礼貌)的(学习|工作|阅读|思考|练习|准备|听|看|写|说|讨论|分析|完成|处理|推进|解决|研究|交流|表达|坚持)/g,
    buildReplacement: (m) => `${m[1]}地${m[2]}`,
    explanation:
      'Adverbs modifying verbs use 地 (土壤的“地”), whereas 的 modifies nouns (认真地学习).',
  },
  // --- Correlative Conjunctions & Questions ---
  {
    id: 'zhiyou-jiu',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 只有 with 才 (not 就)',
    regex: /(只有[^，。！？；]{2,22}[，,]?)(?:可以|能|会)?就/g,
    buildReplacement: (m) => `${m[1]}才`,
    explanation:
      '只有...才... marks a necessary condition ("only if... then..."). Use 才, not 就.',
  },
  {
    id: 'zhiyao-cai',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 只要 with 就 (not 才)',
    regex: /(只要[^，。！？；]{2,22}[，,]?)才/g,
    buildReplacement: (m) => `${m[1]}就`,
    explanation:
      '只要...就... marks a sufficient condition ("as long as... then..."). Use 就, not 才.',
  },
  {
    id: 'suiran-suoyi',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 虽然 with 但是/可是 (not 所以)',
    regex: /(虽然[^，。！？；]{2,22}[，,])所以/g,
    buildReplacement: (m) => `${m[1]}但是`,
    explanation:
      '虽然 introduces a concession ("although") and pairs with 但是/可是/却, never 所以.',
  },
  {
    id: 'yinwei-danshi',
    severity: 'error',
    category: 'Grammar',
    title: 'Pair 因为 with 所以 (not 但是)',
    regex: /(因为[^，。！？；]{2,20}[，,])(但是|可是)/g,
    buildReplacement: (m) => `${m[1]}所以`,
    explanation:
      '因为 introduces a cause and pairs with 所以 (not an adversative 但是/可是).',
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
    id: 'huozhe-in-question',
    severity: 'error',
    category: 'Grammar',
    title: 'Use 还是 (not 或者) in choice questions',
    regex: /((?:喜欢|想|要|去|喝|吃|买|选)[^，。！？；]{1,8})或者([^，。！？；]{1,8}[？?])/g,
    buildReplacement: (m) => `${m[1]}还是${m[2]}`,
    explanation:
      'In alternative questions ("A or B?"), use 还是 (喝茶还是喝咖啡？); 或者 is for declarative statements.',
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
    id: 'wangwang-future',
    severity: 'error',
    category: 'Word Choice',
    title: '往往 cannot describe future plans (use 常常/经常)',
    regex: /(明年|以后|将来|未来|下个月|明天)([^，。！？；]{0,5})往往/g,
    buildReplacement: (m) => `${m[1]}${m[2]}经常`,
    explanation:
      '往往 summarizes past/established tendencies and cannot be used for future plans; use 经常 or 会经常.',
  },
  {
    id: 'cong-zai-redundancy',
    severity: 'warning',
    category: 'Grammar',
    title: 'Avoid redundant 从...在...',
    regex: /从([\u4e00-\u9fff]{1,4})在/g,
    buildReplacement: (m) => `从${m[1]}`,
    explanation: 'Do not stack the prepositions 从 and 在 directly; choose one clean spatial/time frame.',
  },
  // --- High-Frequency Learner Collocation & Word-Choice Traps ---
  {
    id: 'heshi-object',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 适合 (verb) instead of 合适 (adj) before an object',
    regex: /合适(我|你|他|她|我们|你们|他们|大家|学生|初学者|年轻人|中国|这里|工作)/g,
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
    id: 'zengjia-quality-efficiency',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: pair 质量/效率/能力 with 提高 (not 增加)',
    regex: /增加([^，。！？；]{0,6}(?:质量|效率|能力|素质|成绩))/g,
    buildReplacement: (m) => `提高${m[1]}`,
    explanation:
      'Abstract standards like 质量, 效率, and 能力 pair with 提高/提升 rather than 增加.',
  },
  {
    id: 'zengjia-yishi',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: pair 意识/信心/体质 with 增强 (not 增加)',
    regex: /增加([^，。！？；]{0,8}(?:意识|信心|体质|凝聚力|竞争力))/g,
    buildReplacement: (m) => `增强${m[1]}`,
    explanation:
      'Mental or structural strength (意识, 信心, 竞争力) pairs naturally with 增强 rather than 增加.',
  },
  {
    id: 'zuo-xiguan',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: use 养成习惯 (not 做习惯)',
    regex: /做([^，。！？；]{0,4}习惯)/g,
    buildReplacement: (m) => `养成${m[1]}`,
    explanation: 'In Mandarin, habits are cultivated with 养成 (养成好习惯), never literal 做习惯.',
  },
  {
    id: 'na-cuoshi',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: use 采取措施/行动 (not 拿措施)',
    regex: /拿([^，。！？；]{0,4}(?:措施|行动|办法|策略))/g,
    buildReplacement: (m) => `采取${m[1]}`,
    explanation:
      'Do not translate "take measures" literally as 拿措施—Mandarin requires 采取措施 / 采取行动.',
  },
  {
    id: 'manyi-object',
    severity: 'error',
    category: 'Word Choice',
    title: 'Use 满足 (verb) instead of 满意 (adj) before 需求/要求/条件',
    regex: /满意([^，。！？；]{0,8}(?:需求|需要|要求|条件|标准))/g,
    buildReplacement: (m) => `满足${m[1]}`,
    explanation:
      '满意 describes feeling satisfied (对……很满意); to satisfy/fulfill a need or standard, use 满足.',
  },
  {
    id: 'daoda-gongshi',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: use 达成共识/协议 (not 到达)',
    regex: /到达([^，。！？；]{0,4}(?:共识|协议|目标|一致))/g,
    buildReplacement: (m) => `达成${m[1]}`,
    explanation:
      '到达 is for physical destinations (到达北京); agreements and consensus pair with 达成 (达成共识).',
  },
  {
    id: 'xue-jiaoxun',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: use 吸取教训 (not 学教训)',
    regex: /学(?:习)?([^，。！？；]{0,4}教训)/g,
    buildReplacement: (m) => `吸取${m[1]}`,
    explanation: 'Native Mandarin pairs 教训 (lesson from a mistake) with 吸取 (吸取教训), not 学习.',
  },
  {
    id: 'pohuai-jilu',
    severity: 'error',
    category: 'Word Choice',
    title: 'Collocation: use 打破纪录 (not 破坏纪录)',
    regex: /破坏([^，。！？；]{0,4}纪录)/g,
    buildReplacement: (m) => `打破${m[1]}`,
    explanation:
      '破坏 means to damage/destroy negatively; breaking a record or deadlock uses 打破 (打破纪录).',
  },
  {
    id: 'zhidao-person',
    severity: 'warning',
    category: 'Word Choice',
    title: 'Use 认识 (not 知道) for being acquainted with people',
    regex: /知道(新朋友|很多朋友|这位老师|那位教授)/g,
    buildReplacement: (m) => `认识${m[1]}`,
    explanation: '知道 means knowing facts; knowing/meeting people personally uses 认识.',
  },
  {
    id: 'jianmian-object',
    severity: 'error',
    category: 'Grammar',
    title: '见面 is a separable verb (跟……见面, not 见面+person)',
    regex: /见面(他|她|朋友|老师|客户|经理|同学)/g,
    buildReplacement: (m) => `跟${m[1]}见面`,
    explanation:
      '见面 already contains the object 面 ("face"), so it cannot take a direct person object—say 跟客户见面.',
  },
  {
    id: 'jiehun-object',
    severity: 'error',
    category: 'Grammar',
    title: '结婚 cannot take a direct object (跟……结婚)',
    regex: /结婚(他|她|男朋友|女朋友|对象)/g,
    buildReplacement: (m) => `跟${m[1]}结婚`,
    explanation: '结婚 is a verb-object compound; use 跟/与……结婚 rather than 结婚+person.',
  },
  // --- Punctuation ---
  {
    id: 'english-punct-in-zh',
    severity: 'warning',
    category: 'Punctuation',
    title: 'Use full-width Chinese punctuation',
    regex: /([\u4e00-\u9fff])([,?!;:])(?=[\u4e00-\u9fff\s]|$)/g,
    buildReplacement: (m) => {
      const map: Record<string, string> = {
        ',': '，',
        '?': '？',
        '!': '！',
        ';': '；',
        ':': '：',
      };
      return `${m[1]}${map[m[2]] || m[2]}`;
    },
    explanation:
      'Chinese prose uses full-width punctuation marks (，。？！；：) rather than half-width ASCII punctuation.',
  },
  {
    id: 'english-period-in-zh',
    severity: 'warning',
    category: 'Punctuation',
    title: 'Use Chinese period (。) instead of ASCII dot',
    regex: /([\u4e00-\u9fff])\.(?=[\u4e00-\u9fff\s]|$)/g,
    buildReplacement: (m) => `${m[1]}。`,
    explanation: 'End Chinese sentences with the full-width circle period (。), not an English dot (.).',
  },
];

interface RegisterRule {
  id: string;
  informal: string;
  formal: string;
  note: string;
  /** Optional words containing `informal` that should NOT trigger replacement */
  excludeIfPartOf?: string[];
}

export const REGISTER_UPGRADE_RULES: RegisterRule[] = [
  // Conjunctions & Discourse Connectors
  { id: 'reg-keshi', informal: '可是', formal: '然而', note: 'Replace conversational 可是 with 然而 for stronger written cohesion.' },
  { id: 'reg-danshi', informal: '但是', formal: '然而', note: '然而 elevates formal essays compared with everyday 但是.' },
  { id: 'reg-buguo', informal: '不过', formal: '然而', note: '不过 is conversational; use 然而 or 唯独 in academic prose.' },
  { id: 'reg-yinwei', informal: '因为', formal: '由于', note: '由于 (paired with 因此) fits academic and policy essays.' },
  { id: 'reg-suoyi', informal: '所以', formal: '因此', note: '因此 / 因而 creates crisp logical transitions in formal writing.' },
  { id: 'reg-yaoshi', informal: '要是', formal: '倘若', note: '要是 is strictly spoken; upgrade to 若 or 倘若 in essays.' },
  { id: 'reg-ruguo', informal: '如果', formal: '若', note: 'In concise formal prose, 若 or 如 tightens conditional clauses.' },
  { id: 'reg-jiusuan', informal: '就算', formal: '即使', note: 'Upgrade colloquial 就算 to 即使 or 纵然 in written arguments.' },
  { id: 'reg-ranhou', informal: '然后', formal: '随后', note: '随后 or 继而 sounds far more polished than spoken 然后.' },
  { id: 'reg-erqie', informal: '而且', formal: '并且', note: '此外 or 并且 gives written arguments cleaner structure than repeated 而且.' },
  { id: 'reg-haiyou', informal: '还有', formal: '此外', note: 'Use 此外 or 除此之外 instead of spoken 还有 to add a new point.' },
  { id: 'reg-suiran', informal: '虽说', formal: '尽管', note: '虽说 is colloquial; formal essays prefer 尽管 or 虽然.' },
  { id: 'reg-fanzheng', informal: '反正', formal: '无论如何', note: '反正 is strictly casual speech; replace with 无论如何 or 归根结底.' },
  { id: 'reg-qishi', informal: '其实', formal: '事实上', note: '事实上 or 实际上 carries more analytical weight than spoken 其实.' },
  { id: 'reg-biru', informal: '比如', formal: '例如', note: '例如 is the standard written equivalent of conversational 比如.' },
  // Time & Frequency Expressions
  { id: 'reg-xianzai', informal: '现在', formal: '当前', note: '当前 ("at present") is the standard opening register for essays and reports.' },
  { id: 'reg-mashang', informal: '马上', formal: '立即', note: 'Use 立即 or 尽快 in formal proposals and official notices.' },
  { id: 'reg-yihou', informal: '以后', formal: '今后', note: '今后 ("from now on") or 此后 elevates future-oriented formal prose.' },
  { id: 'reg-yiqian', informal: '以前', formal: '以往', note: '以往 or 此前 sounds more objective than everyday 以前.' },
  { id: 'reg-gangcai', informal: '刚才', formal: '方才', note: '方才 or 此前 fits formal narration better than spoken 刚才.' },
  { id: 'reg-tiantian', informal: '天天', formal: '每日', note: 'Replace spoken reduplication 天天 with 每日 or 日常.' },
  { id: 'reg-changchang', informal: '常常', formal: '往往', note: 'In analytical prose, 往往 or 屡屡 sounds more formal than 常常.' },
  { id: 'reg-zuijin', informal: '最近几年', formal: '近年来', note: '近年来 is the standard formal phrasing for "in recent years".' },
  { id: 'reg-yixiazi', informal: '一下子', formal: '骤然', note: '骤然 or 迅速 fits written reports far better than spoken 一下子.' },
  { id: 'reg-yihuir', informal: '一会儿', formal: '片刻', note: '片刻 or 稍候 is the formal equivalent of spoken 一会儿.' },
  { id: 'reg-yizhidao', informal: '一直到', formal: '直至', note: '直至 is concise and formal compared with spoken 一直到.' },
  // Quantifiers, Degree & Modifiers
  { id: 'reg-henduo', informal: '很多', formal: '诸多', note: 'In formal writing, 诸多 or 众多 sounds more polished than spoken 很多.' },
  { id: 'reg-bushao', informal: '不少', formal: '诸多', note: '诸多 or 大量 conveys greater precision than conversational 不少.' },
  { id: 'reg-haojici', informal: '好几次', formal: '多次', note: 'Replace conversational 好几次 with 多次 or 屡次.' },
  { id: 'reg-chabuduo', informal: '差不多', formal: '约莫', note: '约 or 近 ("approximately") is far cleaner than spoken 差不多 in research prose.' },
  { id: 'reg-feichangda', informal: '非常大', formal: '极为显著', note: '极为显著 ("exceedingly significant") replaces vague spoken 非常大.' },
  { id: 'reg-tebie', informal: '特别', formal: '尤为', note: '尤为 ("especially") elevates evaluative prose over everyday 特别.', excludeIfPartOf: ['特别行政区'] },
  { id: 'reg-yidian', informal: '有点儿', formal: '略微', note: '略微 or 略有 replaces colloquial erhua 有点儿 in written Chinese.' },
  { id: 'reg-haoxiang', informal: '好像', formal: '似乎', note: '似乎 or 宛如 fits formal writing better than spoken 好像.' },
  { id: 'reg-dagai', informal: '大概', formal: '大致', note: '大致 or 约莫 reads more objectively than conversational 大概.' },
  { id: 'reg-quanbu', informal: '全都', formal: '均', note: '均 or 全部 tightens formal sentences compared with spoken 全都.' },
  { id: 'reg-yikuair', informal: '一块儿', formal: '共同', note: '一块儿 is regional spoken Mandarin; use 共同 or 协同 in formal writing.' },
  { id: 'reg-yiqi', informal: '一起', formal: '共同', note: '共同 or 携手 elevates formal workplace and policy writing.', excludeIfPartOf: ['在一起'] },
  // Verbs & Actions
  { id: 'reg-juede', informal: '觉得', formal: '认为', note: 'Academic and professional prose prefers 认为 (reasoned judgment) over personal 觉得.' },
  { id: 'reg-kankan', informal: '看看', formal: '审阅', note: '审阅 (review) or 考察 (examine) replaces casual reduplication 看看.' },
  { id: 'reg-gaosu', informal: '告诉', formal: '告知', note: '告知 sounds crisp and formal in business and academic contexts.' },
  { id: 'reg-bang', informal: '帮', formal: '协助', note: 'Use 协助 or 助力 instead of colloquial 帮 in formal writing.', excludeIfPartOf: ['帮助', '帮扶', '帮手'] },
  { id: 'reg-bangzhu', informal: '帮助', formal: '协助', note: '协助 or 助力 raises workplace emails and policy briefs into formal register.' },
  { id: 'reg-gaizheng', informal: '改的地方', formal: '完善之处', note: '完善之处 or 修订之处 sounds polished in professional correspondence.' },
  { id: 'reg-xiexie', informal: '谢谢', formal: '谨致谢意', note: '感谢 or 谨致谢意 elevates business closings beyond everyday 谢谢.' },
  { id: 'reg-zenme', informal: '怎么', formal: '如何', note: '如何 is the standard written interrogative corresponding to spoken 怎么.', excludeIfPartOf: ['怎么样', '怎么办', '怎么了'] },
  { id: 'reg-zenmeban', informal: '怎么办', formal: '如何应对', note: '如何应对 ("how to respond") fits formal reports and essays.' },
  { id: 'reg-zenmeyang', informal: '怎么样', formal: '如何', note: 'Replace spoken 怎么样 with 如何 in written inquiry.' },
  { id: 'reg-weishenme', informal: '为什么', formal: '为何', note: '为何 is concise and formal compared with spoken 为什么.' },
  { id: 'reg-nage', informal: '那个', formal: '该', note: '该 ("the aforementioned") replaces vague demonstrative 那个 in formal text.' },
  { id: 'reg-dajia', informal: '大家', formal: '各方', note: '公众, 社会各界, or 各方 sounds more authoritative than conversational 大家.' },
  { id: 'reg-gen', informal: '跟', formal: '与', note: 'Use 与 or 同 instead of colloquial preposition 跟 in formal prose.', excludeIfPartOf: ['跟踪', '跟随', '跟进', '根据'] },
  { id: 'reg-gei', informal: '给', formal: '向', note: '向 or 为 elevates formal prepositional phrases over spoken 给.', excludeIfPartOf: ['供给', '给予', '配给', '补给', '自给'] },
  { id: 'reg-rang', informal: '让', formal: '使', note: 'Causative 使 or 促使 sounds cleaner in analytical writing than spoken 让.', excludeIfPartOf: ['让步', '谦让', '转让', '礼让'] },
  { id: 'reg-ba-get', informal: '拿到', formal: '获得', note: '获得 or 取得 is the formal counterpart to colloquial 拿到.' },
  { id: 'reg-zhao', informal: '找', formal: '寻求', note: '寻求 or 探寻 elevates formal goals over everyday 找.', excludeIfPartOf: ['找到', '寻找', '查找'] },
  { id: 'reg-xiangbanfa', informal: '想办法', formal: '设法', note: '设法 ("devise a way") is crisp and formal compared with spoken 想办法.' },
  { id: 'reg-gaoqinchu', informal: '搞清楚', formal: '厘清', note: '厘清 or 查明 is the formal academic equivalent of spoken 搞清楚.' },
  { id: 'reg-chuxi', informal: '去参加', formal: '出席', note: '出席 ("attend formally") replaces everyday 去参加.' },
  { id: 'reg-kaishi', informal: '刚开始', formal: '起初', note: '起初 or 初期 fits formal narratives better than spoken 刚开始.' },
  { id: 'reg-tingzhi', informal: '停下来', formal: '中止', note: '中止 or 暂停 sounds more precise than spoken 停下来.' },
  { id: 'reg-biancheng', informal: '变成', formal: '转化为', note: '转化为 or 演变为 fits analytical and policy essays.' },
  { id: 'reg-haochu', informal: '好处', formal: '益处', note: '益处 or 优势 sounds more formal than everyday 好处.' },
  { id: 'reg-huaichu', informal: '坏处', formal: '弊端', note: '弊端 ("drawbacks/malpractice") replaces colloquial 坏处.' },
  { id: 'reg-difang', informal: '地方', formal: '区域', note: '区域, 领域, or 之处 is more precise in formal writing than broad 地方.', excludeIfPartOf: ['地方政府', '地方性'] },
  { id: 'reg-dongxi', informal: '东西', formal: '物品', note: '物品, 要素, or 内容 replaces colloquial 东西 in essays.' },
  { id: 'reg-shiqing', informal: '事情', formal: '事宜', note: '事宜 or 事务 is standard in formal business and official prose.' },
  { id: 'reg-banfa', informal: '办法', formal: '举措', note: '举措 or 方案 elevates proposals over everyday 办法.' },
  { id: 'reg-yijian', informal: '想法', formal: '构想', note: '构想 or 观点 carries stronger formal clarity than spoken 想法.' },
  { id: 'reg-jueding', informal: '定下来', formal: '敲定', note: '确定 or 敲定 fits formal schedules better than spoken 定下来.' },
  { id: 'reg-buyao', informal: '不要', formal: '切勿', note: '切勿 or 应避免 elevates formal guidelines beyond spoken 不要.' },
  { id: 'reg-yidingyao', informal: '一定要', formal: '务必', note: '务必 ("must without fail") is the crisp written equivalent of 一定要.' },
  { id: 'reg-zuihao', informal: '最好', formal: '宜', note: '宜 or 建议 sounds more measured in formal recommendations than spoken 最好.' },
  { id: 'reg-meibanfa', informal: '没办法', formal: '难以', note: '难以 or 无从 replaces conversational 没办法 in written arguments.' },
];

export const WRITING_RULE_COUNTS = {
  grammarRules: GRAMMAR_RULES.length,
  registerRules: REGISTER_UPGRADE_RULES.length,
  sampleEssays: SAMPLE_ESSAYS.length,
};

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
    // 1. Run deterministic grammar, collocation & punctuation rules
    for (const rule of GRAMMAR_RULES) {
      rule.regex.lastIndex = 0;
      let match: RegExpExecArray | null = rule.regex.exec(trimmed);
      let count = 0;
      while (match && count < 10) {
        const matchedText = match[0];
        if (!matchedText) break;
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

    // 2. Run formal register upgrade checks (longest matches first to avoid duplicate overlapping hits)
    const occupiedRegisterSpans: Array<[number, number]> = [];
    const sortedRegisterRules = [...REGISTER_UPGRADE_RULES].sort(
      (a, b) => b.informal.length - a.informal.length
    );

    for (const reg of sortedRegisterRules) {
      const re = new RegExp(reg.informal, 'g');
      let match: RegExpExecArray | null = re.exec(trimmed);
      let count = 0;
      while (match && count < 5) {
        const start = match.index;
        const end = start + reg.informal.length;

        // Skip if part of an excluded compound word
        let isExcluded = false;
        if (reg.excludeIfPartOf) {
          for (const ex of reg.excludeIfPartOf) {
            const localIdx = ex.indexOf(reg.informal);
            if (localIdx >= 0) {
              const checkStart = start - localIdx;
              if (checkStart >= 0 && trimmed.slice(checkStart, checkStart + ex.length) === ex) {
                isExcluded = true;
                break;
              }
            }
          }
        }

        const overlapsExisting = occupiedRegisterSpans.some(
          ([s, e]) => start < e && end > s
        );

        if (!isExcluded && !overlapsExisting) {
          occupiedRegisterSpans.push([start, end]);
          registerIssues.push({
            id: `${reg.id}-${start}`,
            severity: registerMode === 'formal' ? 'warning' : 'style',
            category: 'Formal Register',
            title: `Upgrade "${reg.informal}" → "${reg.formal}"`,
            matchedText: reg.informal,
            replacement: reg.formal,
            explanation: reg.note,
            startIndex: start,
            endIndex: end,
          });
          count += 1;
        }
        match = re.exec(trimmed);
      }
    }
  }

  grammarIssues.sort((a, b) => a.startIndex - b.startIndex);
  registerIssues.sort((a, b) => a.startIndex - b.startIndex);

  // 3. Cohesion & discourse tips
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
      suggestion:
        'Vary transitions with 接着 (next), 随后 (subsequently), 此外 (in addition), or 最终 (ultimately).',
    });
  }

  const suoyiCount = (trimmed.match(/所以/g) || []).length;
  if (suoyiCount >= 2) {
    cohesionTips.push({
      id: 'repeat-suoyi',
      title: `Repeated "所以" (${suoyiCount} times)`,
      detail: 'Using 所以 repeatedly flattens cause-and-effect arguments.',
      suggestion:
        'Alternate with 因此 (therefore), 因而 (consequently), or 由此可见 (from this we can see).',
    });
  }

  const danshiCount = (trimmed.match(/但是|可是/g) || []).length;
  if (danshiCount >= 2) {
    cohesionTips.push({
      id: 'repeat-contrast',
      title: `Repeated contrast marker (${danshiCount} times)`,
      detail: 'Stacking 但是 / 可是 softens contrast emphasis across sentences.',
      suggestion: 'Vary with 然而 (however), 却 (yet), or 相比之下 (by contrast).',
    });
  }

  const juedeCount = (trimmed.match(/觉得/g) || []).length;
  if (juedeCount >= 2) {
    cohesionTips.push({
      id: 'repeat-juede',
      title: `Repeated "觉得" (${juedeCount} times)`,
      detail: 'Relying on 觉得 repeatedly makes viewpoints sound informal or hesitant.',
      suggestion: 'Alternate with 认为 (maintain), 感到 (feel), or 在我看来 (in my view).',
    });
  }

  if (avgSentenceLength > 34) {
    cohesionTips.push({
      id: 'long-sentences',
      title: 'Long sentence rhythm detected',
      detail: `Average sentence length is ${avgSentenceLength} characters.`,
      suggestion:
        'Break dense clauses with crisp periods (。) and signposts like 首先 / 其次 / 综上所述.',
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
    score -= Math.min(20, registerIssues.length * 3);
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
