import type { GrammarPattern } from '../utils/grammarAndReadingLogic';

/**
 * Extended HSK 1, HSK 2, and HSK 3 core grammar syllabus (39 patterns).
 * Combined with the 9 flagship HSK 1–3 patterns in grammarData.ts, this delivers
 * 16 complete, official grammar patterns per level for HSK 1, HSK 2, and HSK 3.
 */
export const HSK_GRAMMAR_BASIC_EXTENDED: GrammarPattern[] = [
  // ============================================================
  // HSK 1 EXTENDED (13 patterns -> 16 total for HSK 1)
  // ============================================================
  {
    id: 'hsk1-hen-adj',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Linking Adjectives with 很 (hěn)',
    patternChinese: 'Subject + 很 + Adjective',
    patternPinyin: 'Subject + hěn + Adj',
    summary: 'Connect subjects directly to adjectives with 很—never use 是 before simple adjectives.',
    explanation:
      'In Mandarin, adjectives act like verbs on their own, so you do not use 是 (is/am/are). Instead, place 很 (hěn) between the subject and adjective in positive statements. Without 很, a bare adjective often sounds like an unfinished comparison ("tall, whereas...").',
    formulaParts: ['Subject', '很 / 非常', 'Adjective'],
    secondaryFormula: { label: 'Negative', parts: ['Subject', '不', 'Adjective'] },
    examples: [
      { chinese: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', english: 'The weather is nice today.', highlight: '很好' },
      { chinese: '这个苹果很甜。', pinyin: 'Zhège píngguǒ hěn tián.', english: 'This apple is sweet.', highlight: '很甜' },
      { chinese: '我今天不忙。', pinyin: 'Wǒ jīntiān bù máng.', english: 'I am not busy today.', highlight: '不忙' },
    ],
    commonMistakes: [
      { wrong: '汉语是很难。', right: '汉语很难。', explanation: 'Drop 是 before adjectives; 很 alone links the subject and adjective cleanly.' },
    ],
    exercises: [
      {
        id: 'hsk1-hen-ex1',
        promptEnglish: 'This bookstore is very quiet.',
        correctOrder: ['这家书店', '很', '安静', '。'],
        chunkPinyin: { 这家书店: 'zhè jiā shūdiàn', 很: 'hěn', 安静: 'ānjìng', '。': '' },
        explanation: 'Link the subject 这家书店 directly to the adjective 安静 with 很.',
      },
    ],
  },
  {
    id: 'hsk1-you-possession',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Possession & Existence with 有 / 没有',
    patternChinese: 'A 有 / 没有 B',
    patternPinyin: 'A yǒu / méiyǒu B',
    summary: 'Express "have / there is" with 有 and ALWAYS negate it with 没(有), never 不有.',
    explanation:
      '有 (yǒu) means both "to have" (possession) and "there is/are" (existence at a place). Its negative form is strictly 没有 (méiyǒu) or 没 (méi). Saying 不有 is always incorrect in standard Mandarin.',
    formulaParts: ['Owner / Place', '有 / 没有', 'Noun'],
    examples: [
      { chinese: '我有两个哥哥。', pinyin: 'Wǒ yǒu liǎng ge gēge.', english: 'I have two older brothers.', highlight: '有' },
      { chinese: '桌子上有一杯热茶。', pinyin: 'Zhuōzi shàng yǒu yì bēi rèchá.', english: 'There is a cup of hot tea on the table.', highlight: '有' },
      { chinese: '我今天没有课。', pinyin: 'Wǒ jīntiān méiyǒu kè.', english: 'I do not have class today.', highlight: '没有' },
    ],
    commonMistakes: [
      { wrong: '我不有时间。', right: '我没有时间。', explanation: '有 is the one verb in Mandarin that is never negated with 不—always use 没有.' },
    ],
    exercises: [
      {
        id: 'hsk1-you-ex1',
        promptEnglish: 'I do not have a Chinese dictionary.',
        correctOrder: ['我', '没有', '汉语词典', '。'],
        chunkPinyin: { 我: 'wǒ', 没有: 'méiyǒu', 汉语词典: 'Hànyǔ cídiǎn', '。': '' },
        explanation: 'Negate possession using 没有 before the noun 汉语词典.',
      },
    ],
  },
  {
    id: 'hsk1-de-possession',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Possession & Modifiers with 的 (de)',
    patternChinese: 'Modifier + 的 + Noun',
    patternPinyin: 'Modifier + de + Noun',
    summary: 'Link owners or descriptions before a noun using 的 ("my book", "red cup").',
    explanation:
      'Put 的 between a possessor or descriptive phrase and the noun it modifies. For close family relationships or institutions (like 我妈妈, 我们学校), 的 is often omitted to sound more natural.',
    formulaParts: ['Owner / Description', '的', 'Noun'],
    examples: [
      { chinese: '这是老师的笔记本。', pinyin: 'Zhè shì lǎoshī de bǐjìběn.', english: 'This is the teacher’s notebook.', highlight: '老师的' },
      { chinese: '我喜欢那件蓝色的衣服。', pinyin: 'Wǒ xǐhuan nà jiàn lánsè de yīfu.', english: 'I like that blue piece of clothing.', highlight: '蓝色的' },
      { chinese: '他是我爸爸的朋友。', pinyin: 'Tā shì wǒ bàba de péngyou.', english: 'He is my dad’s friend.', highlight: '的' },
    ],
    commonMistakes: [
      { wrong: '书的我很好看。', right: '我的书很好看。', explanation: 'The modifier + 的 ALWAYS goes BEFORE the noun it describes, never after.' },
    ],
    exercises: [
      {
        id: 'hsk1-de-ex1',
        promptEnglish: 'That is my friend’s phone.',
        correctOrder: ['那是', '我朋友的', '手机', '。'],
        chunkPinyin: { 那是: 'nà shì', 我朋友的: 'wǒ péngyou de', 手机: 'shǒujī', '。': '' },
        explanation: 'Place the possessor 我朋友的 directly before the noun 手机.',
      },
    ],
  },
  {
    id: 'hsk1-question-words',
    hskLevel: 1,
    category: 'Questions & Negation',
    title: 'Question Words (什么 / 谁 / 哪儿 / 几)',
    patternChinese: 'Subject + Verb + Question Word?',
    patternPinyin: 'Subject + Verb + shénme / shéi / nǎr / jǐ?',
    summary: 'Keep normal statement word order—simply drop the question word where the answer goes.',
    explanation:
      'Unlike English ("What do you eat?"), Mandarin never moves question words to the front of a sentence. Put 什么 (what), 谁 (who), 哪儿 (where), 几 (how many, <10), or 多少 (how many/much) in the exact slot where the answer will appear.',
    formulaParts: ['Subject', 'Verb', '什么 / 谁 / 哪儿 / 多少', '？'],
    examples: [
      { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', english: 'What is your name?', highlight: '什么' },
      { chinese: '你周末去哪儿？', pinyin: 'Nǐ zhōumò qù nǎr?', english: 'Where are you going this weekend?', highlight: '哪儿' },
      { chinese: '这个杯子多少钱？', pinyin: 'Zhège bēizi duōshao qián?', english: 'How much is this cup?', highlight: '多少钱' },
    ],
    commonMistakes: [
      { wrong: '什么你喜欢吃？', right: '你喜欢吃什么？', explanation: 'Do not front 什么 like English "What"; place it after the verb 吃 where the object sits.' },
    ],
    exercises: [
      {
        id: 'hsk1-qw-ex1',
        promptEnglish: 'Who is your Chinese teacher?',
        correctOrder: ['谁', '是', '你的', '汉语老师', '？'],
        alternateOrders: [['你的', '汉语老师', '是', '谁', '？']],
        chunkPinyin: { 谁: 'shéi', 是: 'shì', 你的: 'nǐ de', 汉语老师: 'Hànyǔ lǎoshī', '？': '' },
        explanation: 'Place 谁 in either the subject or predicate noun slot with no 吗 needed.',
      },
    ],
  },
  {
    id: 'hsk1-bu-vs-mei',
    hskLevel: 1,
    category: 'Questions & Negation',
    title: 'Negation: 不 (bù) vs 没 (méi)',
    patternChinese: '不 + Present/Habit/Adj  |  没(有) + Past/有',
    patternPinyin: 'bù + Verb/Adj | méi(yǒu) + Past Verb',
    summary: 'Use 不 for habits, future choices, and adjectives; use 没(有) for past actions and 有.',
    explanation:
      'Choosing between 不 and 没 is one of the highest-leverage rules in Mandarin. Use 不 for present states, habits, refusal/intention, adjectives, and 是. Use 没(有) to negate 有 ("not have") or to say a specific action did NOT occur in the past.',
    formulaParts: ['Subject', '不 (habit/future/adj)', 'Verb / Adj'],
    secondaryFormula: { label: 'Past Action / 有', parts: ['Subject', '没(有)', 'Verb / Noun'] },
    examples: [
      { chinese: '我不喝咖啡，我喜欢喝茶。', pinyin: 'Wǒ bù hē kāfēi, wǒ xǐhuan hē chá.', english: 'I don’t drink coffee; I like tea.', highlight: '不喝' },
      { chinese: '我昨天没去看电影。', pinyin: 'Wǒ zuótiān méi qù kàn diànyǐng.', english: 'I didn’t go see a movie yesterday.', highlight: '没去' },
      { chinese: '今天不太冷。', pinyin: 'Jīntiān bú tài lěng.', english: 'It is not too cold today.', highlight: '不太' },
    ],
    commonMistakes: [
      { wrong: '昨天我不去学校。', right: '昨天我没去学校。', explanation: 'To state that a past event did not happen, use 没去 instead of 不去.' },
    ],
    exercises: [
      {
        id: 'hsk1-bumei-ex1',
        promptEnglish: 'Yesterday he did not drink coffee.',
        correctOrder: ['昨天', '他', '没喝', '咖啡', '。'],
        alternateOrders: [['他', '昨天', '没喝', '咖啡', '。']],
        chunkPinyin: { 昨天: 'zuótiān', 他: 'tā', 没喝: 'méi hē', 咖啡: 'kāfēi', '。': '' },
        explanation: 'Past non-occurrence requires 没 before the verb 喝.',
      },
    ],
  },
  {
    id: 'hsk1-measure-words',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Measure Words & 两 vs 二',
    patternChinese: 'Number + Measure Word + Noun',
    patternPinyin: 'Number + MW + Noun',
    summary: 'Always place a measure word (个, 本, 杯, 块) between a number and a noun; use 两 for quantities of 2.',
    explanation:
      'Mandarin never attaches a number straight to a noun ("three books"). Insert a classifier/measure word matched to the noun’s shape or type: 个 (general), 本 (books), 杯 (cups), 张 (flat sheets/tables). Use 两 (liǎng) instead of 二 before measure words.',
    formulaParts: ['Number (一/两/三...)', 'Measure Word (个/本/杯)', 'Noun'],
    examples: [
      { chinese: '我买了两本中文书。', pinyin: 'Wǒ mǎi le liǎng běn Zhōngwén shū.', english: 'I bought two Chinese books.', highlight: '两本' },
      { chinese: '请给我一杯热茶。', pinyin: 'Qǐng gěi wǒ yì bēi rèchá.', english: 'Please give me a cup of hot tea.', highlight: '一杯' },
      { chinese: '教室里有三个学生。', pinyin: 'Jiàoshì lǐ yǒu sān ge xuésheng.', english: 'There are three students in the classroom.', highlight: '三个' },
    ],
    commonMistakes: [
      { wrong: '我有二个朋友。', right: '我有两个朋友。', explanation: 'Use 两 (liǎng), never 二, when counting "two" before a measure word like 个.' },
    ],
    exercises: [
      {
        id: 'hsk1-mw-ex1',
        promptEnglish: 'She bought two cups of green tea.',
        correctOrder: ['她', '买了', '两杯', '绿茶', '。'],
        chunkPinyin: { 她: 'tā', 买了: 'mǎi le', 两杯: 'liǎng bēi', 绿茶: 'lǜchá', '。': '' },
        explanation: 'Combine 两 with the cup classifier 杯 before 绿茶.',
      },
    ],
  },
  {
    id: 'hsk1-zhe-na',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Demonstratives 这 (this) & 那 (that)',
    patternChinese: '这 / 那 + Measure Word + Noun',
    patternPinyin: 'zhè / nà + MW + Noun',
    summary: 'Point to specific items using 这 (this) or 那 (that) paired with a measure word.',
    explanation:
      'Just like numbers, 这 (zhè, this) and 那 (nà, that) require a measure word before a noun: 这本书 (this book), 那个人 (that person). For plurals ("these / those"), use 这些 (zhèxiē) and 那些 (nàxiē) directly before the noun without an extra measure word.',
    formulaParts: ['这 / 那', 'Measure Word', 'Noun'],
    secondaryFormula: { label: 'Plural', parts: ['这些 / 那些', 'Noun'] },
    examples: [
      { chinese: '这本书很有意思。', pinyin: 'Zhè běn shū hěn yǒuyìsi.', english: 'This book is very interesting.', highlight: '这本书' },
      { chinese: '那位老师教我们听力。', pinyin: 'Nà wèi lǎoshī jiāo wǒmen tīnglì.', english: 'That teacher teaches us listening.', highlight: '那位' },
      { chinese: '这些汉字我都认识。', pinyin: 'Zhèxiē Hànzì wǒ dōu rènshi.', english: 'I recognize all of these Chinese characters.', highlight: '这些' },
    ],
    commonMistakes: [
      { wrong: '这书是我的。', right: '这本书是我的。', explanation: 'Include the measure word 本 between 这 and 书 in standard Mandarin.' },
    ],
    exercises: [
      {
        id: 'hsk1-zhena-ex1',
        promptEnglish: 'That bowl of noodles is very delicious.',
        correctOrder: ['那碗', '面条', '很', '好吃', '。'],
        chunkPinyin: { 那碗: 'nà wǎn', 面条: 'miàntiáo', 很: 'hěn', 好吃: 'hǎochī', '。': '' },
        explanation: 'Pair 那 with the bowl classifier 碗 before 面条, followed by 很好吃.',
      },
    ],
  },
  {
    id: 'hsk1-time-place-order',
    hskLevel: 1,
    category: 'Aspect & Time',
    title: 'Time-Before-Place Word Order',
    patternChinese: 'Subject + Time + Place + Verb',
    patternPinyin: 'Subject + Time + zài Place + Verb',
    summary: 'Follow the golden Mandarin backbone: Who → When → Where → Action.',
    explanation:
      'English puts time and place at the end ("I eat lunch at school at noon"). Mandarin orders from largest context down to the action: Subject + Time (or Time + Subject) + 在 Place + Verb. Time phrases also go from largest unit to smallest: 2026年5月10日上午八点.',
    formulaParts: ['Subject', 'Time', '在 + Place', 'Verb + Object'],
    examples: [
      { chinese: '我明天上午八点去学校。', pinyin: 'Wǒ míngtiān shàngwǔ bā diǎn qù xuéxiào.', english: 'I am going to school at 8 a.m. tomorrow.', highlight: '明天上午八点' },
      { chinese: '星期六下午我在图书馆看书。', pinyin: 'Xīngqīliù xiàwǔ wǒ zài túshūguǎn kànshū.', english: 'On Saturday afternoon I read in the library.', highlight: '星期六下午' },
      { chinese: '他每天晚上九点回家。', pinyin: 'Tā měitiān wǎnshang jiǔ diǎn huíjiā.', english: 'He returns home at 9 p.m. every evening.', highlight: '每天晚上九点' },
    ],
    commonMistakes: [
      { wrong: '我去公园明天下午。', right: '我明天下午去公园。', explanation: 'Never place time phrases after the verb—move 明天下午 right after 我 (or to the start of the sentence).' },
    ],
    exercises: [
      {
        id: 'hsk1-tp-ex1',
        promptEnglish: 'I study Chinese in the library tomorrow morning.',
        correctOrder: ['我', '明天早上', '在图书馆', '学习汉语', '。'],
        alternateOrders: [['明天早上', '我', '在图书馆', '学习汉语', '。']],
        chunkPinyin: { 我: 'wǒ', 明天早上: 'míngtiān zǎoshang', 在图书馆: 'zài túshūguǎn', 学习汉语: 'xuéxí Hànyǔ', '。': '' },
        explanation: 'Place Time (明天早上) before Place (在图书馆), and both before the action 学习汉语.',
      },
    ],
  },
  {
    id: 'hsk1-a-not-a',
    hskLevel: 1,
    category: 'Questions & Negation',
    title: 'A-not-A Questions (是不是 / 去不去)',
    patternChinese: 'Subject + Verb / Adj + 不 + Verb / Adj？',
    patternPinyin: 'Subject + V/Adj + bù + V/Adj?',
    summary: 'Form natural conversational yes–no questions by repeating a verb or adjective with 不 (or 没).',
    explanation:
      'Instead of adding 吗 at the end, you can repeat the verb or adjective in affirmative-negative form: 是不是 (is or isn’t), 忙不忙 (busy or not), 有没有 (have or not). For two-syllable verbs like 喜欢, repeat just the first character: 喜不喜欢.',
    formulaParts: ['Subject', 'V / Adj', '不 / 没', 'V / Adj', '？'],
    examples: [
      { chinese: '你今天忙不忙？', pinyin: 'Nǐ jīntiān máng bu máng?', english: 'Are you busy today?', highlight: '忙不忙' },
      { chinese: '你去不去北京？', pinyin: 'Nǐ qù bu qù Běijīng?', english: 'Are you going to Beijing?', highlight: '去不去' },
      { chinese: '你有没有时间？', pinyin: 'Nǐ yǒu méiyǒu shíjiān?', english: 'Do you have time?', highlight: '有没有' },
    ],
    commonMistakes: [
      { wrong: '你去不去北京吗？', right: '你去不去北京？', explanation: 'Never combine A-not-A with 吗—they perform the exact same question job.' },
    ],
    exercises: [
      {
        id: 'hsk1-anota-ex1',
        promptEnglish: 'Do you like drinking tea?',
        correctOrder: ['你', '喜不喜欢', '喝茶', '？'],
        chunkPinyin: { 你: 'nǐ', 喜不喜欢: 'xǐ bu xǐhuan', 喝茶: 'hē chá', '？': '' },
        explanation: 'Use the A-not-A pattern 喜不喜欢 without adding 吗 at the end.',
      },
    ],
  },
  {
    id: 'hsk1-modal-verbs',
    hskLevel: 1,
    category: 'Emphasis & Modality',
    title: 'Core Modal Verbs: 想 / 要 / 会 / 能',
    patternChinese: 'Subject + 想 / 要 / 会 / 能 + Verb',
    patternPinyin: 'Subject + xiǎng / yào / huì / néng + Verb',
    summary: 'Distinguish desire (想), firm plan/need (要), learned skill (会), and physical/situational ability (能).',
    explanation:
      '想 (xiǎng) expresses a polite wish ("would like to"). 要 (yào) is stronger ("want/need/am going to"). 会 (huì) means a skill you had to learn (speaking Mandarin, swimming), while 能 (néng) means being physically able or having permission/circumstances to do something.',
    formulaParts: ['Subject', '想 / 要 / 会 / 能', 'Verb + Object'],
    examples: [
      { chinese: '我想喝一杯热茶。', pinyin: 'Wǒ xiǎng hē yì bēi rèchá.', english: 'I would like to drink a cup of hot tea.', highlight: '想' },
      { chinese: '她会说流利的汉语。', pinyin: 'Tā huì shuō liúlì de Hànyǔ.', english: 'She can speak fluent Chinese.', highlight: '会' },
      { chinese: '明天我能早点到。', pinyin: 'Míngtiān wǒ néng zǎodiǎn dào.', english: 'I can arrive a bit earlier tomorrow.', highlight: '能' },
    ],
    commonMistakes: [
      { wrong: '我会今天去你的家。', right: '我今天能去你家。 / 我今天要去你家。', explanation: 'Going to someone’s house is not a learned skill—use 能 (able) or 要 (plan to) instead of 会.' },
    ],
    exercises: [
      {
        id: 'hsk1-modal-ex1',
        promptEnglish: 'I want to learn to write Chinese characters.',
        correctOrder: ['我', '想', '学写', '汉字', '。'],
        chunkPinyin: { 我: 'wǒ', 想: 'xiǎng', 学写: 'xué xiě', 汉字: 'Hànzì', '。': '' },
        explanation: 'Place modal verb 想 directly before the action 学写汉字.',
      },
    ],
  },
  {
    id: 'hsk1-tai-le',
    hskLevel: 1,
    category: 'Emphasis & Modality',
    title: 'Exclamations with 太...了 (tài...le)',
    patternChinese: '太 + Adjective + 了！',
    patternPinyin: 'tài + Adj + le!',
    summary: 'Express "so / extremely / too [adjective]" in warm exclamations and complaints.',
    explanation:
      'Wrap an adjective between 太 (tài) and 了 (le) to express strong feeling—positive ("太好了! Great!") or negative ("太贵了! Too expensive!"). In negative form 不太 + Adj ("not very"), drop the final 了.',
    formulaParts: ['Subject', '太', 'Adjective', '了！'],
    secondaryFormula: { label: 'Soft Negative ("not very")', parts: ['Subject', '不太', 'Adjective'] },
    examples: [
      { chinese: '今天的天气太好了！', pinyin: 'Jīntiān de tiānqì tài hǎo le!', english: 'Today’s weather is wonderful!', highlight: '太好了' },
      { chinese: '这件衣服太贵了。', pinyin: 'Zhè jiàn yīfu tài guì le.', english: 'This piece of clothing is too expensive.', highlight: '太贵了' },
      { chinese: '这个汉字不太难。', pinyin: 'Zhège Hànzì bú tài nán.', english: 'This Chinese character is not very hard.', highlight: '不太难' },
    ],
    commonMistakes: [
      { wrong: '这道菜不太辣了。', right: '这道菜不太辣。', explanation: 'Omit 了 when using the softened negative 不太.' },
    ],
    exercises: [
      {
        id: 'hsk1-taile-ex1',
        promptEnglish: 'Your Chinese is so good!',
        correctOrder: ['你的', '中文', '太', '好了', '！'],
        chunkPinyin: { 你的: 'nǐ de', 中文: 'Zhōngwén', 太: 'tài', 好了: 'hǎo le', '！': '' },
        explanation: 'Frame the adjective 好 between 太 and 了 for a natural compliment.',
      },
    ],
  },
  {
    id: 'hsk1-ne-questions',
    hskLevel: 1,
    category: 'Questions & Negation',
    title: 'Follow-Up & Location Questions with 呢 (ne)',
    patternChinese: 'Topic / Noun + 呢？',
    patternPinyin: 'Topic / Noun + ne?',
    summary: 'Bounce a question back ("And you?") or ask "Where is [item]?" with a single particle 呢.',
    explanation:
      'Attach 呢 to a pronoun or noun to bounce an earlier question back ("我很好，你呢？") or, without prior context, to ask where someone or something is ("我的钥匙呢？Where are my keys?").',
    formulaParts: ['Pronoun / Noun', '呢？'],
    examples: [
      { chinese: '我是学生，你呢？', pinyin: 'Wǒ shì xuésheng, nǐ ne?', english: 'I am a student; what about you?', highlight: '你呢' },
      { chinese: '我的手机呢？', pinyin: 'Wǒ de shǒujī ne?', english: 'Where is my phone?', highlight: '呢' },
      { chinese: '我喜欢喝茶，哥哥呢？', pinyin: 'Wǒ xǐhuan hē chá, gēge ne?', english: 'I like tea; how about older brother?', highlight: '哥哥呢' },
    ],
    commonMistakes: [
      { wrong: '你去哪儿呢吗？', right: '你去哪儿呢？ / 你呢？', explanation: 'Never stack 吗 after 呢; 呢 already carries the questioning tone.' },
    ],
    exercises: [
      {
        id: 'hsk1-ne-ex1',
        promptEnglish: 'I am from China; what about you?',
        correctOrder: ['我', '来自中国，', '你', '呢？'],
        chunkPinyin: { 我: 'wǒ', '来自中国，': 'láizì Zhōngguó,', 你: 'nǐ', '呢？': 'ne?' },
        explanation: 'Bounce the same question back concisely with 你呢？.',
      },
    ],
  },
  {
    id: 'hsk1-he-and-dou',
    hskLevel: 1,
    category: 'Word Order & Core',
    title: 'Connecting Nouns with 和 & Inclusive 都 (dōu)',
    patternChinese: 'A 和 B + 都 + Verb / Adj',
    patternPinyin: 'A hé B + dōu + Verb / Adj',
    summary: 'Use 和 ONLY to join nouns (never full sentences), and place 都 right BEFORE the verb.',
    explanation:
      '和 (hé) connects two nouns or noun phrases ("apples and bananas"), NOT two full clauses. 都 (dōu, "all / both") is an adverb, so it MUST sit after the plural subject and directly before the verb or adjective.',
    formulaParts: ['Noun A', '和', 'Noun B', '都', 'Verb / Adj'],
    examples: [
      { chinese: '我和朋友都喜欢看书。', pinyin: 'Wǒ hé péngyou dōu xǐhuan kànshū.', english: 'Both my friend and I like reading.', highlight: '和...都' },
      { chinese: '苹果和香蕉都很新鲜。', pinyin: 'Píngguǒ hé xiāngjiāo dōu hěn xīnxiān.', english: 'Both the apples and bananas are fresh.', highlight: '和...都' },
      { chinese: '我们都是汉语学习者。', pinyin: 'Wǒmen dōu shì Hànyǔ xuéxízhě.', english: 'We are all Chinese learners.', highlight: '都是' },
    ],
    commonMistakes: [
      { wrong: '我喝茶和我看书。', right: '我喝茶，也看书。', explanation: '和 joins nouns, not full clauses; use 也 or 一边...一边... to join actions.' },
      { wrong: '都我们喜欢北京。', right: '我们都喜欢北京。', explanation: '都 must follow the subject (我们都), never precede it.' },
    ],
    exercises: [
      {
        id: 'hsk1-hedou-ex1',
        promptEnglish: 'Both Mom and Dad like drinking tea.',
        correctOrder: ['爸爸', '和', '妈妈', '都', '喜欢喝茶', '。'],
        alternateOrders: [['妈妈', '和', '爸爸', '都', '喜欢喝茶', '。']],
        chunkPinyin: { 爸爸: 'bàba', 和: 'hé', 妈妈: 'māma', 都: 'dōu', 喜欢喝茶: 'xǐhuan hē chá', '。': '' },
        explanation: 'Join the two nouns with 和, then place 都 right before 喜欢喝茶.',
      },
    ],
  },

  // ============================================================
  // HSK 2 EXTENDED (13 patterns -> 16 total for HSK 2)
  // ============================================================
  {
    id: 'hsk2-le-change',
    hskLevel: 2,
    category: 'Aspect & Time',
    title: 'Change of State with Sentence-Final 了',
    patternChinese: 'Subject + New Situation + 了',
    patternPinyin: 'Subject + New State + le',
    summary: 'Signal that a situation has changed ("it’s raining now", "not cold anymore").',
    explanation:
      'When 了 sits at the very end of a sentence, it signals a NEW state or realization ("now / anymore / has become"). For example, 下雨了 means "it wasn’t raining before, and now it is!"',
    formulaParts: ['Subject', 'New State / Adjective', '了'],
    examples: [
      { chinese: '秋天到了，天气凉快了。', pinyin: 'Qiūtiān dào le, tiānqì liángkuai le.', english: 'Autumn has arrived and the weather has turned cool.', highlight: '了' },
      { chinese: '我现在会写五百个汉字了。', pinyin: 'Wǒ xiànzài huì xiě wǔbǎi ge Hànzì le.', english: 'I can now write 500 Chinese characters.', highlight: '了' },
      { chinese: '我不喝咖啡了，改喝绿茶。', pinyin: 'Wǒ bù hē kāfēi le, gǎi hē lǜchá.', english: 'I don’t drink coffee anymore; I switched to green tea.', highlight: '不...了' },
    ],
    commonMistakes: [
      { wrong: '以前我喜欢跑步了。', right: '以前我喜欢跑步，现在不喜欢了。', explanation: 'Sentence-final 了 marks a CURRENT change of state; do not attach it to a static past habit.' },
    ],
    exercises: [
      {
        id: 'hsk2-lechange-ex1',
        promptEnglish: 'It is raining outside now.',
        correctOrder: ['外面', '下雨', '了', '。'],
        chunkPinyin: { 外面: 'wàimiàn', 下雨: 'xiàyǔ', 了: 'le', '。': '' },
        explanation: 'Sentence-final 了 shows that rain has newly started.',
      },
    ],
  },
  {
    id: 'hsk2-guo-experience',
    hskLevel: 2,
    category: 'Aspect & Time',
    title: 'Past Life Experience with 过 (guò)',
    patternChinese: 'Subject + Verb + 过 + Object',
    patternPinyin: 'Subject + Verb + guò + Object',
    summary: 'Say whether you have EVER experienced something at least once in your life.',
    explanation:
      'Place 过 directly after a verb to express life experience ("have ever been to / eaten / seen"). Unlike 没 + Verb (which drops 了), negating experience KEEPS 过: 没(有) + Verb + 过.',
    formulaParts: ['Subject', 'Verb + 过', 'Object'],
    secondaryFormula: { label: 'Negative (Keep 过!)', parts: ['Subject', '没(有)', 'Verb + 过', 'Object'] },
    examples: [
      { chinese: '我去过三次上海。', pinyin: 'Wǒ qù guo sān cì Shànghǎi.', english: 'I have been to Shanghai three times.', highlight: '去过' },
      { chinese: '你吃过北京烤鸭吗？', pinyin: 'Nǐ chī guo Běijīng kǎoyā ma?', english: 'Have you ever eaten Peking duck?', highlight: '吃过' },
      { chinese: '我从来没学过书法。', pinyin: 'Wǒ cónglái méi xué guo shūfǎ.', english: 'I have never studied calligraphy.', highlight: '没学过' },
    ],
    commonMistakes: [
      { wrong: '我没去北京过。', right: '我没去过北京。', explanation: '过 attaches immediately after the verb (去过), never after the object, and stays intact after 没.' },
    ],
    exercises: [
      {
        id: 'hsk2-guo-ex1',
        promptEnglish: 'Have you ever watched this Chinese movie?',
        correctOrder: ['你', '看过', '这部', '中文电影', '吗？'],
        chunkPinyin: { 你: 'nǐ', 看过: 'kàn guo', 这部: 'zhè bù', 中文电影: 'Zhōngwén diànyǐng', '吗？': 'ma?' },
        explanation: 'Attach 过 right onto the verb 看 before the object 这部中文电影.',
      },
    ],
  },
  {
    id: 'hsk2-kuaiyao-le',
    hskLevel: 2,
    category: 'Aspect & Time',
    title: 'Imminent Future with 快要...了',
    patternChinese: '(快)要 + Verb / Event + 了',
    patternPinyin: '(kuài)yào + Event + le',
    summary: 'Express something about to happen very soon ("about to rain", "almost time").',
    explanation:
      'Frame an imminent event between 快要 (or 快 / 就要) and 了. Important rule: if you include a SPECIFIC time word (like 下星期, 五点), use 就要...了 instead of 快要...了.',
    formulaParts: ['Subject', '快要 / 快', 'Verb / Event', '了'],
    secondaryFormula: { label: 'With Specific Time', parts: ['Specific Time', '就要', 'Verb / Event', '了'] },
    examples: [
      { chinese: '天黑了，快要下雨了。', pinyin: 'Tiān hēi le, kuàiyào xiàyǔ le.', english: 'The sky is dark; it’s about to rain.', highlight: '快要...了' },
      { chinese: '火车快开了，我们快走吧。', pinyin: 'Huǒchē kuài kāi le, wǒmen kuài zǒu ba.', english: 'The train is about to depart—let’s hurry.', highlight: '快...了' },
      { chinese: '下个月我就要毕业了。', pinyin: 'Xià ge yuè wǒ jiùyào bìyè le.', english: 'Next month I am about to graduate.', highlight: '就要...了' },
    ],
    commonMistakes: [
      { wrong: '明天快要考试了。', right: '明天就要考试了。', explanation: 'When naming an explicit time like 明天, pair it with 就要...了 rather than 快要...了.' },
    ],
    exercises: [
      {
        id: 'hsk2-kuaiyao-ex1',
        promptEnglish: 'Spring is about to arrive.',
        correctOrder: ['春天', '快要', '到了', '。'],
        chunkPinyin: { 春天: 'chūntiān', 快要: 'kuàiyào', 到了: 'dào le', '。': '' },
        explanation: 'Combine 快要 with 到了 to express an imminent seasonal change.',
      },
    ],
  },
  {
    id: 'hsk2-shi-de',
    hskLevel: 2,
    category: 'Emphasis & Modality',
    title: 'Past Detail Emphasis with 是...的',
    patternChinese: 'Subject + 是 + Time / Place / Manner + Verb + 的',
    patternPinyin: 'Subject + shì + Detail + Verb + de',
    summary: 'Highlight WHEN, WHERE, or HOW a completed past event happened.',
    explanation:
      'When both speakers already know a past action occurred, wrap the specific detail you want to highlight (time, place, transport, person) between 是 and 的. For example, "I came BY TRAIN" = 我是坐火车来的.',
    formulaParts: ['Subject', '是', 'Time / Place / Manner', 'Verb', '的'],
    examples: [
      { chinese: '我是去年开始学汉语的。', pinyin: 'Wǒ shì qùnián kāishǐ xué Hànyǔ de.', english: 'It was last year that I started learning Chinese.', highlight: '是...的' },
      { chinese: '他们是坐高铁去杭州的。', pinyin: 'Tāmen shì zuò gāotiě qù Hángzhōu de.', english: 'They went to Hangzhou by high-speed train.', highlight: '是...的' },
      { chinese: '这本书是在网上买的。', pinyin: 'Zhè běn shū shì zài wǎngshàng mǎi de.', english: 'This book was bought online.', highlight: '是...的' },
    ],
    commonMistakes: [
      { wrong: '我是坐飞机去上海了。', right: '我是坐飞机去上海的。', explanation: 'Do not replace 的 with 了 inside a 是...的 focus structure.' },
    ],
    exercises: [
      {
        id: 'hsk2-shide-ex1',
        promptEnglish: 'She came to Beijing by plane.',
        correctOrder: ['她', '是', '坐飞机', '来北京', '的', '。'],
        chunkPinyin: { 她: 'tā', 是: 'shì', 坐飞机: 'zuò fēijī', 来北京: 'lái Běijīng', 的: 'de', '。': '' },
        explanation: 'Place the highlighted means of transport (坐飞机) right after 是 and close with 的.',
      },
    ],
  },
  {
    id: 'hsk2-de-complement',
    hskLevel: 2,
    category: 'Complements',
    title: 'Degree Complements with 得 (de)',
    patternChinese: 'Verb + 得 + 很 + Adjective',
    patternPinyin: 'Verb + de + hěn + Adj',
    summary: 'Describe HOW WELL, fast, or clearly someone performs an action ("speaks fluently").',
    explanation:
      'Put 得 (de) directly after a verb to evaluate how an action is done. Crucial rule: if the verb has an object (like 说汉语), either repeat the verb (说汉语说得很好) or move the object to the front (汉语说得很好)—never insert the object between the verb and 得!',
    formulaParts: ['Subject', '(Object) + Verb', '得', 'Degree / Adjective'],
    examples: [
      { chinese: '她汉语说得非常流利。', pinyin: 'Tā Hànyǔ shuō de fēicháng liúlì.', english: 'She speaks Chinese very fluently.', highlight: '说得非常流利' },
      { chinese: '你汉字写得很漂亮！', pinyin: 'Nǐ Hànzì xiě de hěn piàoliang!', english: 'You write Chinese characters beautifully!', highlight: '写得很漂亮' },
      { chinese: '我今天起得比平时早。', pinyin: 'Wǒ jīntiān qǐ de bǐ píngshí zǎo.', english: 'I got up earlier than usual today.', highlight: '起得' },
    ],
    commonMistakes: [
      { wrong: '他说汉语得很好。', right: '他说汉语说得很好。 / 他汉语说得很好。', explanation: '得 must touch the verb directly—never separate the verb and 得 with an object.' },
    ],
    exercises: [
      {
        id: 'hsk2-de-ex1',
        promptEnglish: 'He runs very fast.',
        correctOrder: ['他', '跑得', '很', '快', '。'],
        chunkPinyin: { 他: 'tā', 跑得: 'pǎo de', 很: 'hěn', 快: 'kuài', '。': '' },
        explanation: 'Attach 得 immediately to the verb 跑 before 很快.',
      },
    ],
  },
  {
    id: 'hsk2-yinwei-suoyi',
    hskLevel: 2,
    category: 'Conjunctions & Logic',
    title: 'Cause and Effect with 因为...所以...',
    patternChinese: '因为 + Reason，所以 + Result',
    patternPinyin: 'yīnwèi + Reason, suǒyǐ + Result',
    summary: 'Pair 因为 (because) and 所以 (therefore) together cleanly in the same sentence.',
    explanation:
      'Unlike English (where "Because..., so..." is considered redundant), Mandarin loves pairing 因为 in the first clause with 所以 in the second. Either one can also stand alone, but pairing both makes the logic crisp and clear.',
    formulaParts: ['因为 + Cause', '所以 + Result'],
    examples: [
      { chinese: '因为今天下雨，所以我们改在室内上课。', pinyin: 'Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒmen gǎi zài shìnèi shàngkè.', english: 'Because it is raining today, we moved class indoors.', highlight: '因为...所以...' },
      { chinese: '因为他每天练习，所以进步很快。', pinyin: 'Yīnwèi tā měitiān liànxí, suǒyǐ jìnbù hěn kuài.', english: 'Because he practices daily, he improves quickly.', highlight: '因为...所以...' },
    ],
    commonMistakes: [
      { wrong: '我没去，因为下雨所以。', right: '因为下雨，所以我没去。', explanation: 'Keep the cause-first order (因为...所以...) rather than tacking 所以 onto the end.' },
    ],
    exercises: [
      {
        id: 'hsk2-yinwei-ex1',
        promptEnglish: 'Because I am very busy today, I cannot go to the park.',
        correctOrder: ['因为', '我今天很忙，', '所以', '不能去公园', '。'],
        chunkPinyin: { 因为: 'yīnwèi', '我今天很忙，': 'wǒ jīntiān hěn máng,', 所以: 'suǒyǐ', 不能去公园: 'bù néng qù gōngyuán', '。': '' },
        explanation: 'Introduce the reason with 因为 and the consequence with 所以.',
      },
    ],
  },
  {
    id: 'hsk2-suiran-danshi',
    hskLevel: 2,
    category: 'Conjunctions & Logic',
    title: 'Concession with 虽然...但是...',
    patternChinese: '虽然 + Fact A，但是 + Contrast B',
    patternPinyin: 'suīrán + A, dànshì + B',
    summary: 'Pair 虽然 (although) with 但是 (but) to contrast two true facts.',
    explanation:
      'Just like 因为...所以..., Mandarin normally uses BOTH 虽然 and 但是 (or 可是) in the same sentence. The subject can appear either before or right after 虽然.',
    formulaParts: ['虽然 + Fact A', '但是 / 可是 + Contrast B'],
    examples: [
      { chinese: '虽然汉字有点难，但是非常有趣。', pinyin: 'Suīrán Hànzì yǒudiǎn nán, dànshì fēicháng yǒuqù.', english: 'Although Chinese characters are a bit hard, they are very interesting.', highlight: '虽然...但是...' },
      { chinese: '他虽然年纪不大，可是经验很丰富。', pinyin: 'Tā suīrán niánjì bú dà, kěshì jīngyàn hěn fēngfù.', english: 'Although he is young, his experience is rich.', highlight: '虽然...可是...' },
    ],
    commonMistakes: [
      { wrong: '虽然很累，还是我继续学习。', right: '虽然很累，但是我还是继续学习。', explanation: 'Adverb 还是 goes after the subject 我, while conjunction 但是 goes before the subject.' },
    ],
    exercises: [
      {
        id: 'hsk2-suiran-ex1',
        promptEnglish: 'Although this shop is small, the coffee is very good.',
        correctOrder: ['虽然', '这家店很小，', '但是', '咖啡很好喝', '。'],
        chunkPinyin: { 虽然: 'suīrán', '这家店很小，': 'zhè jiā diàn hěn xiǎo,', 但是: 'dànshì', 咖啡很好喝: 'kāfēi hěn hǎohē', '。': '' },
        explanation: 'Pair 虽然 with 但是 to bridge the two contrasting observations.',
      },
    ],
  },
  {
    id: 'hsk2-gen-yiyang',
    hskLevel: 2,
    category: 'Comparisons & Prepositions',
    title: 'Similarity & Equality with 跟...一样',
    patternChinese: 'A 跟 / 和 B 一样 (+ Adjective)',
    patternPinyin: 'A gēn B yíyàng (+ Adj)',
    summary: 'Say two things are the same ("A is just as [adj] as B") or different (不一样).',
    explanation:
      'Use A 跟 B 一样 to state that A and B are identical, or add an adjective at the end (一样高, "just as tall"). Negate by changing 一样 to 不一样.',
    formulaParts: ['A', '跟 / 和', 'B', '一样 / 不一样', '(Adjective)'],
    examples: [
      { chinese: '今天跟昨天一样暖和。', pinyin: 'Jīntiān gēn zuótiān yíyàng nuǎnhuo.', english: 'Today is just as warm as yesterday.', highlight: '跟...一样' },
      { chinese: '我的看法跟你不一样。', pinyin: 'Wǒ de kànfǎ gēn nǐ bù yíyàng.', english: 'My view is different from yours.', highlight: '跟...不一样' },
    ],
    commonMistakes: [
      { wrong: '她跟姐姐很一样高。', right: '她跟姐姐一样高。', explanation: 'Do not place 很 before 一样—一样 already expresses exact equality.' },
    ],
    exercises: [
      {
        id: 'hsk2-yiyang-ex1',
        promptEnglish: 'This cup is the same as that cup.',
        correctOrder: ['这个杯子', '跟', '那个杯子', '一样', '。'],
        chunkPinyin: { 这个杯子: 'zhège bēizi', 跟: 'gēn', 那个杯子: 'nàge bēizi', 一样: 'yíyàng', '。': '' },
        explanation: 'Follow A (这个杯子) + 跟 + B (那个杯子) + 一样.',
      },
    ],
  },
  {
    id: 'hsk2-cong-dao-li',
    hskLevel: 2,
    category: 'Comparisons & Prepositions',
    title: 'Distance & Spans with 从...到... and 离',
    patternChinese: '从 A 到 B  |  A 离 B + 很近 / 很远',
    patternPinyin: 'cóng A dào B | A lí B + Distance',
    summary: 'Measure time/space ranges with 从...到... and express distance between two places with 离.',
    explanation:
      '从 A 到 B works for both time ("from Monday to Friday") and space ("from home to school"). To state how far A is from B, use A 离 B + distance/adjective (e.g., 我家离地铁站很近).',
    formulaParts: ['从 + Start', '到 + End', 'Verb / Duration'],
    secondaryFormula: { label: 'Distance', parts: ['Place A', '离', 'Place B', '很近 / 很远 / Distance'] },
    examples: [
      { chinese: '我家离学校很近，走路只要十分钟。', pinyin: 'Wǒ jiā lí xuéxiào hěn jìn, zǒulù zhǐ yào shí fēnzhōng.', english: 'My home is very close to school—only a 10-minute walk.', highlight: '离...很近' },
      { chinese: '从周一到周五，我每天学习一小时。', pinyin: 'Cóng Zhōuyī dào Zhōuwǔ, wǒ měitiān xuéxí yì xiǎoshí.', english: 'From Monday to Friday, I study one hour every day.', highlight: '从...到...' },
    ],
    commonMistakes: [
      { wrong: '我家从地铁站很近。', right: '我家离地铁站很近。', explanation: 'Use 离 (not 从) when stating static distance like 很近 (close) or 很远 (far).' },
    ],
    exercises: [
      {
        id: 'hsk2-li-ex1',
        promptEnglish: 'The library is very close to the dorm.',
        correctOrder: ['图书馆', '离', '宿舍', '很近', '。'],
        chunkPinyin: { 图书馆: 'túshūguǎn', 离: 'lí', 宿舍: 'sùshè', 很近: 'hěn jìn', '。': '' },
        explanation: 'Connect Place A and Place B with 离 before the distance description 很近.',
      },
    ],
  },
  {
    id: 'hsk2-xian-zai-ranhou',
    hskLevel: 2,
    category: 'Conjunctions & Logic',
    title: 'Sequencing Steps with 先...再...然后...',
    patternChinese: '先 + Step 1，再 / 然后 + Step 2',
    patternPinyin: 'xiān + Step 1, zài / ránhòu + Step 2',
    summary: 'Walk through ordered steps ("First do A, then B, and finally C").',
    explanation:
      'Use 先 (first) before the first verb, then 再 (then, for future/planned sequences) or 然后 (and then, works for past or future) before the next action. Finish with 最后 (finally) for multi-step plans.',
    formulaParts: ['Subject', '先 + Action 1', '再 / 然后 + Action 2', '(最后 + Action 3)'],
    examples: [
      { chinese: '我们先吃午饭，再去看展览。', pinyin: 'Wǒmen xiān chī wǔfàn, zài qù kàn zhǎnlǎn.', english: 'Let’s eat lunch first, then go see the exhibition.', highlight: '先...再...' },
      { chinese: '他先洗了手，然后开始做菜。', pinyin: 'Tā xiān xǐ le shǒu, ránhòu kāishǐ zuòcài.', english: 'He washed his hands first, and then started cooking.', highlight: '先...然后...' },
    ],
    commonMistakes: [
      { wrong: '我昨天先看书，再睡觉了。', right: '我昨天先看书，然后睡觉了。', explanation: '再 is used for future/planned sequences; use 然后 when narrating completed past steps.' },
    ],
    exercises: [
      {
        id: 'hsk2-xianzai-ex1',
        promptEnglish: 'First review the vocabulary, then read the story.',
        correctOrder: ['先', '复习生词，', '再', '读故事', '。'],
        chunkPinyin: { 先: 'xiān', '复习生词，': 'fùxí shēngcí,', 再: 'zài', 读故事: 'dú gùshi', '。': '' },
        explanation: 'Order planned future steps cleanly with 先...再....',
      },
    ],
  },
  {
    id: 'hsk2-jiu-vs-cai',
    hskLevel: 2,
    category: 'Aspect & Time',
    title: 'Timing Nuance: 就 (early) vs 才 (late)',
    patternChinese: 'Time + 就 + Verb + 了  |  Time + 才 + Verb',
    patternPinyin: 'Time + jiù + V + le | Time + cái + V',
    summary: 'Use 就 when something happened earlier/faster than expected, and 才 when it took longer or came late.',
    explanation:
      'Both 就 (jiù) and 才 (cái) sit right before the verb. 就 signals "already / as early as / only took..." (often with final 了). 才 signals "not until / as late as / finally" and NEVER takes sentence-final 了.',
    formulaParts: ['Subject', 'Time / Quantity', '就 (early/fast)', 'Verb + 了'],
    secondaryFormula: { label: 'Late / Slow (No final 了)', parts: ['Subject', 'Time / Quantity', '才', 'Verb'] },
    examples: [
      { chinese: '他早上六点就起床了。', pinyin: 'Tā zǎoshang liù diǎn jiù qǐchuáng le.', english: 'He got up as early as 6 a.m.', highlight: '就...了' },
      { chinese: '我等了半个小时，公交车才来。', pinyin: 'Wǒ děng le bàn ge xiǎoshí, gōngjiāochē cái lái.', english: 'I waited half an hour before the bus finally came.', highlight: '才' },
    ],
    commonMistakes: [
      { wrong: '他晚上十一点才回家了。', right: '他晚上十一点才回家。', explanation: 'Never attach 了 at the end of a 才 ("not until") clause.' },
    ],
    exercises: [
      {
        id: 'hsk2-jiucai-ex1',
        promptEnglish: 'She finished her homework in only twenty minutes.',
        correctOrder: ['她', '二十分钟', '就', '写完作业了', '。'],
        chunkPinyin: { 她: 'tā', 二十分钟: 'èrshí fēnzhōng', 就: 'jiù', 写完作业了: 'xiěwán zuòyè le', '。': '' },
        explanation: 'Use 就 before the verb to emphasize how quickly the homework was completed.',
      },
    ],
  },
  {
    id: 'hsk2-bie-ba',
    hskLevel: 2,
    category: 'Emphasis & Modality',
    title: 'Prohibitions (别 / 不要) & Suggestions (吧)',
    patternChinese: '别 / 不要 + Verb (+ 了)  |  Statement + 吧',
    patternPinyin: 'bié / búyào + Verb | Statement + ba',
    summary: 'Say "Don’t do that" with 别 / 不要 and soften commands into friendly suggestions with 吧.',
    explanation:
      'Put 别 (bié, conversational) or 不要 (búyào, slightly firmer) before a verb to tell someone not to do something. Adding 了 at the end means "stop doing what you are currently doing". Attach 吧 (ba) to turn a command into a warm "let’s / why don’t you".',
    formulaParts: ['别 / 不要', 'Verb + Object', '(了)'],
    secondaryFormula: { label: 'Gentle Suggestion', parts: ['(我们)', 'Verb + Object', '吧！'] },
    examples: [
      { chinese: '别忘了带雨伞！', pinyin: 'Bié wàng le dài yǔsǎn!', english: 'Don’t forget to bring an umbrella!', highlight: '别' },
      { chinese: '太晚了，别看手机了，早点睡吧。', pinyin: 'Tài wǎn le, bié kàn shǒujī le, zǎodiǎn shuì ba.', english: 'It’s late—stop looking at your phone and get some sleep.', highlight: '别...了...吧' },
    ],
    commonMistakes: [
      { wrong: '不说话在这里。', right: '别在这里说话。', explanation: 'Use 别 / 不要 (not bare 不) for negative imperatives, and keep 在这里 before the verb.' },
    ],
    exercises: [
      {
        id: 'hsk2-bieba-ex1',
        promptEnglish: 'Let’s rest for a moment.',
        correctOrder: ['我们', '休息一会儿', '吧', '。'],
        chunkPinyin: { 我们: 'wǒmen', 休息一会儿: 'xiūxi yíhuìr', 吧: 'ba', '。': '' },
        explanation: 'Close the suggestion with the softening particle 吧.',
      },
    ],
  },
  {
    id: 'hsk2-yixia-redup',
    hskLevel: 2,
    category: 'Emphasis & Modality',
    title: 'Softening Actions with Verb + 一下 / V一V',
    patternChinese: 'Verb + 一下  |  V(一)V',
    patternPinyin: 'Verb + yíxià | V(yi)V',
    summary: 'Make requests sound brief, casual, and polite ("take a quick look", "give it a try").',
    explanation:
      'Adding 一下 (yíxià) after a verb or reduplicating a verb (看看 / 看一看, 听听 / 听一听) signals a quick, light, or polite attempt—the closest equivalent to "have a quick look" or "try for a second" in English.',
    formulaParts: ['Subject', 'Verb', '一下', '(Object)'],
    secondaryFormula: { label: 'Verb Reduplication', parts: ['请', 'V + (一) + V', '(Object)'] },
    examples: [
      { chinese: '请等一下，我马上过来。', pinyin: 'Qǐng děng yíxià, wǒ mǎshàng guòlái.', english: 'Please wait a moment; I’ll be right over.', highlight: '等一下' },
      { chinese: '你可以介绍一下自己吗？', pinyin: 'Nǐ kěyǐ jièshào yíxià zìjǐ ma?', english: 'Could you briefly introduce yourself?', highlight: '介绍一下' },
      { chinese: '我想听听这首中文歌。', pinyin: 'Wǒ xiǎng tīngting zhè shǒu Zhōngwén gē.', english: 'I’d like to listen to this Chinese song for a bit.', highlight: '听听' },
    ],
    commonMistakes: [
      { wrong: '请看看一下这本书。', right: '请看一下这本书。 / 请看看这本书。', explanation: 'Do not double-up reduplication (看看) and 一下—choose one softener.' },
    ],
    exercises: [
      {
        id: 'hsk2-yixia-ex1',
        promptEnglish: 'Please take a quick look at this sentence.',
        correctOrder: ['请', '看一下', '这个句子', '。'],
        chunkPinyin: { 请: 'qǐng', 看一下: 'kàn yíxià', 这个句子: 'zhège jùzi', '。': '' },
        explanation: 'Pair 看 with 一下 directly before the object 这个句子.',
      },
    ],
  },

  // ============================================================
  // HSK 3 EXTENDED (13 patterns -> 16 total for HSK 3)
  // ============================================================
  {
    id: 'hsk3-result-complements',
    hskLevel: 3,
    category: 'Complements',
    title: 'Resultative Complements (完 / 懂 / 见 / 到 / 错 / 好)',
    patternChinese: 'Verb + Result Complement (+ 了)',
    patternPinyin: 'Verb + wán / dǒng / jiàn / dào / cuò / hǎo',
    summary: 'Attach a second character directly to a verb to show the exact result of the action.',
    explanation:
      'Chinese distinguishes between trying an action (看 look, 听 listen, 找 search) and succeeding (看见 see, 听懂 understand by listening, 找到 find). Attach result complements like 完 (finish), 懂 (understand), 好 (ready/well), or 错 (wrongly) directly after the verb.',
    formulaParts: ['Subject', 'Action Verb + Result', '(了)', 'Object'],
    examples: [
      { chinese: '我听懂了老师的话。', pinyin: 'Wǒ tīngdǒng le lǎoshī de huà.', english: 'I understood what the teacher said.', highlight: '听懂了' },
      { chinese: '她终于找到了丢失的钥匙。', pinyin: 'Tā zhōngyú zhǎodào le diūshī de yàoshi.', english: 'She finally found the lost keys.', highlight: '找到了' },
      { chinese: '不好意思，我写错了一个字。', pinyin: 'Bù hǎoyìsi, wǒ xiěcuò le yígè zì.', english: 'Sorry, I wrote one character wrong.', highlight: '写错了' },
    ],
    commonMistakes: [
      { wrong: '我看了那本书完。', right: '我看完了那本书。', explanation: 'The result complement 完 must glue directly onto the verb 看 (看完), never sit after the object.' },
    ],
    exercises: [
      {
        id: 'hsk3-rescomp-ex1',
        promptEnglish: 'I finished reading this Chinese article.',
        correctOrder: ['我', '读完了', '这篇', '中文文章', '。'],
        chunkPinyin: { 我: 'wǒ', 读完了: 'dúwán le', 这篇: 'zhè piān', 中文文章: 'Zhōngwén wénzhāng', '。': '' },
        explanation: 'Glue result complement 完 directly onto 读 before the object.',
      },
    ],
  },
  {
    id: 'hsk3-potential-complements',
    hskLevel: 3,
    category: 'Complements',
    title: 'Potential Complements (V得C / V不C)',
    patternChinese: 'Verb + 得 / 不 + Result Complement',
    patternPinyin: 'Verb + de / bù + Complement',
    summary: 'Express whether a result CAN or CANNOT be achieved ("can understand", "cannot see clearly").',
    explanation:
      'Insert 得 (can) or 不 (cannot) between a verb and its result/directional complement: 看得懂 (can understand by reading) vs 看不懂 (cannot understand), 听得清楚 vs 听不清楚, 吃得完 vs 吃不完.',
    formulaParts: ['Subject', 'Verb + 得 (can) / 不 (cannot) + Complement', '(Object)'],
    examples: [
      { chinese: '这篇文章我看得懂。', pinyin: 'Zhè piān wénzhāng wǒ kàn de dǒng.', english: 'I can understand this article.', highlight: '看得懂' },
      { chinese: '声音太小了，我听不见。', pinyin: 'Shēngyīn tài xiǎo le, wǒ tīng bu jiàn.', english: 'The volume is too low; I cannot hear it.', highlight: '听不见' },
      { chinese: '这么多菜，我们两个人吃不完。', pinyin: 'Zhème duō cài, wǒmen liǎng ge rén chī bu wán.', english: 'With so much food, the two of us can’t finish it.', highlight: '吃不完' },
    ],
    commonMistakes: [
      { wrong: '我不能看懂这封信。', right: '我看不懂这封信。', explanation: 'Native Mandarin strongly prefers the concise potential form 看不懂 over 不能看懂.' },
    ],
    exercises: [
      {
        id: 'hsk3-potcomp-ex1',
        promptEnglish: 'Without glasses, he cannot see the blackboard clearly.',
        correctOrder: ['不戴眼镜，', '他', '看不清楚', '黑板', '。'],
        chunkPinyin: { '不戴眼镜，': 'bú dài yǎnjìng,', 他: 'tā', 看不清楚: 'kàn bu qīngchu', 黑板: 'hēibǎn', '。': '' },
        explanation: 'Insert 不 between 看 and 清楚 to express inability to see clearly.',
      },
    ],
  },
  {
    id: 'hsk3-directional-complements',
    hskLevel: 3,
    category: 'Complements',
    title: 'Directional Complements (来 / 去 / 进来 / 出去)',
    patternChinese: 'Verb + Direction + 来 (toward speaker) / 去 (away)',
    patternPinyin: 'Verb + shàng / xià / jìn / chū + lái / qù',
    summary: 'Show motion direction and perspective relative to the speaker.',
    explanation:
      'Attach 来 (toward the speaker) or 去 (away from the speaker) to motion verbs or compound directions (上来, 下去, 进来, 出去, 回来, 过去). If there is a place noun (like 教室), insert it right before 来/去: 走进教室来.',
    formulaParts: ['Subject', 'Verb + (上/下/进/出/回)', '(Place)', '来 / 去'],
    examples: [
      { chinese: '外面很冷，请快进来吧！', pinyin: 'Wàimiàn hěn lěng, qǐng kuài jìnlái ba!', english: 'It’s cold outside—please come inside!', highlight: '进来' },
      { chinese: '他拿出一本词典来。', pinyin: 'Tā ná chū yì běn cídiǎn lái.', english: 'He took out a dictionary.', highlight: '拿出...来' },
      { chinese: '老师走进教室去了。', pinyin: 'Lǎoshī zǒu jìn jiàoshì qù le.', english: 'The teacher walked into the classroom (away from us).', highlight: '走进...去' },
    ],
    commonMistakes: [
      { wrong: '他走进去教室了。', right: '他走进教室去了。', explanation: 'Place objects (教室) must sit BEFORE 来 or 去, never after them.' },
    ],
    exercises: [
      {
        id: 'hsk3-dir-ex1',
        promptEnglish: 'Please come upstairs.',
        correctOrder: ['请', '你', '走上来', '吧', '。'],
        chunkPinyin: { 请: 'qǐng', 你: 'nǐ', 走上来: 'zǒu shànglái', 吧: 'ba', '。': '' },
        explanation: 'Combine 走 with 上来 to show upward motion toward the speaker.',
      },
    ],
  },
  {
    id: 'hsk3-zhe-state',
    hskLevel: 3,
    category: 'Aspect & Time',
    title: 'Continuous State & Posture with 着 (zhe)',
    patternChinese: 'Verb + 着  |  V1 + 着 + V2',
    patternPinyin: 'Verb + zhe | V1 + zhe + V2',
    summary: 'Describe a lasting state ("the door is open", "wearing a coat") or accompanying posture ("smiling while speaking").',
    explanation:
      'While 正在 shows an active motion in progress, 着 (zhe) focuses on the continuing RESULTING state: 门开着 (the door is open), 穿着外套 (wearing a coat). In V1着V2, the first verb describes the posture or manner of the main action (笑着说, "said with a smile").',
    formulaParts: ['Subject / Place', 'Verb + 着', '(Object)'],
    secondaryFormula: { label: 'Accompanying Manner', parts: ['Subject', 'V1 + 着', 'V2'] },
    examples: [
      { chinese: '窗户开着，屋里很凉快。', pinyin: 'Chuānghu kāi zhe, wūlǐ hěn liángkuai.', english: 'The window is open, so the room is cool.', highlight: '开着' },
      { chinese: '墙上挂着一幅书法作品。', pinyin: 'Qiáng shàng guà zhe yì fú shūfǎ zuòpǐn.', english: 'A piece of calligraphy is hanging on the wall.', highlight: '挂着' },
      { chinese: '她笑着对我说谢谢。', pinyin: 'Tā xiào zhe duì wǒ shuō xièxie.', english: 'She smiled and said thank you to me.', highlight: '笑着' },
    ],
    commonMistakes: [
      { wrong: '墙上正在挂一幅画。', right: '墙上挂着一幅画。', explanation: 'Use 挂着 for the static state of a picture hanging on the wall; 正在挂 means someone is actively hammering it up right now.' },
    ],
    exercises: [
      {
        id: 'hsk3-zhe-ex1',
        promptEnglish: 'There is a cup of hot tea sitting on the table.',
        correctOrder: ['桌子上', '放着', '一杯', '热茶', '。'],
        chunkPinyin: { 桌子上: 'zhuōzi shàng', 放着: 'fàng zhe', 一杯: 'yì bēi', 热茶: 'rèchá', '。': '' },
        explanation: 'Use Place + Verb着 + Object to describe something resting in place.',
      },
    ],
  },
  {
    id: 'hsk3-ruguo-jiu',
    hskLevel: 3,
    category: 'Conjunctions & Logic',
    title: 'Conditionals with 如果 / 要是...就...',
    patternChinese: '如果 / 要是 + Condition，(Subject) + 就 + Result',
    patternPinyin: 'rúguǒ / yàoshi + Condition, jiù + Result',
    summary: 'Express "If [condition], then [result]" cleanly in everyday and written Chinese.',
    explanation:
      '如果 (rúguǒ) is standard and versatile; 要是 (yàoshi) is warmer and more spoken. Optionally add 的话 at the end of the if-clause. Remember that the adverb 就 always goes AFTER the subject of the second clause.',
    formulaParts: ['如果 / 要是 + Condition (+ 的话)', 'Subject + 就', 'Result'],
    examples: [
      { chinese: '如果明天不下雨，我们就去爬山。', pinyin: 'Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān.', english: 'If it doesn’t rain tomorrow, we will go hiking.', highlight: '如果...就...' },
      { chinese: '要是你有问题，就随时问我。', pinyin: 'Yàoshi nǐ yǒu wèntí, jiù suíshí wèn wǒ.', english: 'If you have any questions, ask me anytime.', highlight: '要是...就...' },
    ],
    commonMistakes: [
      { wrong: '如果时间够，就我们多聊一会儿。', right: '如果时间够，我们就多聊一会儿。', explanation: 'Place subject 我们 before 就 (我们就), never after 就.' },
    ],
    exercises: [
      {
        id: 'hsk3-ruguo-ex1',
        promptEnglish: 'If you have time tomorrow, let’s drink tea together.',
        correctOrder: ['如果', '你明天有空，', '我们', '就', '一起喝茶吧', '。'],
        chunkPinyin: { 如果: 'rúguǒ', '你明天有空，': 'nǐ míngtiān yǒukòng,', 我们: 'wǒmen', 就: 'jiù', 一起喝茶吧: 'yìqǐ hē chá ba', '。': '' },
        explanation: 'State the condition with 如果 and put subject 我们 before 就.',
      },
    ],
  },
  {
    id: 'hsk3-zhiyao-jiu',
    hskLevel: 3,
    category: 'Conjunctions & Logic',
    title: 'Sufficient Condition: 只要...就...',
    patternChinese: '只要 + Condition，(Subject) + 就 + Result',
    patternPinyin: 'zhǐyào + Condition, jiù + Result',
    summary: 'Express "As long as [this condition is met], then [outcome follows]".',
    explanation:
      '只要...就... introduces a SUFFICIENT condition: meeting this one requirement is enough to guarantee the result. Notice it always pairs with 就 (never 才).',
    formulaParts: ['只要 + Sufficient Condition', 'Subject + 就', 'Result'],
    examples: [
      { chinese: '只要每天坚持读一篇故事，语感就会越来越好。', pinyin: 'Zhǐyào měitiān jiānchí dú yì piān gùshi, yǔgǎn jiù huì yuèláiyuè hǎo.', english: 'As long as you read one story daily, your language feel will keep improving.', highlight: '只要...就...' },
      { chinese: '只要你提前报名，就能免费参加讲座。', pinyin: 'Zhǐyào nǐ tíqián bàomíng, jiù néng miǎnfèi cānjiā jiǎngzuò.', english: 'As long as you register in advance, you can attend the talk for free.', highlight: '只要...就...' },
    ],
    commonMistakes: [
      { wrong: '只要努力，才会有进步。', right: '只要努力，就会有进步。', explanation: 'Pair 只要 with 就; save 才 for 只有...才....' },
    ],
    exercises: [
      {
        id: 'hsk3-zhiyao-ex1',
        promptEnglish: 'As long as you practice every day, you can speak well.',
        correctOrder: ['只要', '每天练习，', '你', '就', '能说好', '。'],
        chunkPinyin: { 只要: 'zhǐyào', '每天练习，': 'měitiān liànxí,', 你: 'nǐ', 就: 'jiù', 能说好: 'néng shuōhǎo', '。': '' },
        explanation: 'Link the sufficient condition 只要 with 就 after the subject 你.',
      },
    ],
  },
  {
    id: 'hsk3-zhiyou-cai',
    hskLevel: 3,
    category: 'Conjunctions & Logic',
    title: 'Necessary Condition: 只有...才...',
    patternChinese: '只有 + Necessary Condition，(Subject) + 才 + Result',
    patternPinyin: 'zhǐyǒu + Condition, cái + Result',
    summary: 'Express "Only if / Only by [doing this] can [result happen]".',
    explanation:
      'Whereas 只要...就... means "this is enough", 只有...才... is stricter: it marks the ONLY indispensable condition required for the outcome. It strictly pairs with 才 (never 就).',
    formulaParts: ['只有 + Essential Condition', 'Subject + 才', 'Result'],
    examples: [
      { chinese: '只有多开口说，口语才能真正提高。', pinyin: 'Zhǐyǒu duō kāikǒu shuō, kǒuyǔ cái néng zhēnzhèng tígāo.', english: 'Only by speaking aloud often can spoken Chinese truly improve.', highlight: '只有...才...' },
      { chinese: '只有持有效证件，才能进入阅览室。', pinyin: 'Zhǐyǒu chí yǒuxiào zhèngjiàn, cái néng jìnrù yuèlǎnshì.', english: 'Only with a valid ID can you enter the reading room.', highlight: '只有...才...' },
    ],
    commonMistakes: [
      { wrong: '只有通过考试，就能拿到证书。', right: '只有通过考试，才能拿到证书。', explanation: '只有 must pair with 才, not 就.' },
    ],
    exercises: [
      {
        id: 'hsk3-zhiyou-ex1',
        promptEnglish: 'Only by reading often can you remember these words.',
        correctOrder: ['只有', '经常阅读，', '才', '能记住', '这些词', '。'],
        chunkPinyin: { 只有: 'zhǐyǒu', '经常阅读，': 'jīngcháng yuèdú,', 才: 'cái', 能记住: 'néng jìzhù', 这些词: 'zhèxiē cí', '。': '' },
        explanation: 'Pair 只有 with 才 to emphasize the indispensable condition.',
      },
    ],
  },
  {
    id: 'hsk3-chule-yiwai',
    hskLevel: 3,
    category: 'Comparisons & Prepositions',
    title: 'Inclusion & Exclusion with 除了...以外',
    patternChinese: '除了 A 以外，都 / 还 / 也 B',
    patternPinyin: 'chúle A yǐwài, dōu / hái / yě B',
    summary: 'Mean "except A" when paired with 都, and "in addition to A" when paired with 还 or 也.',
    explanation:
      'Watch the second clause closely! 除了 A 以外，...都... EXCLUDES A ("Everyone EXCEPT Xiao Ming came"). 除了 A 以外，...还/也... INCLUDES A ("Besides English, she ALSO speaks Chinese").',
    formulaParts: ['除了 + Item + (以外)', '都 (except) / 还·也 (besides)', 'Clause'],
    examples: [
      { chinese: '除了小王以外，大家都到了。', pinyin: 'Chúle Xiǎo Wáng yǐwài, dàjiā dōu dào le.', english: 'Everyone arrived except Xiao Wang.', highlight: '除了...以外，都' },
      { chinese: '除了学汉语以外，她还在学书法。', pinyin: 'Chúle xué Hànyǔ yǐwài, tā hái zài xué shūfǎ.', english: 'In addition to studying Chinese, she is also learning calligraphy.', highlight: '除了...以外，还' },
    ],
    commonMistakes: [
      { wrong: '除了英语，我都会说法语 (when meaning "besides").', right: '除了英语以外，我还会说法语。', explanation: 'Use 还 or 也 (not 都) when you want to INCLUDE the first item.' },
    ],
    exercises: [
      {
        id: 'hsk3-chule-ex1',
        promptEnglish: 'Besides coffee, I also like drinking green tea.',
        correctOrder: ['除了', '咖啡以外，', '我', '还', '喜欢喝绿茶', '。'],
        chunkPinyin: { 除了: 'chúle', '咖啡以外，': 'kāfēi yǐwài,', 我: 'wǒ', 还: 'hái', 喜欢喝绿茶: 'xǐhuan hē lǜchá', '。': '' },
        explanation: 'Pair 除了...以外 with 还 to express inclusion ("besides... also...").',
      },
    ],
  },
  {
    id: 'hsk3-yue-yue',
    hskLevel: 3,
    category: 'Conjunctions & Logic',
    title: 'Proportional Change with 越 A 越 B',
    patternChinese: 'Subject + 越 + A + 越 + B',
    patternPinyin: 'Subject + yuè A yuè B',
    summary: 'Express "the more A happens, the more B becomes" ("the more I read, the more I enjoy it").',
    explanation:
      'Use 越 A 越 B when one change directly drives another. Unlike 越来越 (which just tracks time), 越 A 越 B links two specific actions or qualities. Never insert 很 before B.',
    formulaParts: ['Subject', '越 + Action/Adj A', '越 + Adj/Result B'],
    examples: [
      { chinese: '雨越下越大。', pinyin: 'Yǔ yuè xià yuè dà.', english: 'The rain is falling harder and harder.', highlight: '越下越大' },
      { chinese: '这本书我越看越喜欢。', pinyin: 'Zhè běn shū wǒ yuè kàn yuè xǐhuan.', english: 'The more I read this book, the more I like it.', highlight: '越看越喜欢' },
    ],
    commonMistakes: [
      { wrong: '你越练习，中文越很好。', right: '你越练习，中文越好。', explanation: 'Never place 很 after the second 越—use bare adjectives like 越好.' },
    ],
    exercises: [
      {
        id: 'hsk3-yue-ex1',
        promptEnglish: 'The more we chat, the happier we feel.',
        correctOrder: ['我们', '越聊', '越', '开心', '。'],
        chunkPinyin: { 我们: 'wǒmen', 越聊: 'yuè liáo', 越: 'yuè', 开心: 'kāixīn', '。': '' },
        explanation: 'Link action 聊 directly to outcome 开心 with 越...越....',
      },
    ],
  },
  {
    id: 'hsk3-yi-jiu',
    hskLevel: 3,
    category: 'Aspect & Time',
    title: 'Immediate Sequence with 一...就...',
    patternChinese: 'Subject + 一 + Action 1，就 + Action 2',
    patternPinyin: 'Subject + yì + V1, jiù + V2',
    summary: 'Say "As soon as A happens, B happens immediately".',
    explanation:
      'Put 一 before the trigger verb and 就 before the instant reaction. If the two clauses have DIFFERENT subjects, put Subject 1 before 一 and Subject 2 before 就 (他一进门，小狗就跑过来了).',
    formulaParts: ['Subject', '一 + Action 1', '就 + Immediate Action 2'],
    examples: [
      { chinese: '我一到家就开始做晚饭。', pinyin: 'Wǒ yí dàojiā jiù kāishǐ zuò wǎnfàn.', english: 'As soon as I got home, I started cooking dinner.', highlight: '一...就...' },
      { chinese: '她一听这首歌就心情变好。', pinyin: 'Tā yì tīng zhè shǒu gē jiù xīnqíng biàn hǎo.', english: 'As soon as she hears this song, her mood lifts.', highlight: '一...就...' },
    ],
    commonMistakes: [
      { wrong: '一下课就我们去食堂。', right: '一下课，我们就去食堂。', explanation: 'Keep the second subject 我们 before 就 (我们就).' },
    ],
    exercises: [
      {
        id: 'hsk3-yijiu-ex1',
        promptEnglish: 'As soon as class ends, I go to the library.',
        correctOrder: ['我', '一下课', '就', '去图书馆', '。'],
        chunkPinyin: { 我: 'wǒ', 一下课: 'yí xiàkè', 就: 'jiù', 去图书馆: 'qù túshūguǎn', '。': '' },
        explanation: 'Put 一 before 下课 and 就 before 去图书馆 for instant sequence.',
      },
    ],
  },
  {
    id: 'hsk3-you-you',
    hskLevel: 3,
    category: 'Conjunctions & Logic',
    title: 'Coexisting Qualities with 又...又...',
    patternChinese: 'Subject + 又 + Adj 1 + 又 + Adj 2',
    patternPinyin: 'Subject + yòu Adj1 yòu Adj2',
    summary: 'Combine two qualities that exist together at the same time ("both tasty and affordable").',
    explanation:
      'Use 又 A 又 B to pair two compatible adjectives (both positive or both negative—do not mix one good and one bad trait). Never add 很 before either adjective.',
    formulaParts: ['Subject', '又 + Quality 1', '又 + Quality 2'],
    examples: [
      { chinese: '这个西瓜又大又甜。', pinyin: 'Zhège xīguā yòu dà yòu tián.', english: 'This watermelon is both big and sweet.', highlight: '又大又甜' },
      { chinese: '那家咖啡店又安静又舒服。', pinyin: 'Nà jiā kāfēidiàn yòu ānjìng yòu shūfu.', english: 'That coffee shop is both quiet and comfortable.', highlight: '又安静又舒服' },
    ],
    commonMistakes: [
      { wrong: '这件衣服又好看又贵。', right: '这件衣服虽然好看，但是太贵了。', explanation: '又...又... pairs qualities of the SAME tone (two positives or two negatives); use 虽然...但是... for contrasting traits.' },
    ],
    exercises: [
      {
        id: 'hsk3-youyou-ex1',
        promptEnglish: 'This park is both clean and quiet.',
        correctOrder: ['这个公园', '又', '干净', '又', '安静', '。'],
        chunkPinyin: { 这个公园: 'zhège gōngyuán', 又: 'yòu', 干净: 'gānjìng', 安静: 'ānjìng', '。': '' },
        explanation: 'Pair the two positive adjectives directly after each 又 without 很.',
      },
    ],
  },
  {
    id: 'hsk3-huozhe-haishi',
    hskLevel: 3,
    category: 'Questions & Negation',
    title: 'Choices: 还是 (questions) vs 或者 (statements)',
    patternChinese: 'A 还是 B？  |  A 或者 B。',
    patternPinyin: 'A háishi B? | A huòzhě B.',
    summary: 'Use 还是 for "or" inside choice questions, and 或者 for "or" inside declarative statements.',
    explanation:
      'English uses "or" everywhere, but Mandarin separates question-or (还是) from statement-or (或者). Also use 不是 A，就是 B to mean "either A or B (one of the two)".',
    formulaParts: ['Option A', '还是 (question) / 或者 (statement)', 'Option B'],
    secondaryFormula: { label: 'Either...or...', parts: ['不是 + A', '就是 + B'] },
    examples: [
      { chinese: '你想喝茶还是喝咖啡？', pinyin: 'Nǐ xiǎng hē chá háishi hē kāfēi?', english: 'Would you like tea or coffee?', highlight: '还是' },
      { chinese: '周末我通常看书或者去跑步。', pinyin: 'Zhōumò wǒ tōngcháng kànshū huòzhě qù pǎobù.', english: 'On weekends I usually read or go running.', highlight: '或者' },
    ],
    commonMistakes: [
      { wrong: '你去上海或者北京？', right: '你去上海还是北京？', explanation: 'In direct choice questions, always use 还是 (never 或者), and do not add 吗.' },
    ],
    exercises: [
      {
        id: 'hsk3-haishi-ex1',
        promptEnglish: 'Are we taking the subway or taking the bus?',
        correctOrder: ['我们', '坐地铁', '还是', '坐公交车', '？'],
        chunkPinyin: { 我们: 'wǒmen', 坐地铁: 'zuò dìtiě', 还是: 'háishi', 坐公交车: 'zuò gōngjiāochē', '？': '' },
        explanation: 'Use 还是 to connect two alternatives in a question.',
      },
    ],
  },
  {
    id: 'hsk3-dui-gei-wei-xiang',
    hskLevel: 3,
    category: 'Comparisons & Prepositions',
    title: 'Key Prepositions: 对 / 给 / 为 / 向',
    patternChinese: 'Subject + 对 / 给 / 为 / 向 + Target + Verb',
    patternPinyin: 'Subject + duì / gěi / wèi / xiàng + Target + Verb',
    summary: 'Direct feelings, speech, and favors toward people or topics—always BEFORE the main verb.',
    explanation:
      '对 expresses attitude/impact toward someone or something (对汉语感兴趣). 给 means "to/for" a recipient (给妈妈打电话). 为 means "for the sake of" (为大家服务). 向 indicates direction toward a person or place (向老师请教). All four go BEFORE the verb.',
    formulaParts: ['Subject', '对 / 给 / 为 / 向 + Target', 'Verb / Predicate'],
    examples: [
      { chinese: '我对中国历史非常感兴趣。', pinyin: 'Wǒ duì Zhōngguó lìshǐ fēicháng gǎn xìngqù.', english: 'I am very interested in Chinese history.', highlight: '对...感兴趣' },
      { chinese: '她向老师请教了两个语法问题。', pinyin: 'Tā xiàng lǎoshī qǐngjiào le liǎng ge yǔfǎ wèntí.', english: 'She consulted the teacher on two grammar questions.', highlight: '向老师' },
      { chinese: '早睡早起对身体很有好处。', pinyin: 'Zǎoshuì zǎoqǐ duì shēntǐ hěn yǒu hǎochù.', english: 'Going to bed and waking up early is great for your health.', highlight: '对身体' },
    ],
    commonMistakes: [
      { wrong: '我打电话给妈妈昨天。', right: '我昨天给妈妈打了电话。', explanation: 'Place both time (昨天) and the prepositional phrase (给妈妈) before the verb 打电话.' },
    ],
    exercises: [
      {
        id: 'hsk3-prep-ex1',
        promptEnglish: 'I am very interested in Chinese calligraphy.',
        correctOrder: ['我', '对', '中国书法', '很感兴趣', '。'],
        chunkPinyin: { 我: 'wǒ', 对: 'duì', 中国书法: 'Zhōngguó shūfǎ', 很感兴趣: 'hěn gǎn xìngqù', '。': '' },
        explanation: 'Place 对 + Target (中国书法) directly before 很感兴趣.',
      },
    ],
  },
];
