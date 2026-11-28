import type { GrammarCategory, GrammarPattern } from '../utils/grammarAndReadingLogic';
import { HSK_GRAMMAR_BASIC_EXTENDED } from './grammarSyllabusBasic';
import { HSK_GRAMMAR_ADVANCED_EXTENDED } from './grammarSyllabusAdvanced';

/**
 * Complete HSK 3.0 Mandarin Grammar Library organised across all 7 HSK bands (HSK 1 through HSK 7–9).
 * Contains 112 core grammar patterns (16 authentic patterns per level), each with plain-English
 * explanations, reusable sentence formulas, authentic examples, common learner mistakes, and
 * interactive sentence-construction exercises.
 */
const FLAGSHIP_GRAMMAR_PATTERNS: GrammarPattern[] = [
  // ============================================================
  // HSK 1
  // ============================================================
  {
    id: 'hsk1-shi',
    hskLevel: 1,
    title: 'Linking Nouns with 是 (shì)',
    patternChinese: 'A 是 B',
    patternPinyin: 'A shì B',
    summary: 'Identify who someone is or what something is—never used before simple adjectives.',
    explanation:
      'Use 是 (shì) to connect two nouns, just like "am / is / are" in English when stating identity, nationality, or profession. To negate it, put 不 (bú) directly before 是. Unlike English, do not put 是 before standalone adjectives like "tall" or "busy"—use 很 (hěn) instead.',
    formulaParts: ['Subject', '是', 'Noun / Identity'],
    secondaryFormula: {
      label: 'Negative',
      parts: ['Subject', '不是', 'Noun / Identity'],
    },
    examples: [
      {
        chinese: '我是大学生。',
        pinyin: 'Wǒ shì dàxuéshēng.',
        english: 'I am a university student.',
        highlight: '是',
      },
      {
        chinese: '王老师是中国人。',
        pinyin: 'Wáng lǎoshī shì Zhōngguórén.',
        english: 'Teacher Wang is Chinese.',
        highlight: '是',
      },
      {
        chinese: '这不是我的词典。',
        pinyin: 'Zhè bú shì wǒ de cídiǎn.',
        english: 'This is not my dictionary.',
        highlight: '不是',
      },
    ],
    commonMistakes: [
      {
        wrong: '我很高兴 → 我是很高兴。',
        right: '我很高兴。',
        explanation:
          'English uses "is/am" with adjectives ("I am happy"), so learners mistakenly insert 是. In Mandarin, pair adjectives directly with 很 (hěn) instead of 是.',
      },
      {
        wrong: '他不中国老师。',
        right: '他不是中国老师。',
        explanation: 'Never omit 是 in negative noun sentences—you must say 不是 (bú shì).',
      },
    ],
    exercises: [
      {
        id: 'hsk1-shi-ex1',
        promptEnglish: 'She is my Chinese teacher.',
        correctOrder: ['她', '是', '我的', '汉语老师', '。'],
        chunkPinyin: {
          她: 'tā',
          是: 'shì',
          我的: 'wǒ de',
          汉语老师: 'Hànyǔ lǎoshī',
          '。': '',
        },
        explanation: 'Place the subject 她 first, then the linking verb 是, followed by the noun phrase 我的汉语老师.',
      },
      {
        id: 'hsk1-shi-ex2',
        promptEnglish: 'This is not my cup.',
        correctOrder: ['这', '不是', '我的', '杯子', '。'],
        chunkPinyin: {
          这: 'zhè',
          不是: 'bú shì',
          我的: 'wǒ de',
          杯子: 'bēizi',
          '。': '',
        },
        explanation: 'Use 不是 to negate identity between 这 (this) and 我的杯子 (my cup).',
      },
    ],
  },
  {
    id: 'hsk1-zai-location',
    hskLevel: 1,
    title: 'Actions at a Place with 在 (zài)',
    patternChinese: '在 + Place + Verb',
    patternPinyin: 'zài + Place + Verb',
    summary: 'Always put the location BEFORE the action verb in Mandarin.',
    explanation:
      'In English, we usually say what we do first and add the place at the end ("I study at the library"). Mandarin puts the setting first: Subject + 在 + Place + Verb. Think of painting the background before placing the action inside it.',
    formulaParts: ['Subject', '在 + Place', 'Verb + Object'],
    secondaryFormula: {
      label: 'With Time',
      parts: ['Subject', 'Time', '在 + Place', 'Verb + Object'],
    },
    examples: [
      {
        chinese: '我在图书馆学习汉语。',
        pinyin: 'Wǒ zài túshūguǎn xuéxí Hànyǔ.',
        english: 'I study Chinese at the library.',
        highlight: '在图书馆',
      },
      {
        chinese: '爸爸在厨房做晚饭。',
        pinyin: 'Bàba zài chúfáng zuò wǎnfàn.',
        english: 'Dad is cooking dinner in the kitchen.',
        highlight: '在厨房',
      },
      {
        chinese: '我们明天在学校见面。',
        pinyin: 'Wǒmen míngtiān zài xuéxiào jiànmiàn.',
        english: 'We will meet at school tomorrow.',
        highlight: '在学校',
      },
    ],
    commonMistakes: [
      {
        wrong: '我学习汉语在图书馆。',
        right: '我在图书馆学习汉语。',
        explanation:
          'Putting 在 + Place at the end is direct English word-order transfer. Move 在图书馆 right before the verb 学习.',
      },
      {
        wrong: '他在医院里工作每天。',
        right: '他每天在医院工作。',
        explanation: 'Both Time (每天) and Place (在医院) belong before the verb, with Time coming before Place.',
      },
    ],
    exercises: [
      {
        id: 'hsk1-zai-ex1',
        promptEnglish: 'I drink tea at home.',
        correctOrder: ['我', '在家', '喝茶', '。'],
        chunkPinyin: {
          我: 'wǒ',
          在家: 'zài jiā',
          喝茶: 'hē chá',
          '。': '',
        },
        explanation: 'Location 在家 must precede the action 喝茶.',
      },
      {
        id: 'hsk1-zai-ex2',
        promptEnglish: 'My friend works in Beijing.',
        correctOrder: ['我的朋友', '在北京', '工作', '。'],
        chunkPinyin: {
          我的朋友: 'wǒ de péngyou',
          在北京: 'zài Běijīng',
          工作: 'gōngzuò',
          '。': '',
        },
        explanation: 'Follow Subject (我的朋友) + 在 Place (在北京) + Verb (工作).',
      },
    ],
  },
  {
    id: 'hsk1-ma-questions',
    hskLevel: 1,
    title: 'Yes–No Questions with 吗 (ma)',
    patternChinese: 'Statement + 吗？',
    patternPinyin: 'Statement + ma?',
    summary: 'Turn any statement into a yes–no question simply by adding 吗 at the end.',
    explanation:
      'Unlike English, Mandarin never rearranges word order or adds helper verbs like "do/does" to form yes–no questions. Take a normal statement and attach 吗 (neutral tone) to the very end. Never combine 吗 with question words like 什么 (what) or 谁 (who).',
    formulaParts: ['Subject', 'Verb / Predicate', '吗？'],
    examples: [
      {
        chinese: '你喜欢喝咖啡吗？',
        pinyin: 'Nǐ xǐhuan hē kāfēi ma?',
        english: 'Do you like drinking coffee?',
        highlight: '吗',
      },
      {
        chinese: '今天天气冷吗？',
        pinyin: 'Jīntiān tiānqì lěng ma?',
        english: 'Is the weather cold today?',
        highlight: '吗',
      },
      {
        chinese: '你会写这个汉字吗？',
        pinyin: 'Nǐ huì xiě zhège Hànzì ma?',
        english: 'Can you write this Chinese character?',
        highlight: '吗',
      },
    ],
    commonMistakes: [
      {
        wrong: '你叫什么名字吗？',
        right: '你叫什么名字？',
        explanation:
          'The sentence already contains the question word 什么 (what). Adding 吗 makes it ungrammatical.',
      },
      {
        wrong: '你是不是学生吗？',
        right: '你是不是学生？ / 你是学生吗？',
        explanation: 'Do not mix the A-not-A form (是不是) with 吗—pick one question structure.',
      },
    ],
    exercises: [
      {
        id: 'hsk1-ma-ex1',
        promptEnglish: 'Do you speak Chinese?',
        correctOrder: ['你', '会说', '汉语', '吗？'],
        chunkPinyin: {
          你: 'nǐ',
          会说: 'huì shuō',
          汉语: 'Hànyǔ',
          '吗？': 'ma?',
        },
        explanation: 'Keep normal statement order 你会说汉语 and simply add 吗？ at the end.',
      },
      {
        id: 'hsk1-ma-ex2',
        promptEnglish: 'Are you busy tomorrow?',
        correctOrder: ['你', '明天', '忙', '吗？'],
        alternateOrders: [['明天', '你', '忙', '吗？']],
        chunkPinyin: {
          你: 'nǐ',
          明天: 'míngtiān',
          忙: 'máng',
          '吗？': 'ma?',
        },
        explanation: 'Time word 明天 can sit right after or right before the subject 你, with 吗？ closing the question.',
      },
    ],
  },

  // ============================================================
  // HSK 2
  // ============================================================
  {
    id: 'hsk2-bi-comparison',
    hskLevel: 2,
    title: 'Comparing Two Things with 比 (bǐ)',
    patternChinese: 'A 比 B + Adjective',
    patternPinyin: 'A bǐ B + Adj',
    summary: 'Express "A is more [adjective] than B" without using 很.',
    explanation:
      'To compare A and B, put 比 between them and place the adjective at the end: A 比 B + Adjective. If you want to say "much more", add 多了 (duō le) or 得多 (de duō) AFTER the adjective. To say "a little more", add 一点儿 (yìdiǎnr) after the adjective.',
    formulaParts: ['A', '比', 'B', 'Adjective (+ 一点儿 / 多了)'],
    secondaryFormula: {
      label: 'Negative ("not as ... as")',
      parts: ['A', '没有', 'B', '(那么)', 'Adjective'],
    },
    examples: [
      {
        chinese: '今天比昨天暖和。',
        pinyin: 'Jīntiān bǐ zuótiān nuǎnhuo.',
        english: 'Today is warmer than yesterday.',
        highlight: '比',
      },
      {
        chinese: '坐高铁比坐汽车快多了。',
        pinyin: 'Zuò gāotiě bǐ zuò qìchē kuài duō le.',
        english: 'Taking the high-speed train is much faster than taking the bus.',
        highlight: '比...快多了',
      },
      {
        chinese: '哥哥比我高五厘米。',
        pinyin: 'Gēge bǐ wǒ gāo wǔ límǐ.',
        english: 'My older brother is 5 cm taller than me.',
        highlight: '比...高五厘米',
      },
    ],
    commonMistakes: [
      {
        wrong: '西瓜比苹果很大。',
        right: '西瓜比苹果大得多。',
        explanation:
          'Never use 很 (very) or 非常 before the adjective in a 比 comparison. Use 多了 or 得多 after the adjective instead.',
      },
      {
        wrong: '我比他高一点儿在身高。',
        right: '我比他高一点儿。',
        explanation: 'Degree complements like 一点儿 attach directly after the adjective with no extra prepositional phrase.',
      },
    ],
    exercises: [
      {
        id: 'hsk2-bi-ex1',
        promptEnglish: 'Today is much colder than yesterday.',
        correctOrder: ['今天', '比', '昨天', '冷多了', '。'],
        chunkPinyin: {
          今天: 'jīntiān',
          比: 'bǐ',
          昨天: 'zuótiān',
          冷多了: 'lěng duō le',
          '。': '',
        },
        explanation: 'Place A (今天) + 比 + B (昨天) + Adjective + 多了 (冷多了).',
      },
      {
        id: 'hsk2-bi-ex2',
        promptEnglish: 'This book is a little more expensive than that book.',
        correctOrder: ['这本书', '比', '那本书', '贵', '一点儿', '。'],
        chunkPinyin: {
          这本书: 'zhè běn shū',
          比: 'bǐ',
          那本书: 'nà běn shū',
          贵: 'guì',
          一点儿: 'yìdiǎnr',
          '。': '',
        },
        explanation: 'In comparisons, the slight-degree marker 一点儿 follows the adjective 贵.',
      },
    ],
  },
  {
    id: 'hsk2-zhengzai',
    hskLevel: 2,
    title: 'Ongoing Actions with 正在...呢',
    patternChinese: 'Subject + 正在 + Verb + 呢',
    patternPinyin: 'Subject + zhèngzài + Verb + ne',
    summary: 'Show an action happening right at this very moment ("is doing ...").',
    explanation:
      'Put 正在 (zhèngzài), 在 (zài), or 正 (zhèng) right before the verb to show an action in progress. Adding 呢 (ne) at the end makes the sentence sound warm and conversational. To negate an ongoing action, use 没(有)在, never 不在.',
    formulaParts: ['Subject', '正在 / 在', 'Verb + Object', '(呢)'],
    secondaryFormula: {
      label: 'Negative',
      parts: ['Subject', '没在', 'Verb + Object'],
    },
    examples: [
      {
        chinese: '外面正在下大雨呢。',
        pinyin: 'Wàimiàn zhèngzài xià dàyǔ ne.',
        english: 'It is raining heavily outside right now.',
        highlight: '正在...呢',
      },
      {
        chinese: '同学们正在准备明天的演讲。',
        pinyin: 'Tóngxuémen zhèngzài zhǔnbèi míngtiān de yǎnjiǎng.',
        english: 'The classmates are preparing for tomorrow’s speech.',
        highlight: '正在',
      },
      {
        chinese: '我没在看手机，我在查生词。',
        pinyin: 'Wǒ méi zài kàn shǒujī, wǒ zài chá shēngcí.',
        english: 'I am not looking at my phone; I am looking up new words.',
        highlight: '没在',
      },
    ],
    commonMistakes: [
      {
        wrong: '他正在知道这个答案。',
        right: '他知道这个答案。',
        explanation:
          'Do not use 正在 with state verbs like 知道 (know), 喜欢 (like), or 是 (be)—use it only with active actions.',
      },
      {
        wrong: '我不在看电视。',
        right: '我没在看电视。',
        explanation: 'Negating an ongoing action uses 没在 (méi zài), not 不在.',
      },
    ],
    exercises: [
      {
        id: 'hsk2-zhengzai-ex1',
        promptEnglish: 'She is listening to Chinese music right now.',
        correctOrder: ['她', '正在', '听', '中文音乐', '呢', '。'],
        chunkPinyin: {
          她: 'tā',
          正在: 'zhèngzài',
          听: 'tīng',
          中文音乐: 'Zhōngwén yīnyuè',
          呢: 'ne',
          '。': '',
        },
        explanation: 'Frame the action 听中文音乐 between 正在 and the conversational particle 呢.',
      },
      {
        id: 'hsk2-zhengzai-ex2',
        promptEnglish: 'We are reviewing HSK vocabulary.',
        correctOrder: ['我们', '正在', '复习', 'HSK生词', '。'],
        chunkPinyin: {
          我们: 'wǒmen',
          正在: 'zhèngzài',
          复习: 'fùxí',
          HSK生词: 'HSK shēngcí',
          '。': '',
        },
        explanation: 'Place 正在 directly before the action verb 复习.',
      },
    ],
  },
  {
    id: 'hsk2-le-completion',
    hskLevel: 2,
    title: 'Completed Actions with Verb + 了 (le)',
    patternChinese: 'Subject + Verb + 了 + Quantity + Object',
    patternPinyin: 'Subject + Verb + le + Quantity + Object',
    summary: 'Mark that a specific action was completed, especially with a counted object.',
    explanation:
      'Placed directly after a verb, 了 marks completion (not simply past tense!). When the object has a number/measure word (like 三本书) or a modifier (like 一杯热茶), verb-了 sounds complete and natural. To say an action did NOT happen, use 没(有) + Verb and DROP 了.',
    formulaParts: ['Subject', 'Verb + 了', 'Number / Modifier + Object'],
    secondaryFormula: {
      label: 'Negative (Drop 了)',
      parts: ['Subject', '没(有)', 'Verb', 'Object'],
    },
    examples: [
      {
        chinese: '我昨天买了两本新书。',
        pinyin: 'Wǒ zuótiān mǎi le liǎng běn xīn shū.',
        english: 'I bought two new books yesterday.',
        highlight: '买了',
      },
      {
        chinese: '她早上喝了一杯绿茶。',
        pinyin: 'Tā zǎoshang hē le yì bēi lǜchá.',
        english: 'She drank a cup of green tea this morning.',
        highlight: '喝了',
      },
      {
        chinese: '我今天没吃早饭。',
        pinyin: 'Wǒ jīntiān méi chī zǎofàn.',
        english: 'I did not eat breakfast today.',
        highlight: '没吃',
      },
    ],
    commonMistakes: [
      {
        wrong: '昨天我没去了学校。',
        right: '昨天我没去学校。',
        explanation: 'Never keep 了 when negating with 没—if an action did not happen, it cannot be marked as completed!',
      },
      {
        wrong: '我以前常常去了公园。',
        right: '我以前常常去公园。',
        explanation: 'Habitual past actions with 常常 (often) or 每天 (every day) do not take verb-了.',
      },
    ],
    exercises: [
      {
        id: 'hsk2-le-ex1',
        promptEnglish: 'Yesterday I wrote twenty Chinese characters.',
        correctOrder: ['昨天', '我', '写了', '二十个', '汉字', '。'],
        alternateOrders: [['我', '昨天', '写了', '二十个', '汉字', '。']],
        chunkPinyin: {
          昨天: 'zuótiān',
          我: 'wǒ',
          写了: 'xiě le',
          二十个: 'èrshí ge',
          汉字: 'Hànzì',
          '。': '',
        },
        explanation: 'Attach 了 directly to the verb 写 before the quantified object 二十个汉字.',
      },
      {
        id: 'hsk2-le-ex2',
        promptEnglish: 'He did not go to the movie theater yesterday.',
        correctOrder: ['他', '昨天', '没去', '电影院', '。'],
        alternateOrders: [['昨天', '他', '没去', '电影院', '。']],
        chunkPinyin: {
          他: 'tā',
          昨天: 'zuótiān',
          没去: 'méi qù',
          电影院: 'diànyǐngyuàn',
          '。': '',
        },
        explanation: 'Negating a past event uses 没去 with no 了.',
      },
    ],
  },

  // ============================================================
  // HSK 3
  // ============================================================
  {
    id: 'hsk3-ba-structure',
    hskLevel: 3,
    title: 'The 把 (bǎ) Disposal Construction',
    patternChinese: 'Subject + 把 + Object + Verb + Result',
    patternPinyin: 'Subject + bǎ + Object + Verb + Result',
    summary: 'Highlight how an action changes, moves, or finishes a specific object.',
    explanation:
      'Use 把 when you do something to a specific, known object and there is a clear result—like putting it somewhere, finishing it, or changing its state. Notice the verb CANNOT stand naked at the end; it must carry a result, direction, location, or 了.',
    formulaParts: ['Subject', '把 + Specific Object', 'Verb', 'Result / Complement'],
    examples: [
      {
        chinese: '请把窗户打开。',
        pinyin: 'Qǐng bǎ chuānghu dǎkāi.',
        english: 'Please open the window.',
        highlight: '把窗户打开',
      },
      {
        chinese: '我把作业写完了。',
        pinyin: 'Wǒ bǎ zuòyè xiěwán le.',
        english: 'I finished writing my homework.',
        highlight: '把作业写完了',
      },
      {
        chinese: '她把钥匙放在桌子上了。',
        pinyin: 'Tā bǎ yàoshi fàng zài zhuōzi shàng le.',
        english: 'She put the keys on the table.',
        highlight: '把钥匙放在',
      },
    ],
    commonMistakes: [
      {
        wrong: '我把书看。',
        right: '我把书看完了。',
        explanation: 'A 把 sentence must show what happened to the object. A bare verb like 看 is incomplete—add a result like 完了.',
      },
      {
        wrong: '我把手机没有带来。',
        right: '我没把手机带来。',
        explanation: 'Negation (没 / 别) and modal verbs (想 / 要 / 应该) always go BEFORE 把, never after the object.',
      },
    ],
    exercises: [
      {
        id: 'hsk3-ba-ex1',
        promptEnglish: 'Please put this cup of tea on the table.',
        correctOrder: ['请', '把', '这杯茶', '放在', '桌子上', '。'],
        chunkPinyin: {
          请: 'qǐng',
          把: 'bǎ',
          这杯茶: 'zhè bēi chá',
          放在: 'fàng zài',
          桌子上: 'zhuōzi shàng',
          '。': '',
        },
        explanation: 'Introduce the specific object with 把这杯茶, then the verb + destination 放在桌子上.',
      },
      {
        id: 'hsk3-ba-ex2',
        promptEnglish: 'I already finished reading this story.',
        correctOrder: ['我', '已经', '把', '这个故事', '读完了', '。'],
        chunkPinyin: {
          我: 'wǒ',
          已经: 'yǐjīng',
          把: 'bǎ',
          这个故事: 'zhège gùshi',
          读完了: 'dúwán le',
          '。': '',
        },
        explanation: 'Adverbs like 已经 come before 把, and the verb carries the completion result 读完了.',
      },
    ],
  },
  {
    id: 'hsk3-yuelaiyue',
    hskLevel: 3,
    title: 'Gradual Change with 越来越 (yuèláiyuè)',
    patternChinese: 'Subject + 越来越 + Adjective / Mental Verb',
    patternPinyin: 'Subject + yuèláiyuè + Adj / Verb',
    summary: 'Express "more and more ..." as something changes over time.',
    explanation:
      'Put 越来越 directly before an adjective (冷, 方便, 好) or feeling verb (喜欢, 了解) to describe a steady increase over time. Just like 比 comparisons, never insert 很 or 非常 between 越来越 and the adjective.',
    formulaParts: ['Subject', '越来越', 'Adjective / Feeling Verb', '(了)'],
    examples: [
      {
        chinese: '天气越来越凉快了。',
        pinyin: 'Tiānqì yuèláiyuè liángkuai le.',
        english: 'The weather is getting cooler and cooler.',
        highlight: '越来越凉快',
      },
      {
        chinese: '她的中文说得越来越流利了。',
        pinyin: 'Tā de Zhōngwén shuō de yuèláiyuè liúlì le.',
        english: 'Her Chinese is becoming more and more fluent.',
        highlight: '越来越流利',
      },
      {
        chinese: '我越来越喜欢在清晨阅读。',
        pinyin: 'Wǒ yuèláiyuè xǐhuan zài qīngchén yuèdú.',
        english: 'I enjoy reading in the early morning more and more.',
        highlight: '越来越喜欢',
      },
    ],
    commonMistakes: [
      {
        wrong: '城市变得越来越很热闹。',
        right: '城市变得越来越热闹。',
        explanation: '越来越 already carries degree meaning—never add 很, 太, or 非常 after it.',
      },
      {
        wrong: '越来越多人学习汉语。',
        right: '越来越多的人学习汉语。',
        explanation: 'When modifying a noun like 人, use 越来越多的 + Noun.',
      },
    ],
    exercises: [
      {
        id: 'hsk3-yuelaiyue-ex1',
        promptEnglish: 'Online shopping is getting more and more convenient.',
        correctOrder: ['网上购物', '越来越', '方便', '了', '。'],
        chunkPinyin: {
          网上购物: 'wǎngshàng gòuwù',
          越来越: 'yuèláiyuè',
          方便: 'fāngbiàn',
          了: 'le',
          '。': '',
        },
        explanation: 'Follow Subject (网上购物) + 越来越 + Adjective (方便) + 了.',
      },
      {
        id: 'hsk3-yuelaiyue-ex2',
        promptEnglish: 'I like calligraphy more and more.',
        correctOrder: ['我', '越来越', '喜欢', '书法', '了', '。'],
        chunkPinyin: {
          我: 'wǒ',
          越来越: 'yuèláiyuè',
          喜欢: 'xǐhuan',
          书法: 'shūfǎ',
          了: 'le',
          '。': '',
        },
        explanation: 'Mental/feeling verbs like 喜欢 pair naturally right after 越来越.',
      },
    ],
  },
  {
    id: 'hsk3-yibian',
    hskLevel: 3,
    title: 'Simultaneous Actions with 一边...一边...',
    patternChinese: 'Subject + 一边 Verb 1，一边 Verb 2',
    patternPinyin: 'Subject + yìbiān V1, yìbiān V2',
    summary: 'Describe one person doing two actions at the exact same time.',
    explanation:
      'Use 一边...一边... when the SAME subject performs two actions simultaneously (e.g., listening to music while running). Place the subject once at the beginning before the first 一边.',
    formulaParts: ['Subject', '一边 + Action 1', '一边 + Action 2'],
    examples: [
      {
        chinese: '他喜欢一边听播客，一边做饭。',
        pinyin: 'Tā xǐhuan yìbiān tīng bōkè, yìbiān zuòfàn.',
        english: 'He likes listening to podcasts while cooking.',
        highlight: '一边...一边...',
      },
      {
        chinese: '我们一边散步，一边聊最近读的书。',
        pinyin: 'Wǒmen yìbiān sànbù, yìbiān liáo zuìjìn dú de shū.',
        english: 'We chatted about books we recently read while taking a walk.',
        highlight: '一边...一边...',
      },
      {
        chinese: '别一边开车一边看信息。',
        pinyin: 'Bié yìbiān kāichē yìbiān kàn xìnxī.',
        english: 'Don’t read messages while driving.',
        highlight: '一边...一边...',
      },
    ],
    commonMistakes: [
      {
        wrong: '我一边看书，他一边听音乐。',
        right: '我看书的时候，他在听音乐。',
        explanation: '一边...一边... must share ONE subject. For two different people doing simultaneous actions, use ...的时候.',
      },
    ],
    exercises: [
      {
        id: 'hsk3-yibian-ex1',
        promptEnglish: 'She drinks coffee while reading the newspaper.',
        correctOrder: ['她', '一边', '喝咖啡，', '一边', '看报纸', '。'],
        alternateOrders: [['她', '一边', '看报纸', '一边', '喝咖啡，', '。']],
        chunkPinyin: {
          她: 'tā',
          一边: 'yìbiān',
          '喝咖啡，': 'hē kāfēi,',
          看报纸: 'kàn bàozhǐ',
          '。': '',
        },
        explanation: 'Put the shared subject 她 once at the start, then pair each action with 一边.',
      },
    ],
  },

  // ============================================================
  // HSK 4
  // ============================================================
  {
    id: 'hsk4-budan-erqie',
    hskLevel: 4,
    title: 'Adding Emphasis with 不但...而且...',
    patternChinese: '不但 A，而且 B',
    patternPinyin: 'búdàn A, érqiě B',
    summary: 'Connect two points where the second goes even further ("not only ..., but also ...").',
    explanation:
      'Use 不但...而且... to build momentum from one fact to an even stronger one. Watch the subject placement carefully: if BOTH clauses share the same subject, put the subject BEFORE 不但; if they have DIFFERENT subjects, put 不但 BEFORE the first subject.',
    formulaParts: ['Subject', '不但 + Clause 1', '而且 + Clause 2'],
    secondaryFormula: {
      label: 'Two Different Subjects',
      parts: ['不但 + Subject 1 + Clause 1', '而且 + Subject 2 + Clause 2'],
    },
    examples: [
      {
        chinese: '这家餐馆的菜不但便宜，而且非常地道。',
        pinyin: 'Zhè jiā cānguǎn de cài búdàn piányi, érqiě fēicháng dìdao.',
        english: 'This restaurant’s food is not only affordable, but also very authentic.',
        highlight: '不但...而且...',
      },
      {
        chinese: '他不但会说英语，而且能读懂古诗。',
        pinyin: 'Tā búdàn huì shuō Yīngyǔ, érqiě néng dúdǒng gǔshī.',
        english: 'He not only speaks English, but can also read classical poetry.',
        highlight: '不但...而且...',
      },
      {
        chinese: '不但学生喜欢这门课，而且家长也很认可。',
        pinyin: 'Búdàn xuésheng xǐhuan zhè mén kè, érqiě jiāzhǎng yě hěn rènkě.',
        english: 'Not only do students love this course, parents also strongly approve of it.',
        highlight: '不但...而且...',
      },
    ],
    commonMistakes: [
      {
        wrong: '不但他聪明，而且他很努力。',
        right: '他不但聪明，而且很努力。',
        explanation: 'When both halves share the same subject (他), place 他 BEFORE 不但.',
      },
    ],
    exercises: [
      {
        id: 'hsk4-budan-ex1',
        promptEnglish: 'This city is not only clean, but also very quiet.',
        correctOrder: ['这座城市', '不但', '干净，', '而且', '很安静', '。'],
        chunkPinyin: {
          这座城市: 'zhè zuò chéngshì',
          不但: 'búdàn',
          '干净，': 'gānjìng,',
          而且: 'érqiě',
          很安静: 'hěn ānjìng',
          '。': '',
        },
        explanation: 'Because 这座城市 is the single shared subject, place it before 不但.',
      },
      {
        id: 'hsk4-budan-ex2',
        promptEnglish: 'Reading not only expands vocabulary, but also improves writing.',
        correctOrder: ['阅读', '不但', '能扩大词汇量，', '而且', '能提高写作水平', '。'],
        chunkPinyin: {
          阅读: 'yuèdú',
          不但: 'búdàn',
          '能扩大词汇量，': 'néng kuòdà cíhuìliàng,',
          而且: 'érqiě',
          能提高写作水平: 'néng tígāo xiězuò shuǐpíng',
          '。': '',
        },
        explanation: 'Shared topic 阅读 leads the sentence, followed by 不但...而且... linking the two benefits.',
      },
    ],
  },
  {
    id: 'hsk4-bei-passive',
    hskLevel: 4,
    title: 'Passive Voice with 被 (bèi)',
    patternChinese: 'Receiver + 被 + (Doer) + Verb + Result',
    patternPinyin: 'Receiver + bèi + (Doer) + Verb + Result',
    summary: 'Show that someone or something was affected by an action (often unexpected or unfortunate).',
    explanation:
      '被 puts the receiver of the action at the front of the sentence. Just like 把, the verb at the end needs a complement or 了 showing the outcome. If you do not know or do not need to mention the doer, you can place 被 directly before the verb (e.g., 手机被偷了).',
    formulaParts: ['Receiver', '被 (+ Doer)', 'Verb + Result / 了'],
    examples: [
      {
        chinese: '我的雨伞被风吹坏了。',
        pinyin: 'Wǒ de yǔsǎn bèi fēng chuīhuài le.',
        english: 'My umbrella was blown broken by the wind.',
        highlight: '被风吹坏了',
      },
      {
        chinese: '最后一个座位已经被订走了。',
        pinyin: 'Zuìhòu yígè zuòwèi yǐjīng bèi dìngzǒu le.',
        english: 'The last seat has already been booked.',
        highlight: '被订走了',
      },
      {
        chinese: '小猫把鱼吃掉了 → 鱼被小猫吃掉了。',
        pinyin: 'Yú bèi xiǎomāo chīdiào le.',
        english: 'The fish was eaten by the kitten.',
        highlight: '被小猫吃掉了',
      },
    ],
    commonMistakes: [
      {
        wrong: '那本书被我读。',
        right: '那本书被我借走了。',
        explanation: 'Passive 被 requires a resultative complement or 了 (like 借走了), not a bare verb.',
      },
      {
        wrong: '我被表扬在会议上。',
        right: '我在会议上被表扬了。',
        explanation: 'Place location phrases (在会议上) before 被, and finish the verb with 了 or a result.',
      },
    ],
    exercises: [
      {
        id: 'hsk4-bei-ex1',
        promptEnglish: 'My bicycle was borrowed by my classmate.',
        correctOrder: ['我的自行车', '被', '同学', '借走了', '。'],
        chunkPinyin: {
          我的自行车: 'wǒ de zìxíngchē',
          被: 'bèi',
          同学: 'tóngxué',
          借走了: 'jièzǒu le',
          '。': '',
        },
        explanation: 'Receiver (我的自行车) + 被 + Doer (同学) + Verb with result (借走了).',
      },
    ],
  },
  {
    id: 'hsk4-jiran-jiu',
    hskLevel: 4,
    title: 'Drawing Conclusions with 既然...就...',
    patternChinese: '既然 + Known Fact，就 + Logical Suggestion',
    patternPinyin: 'jìrán + Fact, jiù + Suggestion',
    summary: 'Say "Since [this is already true], then [let’s do this]".',
    explanation:
      'Use 既然...就... when you accept a known situation as your starting point and draw a practical conclusion or piece of advice from it. Unlike 因为...所以... (neutral cause and effect), 既然...就... is persuasive and conversational.',
    formulaParts: ['既然 + Known Premise', '(Subject) + 就', 'Conclusion / Advice'],
    examples: [
      {
        chinese: '既然你已经到了北京，就多待几天吧。',
        pinyin: 'Jìrán nǐ yǐjīng dàole Běijīng, jiù duō dāi jǐ tiān ba.',
        english: 'Since you are already in Beijing, stay a few more days.',
        highlight: '既然...就...',
      },
      {
        chinese: '既然大家都同意，我们就开始讨论细节。',
        pinyin: 'Jìrán dàjiā dōu tóngyì, wǒmen jiù kāishǐ tǎolùn xìjié.',
        english: 'Since everyone agrees, let’s start discussing the details.',
        highlight: '既然...就...',
      },
      {
        chinese: '既然决定了要考HSK，就每天坚持练习。',
        pinyin: 'Jìrán juédìng le yào kǎo HSK, jiù měitiān jiānchí liànxí.',
        english: 'Since you decided to take the HSK, stick to practicing every day.',
        highlight: '既然...就...',
      },
    ],
    commonMistakes: [
      {
        wrong: '既然下雨了，所以我没去跑步。',
        right: '因为下雨了，所以我没去跑步。 / 既然下雨了，就别去跑步了。',
        explanation: 'Pair 既然 with 就 (never 所以), and use it for logical conclusions or suggestions rather than plain past reporting.',
      },
    ],
    exercises: [
      {
        id: 'hsk4-jiran-ex1',
        promptEnglish: 'Since it is raining outside, let’s read at home.',
        correctOrder: ['既然', '外面下雨了，', '我们', '就', '在家看书吧', '。'],
        chunkPinyin: {
          既然: 'jìrán',
          '外面下雨了，': 'wàimiàn xiàyǔ le,',
          我们: 'wǒmen',
          就: 'jiù',
          在家看书吧: 'zài jiā kànshū ba',
          '。': '',
        },
        explanation: 'State the premise after 既然, then put the subject 我们 before 就 and the suggestion.',
      },
    ],
  },

  // ============================================================
  // HSK 5
  // ============================================================
  {
    id: 'hsk5-jinguan-haishi',
    hskLevel: 5,
    title: 'Strong Concession with 尽管...还是...',
    patternChinese: '尽管 + Obstacle，(Subject) + 还是 / 仍然 + Outcome',
    patternPinyin: 'jǐnguǎn + Obstacle, háishì + Outcome',
    summary: 'Express "Even though / Despite [difficulty], [still did it]".',
    explanation:
      '尽管 (jǐnguǎn) is slightly more formal and emphatic than 虽然 (suīrán). It pairs naturally with 还是 (still), 仍然 (still, written), or 可是/但是 in the second clause to highlight persistence despite an obstacle.',
    formulaParts: ['尽管 + Fact / Obstacle', 'Subject + 还是 / 仍然', 'Result'],
    examples: [
      {
        chinese: '尽管工作很忙，她还是每天抽出半小时学中文。',
        pinyin: 'Jǐnguǎn gōngzuò hěn máng, tā háishì měitiān chōuchū bàn xiǎoshí xué Zhōngwén.',
        english: 'Even though work is busy, she still carves out half an hour every day to study Chinese.',
        highlight: '尽管...还是...',
      },
      {
        chinese: '尽管遇到了不少困难，团队仍然按时完成了任务。',
        pinyin: 'Jǐnguǎn yùdàole bùshǎo kùnnan, tuánduì réngrán ànshí wánchéng le rènwu.',
        english: 'Despite encountering many difficulties, the team still completed the task on time.',
        highlight: '尽管...仍然...',
      },
      {
        chinese: '尽管这篇文章有些生词，我还是看懂了大意。',
        pinyin: 'Jǐnguǎn zhè piān wénzhāng yǒuxiē shēngcí, wǒ háishì kàndǒng le dàyì.',
        english: 'Although this article has some unfamiliar words, I still understood the main idea.',
        highlight: '尽管...还是...',
      },
    ],
    commonMistakes: [
      {
        wrong: '尽管下雪，还是我们去爬山了。',
        right: '尽管下雪，我们还是去爬山了。',
        explanation: 'Adverbs 还是 and 仍然 must sit AFTER the subject (我们还是), not before it.',
      },
    ],
    exercises: [
      {
        id: 'hsk5-jinguan-ex1',
        promptEnglish: 'Even though the road is far, he still walks to school.',
        correctOrder: ['尽管', '路很远，', '他', '还是', '走路去学校', '。'],
        chunkPinyin: {
          尽管: 'jǐnguǎn',
          '路很远，': 'lù hěn yuǎn,',
          他: 'tā',
          还是: 'háishì',
          走路去学校: 'zǒulù qù xuéxiào',
          '。': '',
        },
        explanation: 'Place 尽管 before the concession clause and put the subject 他 before 还是.',
      },
    ],
  },
  {
    id: 'hsk5-lian-dou',
    hskLevel: 5,
    title: 'Highlighting Extremes with 连...都/也...',
    patternChinese: '连 + Extreme Example + 都 / 也 + Predicate',
    patternPinyin: 'lián + Example + dōu / yě + Predicate',
    summary: 'Emphasize "Even [the most basic or unexpected example] ...".',
    explanation:
      'Frame a surprising or extreme item between 连 and 都 (or 也) to imply that if even THIS case is true, everything else certainly is too. It is one of the most natural emphasis patterns in spoken and written Mandarin.',
    formulaParts: ['(Subject)', '连 + Extreme Item', '都 / 也', 'Verb / Predicate'],
    examples: [
      {
        chinese: '他忙得连午饭都忘了吃。',
        pinyin: 'Tā máng de lián wǔfàn dōu wàng le chī.',
        english: 'He was so busy that he even forgot to eat lunch.',
        highlight: '连午饭都',
      },
      {
        chinese: '这个问题太简单了，连小学生也会做。',
        pinyin: 'Zhège wèntí tài jiǎndān le, lián xiǎoxuéshēng yě huì zuò.',
        english: 'This question is so easy that even primary school students can solve it.',
        highlight: '连小学生也',
      },
      {
        chinese: '她来中国才半年，连文言文都能看懂一点儿。',
        pinyin: 'Tā lái Zhōngguó cái bànnián, lián wényánwén dōu néng kàndǒng yìdiǎnr.',
        english: 'She has only been in China half a year, and can even understand a bit of Classical Chinese.',
        highlight: '连文言文都',
      },
    ],
    commonMistakes: [
      {
        wrong: '他连一个字不认识。',
        right: '他连一个字也不认识。',
        explanation: 'Never drop 都 or 也 after the item introduced by 连—they work as a mandatory pair.',
      },
    ],
    exercises: [
      {
        id: 'hsk5-lian-ex1',
        promptEnglish: 'He did not even drink a sip of water.',
        correctOrder: ['他', '连', '一口水', '都没喝', '。'],
        chunkPinyin: {
          他: 'tā',
          连: 'lián',
          一口水: 'yì kǒu shuǐ',
          都没喝: 'dōu méi hē',
          '。': '',
        },
        explanation: 'Place 一口水 between 连 and 都没喝 to emphasize the extreme.',
      },
    ],
  },
  {
    id: 'hsk5-ningke-yebu',
    hskLevel: 5,
    title: 'Strong Preference with 宁可...也不...',
    patternChinese: 'Subject + 宁可 A，也不 B',
    patternPinyin: 'Subject + nìngkě A, yě bù B',
    summary: 'Express a firm choice: "would rather choose A than do B".',
    explanation:
      'Use 宁可...也不... when comparing two imperfect or demanding choices and stating firmly which one you prefer. Put the choice you ARE willing to accept after 宁可, and the one you refuse after 也不.',
    formulaParts: ['Subject', '宁可 + Accepted Choice', '也不 + Rejected Choice'],
    examples: [
      {
        chinese: '我宁可多花点时间，也不想随便敷衍。',
        pinyin: 'Wǒ nìngkě duō huā diǎn shíjiān, yě bù xiǎng suíbiàn fūyǎn.',
        english: 'I would rather spend extra time than do a sloppy job.',
        highlight: '宁可...也不...',
      },
      {
        chinese: '他宁可走路上班，也不愿挤早高峰的地铁。',
        pinyin: 'Tā nìngkě zǒulù shàngbān, yě búyuàn jǐ zǎogāofēng de dìtiě.',
        english: 'He would rather walk to work than squeeze onto the rush-hour subway.',
        highlight: '宁可...也不愿',
      },
    ],
    commonMistakes: [
      {
        wrong: '我宁可吃外卖，也不自己做饭 (when you prefer cooking).',
        right: '我宁可自己做饭，也不吃外卖。',
        explanation: 'Always put the option you CHOOSE right after 宁可, and the option you REJECT after 也不.',
      },
    ],
    exercises: [
      {
        id: 'hsk5-ningke-ex1',
        promptEnglish: 'She would rather wait a bit longer than take a taxi.',
        correctOrder: ['她', '宁可', '多等一会儿，', '也不', '打车', '。'],
        chunkPinyin: {
          她: 'tā',
          宁可: 'nìngkě',
          '多等一会儿，': 'duō děng yíhuìr,',
          也不: 'yě bù',
          打车: 'dǎchē',
          '。': '',
        },
        explanation: 'Accepted action (多等一会儿) follows 宁可; rejected action (打车) follows 也不.',
      },
    ],
  },

  // ============================================================
  // HSK 6
  // ============================================================
  {
    id: 'hsk6-yuqi-buru',
    hskLevel: 6,
    title: 'Better Alternative with 与其...不如...',
    patternChinese: '与其 A，不如 B',
    patternPinyin: 'yǔqí A, bùrú B',
    summary: 'Recommend a smarter option: "Rather than doing A, it is better to do B".',
    explanation:
      'Note the key contrast with 宁可...也不...: in 与其...不如..., you put the LESS desirable option first (after 与其), and the RECOMMENDED option second (after 不如). It is widely used in persuasive essays, business meetings, and thoughtful advice.',
    formulaParts: ['与其 + Less Ideal Option', '不如 + Better Option'],
    examples: [
      {
        chinese: '与其死记硬背生词，不如在阅读中反复遇到它们。',
        pinyin: 'Yǔqí sǐjìyìngbèi shēngcí, bùrú zài yuèdú zhōng fǎnfù yùdào tāmen.',
        english: 'Rather than rote-memorizing vocabulary, it is better to encounter words repeatedly while reading.',
        highlight: '与其...不如...',
      },
      {
        chinese: '与其一直犹豫，不如先迈出第一步。',
        pinyin: 'Yǔqí yìzhí yóuyù, bùrú xiān màichū dì-yī bù.',
        english: 'Rather than hesitating endlessly, it is better to take the first step.',
        highlight: '与其...不如...',
      },
    ],
    commonMistakes: [
      {
        wrong: '与其早点出发，不如堵在路上。',
        right: '与其堵在路上，不如早点出发。',
        explanation: 'Do not flip the clauses: the option you advise AGAINST goes after 与其, and the better choice follows 不如.',
      },
    ],
    exercises: [
      {
        id: 'hsk6-yuqi-ex1',
        promptEnglish: 'Rather than complaining, it is better to think of a solution.',
        correctOrder: ['与其', '抱怨，', '不如', '想办法解决', '。'],
        chunkPinyin: {
          与其: 'yǔqí',
          '抱怨，': 'bàoyuàn,',
          不如: 'bùrú',
          想办法解决: 'xiǎng bànfǎ jiějué',
          '。': '',
        },
        explanation: 'Put the unhelpful choice 抱怨 after 与其 and the constructive recommendation 想办法解决 after 不如.',
      },
    ],
  },
  {
    id: 'hsk6-wulun-dou',
    hskLevel: 6,
    title: 'Unconditional Results with 无论...都...',
    patternChinese: '无论 + Question Word / Choice，Subject + 都 + Outcome',
    patternPinyin: 'wúlùn + Condition, Subject + dōu + Outcome',
    summary: 'State that an outcome never changes: "No matter what / how / who ..., always ...".',
    explanation:
      'Pair 无论 (wúlùn, formal/written) or 不管 (bùguǎn, spoken) with a question word (什么, 怎么, 谁, 多么) or an A-or-B choice (还是), then close with 都 or 也 in the second clause.',
    formulaParts: ['无论 + Question / A 还是 B', 'Subject + 都 / 也', 'Unchanged Result'],
    examples: [
      {
        chinese: '无论遇到什么挑战，我们都要保持冷静。',
        pinyin: 'Wúlùn yùdào shénme tiǎozhàn, wǒmen dōu yào bǎochí lěngjìng.',
        english: 'No matter what challenges we face, we must stay calm.',
        highlight: '无论...都...',
      },
      {
        chinese: '无论晴天还是雨天，他每天早晨都坚持晨跑。',
        pinyin: 'Wúlùn qíngtiān háishì yǔtiān, tā měitiān zǎochén dōu jiānchí chénpǎo.',
        english: 'Whether sunny or rainy, he sticks to his morning run every day.',
        highlight: '无论...还是...都',
      },
    ],
    commonMistakes: [
      {
        wrong: '无论明天会下雨，我都去。',
        right: '无论明天是否下雨，我都去。',
        explanation: '无论 must introduce a range of possibilities (using 是否, 还是, or a question word), not a single fixed condition.',
      },
    ],
    exercises: [
      {
        id: 'hsk6-wulun-ex1',
        promptEnglish: 'No matter how busy it gets, you should still rest well.',
        correctOrder: ['无论', '多忙，', '你', '都', '应该好好休息', '。'],
        chunkPinyin: {
          无论: 'wúlùn',
          '多忙，': 'duō máng,',
          你: 'nǐ',
          都: 'dōu',
          应该好好休息: 'yīnggāi hǎohāo xiūxi',
          '。': '',
        },
        explanation: 'Use 无论多忙 (no matter how busy) followed by Subject (你) + 都 + Predicate.',
      },
    ],
  },
  {
    id: 'hsk6-zhisuoyi',
    hskLevel: 6,
    title: 'Highlighting Causes with 之所以...是因为...',
    patternChinese: 'Subject + 之所以 + Result，是因为 + Reason',
    patternPinyin: 'Subject + zhīsuǒyǐ + Result, shì yīnwèi + Reason',
    summary: 'Lead with an impressive result, then spotlight the exact reason behind it.',
    explanation:
      'Normal cause-and-effect puts the reason first (因为...所以...). When you want to draw attention to the REASON by stating the outcome first, use 之所以 + Result, 是因为 + Reason ("The reason why X happened is because Y").',
    formulaParts: ['Subject', '之所以 + Outcome', '是因为 + Root Cause'],
    examples: [
      {
        chinese: '她之所以进步这么快，是因为每天都坚持分级阅读。',
        pinyin: 'Tā zhīsuǒyǐ jìnbù zhème kuài, shì yīnwèi měitiān dōu jiānchí fēnjí yuèdú.',
        english: 'The reason she progressed so fast is that she practiced graded reading every day.',
        highlight: '之所以...是因为...',
      },
      {
        chinese: '这座古镇之所以闻名，是因为保留了完整的宋代水系。',
        pinyin: 'Zhè zuò gǔzhèn zhīsuǒyǐ wénmíng, shì yīnwèi bǎoliú le wánzhěng de Sòngdài shuǐxì.',
        english: 'The reason this ancient town is famous is that it preserved its complete Song-dynasty canal system.',
        highlight: '之所以...是因为...',
      },
    ],
    commonMistakes: [
      {
        wrong: '他之所以努力学习，是因为成绩很好。',
        right: '他之所以成绩很好，是因为努力学习。',
        explanation: 'Do not reverse cause and effect: the RESULT goes after 之所以, and the CAUSE goes after 是因为.',
      },
    ],
    exercises: [
      {
        id: 'hsk6-zhisuoyi-ex1',
        promptEnglish: 'The reason this tea smells so fragrant is because it is freshly picked.',
        correctOrder: ['这茶', '之所以', '这么香，', '是因为', '刚刚采摘下来', '。'],
        chunkPinyin: {
          这茶: 'zhè chá',
          之所以: 'zhīsuǒyǐ',
          '这么香，': 'zhème xiāng,',
          是因为: 'shì yīnwèi',
          刚刚采摘下来: 'gānggāng cǎizhāi xiàlái',
          '。': '',
        },
        explanation: 'Outcome (这么香) comes after 之所以; cause (刚刚采摘下来) comes after 是因为.',
      },
    ],
  },

  // ============================================================
  // HSK 7-9
  // ============================================================
  {
    id: 'hsk7-fei-buke',
    hskLevel: 7,
    title: 'Absolute Necessity with 非...不可',
    patternChinese: 'Subject + 非 + Action / Goal + 不可',
    patternPinyin: 'Subject + fēi + Action + bùkě',
    summary: 'Emphatic double-negative meaning "must absolutely ..." or "nothing short of ... will do".',
    explanation:
      'Literally "not [do X], not acceptable", 非...不可 expresses strong personal determination or unavoidable necessity. It gives academic writing and formal speech decisive rhetorical force.',
    formulaParts: ['Subject', '非 + Verb / Goal', '不可'],
    examples: [
      {
        chinese: '要想真正理解古典诗词，非多读多背不可。',
        pinyin: 'Yào xiǎng zhēnzhèng lǐjiě gǔdiǎn shīcí, fēi duō dú duō bèi bùkě.',
        english: 'To truly understand classical poetry, reading and reciting extensively is indispensable.',
        highlight: '非...不可',
      },
      {
        chinese: '这场技术瓶颈我们今年非突破不可。',
        pinyin: 'Zhè chǎng jìshù píngjǐng wǒmen jīnnián fēi tūpò bùkě.',
        english: 'We are determined to break through this technical bottleneck this year.',
        highlight: '非突破不可',
      },
    ],
    commonMistakes: [
      {
        wrong: '我非不放弃不可。',
        right: '我非坚持到底不可。',
        explanation: 'Avoid stacking extra negatives inside 非...不可; put a clear positive action inside the frame.',
      },
    ],
    exercises: [
      {
        id: 'hsk7-fei-ex1',
        promptEnglish: 'To master tones, you absolutely must listen and imitate daily.',
        correctOrder: ['要想掌握声调，', '非', '每天跟读模仿', '不可', '。'],
        chunkPinyin: {
          '要想掌握声调，': 'yào xiǎng zhǎngwò shēngdiào,',
          非: 'fēi',
          每天跟读模仿: 'měitiān gēndú mófǎng',
          不可: 'bùkě',
          '。': '',
        },
        explanation: 'Frame the essential action 每天跟读模仿 between 非 and 不可.',
      },
    ],
  },
  {
    id: 'hsk7-guran-danshi',
    hskLevel: 7,
    title: 'Nuanced Argument with 固然...但是...',
    patternChinese: 'A 固然 + Truth，但是 / 然而 + Deeper Point',
    patternPinyin: 'A gùrán + Truth, dànshì / rán’ér + Deeper Point',
    summary: 'Acknowledge a valid point gracefully before pivoting to a more critical perspective ("Admittedly ..., yet ...").',
    explanation:
      'Essential for HSK 7–9 essays and debates, 固然 (gùrán) concedes that the first point is undeniably true—without dismissing it—before 然而 or 但是 introduces a higher-priority insight.',
    formulaParts: ['Topic', '固然 + Valid Point', '但是 / 然而 + Key Pivot'],
    examples: [
      {
        chinese: '天赋固然重要，然而长期的积累更能决定高度。',
        pinyin: 'Tiānfù gùrán zhòngyào, rán’ér chángqī de jīlěi gèng néng juédìng gāodù.',
        english: 'Talent is admittedly important, yet long-term accumulation determines how far one reaches.',
        highlight: '固然...然而...',
      },
      {
        chinese: '工具固然能提高效率，但独立思考始终不可替代。',
        pinyin: 'Gōngjù gùrán néng tígāo xiàolǜ, dàn dúlì sīkǎo shǐzhōng bùkě tìdài.',
        english: 'Tools can certainly boost efficiency, yet independent thinking remains irreplaceable.',
        highlight: '固然...但...',
      },
    ],
    commonMistakes: [
      {
        wrong: '固然速度很快，但是质量也很好。',
        right: '速度固然很快，但是质量仍有提升空间。',
        explanation: '固然...但是... must present a contrast or caveat—use 不但...而且... if both halves agree.',
      },
    ],
    exercises: [
      {
        id: 'hsk7-guran-ex1',
        promptEnglish: 'Speed is admittedly important, yet accuracy is even more critical.',
        correctOrder: ['速度', '固然', '重要，', '然而', '准确性更为关键', '。'],
        chunkPinyin: {
          速度: 'sùdù',
          固然: 'gùrán',
          '重要，': 'zhòngyào,',
          然而: 'rán’ér',
          准确性更为关键: 'zhǔnquèxìng gèng wéi guānjiàn',
          '。': '',
        },
        explanation: 'Concede the first quality with 固然, then pivot to the stronger priority with 然而.',
      },
    ],
  },
  {
    id: 'hsk7-napa-ye',
    hskLevel: 7,
    title: 'Hypothetical Resolve with 哪怕...也...',
    patternChinese: '哪怕 + Extreme Hypothetical，也 + Unshaken Commitment',
    patternPinyin: 'nǎpà + Hypothetical, yě + Commitment',
    summary: 'Formal/literary "even if ..." expressing resolve under extreme hypothetical conditions.',
    explanation:
      '哪怕 (nǎpà) introduces an extreme hypothetical scenario—stronger and more vivid than 即使 (jíshǐ). It always pairs with 也 (or 还) in the main clause to show unshakable commitment.',
    formulaParts: ['哪怕 + Extreme Scenario', '(Subject) + 也', 'Unshaken Action'],
    examples: [
      {
        chinese: '哪怕只有一丝希望，科研团队也没有轻言放弃。',
        pinyin: 'Nǎpà zhǐyǒu yì sī xīwàng, kēyán tuánduì yě méiyǒu qīngyán fàngqì.',
        english: 'Even when there was only a sliver of hope, the research team never lightly gave up.',
        highlight: '哪怕...也...',
      },
      {
        chinese: '哪怕每天只读一段原文，一年下来也会收获颇丰。',
        pinyin: 'Nǎpà měitiān zhǐ dú yí duàn yuánwén, yì nián xiàlái yě huì shōuhuò pōfēng.',
        english: 'Even if you only read one original paragraph daily, after a year you will reap rich rewards.',
        highlight: '哪怕...也...',
      },
    ],
    commonMistakes: [
      {
        wrong: '哪怕下雨了，我们但是要去。',
        right: '哪怕下雨，我们也要去。',
        explanation: 'Pair 哪怕 with 也 (never 但是), and keep the condition hypothetical rather than marking a completed fact.',
      },
    ],
    exercises: [
      {
        id: 'hsk7-napa-ex1',
        promptEnglish: 'Even if the road is rugged, we will still press forward.',
        correctOrder: ['哪怕', '前路坎坷，', '我们', '也', '会坚定前行', '。'],
        chunkPinyin: {
          哪怕: 'nǎpà',
          '前路坎坷，': 'qiánlù kǎnkě,',
          我们: 'wǒmen',
          也: 'yě',
          会坚定前行: 'huì jiāndìng qiánxíng',
          '。': '',
        },
        explanation: 'Introduce the extreme hypothetical with 哪怕 and anchor the resolve with 我们也.',
      },
    ],
  },
];

const FLAGSHIP_CATEGORIES: Record<string, GrammarCategory> = {
  'hsk1-shi': 'Word Order & Core',
  'hsk1-zai-location': 'Word Order & Core',
  'hsk1-ma-questions': 'Questions & Negation',
  'hsk2-bi-comparison': 'Comparisons & Prepositions',
  'hsk2-zhengzai': 'Aspect & Time',
  'hsk2-le-completion': 'Aspect & Time',
  'hsk3-ba-structure': 'Word Order & Core',
  'hsk3-yuelaiyue': 'Conjunctions & Logic',
  'hsk3-yibian': 'Aspect & Time',
  'hsk4-budan-erqie': 'Conjunctions & Logic',
  'hsk4-bei-passive': 'Word Order & Core',
  'hsk4-jiran-jiu': 'Conjunctions & Logic',
  'hsk5-jinguan-haishi': 'Conjunctions & Logic',
  'hsk5-lian-dou': 'Emphasis & Modality',
  'hsk5-ningke-yebu': 'Conjunctions & Logic',
  'hsk6-yuqi-buru': 'Conjunctions & Logic',
  'hsk6-wulun-dou': 'Conjunctions & Logic',
  'hsk6-zhisuoyi': 'Conjunctions & Logic',
  'hsk7-fei-buke': 'Emphasis & Modality',
  'hsk7-guran-danshi': 'Formal & Literary',
  'hsk7-napa-ye': 'Formal & Literary',
};

const ALL_GRAMMAR_UNSORTED: GrammarPattern[] = [
  ...FLAGSHIP_GRAMMAR_PATTERNS.map((p) => ({
    ...p,
    category: p.category ?? FLAGSHIP_CATEGORIES[p.id] ?? 'Word Order & Core',
  })),
  ...HSK_GRAMMAR_BASIC_EXTENDED,
  ...HSK_GRAMMAR_ADVANCED_EXTENDED,
];

/**
 * Full 112-pattern HSK 1–9 Grammar Syllabus (16 core grammar structures per HSK band),
 * grouped cleanly in sequential HSK level order.
 */
export const HSK_GRAMMAR_PATTERNS: GrammarPattern[] = [1, 2, 3, 4, 5, 6, 7].flatMap((lv) =>
  ALL_GRAMMAR_UNSORTED.filter((p) => p.hskLevel === lv)
);

