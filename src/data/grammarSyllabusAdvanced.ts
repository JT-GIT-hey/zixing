import type { GrammarPattern } from '../utils/grammarAndReadingLogic';

/**
 * Extended HSK 4, HSK 5, HSK 6, and HSK 7–9 core grammar syllabus (52 patterns).
 * Combined with the 12 flagship HSK 4–7–9 patterns in grammarData.ts, this delivers
 * 16 complete, official grammar patterns per level for HSK 4, 5, 6, and 7–9.
 */
export const HSK_GRAMMAR_ADVANCED_EXTENDED: GrammarPattern[] = [
  // ============================================================
  // HSK 4 EXTENDED (13 patterns -> 16 total for HSK 4)
  // ============================================================
  {
    id: 'hsk4-buguan-dou',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Everyday Unconditionals with 不管...都/也...',
    patternChinese: '不管 + Choice / Question Word，(Subject) + 都 / 也 + Result',
    patternPinyin: 'bùguǎn + ..., dōu / yě + Result',
    summary: 'Express spoken "No matter what / who / how..., [the result stays the same]".',
    explanation:
      '不管 (bùguǎn) is the go-to conversational way to say "no matter...". It MUST be followed by an open choice (A 还是 B, A 不 A, 多么 + Adj, or a question word like 什么 / 谁 / 怎么), NEVER a single fixed fact. Always pair with 都 or 也 in the second clause.',
    formulaParts: ['不管 + Open Choice / Question Word', 'Subject + 都 / 也', 'Result'],
    examples: [
      { chinese: '不管天气多冷，他都坚持晨跑。', pinyin: 'Bùguǎn tiānqì duō lěng, tā dōu jiānchí chénpǎo.', english: 'No matter how cold the weather is, he sticks to his morning run.', highlight: '不管...都...' },
      { chinese: '不管谁去帮忙，这件事都能很快完成。', pinyin: 'Bùguǎn shéi qù bāngmáng, zhè jiàn shì dōu néng hěn kuài wánchéng.', english: 'No matter who goes to help, this task can be finished quickly.', highlight: '不管...都...' },
    ],
    commonMistakes: [
      { wrong: '不管今天下雨，我都去上课。', right: '不管今天下不下雨，我都去上课。', explanation: '不管 needs an open choice (下不下雨), not a single known fact (下雨); for a known fact, use 虽然 or 尽管.' },
    ],
    exercises: [
      {
        id: 'hsk4-buguan-ex1',
        promptEnglish: 'No matter how busy she is, she reads every night.',
        correctOrder: ['不管', '多忙，', '她', '每天晚上', '都看书', '。'],
        chunkPinyin: { 不管: 'bùguǎn', '多忙，': 'duō máng,', 她: 'tā', 每天晚上: 'měitiān wǎnshang', 都看书: 'dōu kànshū', '。': '' },
        explanation: 'Follow 不管 with the open degree 多忙, and anchor the result with 都.',
      },
    ],
  },
  {
    id: 'hsk4-jishi-ye',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Hypothetical Concession: 即使...也...',
    patternChinese: '即使 + Hypothetical Condition，(Subject) + 也 + Result',
    patternPinyin: 'jíshǐ + Hypothetical, yě + Result',
    summary: 'Express "Even if [something hypothetical happened], [still...]".',
    explanation:
      'Unlike 虽然 (which states a real fact), 即使 introduces a hypothetical or worst-case scenario ("even if"). It pairs reliably with 也 in the second clause.',
    formulaParts: ['即使 + Hypothetical Scenario', 'Subject + 也', 'Unchanged Result'],
    examples: [
      { chinese: '即使明天下大雨，比赛也会照常举行。', pinyin: 'Jíshǐ míngtiān xià dàyǔ, bǐsài yě huì zhàocháng jǔxíng.', english: 'Even if it pours tomorrow, the match will still be held as scheduled.', highlight: '即使...也...' },
      { chinese: '即使只有十分钟，我也要背几个生词。', pinyin: 'Jíshǐ zhǐ yǒu shí fēnzhōng, wǒ yě yào bèi jǐ ge shēngcí.', english: 'Even if I only have ten minutes, I still want to review a few words.', highlight: '即使...也...' },
    ],
    commonMistakes: [
      { wrong: '即使我很喜欢，但是太贵了。', right: '虽然我很喜欢，但是太贵了。', explanation: 'Do not pair 即使 with 但是—即使 pairs with 也 for hypothetical concessions.' },
    ],
    exercises: [
      {
        id: 'hsk4-jishi-ex1',
        promptEnglish: 'Even if it is difficult, we still want to try.',
        correctOrder: ['即使', '很难，', '我们', '也', '想试一试', '。'],
        chunkPinyin: { 即使: 'jíshǐ', '很难，': 'hěn nán,', 我们: 'wǒmen', 也: 'yě', 想试一试: 'xiǎng shìyishì', '。': '' },
        explanation: 'Pair hypothetical 即使 with 也 placed after the subject 我们.',
      },
    ],
  },
  {
    id: 'hsk4-bujin-erqie',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Elevated Escalation: 不仅...而且/还...',
    patternChinese: 'Subject + 不仅 A，而且 / 还 B',
    patternPinyin: 'Subject + bùjǐn A, érqiě / hái B',
    summary: 'A polished written and spoken upgrade to 不但...而且... ("not only..., but also...").',
    explanation:
      '不仅 (bùjǐn) carries the same grammar as 不但, with a cleaner, more articulate register suitable for HSK 4–6 essays and presentations. Put the shared subject BEFORE 不仅.',
    formulaParts: ['Subject', '不仅 + Point A', '而且 / 还 + Stronger Point B'],
    examples: [
      { chinese: '这项技术不仅环保，而且大大降低了成本。', pinyin: 'Zhè xiàng jìshù bùjǐn huánbǎo, érqiě dàdà jiàngdī le chéngběn.', english: 'This technology is not only eco-friendly, but also sharply cuts costs.', highlight: '不仅...而且...' },
      { chinese: '骑自行车不仅锻炼身体，还能欣赏沿途风景。', pinyin: 'Qí zìxíngchē bùjǐn duànliàn shēntǐ, hái néng xīnshǎng yántú fēngjǐng.', english: 'Cycling not only builds fitness, it also lets you enjoy the scenery.', highlight: '不仅...还...' },
    ],
    commonMistakes: [
      { wrong: '不仅这个应用好用，而且免费。', right: '这个应用不仅好用，而且免费。', explanation: 'Move the shared subject 这个应用 ahead of 不仅.' },
    ],
    exercises: [
      {
        id: 'hsk4-bujin-ex1',
        promptEnglish: 'This course is not only clear, but also very practical.',
        correctOrder: ['这门课', '不仅', '清楚，', '而且', '很实用', '。'],
        chunkPinyin: { 这门课: 'zhè mén kè', 不仅: 'bùjǐn', '清楚，': 'qīngchu,', 而且: 'érqiě', 很实用: 'hěn shíyòng', '。': '' },
        explanation: 'Place the single shared subject 这门课 before 不仅.',
      },
    ],
  },
  {
    id: 'hsk4-bushi-ershi',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Corrective Contrast: 不是 A，而是 B',
    patternChinese: 'Subject + 不是 A，而是 B',
    patternPinyin: 'Subject + bú shì A, ér shì B',
    summary: 'Reject a misconception and state the true answer ("not A, but rather B").',
    explanation:
      'Use 不是 A，而是 B to correct an assumption sharply and clearly. Contrast this with 不是 A，就是 B ("either A or B").',
    formulaParts: ['Subject', '不是 + Rejected Idea A', '而是 + True Idea B'],
    examples: [
      { chinese: '他不是不想来，而是临时加班了。', pinyin: 'Tā bú shì bù xiǎng lái, ér shì línshí jiābān le.', english: 'It’s not that he didn’t want to come; he had to work overtime at the last minute.', highlight: '不是...而是...' },
      { chinese: '学语言靠的不是运气，而是长期积累。', pinyin: 'Xué yǔyán kào de bú shì yùnqi, ér shì chángqī jīlěi.', english: 'Learning a language relies not on luck, but on steady long-term accumulation.', highlight: '不是...而是...' },
    ],
    commonMistakes: [
      { wrong: '这不是我的书，但是是他的。', right: '这不是我的书，而是他的。', explanation: 'When directly replacing a negated A with the true B, use 而是 rather than 但是是.' },
    ],
    exercises: [
      {
        id: 'hsk4-ershi-ex1',
        promptEnglish: 'I am not tired; rather, I am a little hungry.',
        correctOrder: ['我', '不是', '累了，', '而是', '有点饿', '。'],
        chunkPinyin: { 我: 'wǒ', 不是: 'bú shì', '累了，': 'lèi le,', 而是: 'ér shì', 有点饿: 'yǒudiǎn è', '。': '' },
        explanation: 'Reject 累了 with 不是 and introduce the real reason with 而是.',
      },
    ],
  },
  {
    id: 'hsk4-nandao-ma',
    hskLevel: 4,
    category: 'Questions & Negation',
    title: 'Rhetorical Questions with 难道...吗？',
    patternChinese: '难道 + Statement + 吗？',
    patternPinyin: 'nándào + Statement + ma?',
    summary: 'Express disbelief or push back rhetorically ("Could it really be that...?").',
    explanation:
      'Frame a claim between 难道 (nándào) and 吗？ to imply the opposite is obviously true. Positive inside ("难道你忘了？") implies "Surely you didn’t forget?!"; negative inside ("难道不好吗？") implies "Isn’t it obviously great?!"',
    formulaParts: ['难道', 'Statement', '吗？'],
    examples: [
      { chinese: '这么简单的问题，难道你不知道吗？', pinyin: 'Zhème jiǎndān de wèntí, nándào nǐ bù zhīdào ma?', english: 'Such a simple question—don’t you really know it?', highlight: '难道...吗' },
      { chinese: '难道我们不应该互相帮助吗？', pinyin: 'Nándào wǒmen bù yīnggāi hùxiāng bāngzhù ma?', english: 'Shouldn’t we help each other?', highlight: '难道...吗' },
    ],
    commonMistakes: [
      { wrong: '难道你去不去吗？', right: '难道你不去吗？', explanation: 'Never mix A-not-A inside 难道...吗？—use a plain affirmative or negative statement.' },
    ],
    exercises: [
      {
        id: 'hsk4-nandao-ex1',
        promptEnglish: 'Don’t you want to come with us?',
        correctOrder: ['难道', '你', '不想', '跟我们一起去', '吗？'],
        chunkPinyin: { 难道: 'nándào', 你: 'nǐ', 不想: 'bù xiǎng', 跟我们一起去: 'gēn wǒmen yìqǐ qù', '吗？': 'ma?' },
        explanation: 'Frame the rhetorical disbelief between 难道 and 吗？.',
      },
    ],
  },
  {
    id: 'hsk4-zai-ye',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Concessive Degree with 再...也...',
    patternChinese: '再 + Adjective / Verb，(Subject) + 也 + Result',
    patternPinyin: 'zài + Adj/Verb, yě + Result',
    summary: 'Say "No matter how [adj] / even if [done more], still...".',
    explanation:
      'Here 再 does NOT mean "again"—before an adjective or verb followed by 也, it means "no matter how..." (再贵也要买, "no matter how expensive, still buy it").',
    formulaParts: ['(Subject)', '再 + Adj / Verb', '也 + Result'],
    examples: [
      { chinese: '工作再忙，也要注意休息。', pinyin: 'Gōngzuò zài máng, yě yào zhùyì xiūxi.', english: 'No matter how busy work gets, you still need to rest.', highlight: '再...也...' },
      { chinese: '这本书我再看一遍也不会觉得无聊。', pinyin: 'Zhè běn shū wǒ zài kàn yí biàn yě bú huì juéde wúliáo.', english: 'Even if I read this book once more, I won’t feel bored.', highlight: '再...也...' },
    ],
    commonMistakes: [
      { wrong: '路很再远，我也去。', right: '路再远，我也去。', explanation: 'Do not place 很 before 再—再 alone intensifies the adjective.' },
    ],
    exercises: [
      {
        id: 'hsk4-zaiye-ex1',
        promptEnglish: 'No matter how hard the exam is, don’t be nervous.',
        correctOrder: ['考试', '再难，', '也', '别紧张', '。'],
        chunkPinyin: { 考试: 'kǎoshì', '再难，': 'zài nán,', 也: 'yě', 别紧张: 'bié jǐnzhāng', '。': '' },
        explanation: 'Use 再 before 难 and pair it with 也 in the second clause.',
      },
    ],
  },
  {
    id: 'hsk4-jingran-juran',
    hskLevel: 4,
    category: 'Emphasis & Modality',
    title: 'Unexpected Surprise with 竟然 / 居然',
    patternChinese: 'Subject + 竟然 / 居然 + Verb / Predicate',
    patternPinyin: 'Subject + jìngrán / jūrán + Predicate',
    summary: 'Express genuine shock: "unexpectedly / actually / to my surprise".',
    explanation:
      'Both 竟然 and 居然 sit right before the verb to signal that an outcome defied expectations. They work for both pleasant surprises ("She actually finished in a week!") and disbelief ("He actually forgot!").',
    formulaParts: ['Subject', '竟然 / 居然', 'Unexpected Action / Result'],
    examples: [
      { chinese: '五月了，山上竟然还在下雪。', pinyin: 'Wǔyuè le, shānshàng jìngrán hái zài xiàxuě.', english: 'It’s already May, yet it’s surprisingly still snowing on the mountain.', highlight: '竟然' },
      { chinese: '他自学一年，居然通过了HSK五级。', pinyin: 'Tā zìxué yì nián, jūrán tōngguò le HSK wǔjí.', english: 'After studying solo for a year, he amazingly passed HSK 5.', highlight: '居然' },
    ],
    commonMistakes: [
      { wrong: '竟然他忘了带护照。', right: '他竟然忘了带护照。', explanation: '竟然 is an adverb and must stay AFTER the subject 他.' },
    ],
    exercises: [
      {
        id: 'hsk4-jingran-ex1',
        promptEnglish: 'To everyone’s surprise, he remembers every character.',
        correctOrder: ['他', '竟然', '记得', '每一个汉字', '。'],
        chunkPinyin: { 他: 'tā', 竟然: 'jìngrán', 记得: 'jìde', 每一个汉字: 'měi yígè Hànzì', '。': '' },
        explanation: 'Place 竟然 right after the subject 他 to convey surprise.',
      },
    ],
  },
  {
    id: 'hsk4-benlai-yuanlai',
    hskLevel: 4,
    category: 'Aspect & Time',
    title: 'Contrast: 本来 (originally) vs 原来 (turns out)',
    patternChinese: '本来 + Initial Plan  |  原来 + Newly Realized Truth',
    patternPinyin: 'běnlái + Plan | yuánlái + Realization',
    summary: 'Use 本来 for plans that changed or things that "should have been"; use 原来 for "oh, so it turns out...".',
    explanation:
      'Both can mean "originally" when describing past states, but they diverge sharply in everyday use: 本来 often contrasts an initial plan with what changed (我本来想去，可是...), while 原来 expresses a sudden aha-moment realization (原来是你！).',
    formulaParts: ['Subject', '本来 (initial plan)', 'Verb，可是...'],
    secondaryFormula: { label: 'Aha Realization', parts: ['原来', 'Revealed Truth'] },
    examples: [
      { chinese: '我本来打算坐火车，后来改坐飞机了。', pinyin: 'Wǒ běnlái dǎsuàn zuò huǒchē, hòulái gǎi zuò fēijī le.', english: 'I originally planned to take the train, but later switched to flying.', highlight: '本来' },
      { chinese: '原来你就是张老师的妹妹！', pinyin: 'Yuánlái nǐ jiùshì Zhāng lǎoshī de mèimei!', english: 'Oh, so you’re Teacher Zhang’s younger sister!', highlight: '原来' },
    ],
    commonMistakes: [
      { wrong: '本来这是你的雨伞，我拿错了！', right: '原来这是你的雨伞，我拿错了！', explanation: 'For an "oh! it turns out..." discovery, always use 原来, never 本来.' },
    ],
    exercises: [
      {
        id: 'hsk4-yuanlai-ex1',
        promptEnglish: 'So it turns out this book is yours!',
        correctOrder: ['原来', '这本书', '是', '你的', '！'],
        chunkPinyin: { 原来: 'yuánlái', 这本书: 'zhè běn shū', 是: 'shì', 你的: 'nǐ de', '！': '' },
        explanation: 'Lead the sudden discovery with 原来.',
      },
    ],
  },
  {
    id: 'hsk4-zhihao-budebu',
    hskLevel: 4,
    category: 'Emphasis & Modality',
    title: 'No Choice: 只好 (had to) vs 不得不 (forced to)',
    patternChinese: 'Subject + 只好 / 不得不 + Verb',
    patternPinyin: 'Subject + zhǐhǎo / bùdébù + Verb',
    summary: 'Express reluctantly having no other choice ("had no choice but to...").',
    explanation:
      '只好 (zhǐhǎo) is softer and everyday—used when circumstances nudge you to Plan B. 不得不 (bùdébù) is stronger and more formal—a double negative emphasizing obligation or pressure.',
    formulaParts: ['Cause / Obstacle', 'Subject', '只好 / 不得不', 'Action'],
    examples: [
      { chinese: '车票卖完了，我只好改签明天的班次。', pinyin: 'Chēpiào màiwán le, wǒ zhǐhǎo gǎiqiān míngtiān de bāncì.', english: 'Tickets sold out, so I had no choice but to rebook for tomorrow.', highlight: '只好' },
      { chinese: '面对新的挑战，我们不得不调整方案。', pinyin: 'Miànduì xīn de tiǎozhàn, wǒmen bùdébù tiáozhěng fāng’àn.', english: 'Facing new challenges, we had to adjust the plan.', highlight: '不得不' },
    ],
    commonMistakes: [
      { wrong: '因为下雨，只好我在家看书。', right: '因为下雨，我只好在家看书。', explanation: 'Both 只好 and 不得不 are adverbs that follow the subject (我只好).' },
    ],
    exercises: [
      {
        id: 'hsk4-zhihao-ex1',
        promptEnglish: 'The store was closed, so we had no choice but to go home.',
        correctOrder: ['商店关门了，', '我们', '只好', '回家', '。'],
        chunkPinyin: { '商店关门了，': 'shāngdiàn guānmén le,', 我们: 'wǒmen', 只好: 'zhǐhǎo', 回家: 'huíjiā', '。': '' },
        explanation: 'Place 只好 directly after the subject 我们 before 回家.',
      },
    ],
  },
  {
    id: 'hsk4-suizhe',
    hskLevel: 4,
    category: 'Comparisons & Prepositions',
    title: 'Parallel Development with 随着 (suízhe)',
    patternChinese: '随着 + Developing Trend / Time，Main Change',
    patternPinyin: 'suízhe + Trend, Result',
    summary: 'Open essays and observations with "Along with / As [X develops], [Y changes]".',
    explanation:
      '随着 (suízhe) introduces a continuous trend or passage of time (随着时间的推移, 随着科技的发展) that drives a parallel change in the main clause.',
    formulaParts: ['随着 + Noun / Nominalized Change', 'Parallel Result Clause'],
    examples: [
      { chinese: '随着阅读量的增加，她的词汇量迅速扩大。', pinyin: 'Suízhe yuèdúliàng de zēngjiā, tā de cíhuìliàng xùnsù kuòdà.', english: 'As her reading volume grew, her vocabulary expanded rapidly.', highlight: '随着' },
      { chinese: '随着高铁的普及，城际出行更加便利。', pinyin: 'Suízhe gāotiě de pǔjí, chéngjì chūxíng gèngjiā biànlì.', english: 'With the spread of high-speed rail, intercity travel has become far more convenient.', highlight: '随着' },
    ],
    commonMistakes: [
      { wrong: '随着我学习汉语，我越来越喜欢它。', right: '随着汉语学习的深入，我越来越喜欢它。', explanation: '随着 prefers a noun phrase (时间的推移, 学习的深入) rather than a full subject-verb sentence.' },
    ],
    exercises: [
      {
        id: 'hsk4-suizhe-ex1',
        promptEnglish: 'With the passage of time, he grew more confident.',
        correctOrder: ['随着', '时间的推移，', '他', '越来越自信了', '。'],
        chunkPinyin: { 随着: 'suízhe', '时间的推移，': 'shíjiān de tuīyí,', 他: 'tā', 越来越自信了: 'yuèláiyuè zìxìn le', '。': '' },
        explanation: 'Lead the sentence with 随着 + noun phrase 时间的推移.',
      },
    ],
  },
  {
    id: 'hsk4-tongguo-genju-anzhao',
    hskLevel: 4,
    category: 'Comparisons & Prepositions',
    title: 'Means & Basis: 通过 / 根据 / 按照',
    patternChinese: '通过 (by means of) / 根据 (based on) / 按照 (according to) + Noun',
    patternPinyin: 'tōngguò / gēnjù / ànzhào + Noun, Clause',
    summary: 'Distinguish method (通过), evidence/basis (根据), and strict rules/instructions (按照).',
    explanation:
      '通过 highlights the channel or effort that achieved a result ("through practice"). 根据 cites a source, data, or situation ("based on the forecast"). 按照 means following a specific order, standard, or instruction ("according to the rules").',
    formulaParts: ['通过 / 根据 / 按照 + Noun Phrase', 'Subject + Verb'],
    examples: [
      { chinese: '通过反复朗读，我的发音自然多了。', pinyin: 'Tōngguò fǎnfù lǎngdú, wǒ de fāyīn zìrán duō le.', english: 'Through repeated reading aloud, my pronunciation became much more natural.', highlight: '通过' },
      { chinese: '根据最新调查，八成读者偏爱短篇故事。', pinyin: 'Gēnjù zuìxīn diàochá, bāchéng dúzhě piān’ài duǎnpiān gùshi.', english: 'Based on the latest survey, 80% of readers prefer short stories.', highlight: '根据' },
      { chinese: '请按照笔顺规则书写每个汉字。', pinyin: 'Qǐng ànzhào bǐshùn guīzé shūxiě měi ge Hànzì.', english: 'Please write each character according to the stroke-order rules.', highlight: '按照' },
    ],
    commonMistakes: [
      { wrong: '根据地图，我通过了努力找到书店。', right: '根据地图的指引，我很快找到了书店。', explanation: 'Do not attach 了 to preposition 通过 when it means "by means of".' },
    ],
    exercises: [
      {
        id: 'hsk4-tongguo-ex1',
        promptEnglish: 'Through daily listening practice, he passed the exam.',
        correctOrder: ['通过', '每天听力练习，', '他', '通过了考试', '。'],
        chunkPinyin: { 通过: 'tōngguò', '每天听力练习，': 'měitiān tīnglì liànxí,', 他: 'tā', 通过了考试: 'tōngguò le kǎoshì', '。': '' },
        explanation: 'Preposition 通过 introduces the method at the start; verb 通过了 means "passed".',
      },
    ],
  },
  {
    id: 'hsk4-weile-youyu',
    hskLevel: 4,
    category: 'Conjunctions & Logic',
    title: 'Purpose (为了) vs Formal Cause (由于)',
    patternChinese: '为了 + Goal，Action  |  由于 + Cause，Result',
    patternPinyin: 'wèile + Goal | yóuyú + Cause',
    summary: 'Separate forward-looking goals ("in order to", 为了) from backward-looking causes ("due to", 由于).',
    explanation:
      '为了 always points forward to a desired PURPOSE ("in order to pass HSK 4"). 由于 is a formal equivalent of 因为 pointing backward to a CAUSE ("due to heavy fog") and often pairs with 因此 (therefore).',
    formulaParts: ['为了 + Desired Goal', 'Subject + Action'],
    secondaryFormula: { label: 'Formal Cause', parts: ['由于 + Cause', '(因此) + Result'] },
    examples: [
      { chinese: '为了提高听力，她每天听十五分钟播客。', pinyin: 'Wèile tígāo tīnglì, tā měitiān tīng shíwǔ fēnzhōng bōkè.', english: 'In order to improve listening, she listens to podcasts for 15 minutes daily.', highlight: '为了' },
      { chinese: '由于大雾，今天早上的航班推迟了。', pinyin: 'Yóuyú dàwù, jīntiān zǎoshang de hángbān tuīchí le.', english: 'Due to heavy fog, this morning’s flight was delayed.', highlight: '由于' },
    ],
    commonMistakes: [
      { wrong: '为了下雨，我们取消了野餐。', right: '由于下雨，我们取消了野餐。', explanation: 'Rain is a cause, not a goal you wanted to achieve—use 由于 or 因为 instead of 为了.' },
    ],
    exercises: [
      {
        id: 'hsk4-weile-ex1',
        promptEnglish: 'In order to study well, he turned off his phone.',
        correctOrder: ['为了', '专心学习，', '他', '关掉了手机', '。'],
        chunkPinyin: { 为了: 'wèile', '专心学习，': 'zhuānxīn xuéxí,', 他: 'tā', 关掉了手机: 'guāndiào le shǒujī', '。': '' },
        explanation: 'Open with the goal after 为了, then state the action taken.',
      },
    ],
  },
  {
    id: 'hsk4-figurative-complements',
    hskLevel: 4,
    category: 'Complements',
    title: 'Figurative Complements: 起来 / 下去 / 出来',
    patternChinese: 'V + 起来 (start)  |  V + 下去 (continue)  |  V + 出来 (discern/produce)',
    patternPinyin: 'V + qǐlái / xiàqù / chūlái',
    summary: 'Master the figurative meanings of directional complements beyond physical movement.',
    explanation:
      'At HSK 4, directional complements gain crucial abstract meanings: 起来 = start up (笑起来 started laughing) or "when judged by" (看起来); 下去 = keep going (坚持下去 keep persisting); 出来 = figure out or create from nothing (想出来 thought of it, 听出来 recognized by ear).',
    formulaParts: ['Verb', '起来 (begin) / 下去 (continue) / 出来 (discern)'],
    examples: [
      { chinese: '听到这个好消息，大家都笑了起来。', pinyin: 'Tīngdào zhège hǎo xiāoxi, dàjiā dōu xiào le qǐlái.', english: 'Hearing the good news, everyone burst out laughing.', highlight: '笑了起来' },
      { chinese: '只要坚持下去，你一定能成功。', pinyin: 'Zhǐyào jiānchí xiàqù, nǐ yídìng néng chénggōng.', english: 'As long as you keep going, you will surely succeed.', highlight: '坚持下去' },
      { chinese: '我一听声音就听出来是你。', pinyin: 'Wǒ yì tīng shēngyīn jiù tīng chūlái shì nǐ.', english: 'As soon as I heard the voice, I could tell it was you.', highlight: '听出来' },
    ],
    commonMistakes: [
      { wrong: '请继续说下来。', right: '请继续说下去。', explanation: 'Continuing an action forward in time always uses 下去 (not 下来).' },
    ],
    exercises: [
      {
        id: 'hsk4-figcomp-ex1',
        promptEnglish: 'We must keep persisting.',
        correctOrder: ['我们', '一定要', '坚持', '下去', '。'],
        chunkPinyin: { 我们: 'wǒmen', 一定要: 'yídìng yào', 坚持: 'jiānchí', 下去: 'xiàqù', '。': '' },
        explanation: 'Attach 下去 after 坚持 to express continuing forward without stopping.',
      },
    ],
  },

  // ============================================================
  // HSK 5 EXTENDED (13 patterns -> 16 total for HSK 5)
  // ============================================================
  {
    id: 'hsk5-chufei-cai',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Strict Exclusion with 除非...才 / 否则...',
    patternChinese: '除非 + Sole Exception，才 + Result  |  除非 A，否则 B',
    patternPinyin: 'chúfēi A, cái / fǒuzé B',
    summary: 'Express "Only if / Unless A, otherwise B".',
    explanation:
      '除非 (chúfēi) sets an absolute sole condition. Paired with 才, it means "only if A will B happen". Paired with 否则/不然, it means "unless A happens, otherwise B will occur".',
    formulaParts: ['除非 + Sole Condition', '才 / 否则 / 不然', 'Consequence'],
    examples: [
      { chinese: '除非亲眼所见，否则我很难相信。', pinyin: 'Chúfēi qīnyǎn suǒjiàn, fǒuzé wǒ hěn nán xiāngxìn.', english: 'Unless I see it with my own eyes, otherwise it’s hard to believe.', highlight: '除非...否则...' },
      { chinese: '除非提前预约，才能进入古籍馆。', pinyin: 'Chúfēi tíqián yùyuē, cái néng jìnrù gǔjíguǎn.', english: 'Only if you book in advance can you enter the rare-book hall.', highlight: '除非...才...' },
    ],
    commonMistakes: [
      { wrong: '除非你努力，就会成功。', right: '除非你努力，否则不会成功。 / 只要你努力，就会成功。', explanation: 'Never pair 除非 with 就—pair it with 才 or 否则/不然.' },
    ],
    exercises: [
      {
        id: 'hsk5-chufei-ex1',
        promptEnglish: 'Unless you leave early, otherwise you will be late.',
        correctOrder: ['除非', '早点出发，', '否则', '会迟到', '。'],
        chunkPinyin: { 除非: 'chúfēi', '早点出发，': 'zǎodiǎn chūfā,', 否则: 'fǒuzé', 会迟到: 'huì chídào', '。': '' },
        explanation: 'Pair 除非 with 否则 to state the sole way to prevent being late.',
      },
    ],
  },
  {
    id: 'hsk5-fanshi-dou',
    hskLevel: 5,
    category: 'Emphasis & Modality',
    title: 'Universal Scope with 凡是...都...',
    patternChinese: '凡是 + Category / Condition，都 + Rule',
    patternPinyin: 'fánshì + Scope, dōu + Rule',
    summary: 'State an ironclad universal rule: "Every single / All ... without exception".',
    explanation:
      '凡是 (fánshì) is sharper and more formal than 所有. It sweeps up every member of a group or condition and ALWAYS pairs with 都 in the main predicate.',
    formulaParts: ['凡是 + Group / Condition', '(的...)', '都 + Predicate'],
    examples: [
      { chinese: '凡是参加活动的读者，都能获赠书签。', pinyin: 'Fánshì cānjiā huódòng de dúzhě, dōu néng huòzèng shūqiān.', english: 'Every reader who joins the event receives a bookmark.', highlight: '凡是...都...' },
      { chinese: '凡事只要认真对待，都会有所收获。', pinyin: 'Fánshì zhǐyào rènzhēn duìdài, dōu huì yǒu suǒ shōuhuò.', english: 'Everything approached earnestly brings real reward.', highlight: '凡事...都...' },
    ],
    commonMistakes: [
      { wrong: '凡是去过桂林的人赞美那里的山水。', right: '凡是去过桂林的人，都赞美那里的山水。', explanation: 'Do not omit 都—凡是 requires 都 to complete its universal scope.' },
    ],
    exercises: [
      {
        id: 'hsk5-fanshi-ex1',
        promptEnglish: 'Everyone who signs up can attend the lecture.',
        correctOrder: ['凡是', '报名的人，', '都', '可以参加讲座', '。'],
        chunkPinyin: { 凡是: 'fánshì', '报名的人，': 'bàomíng de rén,', 都: 'dōu', 可以参加讲座: 'kěyǐ cānjiā jiǎngzuò', '。': '' },
        explanation: 'Define the universal group after 凡是 and close with 都.',
      },
    ],
  },
  {
    id: 'hsk5-ji-you',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Balanced Dual Traits with 既...又/也...',
    patternChinese: 'Subject + 既 A，又 / 也 B',
    patternPinyin: 'Subject + jì A, yòu / yě B',
    summary: 'Connect two balanced qualities, actions, or benefits in crisp written and spoken style.',
    explanation:
      '既...又... (or 既...也...) is a polished upgrade to 又...又... that works cleanly with verbs, full verb phrases, and two-syllable adjectives—ideal for essays and reports.',
    formulaParts: ['Subject', '既 + Feature/Action A', '又 / 也 + Feature/Action B'],
    examples: [
      { chinese: '这座公园既保留了古树，又增设了步道。', pinyin: 'Zhè zuò gōngyuán jì bǎoliú le gǔshù, yòu zēngshè le bùdào.', english: 'This park both preserved its ancient trees and added walking trails.', highlight: '既...又...' },
      { chinese: '她写文章既简洁又深刻。', pinyin: 'Tā xiě wénzhāng jì jiǎnjié yòu shēnkè.', english: 'Her essays are both concise and profound.', highlight: '既...又...' },
    ],
    commonMistakes: [
      { wrong: '既他会画画，又会弹琴。', right: '他既会画画，又会弹琴。', explanation: 'Keep the single shared subject 他 before 既.' },
    ],
    exercises: [
      {
        id: 'hsk5-jiyou-ex1',
        promptEnglish: 'This method is both efficient and easy to stick with.',
        correctOrder: ['这个方法', '既', '高效，', '又', '容易坚持', '。'],
        chunkPinyin: { 这个方法: 'zhège fāngfǎ', 既: 'jì', '高效，': 'gāoxiào,', 又: 'yòu', 容易坚持: 'róngyì jiānchí', '。': '' },
        explanation: 'Place subject 这个方法 before 既...又... to balance both strengths.',
      },
    ],
  },
  {
    id: 'hsk5-yifangmian',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Two-Sided Analysis: 一方面...另一方面...',
    patternChinese: '一方面 + Side A，另一方面 + Side B',
    patternPinyin: 'yì fāngmiàn A, lìng yì fāngmiàn B',
    summary: 'Structure balanced arguments ("On the one hand..., on the other hand...").',
    explanation:
      'Use 一方面...另一方面... to lay out two complementary reasons or two contrasting perspectives with journalistic clarity.',
    formulaParts: ['一方面 + Perspective A', '另一方面 + Perspective B'],
    examples: [
      { chinese: '数字阅读一方面携带方便，另一方面也容易分散注意力。', pinyin: 'Shùzì yuèdú yì fāngmiàn xiédài fāngbiàn, lìng yì fāngmiàn yě róngyì fēnsàn zhùyìlì.', english: 'Digital reading is convenient to carry on one hand, yet easily distracts attention on the other.', highlight: '一方面...另一方面...' },
      { chinese: '学习语法一方面要懂规则，另一方面要多造句。', pinyin: 'Xuéxí yǔfǎ yì fāngmiàn yào dǒng guīzé, lìng yì fāngmiàn yào duō zàojù.', english: 'Learning grammar requires understanding rules on one hand, and building sentences on the other.', highlight: '一方面...另一方面...' },
    ],
    commonMistakes: [
      { wrong: '一方面他工作忙，二方面他住得远。', right: '一方面他工作忙，另一方面他住得远。', explanation: 'Always pair 一方面 with 另一方面 (never 二方面).' },
    ],
    exercises: [
      {
        id: 'hsk5-yifang-ex1',
        promptEnglish: 'On one hand we save time; on the other hand we save money.',
        correctOrder: ['一方面', '节省时间，', '另一方面', '也省钱', '。'],
        chunkPinyin: { 一方面: 'yì fāngmiàn', '节省时间，': 'jiéshěng shíjiān,', 另一方面: 'lìng yì fāngmiàn', 也省钱: 'yě shěngqián', '。': '' },
        explanation: 'Balance the two benefits cleanly with 一方面...另一方面....',
      },
    ],
  },
  {
    id: 'hsk5-haoburongyi',
    hskLevel: 5,
    category: 'Emphasis & Modality',
    title: 'Hard-Won Achievement: 好不容易 / 好容易...才...',
    patternChinese: 'Subject + 好不容易 + 才 + Verb + Result',
    patternPinyin: 'Subject + hǎobùróngyì + cái + Verb',
    summary: 'Express "with great difficulty, finally managed to..." (both 好不容易 and 好容易 mean the exact same thing!).',
    explanation:
      'One of Mandarin’s most famous HSK 5 surprises: 好不容易 and 好容易 BOTH mean "not easy at all / with tremendous effort"! Pair it with 才 before the verb to emphasize how hard-earned the final success was.',
    formulaParts: ['Subject', '好不容易 / 好容易', '才 + Hard-Won Action'],
    examples: [
      { chinese: '我好不容易才抢到一张回家的车票。', pinyin: 'Wǒ hǎobùróngyì cái qiǎngdào yì zhāng huíjiā de chēpiào.', english: 'I finally managed to grab a train ticket home with great difficulty.', highlight: '好不容易才' },
      { chinese: '我们好容易才在雨停前爬到了山顶。', pinyin: 'Wǒmen hǎoróngyì cái zài yǔ tíng qián pádào le shāndǐng.', english: 'We only just made it to the mountaintop with great effort before the rain stopped.', highlight: '好容易才' },
    ],
    commonMistakes: [
      { wrong: '这道题好容易，我好容易就做错了 (confusing 好容易 with 很容易).', right: '这道题很容易。 / 我好不容易才做出这道题。', explanation: 'Use 很容易 for "very easy"; 好容易 / 好不容易 always means "with great difficulty" and pairs with 才.' },
    ],
    exercises: [
      {
        id: 'hsk5-haoburongyi-ex1',
        promptEnglish: 'He finally found that out-of-print book with great difficulty.',
        correctOrder: ['他', '好不容易', '才', '找到', '那本绝版书', '。'],
        chunkPinyin: { 他: 'tā', 好不容易: 'hǎobùróngyì', 才: 'cái', 找到: 'zhǎodào', 那本绝版书: 'nà běn juébǎnshū', '。': '' },
        explanation: 'Pair 好不容易 with 才 right before the achieved result 找到.',
      },
    ],
  },
  {
    id: 'hsk5-wulunruhe-zongzhi',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Resolve & Summary: 无论如何 / 总之',
    patternChinese: '无论如何，Subject + 都 / 也要...  |  总之，Conclusion',
    patternPinyin: 'wúlùn rúhé, ... | zǒngzhī, ...',
    summary: 'Express unwavering determination ("no matter what") and crisp conclusions ("in short / all in all").',
    explanation:
      '无论如何 means "under any circumstances / no matter what" and strengthens resolve. 总之 ("in short / in sum") wraps up a multi-point explanation into a single takeaway.',
    formulaParts: ['无论如何 / 总之', 'Core Commitment / Takeaway'],
    examples: [
      { chinese: '无论如何，明天之前一定要把报告交上去。', pinyin: 'Wúlùn rúhé, míngtiān zhīqián yídìng yào bǎ bàogào jiāo shàngqù.', english: 'No matter what, we must submit the report before tomorrow.', highlight: '无论如何' },
      { chinese: '总之，多读多听是突破瓶颈的关键。', pinyin: 'Zǒngzhī, duō dú duō tīng shì tūpò píngjǐng de guānjiàn.', english: 'In short, abundant reading and listening are the key to breaking plateaus.', highlight: '总之' },
    ],
    commonMistakes: [
      { wrong: '无论如何问题，我们都能解决。', right: '无论什么问题，我们都能解决。 / 无论如何，我们都能解决问题。', explanation: '无论如何 is a self-contained phrase ("no matter how/what") and cannot directly modify a noun.' },
    ],
    exercises: [
      {
        id: 'hsk5-zongzhi-ex1',
        promptEnglish: 'In short, sticking with it every day matters most.',
        correctOrder: ['总之，', '每天坚持', '最', '重要', '。'],
        chunkPinyin: { '总之，': 'zǒngzhī,', 每天坚持: 'měitiān jiānchí', 最: 'zuì', 重要: 'zhòngyào', '。': '' },
        explanation: 'Open the concise wrap-up with 总之，.',
      },
    ],
  },
  {
    id: 'hsk5-faner',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Contrary Outcome with 反而 (fǎn’ér)',
    patternChinese: 'Expected Cause，Subject + 反而 + Opposite Result',
    patternPinyin: 'Clause 1, Subject + fǎn’ér + Opposite Outcome',
    summary: 'Highlight an ironic twist: "instead / on the contrary, the exact opposite happened".',
    explanation:
      'Use 反而 right before the verb when an action or situation produces the REVERSE of what you would logically expect (e.g., "slept longer, yet felt MORE tired instead"). Often pairs with 不但没有...反而....',
    formulaParts: ['Premise / Action', 'Subject', '反而', 'Unexpected Opposite Result'],
    examples: [
      { chinese: '吃了药以后，他的咳嗽不但没好，反而更严重了。', pinyin: 'Chī le yào yǐhòu, tā de késou búdàn méi hǎo, fǎn’ér gèng yánzhòng le.', english: 'After taking medicine, his cough not only didn’t improve—it got worse instead.', highlight: '反而' },
      { chinese: '放慢语速以后，她的表达反而更有说服力。', pinyin: 'Fàngmàn yǔsù yǐhòu, tā de biǎodá fǎn’ér gèng yǒu shuōfúlì.', english: 'After slowing her speaking pace, her delivery became even more persuasive instead.', highlight: '反而' },
    ],
    commonMistakes: [
      { wrong: '他今天休息了，反而很精神。', right: '他今天休息了，所以很精神。', explanation: 'Feeling refreshed after resting is EXPECTED—save 反而 strictly for outcomes that contradict expectations.' },
    ],
    exercises: [
      {
        id: 'hsk5-faner-ex1',
        promptEnglish: 'After reducing meetings, efficiency grew higher instead.',
        correctOrder: ['减少会议后，', '效率', '反而', '更高了', '。'],
        chunkPinyin: { '减少会议后，': 'jiǎnshǎo huìyì hòu,', 效率: 'xiàolǜ', 反而: 'fǎn’ér', 更高了: 'gèng gāo le', '。': '' },
        explanation: 'Place 反而 after the subject 效率 to emphasize the counterintuitive boost.',
      },
    ],
  },
  {
    id: 'hsk5-shenzhi',
    hskLevel: 5,
    category: 'Emphasis & Modality',
    title: 'Escalation with 甚至 (shènzhì)',
    patternChinese: 'Baseline Fact，甚至 + Extreme Case (+ 都 / 也)',
    patternPinyin: 'Fact, shènzhì + Extreme (+ dōu / yě)',
    summary: 'Push a statement one step further to an extreme example ("even / to the point of").',
    explanation:
      '甚至 (shènzhì) introduces an extreme case that outstrips what was just mentioned. It can stand before a noun phrase (often paired with 都/也) or before a verb clause.',
    formulaParts: ['Normal Fact', '甚至', 'Extreme Detail (+ 都 / 也)'],
    examples: [
      { chinese: '他会说五种语言，甚至能用中文写诗。', pinyin: 'Tā huì shuō wǔ zhǒng yǔyán, shènzhì néng yòng Zhōngwén xiěshī.', english: 'He speaks five languages and can even write poetry in Chinese.', highlight: '甚至' },
      { chinese: '那几天忙得连吃饭、甚至睡觉的时间都很少。', pinyin: 'Nà jǐ tiān máng de lián chīfàn, shènzhì shuìjiào de shíjiān dōu hěn shǎo.', english: 'Those days were so busy there was barely time to eat, or even sleep.', highlight: '甚至' },
    ],
    commonMistakes: [
      { wrong: '甚至下雨了，我们还是去。', right: '即使下雨了，我们还是去。', explanation: 'Do not confuse 甚至 ("even", escalation) with 即使 ("even if", hypothetical concession).' },
    ],
    exercises: [
      {
        id: 'hsk5-shenzhi-ex1',
        promptEnglish: 'She reads novels and even reads classical essays.',
        correctOrder: ['她读小说，', '甚至', '也读', '古文', '。'],
        chunkPinyin: { '她读小说，': 'tā dú xiǎoshuō,', 甚至: 'shènzhì', 也读: 'yě dú', 古文: 'gǔwén', '。': '' },
        explanation: 'Use 甚至 to escalate from novels to classical prose.',
      },
    ],
  },
  {
    id: 'hsk5-wanyi-jiu',
    hskLevel: 5,
    category: 'Conjunctions & Logic',
    title: 'Contingency Planning with 万一...就...',
    patternChinese: '万一 + Unlikely Risk，(Subject) + 就 + Backup Plan',
    patternPinyin: 'wànyī + Risk, jiù + Backup',
    summary: 'Prepare for a low-probability risk ("just in case / what if...").',
    explanation:
      'Literally "one in ten thousand", 万一 introduces an unlikely—and usually unwelcome—contingency, paired with a backup plan or warning.',
    formulaParts: ['万一 + Unlikely Scenario', '(Subject) + 就 / 怎么办', 'Backup Plan'],
    examples: [
      { chinese: '带把伞吧，万一下午突然下雨呢？', pinyin: 'Dài bǎ sǎn ba, wànyī xiàwǔ tūrán xiàyǔ ne?', english: 'Bring an umbrella—what if it suddenly rains this afternoon?', highlight: '万一' },
      { chinese: '万一赶不上末班地铁，我们就打车回去。', pinyin: 'Wànyī gǎn bu shàng mòbān dìtiě, wǒmen jiù dǎchē huíqù.', english: 'Just in case we miss the last subway, we’ll take a taxi back.', highlight: '万一...就...' },
    ],
    commonMistakes: [
      { wrong: '万一明天晴天，我们就去野餐。', right: '如果明天晴天，我们就去野餐。', explanation: '万一 is reserved for low-probability risks or worries, not ordinary pleasant wishes.' },
    ],
    exercises: [
      {
        id: 'hsk5-wanyi-ex1',
        promptEnglish: 'Just in case you get lost, give me a call.',
        correctOrder: ['万一', '迷路了，', '就', '给我打电话', '。'],
        chunkPinyin: { 万一: 'wànyī', '迷路了，': 'mílù le,', 就: 'jiù', 给我打电话: 'gěi wǒ dǎ diànhuà', '。': '' },
        explanation: 'Frame the unlikely risk after 万一 and the contingency action after 就.',
      },
    ],
  },
  {
    id: 'hsk5-pingjie-kao',
    hskLevel: 5,
    category: 'Comparisons & Prepositions',
    title: 'Relying On: 凭借 / 借着 / 靠',
    patternChinese: '凭借 / 靠 + Strength or Resource，Verb',
    patternPinyin: 'píngjiè / kào + Resource, Outcome',
    summary: 'Credit the skill, tool, or effort that enabled an achievement ("relying on / by virtue of").',
    explanation:
      '靠 (kào) is conversational and broad ("rely on / depend on"). 凭借 (píngjiè) is polished and written ("by virtue of / leveraging"). 借着 means "taking advantage of an occasion or light/setting".',
    formulaParts: ['凭借 / 靠 + Advantage / Effort', 'Subject + Achievement'],
    examples: [
      { chinese: '她凭借扎实的功底赢得了比赛。', pinyin: 'Tā píngjiè zhāshi de gōngdǐ yíngdé le bǐsài.', english: 'She won the competition by virtue of her solid fundamentals.', highlight: '凭借' },
      { chinese: '掌握一门语言要靠日积月累。', pinyin: 'Zhǎngwò yì mén yǔyán yào kào rìjī-yuèlěi.', english: 'Mastering a language depends on steady daily accumulation.', highlight: '靠' },
    ],
    commonMistakes: [
      { wrong: '她凭借了耐心解决难题。', right: '她凭借耐心解决了难题。', explanation: 'As a preposition, 凭借 does not take 了—attach 了 to the main verb 解决 instead.' },
    ],
    exercises: [
      {
        id: 'hsk5-pingjie-ex1',
        promptEnglish: 'He succeeded by virtue of patience and effort.',
        correctOrder: ['他', '凭借', '耐心和努力', '取得了成功', '。'],
        chunkPinyin: { 他: 'tā', 凭借: 'píngjiè', 耐心和努力: 'nàixīn hé nǔlì', 取得了成功: 'qǔdé le chénggōng', '。': '' },
        explanation: 'Place 凭借 + qualities before the achievement verb 取得了成功.',
      },
    ],
  },
  {
    id: 'hsk5-buliao-bude',
    hskLevel: 5,
    category: 'Complements',
    title: 'Potential Complements: V不了 vs V不得',
    patternChinese: 'V + 不了 (cannot do/finish)  |  V + 不得 (must not / unbearable)',
    patternPinyin: 'V + bùliǎo | V + bùdé',
    summary: 'Master two ultra-common idiomatic complements: 不了 (inability) and 不得 (prohibition/excess).',
    explanation:
      'Verb + 不了 (bùliǎo) means circumstances prevent completing or doing something (去不了 can’t go, 忘不了 can’t forget, 吃不了 can’t finish). Verb + 不得 (bùdé) means "must never do" (说不得, 急不得 can’t rush) or after adjectives "unbearably" (高兴得不得了).',
    formulaParts: ['Subject', 'Verb', '不了 (cannot) / 不得 (must not)'],
    examples: [
      { chinese: '今天临时开会，我晚上去不了了。', pinyin: 'Jīntiān línshí kāihuì, wǒ wǎnshang qù bu liǎo le.', english: 'An unexpected meeting came up; I won’t be able to go tonight.', highlight: '去不了' },
      { chinese: '学汉字急不得，要一笔一画慢慢练。', pinyin: 'Xué Hànzì jí bu dé, yào yìbǐ-yíhuà mànmàn liàn.', english: 'Learning characters cannot be rushed—practice slowly stroke by stroke.', highlight: '急不得' },
    ],
    commonMistakes: [
      { wrong: '这么多菜我吃不得。', right: '这么多菜我吃不了。', explanation: 'Inability to finish a large quantity uses 吃不了; 吃不得 means "must not eat (e.g., spoiled food)".' },
    ],
    exercises: [
      {
        id: 'hsk5-buliao-ex1',
        promptEnglish: 'I will never be able to forget this trip.',
        correctOrder: ['我', '永远', '忘不了', '这次旅行', '。'],
        chunkPinyin: { 我: 'wǒ', 永远: 'yǒngyuǎn', 忘不了: 'wàng bu liǎo', 这次旅行: 'zhè cì lǚxíng', '。': '' },
        explanation: 'Attach 不了 onto 忘 to express lasting inability to forget.',
      },
    ],
  },
  {
    id: 'hsk5-gang-jiu',
    hskLevel: 5,
    category: 'Aspect & Time',
    title: 'Immediate Past Gap with 刚...就...',
    patternChinese: 'Subject + 刚 + Action 1，就 + Action 2',
    patternPinyin: 'Subject + gāng + V1, jiù + V2',
    summary: 'Narrate two real past events separated by only seconds ("had just done A when B happened").',
    explanation:
      'While 一...就... describes general habits OR past triggers, 刚...就... specifically narrates a real event where B happened moments after A had barely finished.',
    formulaParts: ['Subject', '刚 + Action 1', '就 + Action 2'],
    examples: [
      { chinese: '我刚走出地铁站，天就下起了雨。', pinyin: 'Wǒ gāng zǒuchū dìtiězhàn, tiān jiù xià qǐ le yǔ.', english: 'I had barely stepped out of the subway station when it started raining.', highlight: '刚...就...' },
      { chinese: '她刚到北京三天，就交到了不少新朋友。', pinyin: 'Tā gāng dào Běijīng sān tiān, jiù jiāodào le bùshǎo xīn péngyou.', english: 'Just three days after arriving in Beijing, she had already made many new friends.', highlight: '刚...就...' },
    ],
    commonMistakes: [
      { wrong: '明天我刚起床就去跑步。', right: '明天我一起床就去跑步。', explanation: '刚 refers to "just happened"; use 一...就... for future planned habits.' },
    ],
    exercises: [
      {
        id: 'hsk5-gangjiu-ex1',
        promptEnglish: 'I had just sat down when the phone rang.',
        correctOrder: ['我', '刚坐下，', '电话', '就响了', '。'],
        chunkPinyin: { 我: 'wǒ', '刚坐下，': 'gāng zuòxià,', 电话: 'diànhuà', 就响了: 'jiù xiǎng le', '。': '' },
        explanation: 'Pair 刚 in the first clause with 就 after the second subject 电话.',
      },
    ],
  },
  {
    id: 'hsk5-qilai-evaluation',
    hskLevel: 5,
    category: 'Complements',
    title: 'Evaluative Impressions: 看起来 / 听起来 / 说起来',
    patternChinese: 'Subject + 看起来 / 听起来 / 读起来 + Adjective',
    patternPinyin: 'Subject + kàn qǐlái / tīng qǐlái + Adj',
    summary: 'Express sensory and conversational impressions ("looks like", "sounds like", "when it comes to").',
    explanation:
      'Attach 起来 to sense verbs to share an impression: 看起来 (looks), 听起来 (sounds), 吃起来 (tastes), 读起来 (reads). 说起来 ("speaking of / when you mention it") smoothly pivots conversation topics.',
    formulaParts: ['Topic / Subject', '看 / 听 / 吃 / 读 + 起来', 'Evaluation'],
    examples: [
      { chinese: '这个方案听起来既稳妥又可行。', pinyin: 'Zhège fāng’àn tīng qǐlái jì wěntuǒ yòu kěxíng.', english: 'This proposal sounds both solid and feasible.', highlight: '听起来' },
      { chinese: '这首古诗读起来朗朗上口。', pinyin: 'Zhè shǒu gǔshī dú qǐlái lǎnglǎng-shàngkǒu.', english: 'This classical poem reads smoothly off the tongue.', highlight: '读起来' },
    ],
    commonMistakes: [
      { wrong: '这道菜看起来好吃很。', right: '这道菜看起来很好吃。', explanation: 'Keep normal adjective order (很好吃) directly after 看起来.' },
    ],
    exercises: [
      {
        id: 'hsk5-qilai-ex1',
        promptEnglish: 'This plan sounds very reasonable.',
        correctOrder: ['这个计划', '听起来', '很合理', '。'],
        chunkPinyin: { 这个计划: 'zhège jìhuà', 听起来: 'tīng qǐlái', 很合理: 'hěn hélǐ', '。': '' },
        explanation: 'Connect the topic 这个计划 to the evaluation 很合理 using 听起来.',
      },
    ],
  },

  // ============================================================
  // HSK 6 EXTENDED (13 patterns -> 16 total for HSK 6)
  // ============================================================
  {
    id: 'hsk6-hekuang',
    hskLevel: 6,
    category: 'Conjunctions & Logic',
    title: 'Rhetorical Escalation: 何况 / 更何况',
    patternChinese: 'Baseline Fact，(更)何况 + Even Stronger Case？',
    patternPinyin: 'Fact, (gèng) hékuàng + Stronger Case?',
    summary: 'Argue "let alone / all the more so" by stepping from a smaller case to an obvious bigger one.',
    explanation:
      '何况 (hékuàng) or 更何况 introduces an even more compelling reason than the first clause ("Even adults find it hard—let alone children!"). It often closes with a rhetorical 呢？',
    formulaParts: ['Clause 1 (Smaller/Easier Case)', '(更)何况 + Stronger Case', '(呢？)'],
    examples: [
      { chinese: '专业人士都觉得棘手，更何况初学者呢？', pinyin: 'Zhuānyè rénshì dōu juéde jíshǒu, gèng hékuàng chūxuézhě ne?', english: 'Even specialists find it thorny—let alone beginners?', highlight: '更何况' },
      { chinese: '我平时就很爱喝茶，何况这是明前龙井。', pinyin: 'Wǒ píngshí jiù hěn ài hē chá, hékuàng zhè shì míngqián Lóngjǐng.', english: 'I already love tea normally, all the more so when it’s pre-Qingming Longjing.', highlight: '何况' },
    ],
    commonMistakes: [
      { wrong: '孩子都做不到，何况大人。', right: '大人都做不到，何况孩子呢？', explanation: 'Place the MORE capable/likely case first, then escalate to the less likely case after 何况.' },
    ],
    exercises: [
      {
        id: 'hsk6-hekuang-ex1',
        promptEnglish: 'Even native speakers have to look it up, let alone learners?',
        correctOrder: ['母语者都要查词典，', '更何况', '学习者', '呢？'],
        chunkPinyin: { '母语者都要查词典，': 'mǔyǔzhě dōu yào chá cídiǎn,', 更何况: 'gèng hékuàng', 学习者: 'xuéxízhě', '呢？': 'ne?' },
        explanation: 'Escalate from 母语者 to 学习者 using 更何况...呢？.',
      },
    ],
  },
  {
    id: 'hsk6-miande-yimian',
    hskLevel: 6,
    category: 'Conjunctions & Logic',
    title: 'Preventive Clauses: 免得 / 以免',
    patternChinese: 'Precaution，免得 / 以免 + Undesirable Outcome',
    patternPinyin: 'Action, miǎnde / yǐmiǎn + Risk',
    summary: 'Explain a precaution: "so as to avoid / lest [something bad happen]".',
    explanation:
      'Put the preventive action in clause 1 and the bad outcome you want to avoid after 免得 (spoken) or 以免 (formal/written). Never add 不 inside the clause unless you genuinely mean avoiding a non-event.',
    formulaParts: ['Precaution / Action', '免得 / 以免', 'Unwanted Outcome'],
    examples: [
      { chinese: '出门前再检查一遍证件，免得白跑一趟。', pinyin: 'Chūmén qián zài jiǎnchá yíbiàn zhèngjiàn, miǎnde báipǎo yítàng.', english: 'Double-check your ID before heading out, lest you make a wasted trip.', highlight: '免得' },
      { chinese: '请提前备份资料，以免数据意外丢失。', pinyin: 'Qǐng tíqián bèifèn zīliào, yǐmiǎn shùjù yìwài diūshī.', english: 'Please back up your files in advance so as to avoid accidental data loss.', highlight: '以免' },
    ],
    commonMistakes: [
      { wrong: '早点出发，以免不迟到。', right: '早点出发，以免迟到。', explanation: '以免 already means "avoid"—adding 不 reverses the meaning to "avoid NOT being late"!' },
    ],
    exercises: [
      {
        id: 'hsk6-yimian-ex1',
        promptEnglish: 'Write it down in your notebook so as to avoid forgetting.',
        correctOrder: ['把要点', '记在本子上，', '以免', '忘记', '。'],
        chunkPinyin: { 把要点: 'bǎ yàodiǎn', '记在本子上，': 'jì zài běnzi shàng,', 以免: 'yǐmiǎn', 忘记: 'wàngjì', '。': '' },
        explanation: 'Follow the precaution directly with 以免 + unwanted outcome 忘记.',
      },
    ],
  },
  {
    id: 'hsk6-hebi',
    hskLevel: 6,
    category: 'Questions & Negation',
    title: 'Rhetorical Dissuasion with 何必 (hébì)',
    patternChinese: 'Subject + 何必 + Unnecessary Action (+ 呢)？',
    patternPinyin: 'Subject + hébì + Action (+ ne)?',
    summary: 'Gently or firmly argue "Why bother...? There is really no need to..." via a rhetorical question.',
    explanation:
      '何必 (hébì) literally means "why must" and implies that doing something is unnecessary or counterproductive. Often closed with the soft particle 呢？, it is widely used in persuasion, debate, and everyday counsel.',
    formulaParts: ['(Subject)', '何必', 'Unnecessary Action', '(呢)？'],
    examples: [
      { chinese: '事情已经解决了，你又何必再自责呢？', pinyin: 'Shìqing yǐjīng jiějué le, nǐ yòu hébì zài zìzé ne?', english: 'The matter is already resolved—why keep blaming yourself?', highlight: '何必...呢？' },
      { chinese: '两家原本合作愉快，何必为这点小事伤了和气？', pinyin: 'Liǎng jiā yuánběn hézuò yúkuài, hébì wèi zhè diǎn xiǎoshì shāng le héqi?', english: 'Both sides cooperated happily before—why ruin the goodwill over such a small matter?', highlight: '何必' },
    ],
    commonMistakes: [
      { wrong: '你何必去不去？', right: '你何必亲自跑一趟呢？', explanation: '何必 is already a rhetorical question meaning "no need to"—never combine it with an A-not-A question or 吗.' },
    ],
    exercises: [
      {
        id: 'hsk6-hebi-ex1',
        promptEnglish: 'Why bother worrying over such a small matter?',
        correctOrder: ['何必', '为这点小事', '担心', '呢', '？'],
        chunkPinyin: { 何必: 'hébì', 为这点小事: 'wèi zhè diǎn xiǎoshì', 担心: 'dānxīn', 呢: 'ne', '？': '' },
        explanation: 'Open with 何必, place the prepositional reason 为这点小事 before the verb 担心, and soften with 呢？.',
      },
    ],
  },
  {
    id: 'hsk6-yizhiyu',
    hskLevel: 6,
    category: 'Conjunctions & Logic',
    title: 'Extreme Result with 以至于 (yǐzhìyú)',
    patternChinese: 'Intense Cause，以至于 + Extreme Consequence',
    patternPinyin: 'Cause, yǐzhìyú + Extreme Result',
    summary: 'Link a strong cause to an extreme, often unintended outcome ("to such an extent that...").',
    explanation:
      '以至于 (or concise 以致) introduces a striking consequence produced by the intensity of the first clause—widely used in news reporting and analytical writing.',
    formulaParts: ['Intense Situation', '以至于', 'Striking Outcome'],
    examples: [
      { chinese: '她读得太投入，以至于错过了下车的那一站。', pinyin: 'Tā dú de tài tóurù, yǐzhìyú cuòguò le xiàchē de nà yí zhàn.', english: 'She was so absorbed in reading that she missed her stop.', highlight: '以至于' },
      { chinese: '信息更新太快，以至于许多旧教材很快过时。', pinyin: 'Xìnxī gēngxīn tài kuài, yǐzhìyú xǔduō jiù jiàocái hěn kuài guòshí.', english: 'Information updates so quickly that many old textbooks soon grow outdated.', highlight: '以至于' },
    ],
    commonMistakes: [
      { wrong: '以至于下雨了，所以我们没去。', right: '雨下得太大，以至于道路积水。', explanation: '以至于 never opens a sentence—it introduces the resulting clause after an intense cause.' },
    ],
    exercises: [
      {
        id: 'hsk6-yizhiyu-ex1',
        promptEnglish: 'He was so busy that he forgot the time.',
        correctOrder: ['他忙得不可开交，', '以至于', '忘了时间', '。'],
        chunkPinyin: { '他忙得不可开交，': 'tā máng de bùkě-kāijiāo,', 以至于: 'yǐzhìyú', 忘了时间: 'wàng le shíjiān', '。': '' },
        explanation: 'Connect the extreme workload to its consequence using 以至于.',
      },
    ],
  },
  {
    id: 'hsk6-shangqie-hekuang',
    hskLevel: 6,
    category: 'Formal & Literary',
    title: 'Double Escalation: 尚且...何况...',
    patternChinese: 'A 尚且 + Fact，何况 B (呢)？',
    patternPinyin: 'A shàngqiě ..., hékuàng B (ne)?',
    summary: 'Make a persuasive "even X does this, how much more Y!" argument in formal prose.',
    explanation:
      '尚且 (shàngqiě, "even") reinforces the first clause so the contrast with 何况 ("let alone / how much more") lands with crisp rhetorical weight.',
    formulaParts: ['Stronger Subject A', '尚且 + Predicate', '何况 + Subject B (+ 呢？)'],
    examples: [
      { chinese: '名家写作尚且反复修改，何况我们呢？', pinyin: 'Míngjiā xiězuò shàngqiě fǎnfù xiūgǎi, hékuàng wǒmen ne?', english: 'Even celebrated authors revise repeatedly—how much more should we?', highlight: '尚且...何况...' },
      { chinese: '古人尚且重视生态保护，何况现代社会？', pinyin: 'Gǔrén shàngqiě zhòngshì shēngtài bǎohù, hékuàng xiàndài shèhuì?', english: 'Even the ancients valued ecological conservation—how much more modern society?', highlight: '尚且...何况...' },
    ],
    commonMistakes: [
      { wrong: '尚且老师不知道，何况学生。', right: '老师尚且不知道，何况学生呢？', explanation: 'Place 尚且 AFTER the subject 老师, never before it.' },
    ],
    exercises: [
      {
        id: 'hsk6-shangqie-ex1',
        promptEnglish: 'Even an experienced teacher prepares carefully—how much more a beginner?',
        correctOrder: ['资深老师', '尚且', '认真备课，', '何况新手呢？'],
        chunkPinyin: { 资深老师: 'zīshēn lǎoshī', 尚且: 'shàngqiě', '认真备课，': 'rènzhēn bèikè,', '何况新手呢？': 'hékuàng xīnshǒu ne?' },
        explanation: 'Position 尚且 after 资深老师 and complete the rhetorical leap with 何况.',
      },
    ],
  },
  {
    id: 'hsk6-moguoyu',
    hskLevel: 6,
    category: 'Formal & Literary',
    title: 'Superlative Emphasis with 莫过于',
    patternChinese: '最 + Quality + 的，莫过于 + Superlative Example',
    patternPinyin: 'zuì ... de, mòguòyú + Example',
    summary: 'State an eloquent superlative: "Nothing surpasses / Nothing is more [adj] than...".',
    explanation:
      '莫过于 (mòguòyú) literally means "none goes beyond". Pair a topic like 最令人难忘的 (what is most unforgettable) with 莫过于 to spotlight the single greatest example.',
    formulaParts: ['(最...) + Noun Phrase', '莫过于', 'Top Example'],
    examples: [
      { chinese: '读书最大的乐趣，莫过于与智者隔空对话。', pinyin: 'Dúshū zuìdà de lèqù, mòguòyú yǔ zhìzhě gékōng duìhuà.', english: 'The greatest joy of reading is nothing other than conversing across time with wise minds.', highlight: '莫过于' },
      { chinese: '人生最宝贵的财富，莫过于健康与好奇心。', pinyin: 'Rénshēng zuì bǎoguì de cáifù, mòguòyú jiànkāng yǔ hàoqíxīn.', english: 'Nothing is a more precious treasure in life than health and curiosity.', highlight: '莫过于' },
    ],
    commonMistakes: [
      { wrong: '最美的莫过于是西湖。', right: '最美的莫过于西湖。', explanation: '莫过于 already functions as the verb phrase—never add 是 after it.' },
    ],
    exercises: [
      {
        id: 'hsk6-moguoyu-ex1',
        promptEnglish: 'The happiest moment is nothing more than reuniting with family.',
        correctOrder: ['最幸福的事，', '莫过于', '与家人团聚', '。'],
        chunkPinyin: { '最幸福的事，': 'zuì xìngfú de shì,', 莫过于: 'mòguòyú', 与家人团聚: 'yǔ jiārén tuánjù', '。': '' },
        explanation: 'Link the superlative topic directly to its example with 莫过于.',
      },
    ],
  },
  {
    id: 'hsk6-bumian-nanmian',
    hskLevel: 6,
    category: 'Emphasis & Modality',
    title: 'Inevitability: 难免 / 不免',
    patternChinese: 'Subject + 难免 / 不免 + Verb / Feeling',
    patternPinyin: 'Subject + nánmiǎn / bùmiǎn + Predicate',
    summary: 'Express empathy or realism: "hard to avoid / inevitably feels...".',
    explanation:
      '难免 means "hard to avoid" (often for mistakes or setbacks: 初次登台难免紧张). 不免 means "cannot help feeling" and leans toward emotional reactions (分别时总不免感伤).',
    formulaParts: ['Context', 'Subject', '难免 / 不免', 'Inevitable Outcome / Feeling'],
    examples: [
      { chinese: '刚开始用中文写作，难免会犯一些小错。', pinyin: 'Gāng kāishǐ yòng Zhōngwén xiězuò, nánmiǎn huì fàn yìxiē xiǎocuò.', english: 'When first writing in Chinese, it is hard to avoid making a few small mistakes.', highlight: '难免' },
      { chinese: '重回故乡，看到老街变化，心中不免感慨。', pinyin: 'Chónghuí gùxiāng, kàndào lǎojiē biànhuà, xīnzhōng bùmiǎn gǎnkǎi.', english: 'Returning home and seeing the old street changed, one cannot help feeling moved.', highlight: '不免' },
    ],
    commonMistakes: [
      { wrong: '第一次演讲，难免不紧张。', right: '第一次演讲，难免紧张。', explanation: '难免 already carries the sense of "hard to avoid"; adding 不 flips the meaning.' },
    ],
    exercises: [
      {
        id: 'hsk6-nanmian-ex1',
        promptEnglish: 'When learning a new skill, setbacks are hard to avoid.',
        correctOrder: ['学习新技能，', '难免', '会遇到挫折', '。'],
        chunkPinyin: { '学习新技能，': 'xuéxí xīn jìnéng,', 难免: 'nánmiǎn', 会遇到挫折: 'huì yùdào cuòzhé', '。': '' },
        explanation: 'Place 难免 directly before the inevitable outcome 会遇到挫折.',
      },
    ],
  },
  {
    id: 'hsk6-qibushi-qineng',
    hskLevel: 6,
    category: 'Formal & Literary',
    title: 'Formal Rhetorical Challenge: 岂不是 / 岂能',
    patternChinese: '岂不是 + Obvious Absurdity？  |  岂能 + Unacceptable Action？',
    patternPinyin: 'qǐ bú shì ...? | qǐ néng ...?',
    summary: 'Deliver an incisive rhetorical question in formal essays ("Wouldn’t that be...?", "How could one possibly...?").',
    explanation:
      '岂 (qǐ) is a formal literary counterpart to 难道. 岂不是...吗？ means "wouldn’t that obviously be...?", while 岂能 means "how could one possibly...?" (strongly implying "certainly cannot!").',
    formulaParts: ['Context', '岂不是 / 岂能', 'Rhetorical Claim', '？'],
    examples: [
      { chinese: '若只追求数量而忽视质量，岂不是本末倒置？', pinyin: 'Ruò zhǐ zhuīqiú shùliàng ér hūshì zhìliàng, qǐ bú shì běnmò-dàozhì?', english: 'If one chases quantity while ignoring quality, isn’t that putting the cart before the horse?', highlight: '岂不是' },
      { chinese: '面对公共利益，岂能袖手旁观？', pinyin: 'Miànduì gōnggòng lìyì, qǐ néng xiùshǒu-pángguān?', english: 'When the public interest is at stake, how can one stand idly by?', highlight: '岂能' },
    ],
    commonMistakes: [
      { wrong: '这样做岂不是不对吗？ (when meaning it IS wrong)', right: '这样做岂不是错了？', explanation: 'Avoid double-negating accidentally: 岂不是 + X already implies "surely it IS X!".' },
    ],
    exercises: [
      {
        id: 'hsk6-qibushi-ex1',
        promptEnglish: 'Giving up halfway—wouldn’t that be a great pity?',
        correctOrder: ['半途而废，', '岂不是', '太可惜了', '？'],
        chunkPinyin: { '半途而废，': 'bàntú-érfèi,', 岂不是: 'qǐ bú shì', 太可惜了: 'tài kěxī le', '？': '' },
        explanation: 'Use 岂不是 to heighten the rhetorical force of the conclusion.',
      },
    ],
  },
  {
    id: 'hsk6-jiayi-yuyi',
    hskLevel: 6,
    category: 'Formal & Literary',
    title: 'Formal Action Elevation: 加以 / 予以',
    patternChinese: '对 / 将 + Object + 加以 / 予以 + Two-Syllable Verb',
    patternPinyin: 'duì / jiāng + Obj + jiāyǐ / yǔyǐ + Disyllabic Verb',
    summary: 'Elevate policy, academic, and journalism prose by framing formal verbs with 加以 or 予以.',
    explanation:
      'In formal Chinese, instead of placing a bare verb directly on a heavy object, writers introduce the object with 对 / 将 / 把 and frame a two-syllable verb with 加以 ("apply ... to") or 予以 ("grant / extend ... to", e.g., 予以支持, 予以批准).',
    formulaParts: ['对 / 将 + Target', '加以 / 予以', 'Two-Syllable Formal Verb'],
    examples: [
      { chinese: '对于历史遗存，我们应当加以妥善保护。', pinyin: 'Duìyú lìshǐ yícún, wǒmen yīngdāng jiāyǐ tuǒshàn bǎohù.', english: 'Historical heritage sites ought to be properly safeguarded.', highlight: '加以保护' },
      { chinese: '委员会对这项创新提案予以高度肯定。', pinyin: 'Wěiyuánhuì duì zhè xiàng chuàngxīn tí’àn yǔyǐ gāodù kěndìng.', english: 'The committee gave strong endorsement to this innovative proposal.', highlight: '予以...肯定' },
    ],
    commonMistakes: [
      { wrong: '我们需要加以看这个问题。', right: '我们需要对这个问题加以分析。', explanation: '加以 and 予以 only pair with formal two-syllable verbs (分析, 保护, 解决), never casual single-syllable verbs like 看.' },
    ],
    exercises: [
      {
        id: 'hsk6-jiayi-ex1',
        promptEnglish: 'We must promptly resolve this issue.',
        correctOrder: ['我们', '必须对这个问题', '加以', '妥善解决', '。'],
        chunkPinyin: { 我们: 'wǒmen', 必须对这个问题: 'bìxū duì zhège wèntí', 加以: 'jiāyǐ', 妥善解决: 'tuǒshàn jiějué', '。': '' },
        explanation: 'Introduce the target with 对这个问题, then elevate the disyllabic verb with 加以.',
      },
    ],
  },
  {
    id: 'hsk6-jianyu',
    hskLevel: 6,
    category: 'Formal & Literary',
    title: 'Formal Premise with 鉴于 (jiànyú)',
    patternChinese: '鉴于 + Observed Situation，Formal Decision',
    patternPinyin: 'jiànyú + Premise, Decision',
    summary: 'Open formal announcements, legal notes, and essays with "In view of / Given that...".',
    explanation:
      '鉴于 (jiànyú) functions like an authoritative, formal upgrade to 考虑到 or 由于. It cites a factual premise at the start of a sentence to justify a policy, recommendation, or decision.',
    formulaParts: ['鉴于 + Factual Context', 'Formal Action / Decision'],
    examples: [
      { chinese: '鉴于近期降雨频繁，景区决定暂停开放山道。', pinyin: 'Jiànyú jìnqī jiàngyǔ pínfán, jǐngqū juédìng zàntíng kāifàng shāndào.', english: 'In view of recent frequent rainfall, the scenic area decided to temporarily close mountain trails.', highlight: '鉴于' },
      { chinese: '鉴于双方已达成共识，合作将于下月启动。', pinyin: 'Jiànyú shuāngfāng yǐ dáchéng gòngshí, hézuò jiāng yú xiàyuè qǐdòng.', english: 'Given that both sides have reached consensus, cooperation will launch next month.', highlight: '鉴于' },
    ],
    commonMistakes: [
      { wrong: '鉴于你很累，所以我们回家吧。', right: '既然你很累，我们就回家吧。', explanation: '鉴于 sounds overly official for casual chats—use 既然 or 因为 in everyday speech.' },
    ],
    exercises: [
      {
        id: 'hsk6-jianyu-ex1',
        promptEnglish: 'In view of tight time, let’s discuss the main points first.',
        correctOrder: ['鉴于', '时间紧张，', '我们', '先讨论重点', '。'],
        chunkPinyin: { 鉴于: 'jiànyú', '时间紧张，': 'shíjiān jǐnzhāng,', 我们: 'wǒmen', 先讨论重点: 'xiān tǎolùn zhòngdiǎn', '。': '' },
        explanation: 'Lead the formal justification with 鉴于 before the decision.',
      },
    ],
  },
  {
    id: 'hsk6-guigenjiedi',
    hskLevel: 6,
    category: 'Conjunctions & Logic',
    title: 'Root Analysis: 归根结底 / 说到底',
    patternChinese: '归根结底 / 说到底，Core Truth',
    patternPinyin: 'guīgēn-jiédǐ / shuō dào dǐ, Core Truth',
    summary: 'Cut through surface noise to the fundamental truth ("in the final analysis / at bottom").',
    explanation:
      '归根结底 (formal/editorial) and 说到底 (conversational/analytical) signal that you are stripping away secondary details to reveal the single decisive root cause.',
    formulaParts: ['归根结底 / 说到底', 'Subject + 是 + Fundamental Cause'],
    examples: [
      { chinese: '归根结底，良好的阅读习惯比技巧更重要。', pinyin: 'Guīgēn-jiédǐ, liánghǎo de yuèdú xíguàn bǐ jìqiǎo gèng zhòngyào.', english: 'In the final analysis, good reading habits matter more than test tricks.', highlight: '归根结底' },
      { chinese: '说到底，城市更新是为了让居民生活得更舒心。', pinyin: 'Shuō dào dǐ, chéngshì gēngxīn shì wèile ràng jūmín shēnghuó de gèng shūxīn.', english: 'At bottom, urban renewal exists to make residents’ lives more comfortable.', highlight: '说到底' },
    ],
    commonMistakes: [
      { wrong: '归根结底地说，这是好办法。', right: '归根结底，这是个好办法。', explanation: '归根结底 stands alone as a parenthetical discourse phrase—no 地说 needed.' },
    ],
    exercises: [
      {
        id: 'hsk6-guigen-ex1',
        promptEnglish: 'In the final analysis, trust is the key to cooperation.',
        correctOrder: ['归根结底，', '信任', '才是', '合作的关键', '。'],
        chunkPinyin: { '归根结底，': 'guīgēn-jiédǐ,', 信任: 'xìnrèn', 才是: 'cái shì', 合作的关键: 'hézuò de guānjiàn', '。': '' },
        explanation: 'Open the root-cause conclusion with 归根结底，.',
      },
    ],
  },
  {
    id: 'hsk6-yiwei',
    hskLevel: 6,
    category: 'Emphasis & Modality',
    title: 'Critical Nuance with 一味 (yíwèi)',
    patternChinese: 'Subject + 一味(地) + Blind / One-Sided Action',
    patternPinyin: 'Subject + yíwèi(de) + Verb',
    summary: 'Critique stubborn, blind persistence in one direction ("blindly / obsessively only...").',
    explanation:
      '一味 (yíwèi) always carries a mildly critical tone: doing one thing relentlessly without reflection or balance (e.g., 一味模仿 blindly imitating, 一味追求速度 blindly chasing speed).',
    formulaParts: ['Subject', '一味(地)', 'One-Sided Verb Phrase'],
    examples: [
      { chinese: '学习不能一味死记硬背，而要注重理解。', pinyin: 'Xuéxí bù néng yíwèi sǐjì-yìngbèi, ér yào zhùzhòng lǐjiě.', english: 'Studying shouldn’t rely blindly on rote memorization, but focus on understanding.', highlight: '一味' },
      { chinese: '一味抱怨环境，并不会让问题自动消失。', pinyin: 'Yíwèi bàoyuàn huánjìng, bìng bú huì ràng wèntí zìdòng xiāoshī.', english: 'Blindly complaining about circumstances will not make problems vanish on their own.', highlight: '一味' },
    ],
    commonMistakes: [
      { wrong: '她一味坚持每天锻炼身体。(when praising)', right: '她一直坚持每天锻炼身体。', explanation: '一味 implies misguided or excessive persistence—use 一直 or 始终 when praising a good habit.' },
    ],
    exercises: [
      {
        id: 'hsk6-yiwei-ex1',
        promptEnglish: 'We cannot blindly imitate others.',
        correctOrder: ['我们', '不能', '一味', '模仿别人', '。'],
        chunkPinyin: { 我们: 'wǒmen', 不能: 'bù néng', 一味: 'yíwèi', 模仿别人: 'mófǎng biérén', '。': '' },
        explanation: 'Place 一味 directly before 模仿别人 to convey uncritical imitation.',
      },
    ],
  },
  {
    id: 'hsk6-wufei',
    hskLevel: 6,
    category: 'Emphasis & Modality',
    title: 'Distilling Scope with 无非 (wúfēi)',
    patternChinese: 'Subject + 无非(是) + Simple / Limited Truth',
    patternPinyin: 'Subject + wúfēi (shì) + Explanation',
    summary: 'Demystify something complex: "is nothing more than / simply comes down to".',
    explanation:
      '无非 (wúfēi, often followed by 是) trims away exaggeration to show that a situation boils down to one or two straightforward points.',
    formulaParts: ['Subject / Topic', '无非(是)', 'Simple Essence'],
    examples: [
      { chinese: '大家争论来争论去，无非是为了找到最佳方案。', pinyin: 'Dàjiā zhēnglùn lái zhēnglùn qù, wúfēi shì wèile zhǎodào zuìjiā fāng’àn.', english: 'All the back-and-forth debate is simply aimed at finding the best solution.', highlight: '无非是' },
      { chinese: '学好中文的秘诀，无非是多听、多读、多练。', pinyin: 'Xuéhǎo Zhōngwén de mìjué, wúfēi shì duō tīng, duō dú, duō liàn.', english: 'The secret to mastering Chinese is nothing more than listening, reading, and practicing daily.', highlight: '无非是' },
    ],
    commonMistakes: [
      { wrong: '这件事无非很重要。', right: '这件事无非是时间紧了一点。', explanation: '无非 minimizes or clarifies a concrete explanation/reason, rather than modifying plain degree adjectives like 很重要.' },
    ],
    exercises: [
      {
        id: 'hsk6-wufei-ex1',
        promptEnglish: 'His goal is nothing more than helping everyone understand.',
        correctOrder: ['他的目的', '无非是', '帮助大家理解', '。'],
        chunkPinyin: { 他的目的: 'tā de mùdì', 无非是: 'wúfēi shì', 帮助大家理解: 'bāngzhù dàjiā lǐjiě', '。': '' },
        explanation: 'Connect the subject to its straightforward essence using 无非是.',
      },
    ],
  },

  // ============================================================
  // HSK 7–9 EXTENDED (13 patterns -> 16 total for HSK 7–9)
  // ============================================================
  {
    id: 'hsk7-yihuo',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Literary Alternatives with 抑或 (yìhuò)',
    patternChinese: 'Option A，抑或 Option B？',
    patternPinyin: 'Option A, yìhuò Option B?',
    summary: 'An elevated literary equivalent of 还是 / 或者 ("or else / or perhaps") for academic essays.',
    explanation:
      '抑或 (yìhuò) links two thoughtful hypotheses, paths, or philosophical interpretations in academic prose, literary criticism, and formal speeches.',
    formulaParts: ['Formal Clause / Option A', '抑或', 'Formal Clause / Option B'],
    examples: [
      { chinese: '这一转变究竟源于技术驱动，抑或文化自觉？', pinyin: 'Zhè yì zhuǎnbiàn jiūjìng yuányú jìshù qūdòng, yìhuò wénhuà zìjué?', english: 'Does this shift stem from technological drive, or from cultural awakening?', highlight: '抑或' },
      { chinese: '无论纸质典籍抑或数字文献，皆须审慎校勘。', pinyin: 'Wúlùn zhǐzhì diǎnjí yìhuò shùzì wénxiàn, jiē xū shěnshèn jiàokān.', english: 'Whether printed classics or digital texts, both require careful collation.', highlight: '抑或' },
    ],
    commonMistakes: [
      { wrong: '你喝咖啡抑或茶？', right: '你喝咖啡还是喝茶？', explanation: '抑或 belongs to elevated written and academic discourse—use 还是 in everyday dialogue.' },
    ],
    exercises: [
      {
        id: 'hsk7-yihuo-ex1',
        promptEnglish: 'Is this a coincidence, or an inevitable trend?',
        correctOrder: ['这究竟是偶然，', '抑或', '必然趋势', '？'],
        chunkPinyin: { '这究竟是偶然，': 'zhè jiūjìng shì ǒurán,', 抑或: 'yìhuò', 必然趋势: 'bìrán qūshì', '？': '' },
        explanation: 'Join the two elevated analytical alternatives with 抑或.',
      },
    ],
  },
  {
    id: 'hsk7-tangruo-ruofei',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Counterfactuals: 倘若 (if) & 若非 (were it not for)',
    patternChinese: '倘若 + Hypothetical，便 / 则...  |  若非 + Key Factor，绝难...',
    patternPinyin: 'tǎngruò ..., biàn / zé ... | ruòfēi ...',
    summary: 'Frame refined hypotheticals ("supposing that") and counterfactuals ("had it not been for").',
    explanation:
      '倘若 (tǎngruò) elevates 如果 in formal prose and pairs naturally with 便 or 则. 若非 (ruòfēi) means "were it not for / if not for", spotlighting a decisive historical or personal turning point.',
    formulaParts: ['倘若 / 若非 + Formal Condition', '便 / 则 / 绝难 + Outcome'],
    examples: [
      { chinese: '若非当年严谨记录，这段地方史恐已湮没。', pinyin: 'Ruòfēi dāngnián yánjǐn jìlù, zhè duàn dìfāngshǐ kǒng yǐ yānmò.', english: 'Had it not been for careful documentation back then, this local history might have vanished.', highlight: '若非' },
      { chinese: '倘若缺乏长期视野，短期繁荣便难以为继。', pinyin: 'Tǎngruò quēfá chángqī shìyě, duǎnqī fánróng biàn nányǐ wéijì.', english: 'Supposing long-term vision is absent, short-term prosperity can scarcely endure.', highlight: '倘若...便...' },
    ],
    commonMistakes: [
      { wrong: '若非下雨，我们就去公园。', right: '若非那场及时雨，庄稼恐难丰收。', explanation: '若非 carries a strong counterfactual weight ("were it not for X, Y would have happened") rather than simple future planning.' },
    ],
    exercises: [
      {
        id: 'hsk7-ruofei-ex1',
        promptEnglish: 'Were it not for everyone’s teamwork, this project would have been hard to finish.',
        correctOrder: ['若非', '众人通力协作，', '这项工程', '实难完成', '。'],
        chunkPinyin: { 若非: 'ruòfēi', '众人通力协作，': 'zhòngrén tōnglì xiézuò,', 这项工程: 'zhè xiàng gōngchéng', 实难完成: 'shínán wánchéng', '。': '' },
        explanation: 'Open the counterfactual with 若非 to credit the decisive factor.',
      },
    ],
  },
  {
    id: 'hsk7-zongran-yi',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'High-Register Concession: 纵然 / 纵使...亦...',
    patternChinese: '纵然 / 纵使 + Extreme Obstacle，亦 / 仍 + Unshaken Stance',
    patternPinyin: 'zòngrán / zòngshǐ ..., yì / réng ...',
    summary: 'Express lofty, literary resilience: "Even though / Even if [extreme trial], still...".',
    explanation:
      '纵然 and 纵使 are high-literary counterparts to 即使, pairing harmoniously with 亦 (literary "also/still") or 仍然 to give speeches and essays poetic gravity.',
    formulaParts: ['纵然 / 纵使 + Extreme Trial', '亦 / 仍 + Steadfast Outcome'],
    examples: [
      { chinese: '纵然岁月流转，经典之光亦历久弥新。', pinyin: 'Zòngrán suìyuè liúzhuǎn, jīngdiǎn zhī guāng yì lìjiǔ-míxīn.', english: 'Even as the years roll on, the radiance of the classics grows ever fresher.', highlight: '纵然...亦...' },
      { chinese: '纵使前路险阻重重，探索者仍初心不改。', pinyin: 'Zòngshǐ qiánlù xiǎnzǔ chóngchóng, tànsuǒzhě réng chūxīn bùgǎi.', english: 'Even though the road ahead bristles with obstacles, explorers keep their original resolve.', highlight: '纵使...仍...' },
    ],
    commonMistakes: [
      { wrong: '纵然很累，但是他继续写。', right: '纵然疲惫，他亦笔耕不辍。', explanation: 'Match register across both halves: pair 纵然 with 亦 or 仍 rather than casual 但是.' },
    ],
    exercises: [
      {
        id: 'hsk7-zongran-ex1',
        promptEnglish: 'Even though separated by thousands of miles, true friends still feel close.',
        correctOrder: ['纵然', '相隔千里，', '知己', '亦如近邻', '。'],
        chunkPinyin: { 纵然: 'zòngrán', '相隔千里，': 'xiānggé qiānlǐ,', 知己: 'zhījǐ', 亦如近邻: 'yì rú jìnlín', '。': '' },
        explanation: 'Pair literary 纵然 with 亦 to preserve cohesive high-register tone.',
      },
    ],
  },
  {
    id: 'hsk7-chengran-raner',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Academic Counterpoint: 诚然...然而...',
    patternChinese: '诚然，Valid Observation；然而，Decisive Counterpoint',
    patternPinyin: 'chéngrán, ...; rán’ér, ...',
    summary: 'Craft rigorous scholarly concessions ("Indeed / Granted..., however...").',
    explanation:
      '诚然 (chéngrán) opens a paragraph or sentence by honestly granting the merit of an opposing or partial view, setting up an authoritative academic pivot with 然而.',
    formulaParts: ['诚然 + Granted Merit', '然而 + Scholarly Counterpoint'],
    examples: [
      { chinese: '诚然，算法推荐提升了效率；然而，过度依赖亦会收窄视野。', pinyin: 'Chéngrán, suànfǎ tuījiàn tíshēng le xiàolǜ; rán’ér, guòdù yīlài yì huì shōuzhǎi shìyě.', english: 'Granted, algorithmic curation boosts efficiency; however, overreliance also narrows perspective.', highlight: '诚然...然而...' },
      { chinese: '此说诚然言之成理，然而尚缺出土文献佐证。', pinyin: 'Cǐ shuō chéngrán yánzhī-chénglǐ, rán’ér shàng quē chūtǔ wénxiàn zuǒzhèng.', english: 'This theory is indeed well-argued; however, it still lacks corroborating excavated texts.', highlight: '诚然...然而...' },
    ],
    commonMistakes: [
      { wrong: '诚然，所以这个结论正确。', right: '诚然，该观点有其价值，然而仍需进一步检验。', explanation: '诚然 introduces a concession awaiting a contrast (然而/但是), not a direct conclusion.' },
    ],
    exercises: [
      {
        id: 'hsk7-chengran-ex1',
        promptEnglish: 'Granted, data is abundant; however, interpretation requires discernment.',
        correctOrder: ['诚然，', '数据十分丰富；', '然而，', '解读仍须审慎', '。'],
        chunkPinyin: { '诚然，': 'chéngrán,', '数据十分丰富；': 'shùjù shífēn fēngfù;', '然而，': 'rán’ér,', 解读仍须审慎: 'jiědú réng xū shěnshèn', '。': '' },
        explanation: 'Frame the balanced scholarly counterpoint with 诚然...然而....',
      },
    ],
  },
  {
    id: 'hsk7-feidan-faner',
    hskLevel: 7,
    category: 'Conjunctions & Logic',
    title: 'Sharp Reversal: 非但...反而...',
    patternChinese: 'Subject + 非但没/不 A，反而 B',
    patternPinyin: 'Subject + fēidàn méi/bù A, fǎn’ér B',
    summary: 'Express an emphatic backfire: "Not only did it NOT do A, on the contrary it did B".',
    explanation:
      '非但 (fēidàn) is a crisp literary partner for 反而. Combining 非但没/不 with 反而 delivers sharp, authoritative analysis of unintended consequences.',
    formulaParts: ['Subject', '非但没/不 + Expected Outcome', '反而 + Opposite Outcome'],
    examples: [
      { chinese: '盲目扩建非但未能缓解拥堵，反而加剧了生态负担。', pinyin: 'Mángmù kuòjiàn fēidàn wèinéng huǎnjiě yōngdǔ, fǎn’ér jiājù le shēngtài fùdān.', english: 'Blind expansion not only failed to ease congestion, but instead aggravated ecological strain.', highlight: '非但...反而...' },
      { chinese: '这段经历非但没有击垮她，反而磨砺了她的意志。', pinyin: 'Zhè duàn jīnglì fēidàn méiyǒu jīkuǎ tā, fǎn’ér mólì le tā de yìzhì.', english: 'This ordeal not only did not break her, on the contrary it tempered her resolve.', highlight: '非但...反而...' },
    ],
    commonMistakes: [
      { wrong: '他非但努力，反而取得了好成绩。', right: '他不但努力，而且取得了好成绩。', explanation: '非但...反而... specifically expresses a surprising REVERSAL; use 不但...而且... when both halves align.' },
    ],
    exercises: [
      {
        id: 'hsk7-feidan-ex1',
        promptEnglish: 'This policy not only did not cut costs, it raised expenses instead.',
        correctOrder: ['这项举措', '非但没有降低成本，', '反而', '增加了开支', '。'],
        chunkPinyin: { 这项举措: 'zhè xiàng jǔcuò', '非但没有降低成本，': 'fēidàn méiyǒu jiàngdī chéngběn,', 反而: 'fǎn’ér', 增加了开支: 'zēngjiā le kāizhī', '。': '' },
        explanation: 'Pair 非但没有 with 反而 to underline the stark unintended reversal.',
      },
    ],
  },
  {
    id: 'hsk7-yi-wei',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Classical Framing: 以 A 为 B',
    patternChinese: '以 + A + 为 + B',
    patternPinyin: 'yǐ A wéi B',
    summary: 'Express "take A as B / regard A as B / use A as the foundation/standard".',
    explanation:
      'Inherited directly from Classical Chinese and ubiquitous in modern journalism, policy, and academia: 以人为本 (put people first), 以史为鉴 (take history as a mirror), 以事实为依据 (take facts as the basis).',
    formulaParts: ['以 + Core Element A', '为', 'Role / Principle B'],
    examples: [
      { chinese: '学术研究应当以实证为依据，以创新为动力。', pinyin: 'Xuéshù yánjiū yīngdāng yǐ shízhèng wéi yījù, yǐ chuàngxīn wéi dònglì.', english: 'Academic research should take empirical evidence as its basis and innovation as its engine.', highlight: '以...为...' },
      { chinese: '该建筑群以木结构为主，历经数百年仍巍然屹立。', pinyin: 'Gāi jiànzhùqún yǐ mùjiégòu wéizhǔ, lìjīng shùbǎinián réng wēirán yìlì.', english: 'The complex takes timber framing as its core and still stands proud after centuries.', highlight: '以...为主' },
    ],
    commonMistakes: [
      { wrong: '我们以这个原则做为标准。', right: '我们以这个原则为标准。', explanation: 'Avoid redundant 做为 inside 以 A 为 B—single 为 already carries "as".' },
    ],
    exercises: [
      {
        id: 'hsk7-yiwei-ex1',
        promptEnglish: 'Good design takes the user’s experience as its core.',
        correctOrder: ['优秀设计', '以', '用户体验', '为', '核心', '。'],
        chunkPinyin: { 优秀设计: 'yōuxiù shèjì', 以: 'yǐ', 用户体验: 'yònghù tǐyàn', 为: 'wéi', 核心: 'héxīn', '。': '' },
        explanation: 'Frame the focal principle cleanly with 以 + A + 为 + B.',
      },
    ],
  },
  {
    id: 'hsk7-wubu',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Emphatic Double Negation: 无不 / 无一不',
    patternChinese: 'Subject + 无不 / 无一不 + Verb / Reaction',
    patternPinyin: 'Subject + wúbù / wúyībù + Predicate',
    summary: 'Express sweeping unanimity ("without exception / every single one").',
    explanation:
      'Double negation in formal Chinese packs far more emphasis than plain 都. 无不 ("none not") and 无一不 ("not a single one not") convey universal admiration, impact, or consistency.',
    formulaParts: ['Plural Subject', '无不 / 无一不', 'Universal Predicate'],
    examples: [
      { chinese: '读过这部史诗的读者，无不为其中的家国情怀所动容。', pinyin: 'Dú guo zhè bù shǐshī de dúzhě, wúbù wèi qízhōng de jiāguó qínghuái suǒ dòngróng.', english: 'Every reader of this epic is moved without exception by its devotion to home and country.', highlight: '无不' },
      { chinese: '馆内陈列的青铜器，无一不彰显古代工匠的精湛技艺。', pinyin: 'Guǎnnèi chénliè de qīngtóngqì, wúyībù zhāngxiǎn gǔdài gōngjiàng de jīngzhàn jìyì.', english: 'Every single bronze vessel on display showcases the consummate mastery of ancient artisans.', highlight: '无一不' },
    ],
    commonMistakes: [
      { wrong: '大家无不不喜欢这场演出。', right: '大家无不喜欢这场演出。', explanation: '无不 already equals "everyone without exception"—adding another 不 reverses the meaning to "nobody likes it"!' },
    ],
    exercises: [
      {
        id: 'hsk7-wubu-ex1',
        promptEnglish: 'Every scholar present praised this discovery without exception.',
        correctOrder: ['在场学者', '无不', '对这一发现', '赞叹不已', '。'],
        chunkPinyin: { 在场学者: 'zàichǎng xuézhě', 无不: 'wúbù', 对这一发现: 'duì zhè yì fāxiàn', 赞叹不已: 'zàntàn-bùyǐ', '。': '' },
        explanation: 'Place 无不 directly after the plural subject 在场学者.',
      },
    ],
  },
  {
    id: 'hsk7-suo-nominalization',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Formal Nominalization with 所 + Verb',
    patternChinese: '(Subject) + 所 + Verb + 的 / 之 + (Noun)',
    patternPinyin: '(Subject) + suǒ + Verb + de / zhī + (Noun)',
    summary: 'Turn transitive actions into crisp literary noun phrases ("that which is seen / what one advocates").',
    explanation:
      'Place 所 directly before a transitive verb to focus on the OBJECT of that verb: 所见 (what is seen), 所需 (what is needed), 诚如前文所述 (as stated above), 为世人所敬仰 (revered by the world).',
    formulaParts: ['(Agent)', '所 + Transitive Verb', '(的 / 之 + Noun)'],
    examples: [
      { chinese: '如前文所述，语言演变与社会变迁密不可分。', pinyin: 'Rú qiánwén suǒshù, yǔyán yǎnbiàn yǔ shèhuì biànqiān mìbùkěfēn.', english: 'As stated above, linguistic evolution is inseparable from social change.', highlight: '所述' },
      { chinese: '他所倡导的跨学科方法已获学界广泛认同。', pinyin: 'Tā suǒ chàngdǎo de kuàxuékē fāngfǎ yǐ huò xuéjiè guǎngfàn rèntóng.', english: 'The interdisciplinary method he advocated has won broad scholarly recognition.', highlight: '所倡导的' },
    ],
    commonMistakes: [
      { wrong: '这是我所的书。', right: '这是我所写的书。', explanation: '所 MUST immediately precede a transitive verb (所写, 所见, 所需), never directly before 的.' },
    ],
    exercises: [
      {
        id: 'hsk7-suo-ex1',
        promptEnglish: 'The viewpoints he proposed sparked deep discussion.',
        correctOrder: ['他', '所提出的观点', '引发了', '深入讨论', '。'],
        chunkPinyin: { 他: 'tā', 所提出的观点: 'suǒ tíchū de guāndiǎn', 引发了: 'yǐnfā le', 深入讨论: 'shēnrù tǎolùn', '。': '' },
        explanation: 'Use 所 before transitive verb 提出 to form a polished academic noun phrase.',
      },
    ],
  },
  {
    id: 'hsk7-gaiyin-yuanyu',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Scholarly Attribution: 盖因 / 缘于',
    patternChinese: 'Phenomenon，盖因 / 缘于 + Deep Historical or Structural Cause',
    patternPinyin: 'Phenomenon, gàiyīn / yuányú + Cause',
    summary: 'Trace complex cultural or economic phenomena to their deep roots ("stems from / owes to").',
    explanation:
      '缘于 (or 源于, "stems from / originates in") and 盖因 ("presumably because / precisely due to") give analytical essays scholarly precision when explaining historical, economic, or literary causes.',
    formulaParts: ['Observed Phenomenon', '缘于 / 盖因', 'Underlying Root Cause'],
    examples: [
      { chinese: '江南园林之所以独具韵味，缘于造园者对自然山水的深刻体悟。', pinyin: 'Jiāngnán yuánlín zhīsuǒyǐ dújù yùnwèi, yuányú zàoyuánzhě duì zìrán shānshuǐ de shēnkè tǐwù.', english: 'The distinctive charm of Jiangnan gardens stems from designers’ deep attunement to natural landscapes.', highlight: '缘于' },
      { chinese: '此书历经百年仍畅销不衰，盖因其直指人心深处。', pinyin: 'Cǐ shū lìjīng bǎinián réng chàngxiāo bùshuāi, gàiyīn qí zhízhǐ rénxīn shēnchù.', english: 'This book has remained a bestseller for a century precisely because it speaks straight to the human heart.', highlight: '盖因' },
    ],
    commonMistakes: [
      { wrong: '缘于我迟到了，老师很生气。', right: '他的迟到缘于早高峰交通突发故障。', explanation: '缘于 acts like a verb ("stems from") connecting a noun subject to its root cause, rather than a standalone sentence opener like 因为.' },
    ],
    exercises: [
      {
        id: 'hsk7-yuanyu-ex1',
        promptEnglish: 'This breakthrough stems from years of persistent research.',
        correctOrder: ['这一突破', '缘于', '多年的', '潜心钻研', '。'],
        chunkPinyin: { 这一突破: 'zhè yì tūpò', 缘于: 'yuányú', 多年的: 'duōnián de', 潜心钻研: 'qiánxīn zuānyán', '。': '' },
        explanation: 'Link the outcome 这一突破 directly to its root cause via 缘于.',
      },
    ],
  },
  {
    id: 'hsk7-jidai-jixu',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Policy & Research Urgency: 亟待 / 亟须',
    patternChinese: 'Issue + 亟待 + Passive-Sense Verb  |  Subject + 亟须 + Action',
    patternPinyin: 'Issue + jídài + V | Subject + jíxū + Action',
    summary: 'Convey pressing analytical urgency ("urgently awaits resolution / urgently requires").',
    explanation:
      'Both 亟待 (jídài, "urgently awaits") and 亟须 (jíxū, "urgently needs") are staples of HSK 7–9 policy commentary and research papers. 亟待 usually takes the PROBLEM as subject (亟待解决, 亟待完善); 亟须 takes either the problem or the actor.',
    formulaParts: ['Problem / Field', '亟待 / 亟须', 'Disyllabic Action (解决/完善/加强)'],
    examples: [
      { chinese: '数据隐私与算法伦理的界定，目前仍亟待完善。', pinyin: 'Shùjù yǐnsī yǔ suànfǎ lúnlǐ de jièdìng, mùqián réng jídài wánshàn.', english: 'The boundaries of data privacy and algorithmic ethics urgently await refinement.', highlight: '亟待完善' },
      { chinese: '传统手工艺的活态传承，亟须青年一代的深度参与。', pinyin: 'Chuántǒng shǒugōngyì de huótài chuánchéng, jíxū qīngnián yídài de shēndù cānyù.', english: 'The living transmission of traditional crafts urgently requires deep participation from younger generations.', highlight: '亟须' },
    ],
    commonMistakes: [
      { wrong: '我们亟待解决这个问题。', right: '这个问题亟待解决。 / 我们亟须解决这个问题。', explanation: '亟待 means "urgently AWAITS (being acted upon)", so the problem itself should be the subject.' },
    ],
    exercises: [
      {
        id: 'hsk7-jidai-ex1',
        promptEnglish: 'This bottleneck urgently awaits resolution.',
        correctOrder: ['这一瓶颈', '目前', '亟待', '破解', '。'],
        chunkPinyin: { 这一瓶颈: 'zhè yì píngjǐng', 目前: 'mùqián', 亟待: 'jídài', 破解: 'pòjiě', '。': '' },
        explanation: 'Make the issue 这一瓶颈 the subject of 亟待破解.',
      },
    ],
  },
  {
    id: 'hsk7-wuyongzhiyi',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'Evidentiary Stance: 毋庸置疑 / 诚如所言',
    patternChinese: '毋庸置疑，Thesis  |  诚如 + Source + 所言，...',
    patternPinyin: 'wúyōng-zhìyí, ... | chéngrú ... suǒyán',
    summary: 'Anchor persuasive arguments with confident authority ("beyond a shadow of a doubt / as rightly noted").',
    explanation:
      '毋庸置疑 (wúyōng-zhìyí, "needless to doubt") affirms an indisputable premise before elaborating. 诚如 X 所言 ("truly as X remarked") gracefully cites an expert, classic, or prior speaker.',
    formulaParts: ['毋庸置疑 / 诚如...所言', 'Core Thesis / Citation'],
    examples: [
      { chinese: '毋庸置疑，深度阅读对培养批判性思维具有不可替代的作用。', pinyin: 'Wúyōng-zhìyí, shēndù yuèdú duì péiyǎng pīpànxìng sīwéi jùyǒu bùkě-tìdài de zuòyòng.', english: 'Beyond doubt, deep reading plays an irreplaceable role in cultivating critical thinking.', highlight: '毋庸置疑' },
      { chinese: '诚如学者所言，文明因交流而多彩，因互鉴而丰富。', pinyin: 'Chéngrú xuézhě suǒyán, wénmíng yīn jiāoliú ér duōcǎi, yīn hùjiàn ér fēngfù.', english: 'Just as scholars have noted, civilizations grow vibrant through exchange and richer through mutual learning.', highlight: '诚如...所言' },
    ],
    commonMistakes: [
      { wrong: '毋庸置疑不，这是事实。', right: '毋庸置疑，这是事实。', explanation: '毋庸置疑 already contains negation ("no need to doubt")—use it cleanly as an opening clause or predicate.' },
    ],
    exercises: [
      {
        id: 'hsk7-wuyong-ex1',
        promptEnglish: 'Beyond doubt, cultural exchange deepens mutual understanding.',
        correctOrder: ['毋庸置疑，', '文化交流', '有助于增进', '相互理解', '。'],
        chunkPinyin: { '毋庸置疑，': 'wúyōng-zhìyí,', 文化交流: 'wénhuà jiāoliú', 有助于增进: 'yǒuzhùyú zēngjìn', 相互理解: 'xiānghù lǐjiě', '。': '' },
        explanation: 'Lead the indisputable claim with 毋庸置疑，.',
      },
    ],
  },
  {
    id: 'hsk7-jier-suizhi-xuanji',
    hskLevel: 7,
    category: 'Aspect & Time',
    title: 'Precision Narrative Sequence: 继而 / 随之 / 旋即',
    patternChinese: 'Event 1，继而 / 随之 / 旋即 + Event 2',
    patternPinyin: 'Event 1, jì’ér / suízhī / xuánjí + Event 2',
    summary: 'Replace repetitive 然后 with crisp literary transitions ("subsequently / in its wake / immediately thereafter").',
    explanation:
      'At HSK 7–9, strong prose avoids repeating 然后. Use 继而 ("and then / subsequently" for sequential actions), 随之 ("along with it / in its wake" for accompanying effects), and 旋即 ("promptly / moments later") for brisk narrative pacing.',
    formulaParts: ['Clause 1', '继而 / 随之 / 旋即', 'Next Development'],
    examples: [
      { chinese: '团队先厘清史料脉络，继而展开田野核查。', pinyin: 'Tuánduì xiān líqīng shǐliào màiluò, jì’ér zhǎnkāi tiányě héchá.', english: 'The team first clarified the archival timeline, and subsequently launched field verification.', highlight: '继而' },
      { chinese: '新规公布后，市场信心随之显著回升。', pinyin: 'Xīnguī gōngbù hòu, shìchǎng xìnxīn suízhī xiǎnzhù huíshēng.', english: 'Following the new policy’s release, market confidence rebounded noticeably in its wake.', highlight: '随之' },
    ],
    commonMistakes: [
      { wrong: '我先刷牙，旋即去吃早饭。', right: '方案刚一公布，各方讨论旋即展开。', explanation: '旋即 carries a crisp literary/journalistic tone—keep 然后 or 再 for mundane morning routines.' },
    ],
    exercises: [
      {
        id: 'hsk7-jier-ex1',
        promptEnglish: 'He first summarized the data, and subsequently proposed three recommendations.',
        correctOrder: ['他先梳理了数据，', '继而', '提出了', '三项建议', '。'],
        chunkPinyin: { '他先梳理了数据，': 'tā xiān shūlǐ le shùjù,', 继而: 'jì’ér', 提出了: 'tíchū le', 三项建议: 'sān xiàng jiànyì', '。': '' },
        explanation: 'Upgrade 然后 to 继而 to link two formal sequential steps.',
      },
    ],
  },
  {
    id: 'hsk7-ji-yi-parallel',
    hskLevel: 7,
    category: 'Formal & Literary',
    title: 'High-Register Parallelism: 既...亦... & 既非...亦非...',
    patternChinese: '既 A，亦 B  |  既非 A，亦非 B',
    patternPinyin: 'jì A, yì B | jìfēi A, yìfēi B',
    summary: 'Craft rhythmic, symmetrical academic prose ("both...and..." / "neither...nor...").',
    explanation:
      'Chinese prose prizes rhythmic balance (对仗 / 并列). Pairing 既...亦... ("both A and B") or 既非...亦非... ("neither A nor B") gives definitions, critiques, and conclusions classical elegance and razor-sharp precision.',
    formulaParts: ['Topic', '既 / 既非 + Clause A', '亦 / 亦非 + Parallel Clause B'],
    examples: [
      { chinese: '真正的传统既非僵化守旧，亦非盲目复古，而是在当代语境中焕发新生。', pinyin: 'Zhēnzhèng de chuántǒng jìfēi jiānghuà shǒujiù, yìfēi mángmù fùgǔ, ér shì zài dāngdài yǔjìng zhōng huànfā xīnshēng.', english: 'True tradition is neither rigid conservatism nor blind nostalgia, but renewal within contemporary life.', highlight: '既非...亦非...' },
      { chinese: '这项研究既有严谨的文献考证，亦具鲜明的现实关怀。', pinyin: 'Zhè xiàng yánjiū jì yǒu yánjǐn de wénxiàn kǎozhèng, yì jù xiānmíng de xiànshí guānhuái.', english: 'This study combines rigorous textual scholarship with vivid contemporary relevance.', highlight: '既...亦...' },
    ],
    commonMistakes: [
      { wrong: '既非不努力，亦非不聪明。', right: '既非能力不足，亦非态度懈怠。', explanation: '非 already means "is not"—follow 既非 and 亦非 with crisp noun/verb phrases rather than extra 不.' },
    ],
    exercises: [
      {
        id: 'hsk7-jifei-ex1',
        promptEnglish: 'This choice is neither an accident nor a compromise.',
        correctOrder: ['这一选择', '既非偶然，', '亦非妥协', '。'],
        chunkPinyin: { 这一选择: 'zhè yì xuǎnzé', '既非偶然，': 'jìfēi ǒurán,', 亦非妥协: 'yìfēi tuǒxié', '。': '' },
        explanation: 'Use symmetrical 既非...亦非... for a crisp, balanced negation.',
      },
    ],
  },
];
