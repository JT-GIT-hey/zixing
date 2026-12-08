export type ToneNumber = 1 | 2 | 3 | 4 | 0;

export interface TonePairItem {
  id: string;
  tones: [ToneNumber, ToneNumber];
  patternLabel: string;
  word: string;
  pinyin: string;
  meaning: string;
  hskLevel: number;
  sandhiNote?: string;
}

export interface MinimalPairItem {
  id: string;
  category: 'tone' | 'initial-final';
  focus: string;
  hskLevel: number;
  left: {
    word: string;
    pinyin: string;
    tones: ToneNumber[];
    meaning: string;
    example: string;
  };
  right: {
    word: string;
    pinyin: string;
    tones: ToneNumber[];
    meaning: string;
    example: string;
  };
  tip: string;
}

export interface SpeakingShadowPrompt {
  id: string;
  hskLevel: 1 | 2 | 3 | 4 | 5;
  category: 'HSKK Repeat' | 'Everyday Dialogue' | 'Tone Articulation' | 'HSKK Response';
  targetText: string;
  pinyin: string;
  english: string;
  focusPoint: string;
  promptQuestion?: string;
  promptQuestionPinyin?: string;
}

export interface ToneSandhiRule {
  id: string;
  title: string;
  chineseTitle: string;
  ruleSummary: string;
  examples: {
    word: string;
    writtenPinyin: string;
    spokenPinyin: string;
    meaning: string;
  }[];
}

export const TONE_COMBINATION_MATRIX: TonePairItem[] = [
  { id: 'tp-11', tones: [1, 1], patternLabel: '1 + 1', word: '飞机', pinyin: 'fēijī', meaning: 'airplane', hskLevel: 1 },
  { id: 'tp-12', tones: [1, 2], patternLabel: '1 + 2', word: '中国', pinyin: 'Zhōngguó', meaning: 'China', hskLevel: 1 },
  { id: 'tp-13', tones: [1, 3], patternLabel: '1 + 3', word: '机场', pinyin: 'jīchǎng', meaning: 'airport', hskLevel: 2 },
  { id: 'tp-14', tones: [1, 4], patternLabel: '1 + 4', word: '高兴', pinyin: 'gāoxìng', meaning: 'happy, glad', hskLevel: 1 },
  { id: 'tp-10', tones: [1, 0], patternLabel: '1 + 0', word: '妈妈', pinyin: 'māma', meaning: 'mother, mom', hskLevel: 1 },

  { id: 'tp-21', tones: [2, 1], patternLabel: '2 + 1', word: '明天', pinyin: 'míngtiān', meaning: 'tomorrow', hskLevel: 1 },
  { id: 'tp-22', tones: [2, 2], patternLabel: '2 + 2', word: '学习', pinyin: 'xuéxí', meaning: 'to study, learn', hskLevel: 1 },
  { id: 'tp-23', tones: [2, 3], patternLabel: '2 + 3', word: '牛奶', pinyin: 'niúnǎi', meaning: 'milk', hskLevel: 1 },
  { id: 'tp-24', tones: [2, 4], patternLabel: '2 + 4', word: '文化', pinyin: 'wénhuà', meaning: 'culture', hskLevel: 3 },
  { id: 'tp-20', tones: [2, 0], patternLabel: '2 + 0', word: '朋友', pinyin: 'péngyou', meaning: 'friend', hskLevel: 1 },

  { id: 'tp-31', tones: [3, 1], patternLabel: '3 + 1', word: '老师', pinyin: 'lǎoshī', meaning: 'teacher', hskLevel: 1 },
  { id: 'tp-32', tones: [3, 2], patternLabel: '3 + 2', word: '旅游', pinyin: 'lǚyóu', meaning: 'to travel', hskLevel: 2 },
  {
    id: 'tp-33',
    tones: [3, 3],
    patternLabel: '3 + 3',
    word: '你好',
    pinyin: 'nǐ hǎo',
    meaning: 'hello',
    hskLevel: 1,
    sandhiNote: 'Spoken as 2 + 3 (ní hǎo) by third-tone sandhi.',
  },
  { id: 'tp-34', tones: [3, 4], patternLabel: '3 + 4', word: '准备', pinyin: 'zhǔnbèi', meaning: 'to prepare', hskLevel: 2 },
  { id: 'tp-30', tones: [3, 0], patternLabel: '3 + 0', word: '喜欢', pinyin: 'xǐhuan', meaning: 'to like', hskLevel: 1 },

  { id: 'tp-41', tones: [4, 1], patternLabel: '4 + 1', word: '面包', pinyin: 'miànbāo', meaning: 'bread', hskLevel: 1 },
  { id: 'tp-42', tones: [4, 2], patternLabel: '4 + 2', word: '问题', pinyin: 'wèntí', meaning: 'question, problem', hskLevel: 2 },
  { id: 'tp-43', tones: [4, 3], patternLabel: '4 + 3', word: '电脑', pinyin: 'diànnǎo', meaning: 'computer', hskLevel: 1 },
  { id: 'tp-44', tones: [4, 4], patternLabel: '4 + 4', word: '汉字', pinyin: 'Hànzì', meaning: 'Chinese character', hskLevel: 1 },
  { id: 'tp-40', tones: [4, 0], patternLabel: '4 + 0', word: '谢谢', pinyin: 'xièxie', meaning: 'thank you', hskLevel: 1 },
];

export const MINIMAL_PAIRS: MinimalPairItem[] = [
  {
    id: 'mp-01',
    category: 'tone',
    focus: '3rd Tone vs 4th Tone',
    hskLevel: 1,
    left: { word: '买', pinyin: 'mǎi', tones: [3], meaning: 'to buy', example: '我想买一杯咖啡。' },
    right: { word: '卖', pinyin: 'mài', tones: [4], meaning: 'to sell', example: '这家店卖水果。' },
    tip: 'Keep 买 low and dipping (214); drop 卖 sharply from the top (51).',
  },
  {
    id: 'mp-02',
    category: 'tone',
    focus: '4+4 vs 3+3 (2+3)',
    hskLevel: 2,
    left: { word: '睡觉', pinyin: 'shuìjiào', tones: [4, 4], meaning: 'to sleep', example: '我晚上十点睡觉。' },
    right: { word: '水饺', pinyin: 'shuǐjiǎo', tones: [3, 3], meaning: 'boiled dumplings', example: '我最喜欢吃水饺。' },
    tip: '睡觉 drops twice (4+4), whereas 水饺 rises then dips (spoken 2+3).',
  },
  {
    id: 'mp-03',
    category: 'tone',
    focus: '3+1 vs 3+4',
    hskLevel: 2,
    left: { word: '眼睛', pinyin: 'yǎnjīng', tones: [3, 1], meaning: 'eyes', example: '她的眼睛很大。' },
    right: { word: '眼镜', pinyin: 'yǎnjìng', tones: [3, 4], meaning: 'eyeglasses', example: '我忘带眼镜了。' },
    tip: 'Hold 睛 high and flat (55) for eyes; drop 镜 firmly (51) for glasses.',
  },
  {
    id: 'mp-04',
    category: 'tone',
    focus: '1+0 vs 4+0',
    hskLevel: 2,
    left: { word: '杯子', pinyin: 'bēizi', tones: [1, 0], meaning: 'cup, glass', example: '桌子上有一个杯子。' },
    right: { word: '被子', pinyin: 'bèizi', tones: [4, 0], meaning: 'quilt, blanket', example: '晚上冷，盖好被子。' },
    tip: 'Start 杯 high and level (55); start 被 high and drop sharply (51).',
  },
  {
    id: 'mp-05',
    category: 'tone',
    focus: '4+2 vs 2+4',
    hskLevel: 3,
    left: { word: '练习', pinyin: 'liànxí', tones: [4, 2], meaning: 'to practice', example: '我每天练习写汉字。' },
    right: { word: '联系', pinyin: 'liánxì', tones: [2, 4], meaning: 'to contact', example: '有事请随时联系我。' },
    tip: 'Notice the mirror tone swap: 练习 is down-up (4+2), 联系 is up-down (2+4).',
  },
  {
    id: 'mp-06',
    category: 'tone',
    focus: '2+4 vs 1+3',
    hskLevel: 3,
    left: { word: '习惯', pinyin: 'xíguàn', tones: [2, 4], meaning: 'habit; be used to', example: '我已经习惯早起了。' },
    right: { word: '吸管', pinyin: 'xīguǎn', tones: [1, 3], meaning: 'drinking straw', example: '请给我一根吸管。' },
    tip: '习惯 rises on 习 and falls on 惯 (2+4); 吸管 stays high then dips low (1+3).',
  },
  {
    id: 'mp-07',
    category: 'tone',
    focus: '1+3 vs 3+4',
    hskLevel: 2,
    left: { word: '开始', pinyin: 'kāishǐ', tones: [1, 3], meaning: 'to begin, start', example: '电影八点开始。' },
    right: { word: '考试', pinyin: 'kǎoshì', tones: [3, 4], meaning: 'exam, test', example: '下周有汉语考试。' },
    tip: 'Distinguish both vowel (ai vs ao) and contour (1+3 vs 3+4).',
  },
  {
    id: 'mp-08',
    category: 'tone',
    focus: '1+0 vs 4+0',
    hskLevel: 3,
    left: { word: '狮子', pinyin: 'shīzi', tones: [1, 0], meaning: 'lion', example: '动物园里有两只狮子。' },
    right: { word: '柿子', pinyin: 'shìzi', tones: [4, 0], meaning: 'persimmon', example: '秋天的柿子很甜。' },
    tip: '狮 holds flat at pitch 5; 柿 drops cleanly from 5 down to 1.',
  },
  {
    id: 'mp-09',
    category: 'tone',
    focus: '1+1 vs 1+4',
    hskLevel: 3,
    left: { word: '知识', pinyin: 'zhīshi', tones: [1, 0], meaning: 'knowledge', example: '多读书可以增加知识。' },
    right: { word: '只是', pinyin: 'zhǐshì', tones: [3, 4], meaning: 'only, merely', example: '我只是想问一个问题。' },
    tip: '知识 begins high-flat (1st tone); 只是 dips low then falls sharply (3+4).',
  },
  {
    id: 'mp-10',
    category: 'tone',
    focus: '2+1 vs 4+4',
    hskLevel: 2,
    left: { word: '时间', pinyin: 'shíjiān', tones: [2, 1], meaning: 'time', example: '你今天有时间吗？' },
    right: { word: '事件', pinyin: 'shìjiàn', tones: [4, 4], meaning: 'event, incident', example: '这是一件重要的事件。' },
    tip: '时间 rises to a flat high ending (2+1); 事件 drops sharply twice (4+4).',
  },
  {
    id: 'mp-11',
    category: 'tone',
    focus: '3+4 vs 3+2',
    hskLevel: 2,
    left: { word: '以后', pinyin: 'yǐhòu', tones: [3, 4], meaning: 'after, later', example: '下课以后我们去吃饭。' },
    right: { word: '以为', pinyin: 'yǐwéi', tones: [3, 2], meaning: 'to mistakenly think', example: '我以为你今天不来。' },
    tip: 'Both open with a low half-3rd tone; listen for the falling 后 vs rising 为.',
  },
  {
    id: 'mp-12',
    category: 'initial-final',
    focus: 'zh vs z & Tone',
    hskLevel: 2,
    left: { word: '知道', pinyin: 'zhīdào', tones: [1, 4], meaning: 'to know', example: '我知道他的名字。' },
    right: { word: '早到', pinyin: 'zǎodào', tones: [3, 4], meaning: 'to arrive early', example: '他今天早到了十分钟。' },
    tip: 'Curl the tongue tip back for zh (retroflex); keep the tongue behind the teeth for z.',
  },
  {
    id: 'mp-13',
    category: 'initial-final',
    focus: 'u vs ü (lù vs lǜ)',
    hskLevel: 2,
    left: { word: '路口', pinyin: 'lùkǒu', tones: [4, 3], meaning: 'intersection', example: '在前面路口左转。' },
    right: { word: '绿茶', pinyin: 'lǜchá', tones: [4, 2], meaning: 'green tea', example: '我喜欢喝热绿茶。' },
    tip: 'Round your lips tightly while keeping your tongue forward ("ee" position) for ü in 绿.',
  },
  {
    id: 'mp-14',
    category: 'tone',
    focus: '1+4 vs 1+3',
    hskLevel: 3,
    left: { word: '发现', pinyin: 'fāxiàn', tones: [1, 4], meaning: 'to discover, notice', example: '我发现了一个好办法。' },
    right: { word: '发展', pinyin: 'fāzhǎn', tones: [1, 3], meaning: 'to develop', example: '这座城市发展很快。' },
    tip: '现 drops sharply (4th tone); 展 dips low and stays low (3rd tone).',
  },
  {
    id: 'mp-15',
    category: 'tone',
    focus: '3+4 vs 4+4',
    hskLevel: 3,
    left: { word: '影响', pinyin: 'yǐngxiǎng', tones: [3, 3], meaning: 'influence, affect', example: '天气会影响航班。' },
    right: { word: '印象', pinyin: 'yìnxiàng', tones: [4, 4], meaning: 'impression', example: '他对北京印象很好。' },
    tip: '影响 uses 3+3 sandhi (spoken 2+3); 印象 drops sharply twice (4+4).',
  },
  {
    id: 'mp-16',
    category: 'tone',
    focus: '1+4 vs 1+3',
    hskLevel: 2,
    left: { word: '方便', pinyin: 'fāngbiàn', tones: [1, 4], meaning: 'convenient', example: '坐地铁上班很方便。' },
    right: { word: '方法', pinyin: 'fāngfǎ', tones: [1, 3], meaning: 'method, way', example: '这个学习方法很有效。' },
    tip: 'Both start on high-level fāng; contrast falling biàn (4) with low fǎ (3).',
  },
];

export const SPEAKING_SHADOW_PROMPTS: SpeakingShadowPrompt[] = [
  {
    id: 'sp-101',
    hskLevel: 1,
    category: 'HSKK Repeat',
    targetText: '我每天早上七点起床，然后喝一杯牛奶。',
    pinyin: 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng, ránhòu hē yì bēi niúnǎi.',
    english: 'I get up at seven every morning and then drink a glass of milk.',
    focusPoint: '3+3 sandhi in 每天 / 起床 & 一 (yì) before 1st tone 杯',
  },
  {
    id: 'sp-102',
    hskLevel: 1,
    category: 'Everyday Dialogue',
    targetText: '我很喜欢学习汉语，也很喜欢吃中国菜。',
    pinyin: 'Wǒ hěn xǐhuan xuéxí Hànyǔ, yě hěn xǐhuan chī Zhōngguó cài.',
    english: 'I really like studying Chinese, and I also like eating Chinese food.',
    focusPoint: 'Neutral tone in 喜欢 (xǐhuan) & rising-rising 学习 (xuéxí)',
  },
  {
    id: 'sp-103',
    hskLevel: 1,
    category: 'HSKK Repeat',
    targetText: '明天下午三点，我们在图书馆门口见面吧。',
    pinyin: 'Míngtiān xiàwǔ sān diǎn, wǒmen zài túshūguǎn ménkǒu jiànmiàn ba.',
    english: 'Let us meet at the library entrance tomorrow at three in the afternoon.',
    focusPoint: 'Clear 4+4 in 见面 and soft sentence-final 吧',
  },
  {
    id: 'sp-104',
    hskLevel: 1,
    category: 'Tone Articulation',
    targetText: '请问，去火车站坐几路公共汽车？',
    pinyin: 'Qǐngwèn, qù huǒchēzhàn zuò jǐ lù gōnggòng qìchē?',
    english: 'Excuse me, which bus goes to the train station?',
    focusPoint: 'Polite 3+4 请问 & clear retroflex zh/ch in 车站',
  },
  {
    id: 'sp-201',
    hskLevel: 2,
    category: 'HSKK Repeat',
    targetText: '外面正在下大雨，你出门的时候别忘了带伞。',
    pinyin: 'Wàimiàn zhèngzài xià dàyǔ, nǐ chūmén de shíhou bié wàng le dài sǎn.',
    english: 'It is raining heavily outside; do not forget to take an umbrella when you go out.',
    focusPoint: '4+4 正在 & natural rhythm in 的时候',
  },
  {
    id: 'sp-202',
    hskLevel: 2,
    category: 'HSKK Response',
    promptQuestion: '你周末一般喜欢做什么？',
    promptQuestionPinyin: 'Nǐ zhōumò yìbān xǐhuan zuò shénme?',
    targetText: '周末我一般先在家休息，下午去公园跑步或者看电影。',
    pinyin: 'Zhōumò wǒ yìbān xiān zài jiā xiūxi, xiàwǔ qù gōngyuán pǎobù huòzhě kàn diànyǐng.',
    english: 'On weekends I usually rest at home first, and in the afternoon I jog in the park or watch a movie.',
    focusPoint: 'Smooth connected phrasing across two clauses',
  },
  {
    id: 'sp-203',
    hskLevel: 2,
    category: 'Tone Articulation',
    targetText: '我想买一双黑色的运动鞋，可以试一下吗？',
    pinyin: 'Wǒ xiǎng mǎi yì shuāng hēisè de yùndòngxié, kěyǐ shì yíxià ma?',
    english: 'I want to buy a pair of black sneakers; may I try them on?',
    focusPoint: '3rd-tone chain 我想买 & 一 (yí) before 4th tone 下',
  },
  {
    id: 'sp-204',
    hskLevel: 2,
    category: 'Everyday Dialogue',
    targetText: '不好意思，我刚才没听清楚，您能再说一遍吗？',
    pinyin: 'Bù hǎoyìsi, wǒ gāngcái méi tīng qīngchu, nín néng zài shuō yí biàn ma?',
    english: 'Excuse me, I did not hear clearly just now; could you say it once more?',
    focusPoint: 'Resultative 听清楚 & classifier 遍 for full repetition',
  },
  {
    id: 'sp-301',
    hskLevel: 3,
    category: 'HSKK Repeat',
    targetText: '只要每天坚持听录音并大声朗读，你的发音就会越来越自然。',
    pinyin: 'Zhǐyào měitiān jiānchí tīng lùyīn bìng dàshēng lǎngdú, nǐ de fāyīn jiù huì yuèláiyuè zìrán.',
    english: 'As long as you keep listening to recordings and reading aloud every day, your pronunciation will become more and more natural.',
    focusPoint: '只要……就…… cadence & 越来越 rhythm',
  },
  {
    id: 'sp-302',
    hskLevel: 3,
    category: 'HSKK Response',
    promptQuestion: '你平时怎么缓解学习或工作的压力？',
    promptQuestionPinyin: 'Nǐ píngshí zěnme huǎnjiě xuéxí huò gōngzuò de yālì?',
    targetText: '压力大的时候，我会听音乐、散散步，或者找朋友聊聊天。',
    pinyin: 'Yālì dà de shíhou, wǒ huì tīng yīnyuè, sàn san bù, huòzhě zhǎo péngyou liáo liao tiān.',
    english: 'When I feel stressed, I listen to music, go for a walk, or chat with friends.',
    focusPoint: 'Light neutral tone in reduplicated verbs 散散步 / 聊聊天',
  },
  {
    id: 'sp-303',
    hskLevel: 3,
    category: 'Everyday Dialogue',
    targetText: '坐高铁去外地旅游既方便又安全，而且风景特别漂亮。',
    pinyin: 'Zuò gāotiě qù wàidì lǚyóu jì fāngbiàn yòu ānquán, érqiě fēngjǐng tèbié piàoliang.',
    english: 'Taking the high-speed train to travel is both convenient and safe, and the scenery is especially beautiful.',
    focusPoint: 'ü vowel in 旅游 (lǚyóu) & 既……又…… parallel stress',
  },
  {
    id: 'sp-304',
    hskLevel: 3,
    category: 'Tone Articulation',
    targetText: '虽然这本书有点儿难，但是我已经把前三章看懂了。',
    pinyin: 'Suīrán zhè běn shū yǒudiǎnr nán, dànshì wǒ yǐjīng bǎ qián sān zhāng kàndǒng le.',
    english: 'Although this book is a bit difficult, I have already understood the first three chapters.',
    focusPoint: '把-construction flow & resultative complement 看懂',
  },
  {
    id: 'sp-401',
    hskLevel: 4,
    category: 'HSKK Response',
    promptQuestion: '有人说读纸质书比电子书好，你怎么看？',
    promptQuestionPinyin: 'Yǒurén shuō dú zhǐzhì shū bǐ diànzǐshū hǎo, nǐ zěnme kàn?',
    targetText: '我觉得两者各有优点，电子书携带方便，而纸质书更适合深度阅读。',
    pinyin: 'Wǒ juéde liǎngzhě gè yǒu yōudiǎn, diànzǐshū xiédài fāngbiàn, ér zhǐzhì shū gèng shìhé shēndù yuèdú.',
    english: 'I think both have strengths: e-books are easy to carry, while print books are better suited to deep reading.',
    focusPoint: 'Balanced contrast rhythm & crisp 4th tones in 深度阅读',
  },
  {
    id: 'sp-402',
    hskLevel: 4,
    category: 'HSKK Repeat',
    targetText: '无论遇到什么困难，只要冷静分析，总能找到解决的办法。',
    pinyin: 'Wúlùn yùdào shénme kùnnan, zhǐyào lěngjìng fēnxī, zǒng néng zhǎodào jiějué de bànfǎ.',
    english: 'No matter what difficulty you encounter, as long as you analyze it calmly, you can always find a solution.',
    focusPoint: '无论……总…… intonation & clear 冷静分析',
  },
  {
    id: 'sp-501',
    hskLevel: 5,
    category: 'HSKK Response',
    promptQuestion: '学习一门外语给你带来了哪些收获？',
    promptQuestionPinyin: 'Xuéxí yì mén wàiyǔ gěi nǐ dàilái le nǎxiē shōuhuò?',
    targetText: '学习汉语不仅拓宽了我的国际视野，也让我更深入地理解了中国文化。',
    pinyin: 'Xuéxí Hànyǔ bùjǐn tuòkuān le wǒ de guójì shìyě, yě ràng wǒ gèng shēnrù de lǐjiě le Zhōngguó wénhuà.',
    english: 'Learning Chinese has not only broadened my global perspective, but also helped me understand Chinese culture more deeply.',
    focusPoint: '不仅……也…… formal pacing & accurate tone contours',
  },
];

export const TONE_SANDHI_RULES: ToneSandhiRule[] = [
  {
    id: 'sandhi-33',
    title: 'Third-Tone Sandhi (3 + 3 → 2 + 3)',
    chineseTitle: '上声变调',
    ruleSummary:
      'When two 3rd-tone syllables appear consecutively, the first shifts to a rising 2nd tone so the voice flows smoothly without double-dipping.',
    examples: [
      { word: '你好', writtenPinyin: 'nǐ hǎo', spokenPinyin: 'ní hǎo', meaning: 'hello' },
      { word: '可以', writtenPinyin: 'kě yǐ', spokenPinyin: 'ké yǐ', meaning: 'can, may' },
      { word: '水果', writtenPinyin: 'shuǐ guǒ', spokenPinyin: 'shuí guǒ', meaning: 'fruit' },
      { word: '所以', writtenPinyin: 'suǒ yǐ', spokenPinyin: 'suó yǐ', meaning: 'therefore' },
    ],
  },
  {
    id: 'sandhi-bu',
    title: '不 (bù) Sandhi before 4th Tone',
    chineseTitle: '“不”的变调',
    ruleSummary:
      '不 is normally 4th tone (bù), including before tones 1, 2, and 3. Immediately before another 4th-tone syllable, it rises to 2nd tone (bú).',
    examples: [
      { word: '不是', writtenPinyin: 'bù shì', spokenPinyin: 'bú shì', meaning: 'is not' },
      { word: '不去', writtenPinyin: 'bù qù', spokenPinyin: 'bú qù', meaning: 'not going' },
      { word: '不错', writtenPinyin: 'bù cuò', spokenPinyin: 'bú cuò', meaning: 'not bad, pretty good' },
      { word: '不好', writtenPinyin: 'bù hǎo', spokenPinyin: 'bù hǎo (stays 4th)', meaning: 'not good' },
    ],
  },
  {
    id: 'sandhi-yi',
    title: '一 (yī) Contextual Tone Shift',
    chineseTitle: '“一”的变调',
    ruleSummary:
      '一 stays 1st tone (yī) when counting or at the end of a number (第一). Before a 4th tone it becomes 2nd tone (yí); before tones 1, 2, or 3 it becomes 4th tone (yì).',
    examples: [
      { word: '一个', writtenPinyin: 'yī gè', spokenPinyin: 'yí gè', meaning: 'one (item)' },
      { word: '一样', writtenPinyin: 'yī yàng', spokenPinyin: 'yí yàng', meaning: 'the same' },
      { word: '一天', writtenPinyin: 'yī tiān', spokenPinyin: 'yì tiān', meaning: 'one day' },
      { word: '一起', writtenPinyin: 'yī qǐ', spokenPinyin: 'yì qǐ', meaning: 'together' },
    ],
  },
];
