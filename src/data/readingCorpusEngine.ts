import type {
  GradedReading,
  ReadingDifficultyTier,
  ReadingQuestion,
  ReadingSentence,
  ReadingToken,
} from '../utils/grammarAndReadingLogic';
import { GRADED_READINGS as FLAGSHIP_READINGS } from './readingLibrary';

const t = (text: string, pinyin: string, meaning: string, hsk: number): ReadingToken => ({
  text,
  pinyin,
  meaning,
  hsk,
});

const p = (text: string): ReadingToken => ({
  text,
  pinyin: '',
  meaning: '',
  hsk: 0,
  isPunctuation: true,
});

interface PhraseAtom {
  cn: string;
  py: string;
  en: string;
  hsk: number;
}

interface ProtagonistAtom {
  cn: string;
  py: string;
  en: string;
  pronounCn: string;
  pronounPy: string;
  pronounEn: 'he' | 'she';
  possEn: 'his' | 'her';
}

interface PlaceAtom {
  cn: string;
  py: string;
  en: string;
  hsk: number;
  vibeCn: string;
  vibePy: string;
  vibeEn: string;
  vibeHsk: number;
}

interface ActivityAtom {
  titleCn: string;
  titlePy: string;
  titleEn: string;
  verbObjTokens: ReadingToken[];
  enAction: string; // gerund or base phrase, e.g., "practice writing new characters"
  enPast: string; // e.g., "practiced writing new characters"
  detailTokens: ReadingToken[];
  enDetail: string;
  category: GradedReading['category'];
  keyWord: PhraseAtom;
}

interface TwistAtom {
  problemTokens: ReadingToken[];
  enProblem: string;
  solutionTokens: ReadingToken[];
  enSolution: string;
  solutionShortEn: string;
  stretchWord: PhraseAtom;
}

interface InsightAtom {
  cnTokens: ReadingToken[];
  en: string;
  takeawayShortEn: string;
  grammarTag: string;
}

interface BandBlueprint {
  hskLevel: number;
  nextLevel: number;
  protagonists: ProtagonistAtom[];
  times: PhraseAtom[];
  places: PlaceAtom[];
  activities: ActivityAtom[];
  twists: TwistAtom[];
  insights: InsightAtom[];
}

const BAND_BLUEPRINTS: Record<number, BandBlueprint> = {
  // ============================================================
  // HSK 1 BLUEPRINT
  // ============================================================
  1: {
    hskLevel: 1,
    nextLevel: 2,
    protagonists: [
      { cn: '林林', py: 'Línlín', en: 'Linlin', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '大卫', py: 'Dàwèi', en: 'David', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '小美', py: 'Xiǎoměi', en: 'Xiaomei', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '李明', py: 'Lǐ Míng', en: 'Li Ming', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '安娜', py: 'Ānnà', en: 'Anna', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '王强', py: 'Wáng Qiáng', en: 'Wang Qiang', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '小云', py: 'Xiǎoyún', en: 'Xiaoyun', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陈浩', py: 'Chén Hào', en: 'Chen Hao', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '玛丽', py: 'Mǎlì', en: 'Mary', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '周文', py: 'Zhōu Wén', en: 'Zhou Wen', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
    ],
    times: [
      { cn: '今天早上', py: 'jīntiān zǎoshang', en: 'this morning', hsk: 1 },
      { cn: '星期六上午', py: 'xīngqīliù shàngwǔ', en: 'Saturday morning', hsk: 1 },
      { cn: '今天下午', py: 'jīntiān xiàwǔ', en: 'this afternoon', hsk: 1 },
      { cn: '星期天中午', py: 'xīngqītiān zhōngwǔ', en: 'Sunday at noon', hsk: 1 },
      { cn: '昨天晚上', py: 'zuótiān wǎnshang', en: 'last night', hsk: 1 },
      { cn: '下课以后', py: 'xiàkè yǐhòu', en: 'after class', hsk: 1 },
      { cn: '今天晚上', py: 'jīntiān wǎnshang', en: 'tonight', hsk: 1 },
      { cn: '星期三下午', py: 'xīngqīsān xiàwǔ', en: 'Wednesday afternoon', hsk: 1 },
      { cn: '放学以后', py: 'fàngxué yǐhòu', en: 'after school', hsk: 2 },
      { cn: '吃早饭以后', py: 'chī zǎofàn yǐhòu', en: 'after breakfast', hsk: 1 },
    ],
    places: [
      { cn: '图书馆', py: 'túshūguǎn', en: 'the library', hsk: 1, vibeCn: '安静', vibePy: 'ānjìng', vibeEn: 'quiet', vibeHsk: 2 },
      { cn: '小书店', py: 'xiǎo shūdiàn', en: 'the small bookstore', hsk: 1, vibeCn: '明亮', vibePy: 'míngliàng', vibeEn: 'bright', vibeHsk: 2 },
      { cn: '学校食堂', py: 'xuéxiào shítáng', en: 'the school cafeteria', hsk: 1, vibeCn: '热闹', vibePy: 'rènao', vibeEn: 'lively', vibeHsk: 2 },
      { cn: '水果店', py: 'shuǐguǒdiàn', en: 'the fruit shop', hsk: 1, vibeCn: '干净', vibePy: 'gānjìng', vibeEn: 'clean', vibeHsk: 2 },
      { cn: '教室里', py: 'jiàoshì lǐ', en: 'the classroom', hsk: 1, vibeCn: '暖和', vibePy: 'nuǎnhuo', vibeEn: 'warm', vibeHsk: 2 },
      { cn: '地铁站旁边', py: 'dìtiězhàn pángbiān', en: 'near the subway station', hsk: 2, vibeCn: '方便', vibePy: 'fāngbiàn', vibeEn: 'convenient', vibeHsk: 2 },
      { cn: '家里的客厅', py: 'jiālǐ de kètīng', en: 'the living room at home', hsk: 1, vibeCn: '舒服', vibePy: 'shūfu', vibeEn: 'comfortable', vibeHsk: 2 },
      { cn: '小公园', py: 'xiǎo gōngyuán', en: 'the neighborhood park', hsk: 1, vibeCn: '漂亮', vibePy: 'piàoliang', vibeEn: 'pretty', vibeHsk: 1 },
      { cn: '茶馆', py: 'cháguǎn', en: 'the teahouse', hsk: 2, vibeCn: '凉快', vibePy: 'liángkuai', vibeEn: 'cool and pleasant', vibeHsk: 2 },
      { cn: '面包店', py: 'miànbāodiàn', en: 'the bakery', hsk: 1, vibeCn: '香甜', vibePy: 'xiāngtián', vibeEn: 'fragrant', vibeHsk: 2 },
    ],
    activities: [
      {
        titleCn: '写汉字',
        titlePy: 'Xiě Hànzì',
        titleEn: 'Writing Chinese Characters',
        verbObjTokens: [t('练习', 'liànxí', 'practice', 1), t('写', 'xiě', 'write', 1), t('新的', 'xīn de', 'new', 1), t('汉字', 'Hànzì', 'Chinese characters', 1)],
        enAction: 'practice writing new Chinese characters',
        enPast: 'practiced writing new Chinese characters',
        detailTokens: [t('本子上', 'běnzi shàng', 'in the notebook', 1), t('写了', 'xiě le', 'wrote', 1), t('二十个', 'èrshí ge', 'twenty', 1), t('字', 'zì', 'characters', 1)],
        enDetail: 'wrote twenty characters neatly in a notebook',
        category: 'Short Story',
        keyWord: { cn: '练习', py: 'liànxí', en: 'to practice', hsk: 1 },
      },
      {
        titleCn: '买水果',
        titlePy: 'Mǎi Shuǐguǒ',
        titleEn: 'Buying Fresh Fruit',
        verbObjTokens: [t('买', 'mǎi', 'buy', 1), t('新鲜的', 'xīnxiān de', 'fresh', 2), t('苹果', 'píngguǒ', 'apples', 1), t('和', 'hé', 'and', 1), t('香蕉', 'xiāngjiāo', 'bananas', 1)],
        enAction: 'buy fresh apples and bananas',
        enPast: 'bought fresh apples and bananas',
        detailTokens: [t('一共', 'yígòng', 'altogether', 2), t('花了', 'huā le', 'spent', 2), t('十五块', 'shíwǔ kuài', 'fifteen yuan', 1), t('钱', 'qián', 'money', 1)],
        enDetail: 'spent fifteen yuan in total',
        category: 'Dialogue',
        keyWord: { cn: '苹果', py: 'píngguǒ', en: 'apple', hsk: 1 },
      },
      {
        titleCn: '喝热茶',
        titlePy: 'Hē Rèchá',
        titleEn: 'A Cup of Hot Tea',
        verbObjTokens: [t('和', 'hé', 'with', 1), t('朋友', 'péngyou', 'a friend', 1), t('一起', 'yìqǐ', 'together', 1), t('喝', 'hē', 'drink', 1), t('热茶', 'rèchá', 'hot tea', 1)],
        enAction: 'drink hot tea with a friend',
        enPast: 'drank hot tea with a friend',
        detailTokens: [t('他们', 'tāmen', 'they', 1), t('聊了', 'liáo le', 'chatted about', 2), t('很多', 'hěn duō', 'many', 1), t('有趣的事', 'yǒuqù de shì', 'interesting things', 2)],
        enDetail: 'chatted about many interesting things',
        category: 'Culture & Life',
        keyWord: { cn: '朋友', py: 'péngyou', en: 'friend', hsk: 1 },
      },
      {
        titleCn: '读小故事',
        titlePy: 'Dú Xiǎo Gùshi',
        titleEn: 'Reading a Short Story',
        verbObjTokens: [t('读', 'dú', 'read', 1), t('一本', 'yì běn', 'one (book)', 1), t('中文', 'Zhōngwén', 'Chinese', 1), t('故事书', 'gùshishū', 'storybook', 2)],
        enAction: 'read a Chinese storybook',
        enPast: 'read a Chinese storybook',
        detailTokens: [t('书里', 'shū lǐ', 'inside the book', 1), t('有', 'yǒu', 'there are', 1), t('很多', 'hěn duō', 'many', 1), t('好看的画', 'hǎokàn de huà', 'lovely illustrations', 1)],
        enDetail: 'found many lovely illustrations inside the book',
        category: 'Short Story',
        keyWord: { cn: '故事书', py: 'gùshishū', en: 'storybook', hsk: 2 },
      },
      {
        titleCn: '吃午饭',
        titlePy: 'Chī Wǔfàn',
        titleEn: 'Lunch Together',
        verbObjTokens: [t('吃', 'chī', 'eat', 1), t('一碗', 'yì wǎn', 'a bowl of', 1), t('热面条', 'rè miàntiáo', 'hot noodles', 1), t('和', 'hé', 'and', 1), t('青菜', 'qīngcài', 'greens', 1)],
        enAction: 'eat a bowl of hot noodles and greens',
        enPast: 'ate a bowl of hot noodles and greens',
        detailTokens: [t('今天的', 'jīntiān de', 'today’s', 1), t('面条', 'miàntiáo', 'noodles', 1), t('非常', 'fēicháng', 'very', 2), t('好吃', 'hǎochī', 'delicious', 1)],
        enDetail: 'found today’s noodles especially delicious',
        category: 'Culture & Life',
        keyWord: { cn: '面条', py: 'miàntiáo', en: 'noodles', hsk: 1 },
      },
      {
        titleCn: '听中文歌',
        titlePy: 'Tīng Zhōngwén Gē',
        titleEn: 'Listening to Chinese Songs',
        verbObjTokens: [t('用', 'yòng', 'use', 1), t('手机', 'shǒujī', 'phone', 1), t('听', 'tīng', 'listen to', 1), t('中文歌', 'Zhōngwén gē', 'Chinese songs', 1)],
        enAction: 'listen to Chinese songs on a phone',
        enPast: 'listened to Chinese songs on a phone',
        detailTokens: [t('跟着', 'gēnzhe', 'following along', 2), t('学唱了', 'xuéchàng le', 'learned to sing', 1), t('两首', 'liǎng shǒu', 'two (songs)', 2), t('新歌', 'xīngē', 'new songs', 1)],
        enDetail: 'learned to sing two new songs along with the recording',
        category: 'Short Story',
        keyWord: { cn: '手机', py: 'shǒujī', en: 'mobile phone', hsk: 1 },
      },
      {
        titleCn: '问路',
        titlePy: 'Wènlù',
        titleEn: 'Asking for Directions',
        verbObjTokens: [t('看', 'kàn', 'check', 1), t('地图', 'dìtú', 'the map', 2), t('找', 'zhǎo', 'look for', 1), t('新的', 'xīn de', 'the new', 1), t('汉语学校', 'Hànyǔ xuéxiào', 'Chinese school', 1)],
        enAction: 'check a map to find the new Chinese school',
        enPast: 'checked a map to find the new Chinese school',
        detailTokens: [t('一位', 'yí wèi', 'a kind', 2), t('阿姨', 'āyí', 'auntie/woman', 2), t('热情地', 'rèqíng de', 'warmly', 2), t('指了路', 'zhǐ le lù', 'pointed the way', 2)],
        enDetail: 'got warm directions from a helpful passerby',
        category: 'Dialogue',
        keyWord: { cn: '地图', py: 'dìtú', en: 'map', hsk: 2 },
      },
      {
        titleCn: '认识新同学',
        titlePy: 'Rènshi Xīn Tóngxué',
        titleEn: 'Meeting a New Classmate',
        verbObjTokens: [t('认识', 'rènshi', 'meet, get to know', 1), t('一位', 'yí wèi', 'one', 2), t('新来的', 'xīn lái de', 'newly arrived', 1), t('同学', 'tóngxué', 'classmate', 1)],
        enAction: 'meet a newly arrived classmate',
        enPast: 'met a newly arrived classmate',
        detailTokens: [t('他们', 'tāmen', 'they', 1), t('互相', 'hùxiāng', 'each other', 2), t('介绍了', 'jièshào le', 'introduced', 2), t('名字', 'míngzi', 'names', 1)],
        enDetail: 'introduced their names and hobbies to each other',
        category: 'Dialogue',
        keyWord: { cn: '同学', py: 'tóngxué', en: 'classmate', hsk: 1 },
      },
      {
        titleCn: '拍照片',
        titlePy: 'Pāi Zhàopiàn',
        titleEn: 'Taking Photos',
        verbObjTokens: [t('看', 'kàn', 'look at', 1), t('白色的', 'báisè de', 'white', 1), t('小猫', 'xiǎomāo', 'kitten', 1), t('并', 'bìng', 'and', 2), t('拍照片', 'pāi zhàopiàn', 'take photos', 2)],
        enAction: 'watch a little white cat and take photos',
        enPast: 'watched a little white cat and took photos',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 2), t('照片', 'zhàopiàn', 'the photos', 2), t('发给了', 'fā gěi le', 'sent to', 2), t('妈妈', 'māma', 'Mom', 1)],
        enDetail: 'sent the favorite photos straight to Mom',
        category: 'Short Story',
        keyWord: { cn: '小猫', py: 'xiǎomāo', en: 'kitten, little cat', hsk: 1 },
      },
      {
        titleCn: '准备考试',
        titlePy: 'Zhǔnbèi Kǎoshì',
        titleEn: 'Getting Ready for a Quiz',
        verbObjTokens: [t('复习', 'fùxí', 'review', 2), t('生词', 'shēngcí', 'new words', 2), t('准备', 'zhǔnbèi', 'prepare for', 2), t('明天的', 'míngtiān de', 'tomorrow’s', 1), t('测验', 'cèyàn', 'quiz', 2)],
        enAction: 'review vocabulary for tomorrow’s quiz',
        enPast: 'reviewed vocabulary for tomorrow’s quiz',
        detailTokens: [t('读了', 'dú le', 'read aloud', 1), t('三遍', 'sān biàn', 'three times', 2), t('课文', 'kèwén', 'the lesson text', 2)],
        enDetail: 'read the lesson text aloud three times',
        category: 'Short Story',
        keyWord: { cn: '准备', py: 'zhǔnbèi', en: 'to prepare', hsk: 2 },
      },
    ],
    twists: [
      {
        problemTokens: [t('突然', 'tūrán', 'suddenly', 2), t('外面', 'wàimiàn', 'outside', 1), t('下起了', 'xià qǐ le', 'started falling', 2), t('小雨', 'xiǎoyǔ', 'light rain', 1)],
        enProblem: 'Suddenly, a light rain started falling outside.',
        solutionTokens: [t('只好', 'zhǐhǎo', 'decided to', 2), t('多坐', 'duō zuò', 'sit a bit longer', 1), t('十分钟', 'shí fēnzhōng', 'ten minutes', 1), t('等', 'děng', 'wait for', 2), t('雨停', 'yǔ tíng', 'the rain to stop', 2)],
        enSolution: 'waited ten extra minutes until the rain stopped.',
        solutionShortEn: 'Waited ten minutes until the rain stopped',
        stretchWord: { cn: '突然', py: 'tūrán', en: 'suddenly', hsk: 2 },
      },
      {
        problemTokens: [t('发现', 'fāxiàn', 'realized', 2), t('忘记', 'wàngjì', 'forgot', 2), t('带', 'dài', 'to bring', 2), t('笔', 'bǐ', 'a pen', 1)],
        enProblem: 'forgot to bring a pen.',
        solutionTokens: [t('向', 'xiàng', 'from', 2), t('旁边的', 'pángbiān de', 'nearby', 2), t('同学', 'tóngxué', 'classmate', 1), t('借了', 'jiè le', 'borrowed', 2), t('一支笔', 'yì zhī bǐ', 'a pen', 2)],
        enSolution: 'borrowed a pen from a nearby classmate.',
        solutionShortEn: 'Borrowed a pen from a classmate',
        stretchWord: { cn: '忘记', py: 'wàngjì', en: 'to forget', hsk: 2 },
      },
      {
        problemTokens: [t('遇到', 'yùdào', 'encountered', 2), t('两个', 'liǎng ge', 'two', 1), t('不认识的', 'bú rènshi de', 'unfamiliar', 1), t('生词', 'shēngcí', 'new words', 2)],
        enProblem: 'ran into two unfamiliar new words.',
        solutionTokens: [t('马上', 'mǎshàng', 'right away', 2), t('查了', 'chá le', 'looked up', 2), t('词典', 'cídiǎn', 'the dictionary', 2), t('并记下来', 'bìng jì xiàlái', 'and wrote them down', 2)],
        enSolution: 'looked them up in a dictionary right away and jotted them down.',
        solutionShortEn: 'Looked the words up in a dictionary',
        stretchWord: { cn: '词典', py: 'cídiǎn', en: 'dictionary', hsk: 2 },
      },
      {
        problemTokens: [t('今天', 'jīntiān', 'today', 1), t('人', 'rén', 'people', 1), t('比', 'bǐ', 'than', 2), t('平时', 'píngshí', 'usual', 2), t('多一点儿', 'duō yìdiǎnr', 'a little more', 2)],
        enProblem: 'there were a few more people than usual today.',
        solutionTokens: [t('耐心地', 'nàixīn de', 'patiently', 2), t('排了', 'pái le', 'waited in', 2), t('五分钟', 'wǔ fēnzhōng', 'five minutes of', 1), t('队', 'duì', 'line', 2)],
        enSolution: 'patiently waited in line for five minutes.',
        solutionShortEn: 'Patiently waited in line for five minutes',
        stretchWord: { cn: '平时', py: 'píngshí', en: 'normally, usually', hsk: 2 },
      },
      {
        problemTokens: [t('手机', 'shǒujī', 'the phone', 1), t('快', 'kuài', 'almost', 2), t('没有电了', 'méiyǒu diàn le', 'out of battery', 2)],
        enProblem: 'the phone battery was almost empty.',
        solutionTokens: [t('关掉', 'guāndiào', 'turned off', 2), t('手机', 'shǒujī', 'the phone', 1), t('专心', 'zhuānxīn', 'focused wholeheartedly on', 2), t('看书', 'kànshū', 'reading', 1)],
        enSolution: 'turned off the phone and focused completely on reading.',
        solutionShortEn: 'Turned off the phone and focused on reading',
        stretchWord: { cn: '专心', py: 'zhuānxīn', en: 'focused, attentive', hsk: 2 },
      },
    ],
    insights: [
      {
        cnTokens: [t('每天', 'měitiān', 'every day', 1), t('学习', 'xuéxí', 'studying', 1), t('一点儿', 'yìdiǎnr', 'a little bit', 1), t('就会', 'jiù huì', 'will surely', 2), t('有进步', 'yǒu jìnbù', 'make progress', 2)],
        en: 'Studying a little bit every day always brings progress.',
        takeawayShortEn: 'Daily small steps build steady progress',
        grammarTag: '每天...就...',
      },
      {
        cnTokens: [t('和', 'hé', 'with', 1), t('朋友', 'péngyou', 'friends', 1), t('一起', 'yìqǐ', 'together', 1), t('练习', 'liànxí', 'practicing', 1), t('特别', 'tèbié', 'especially', 2), t('开心', 'kāixīn', 'happy', 1)],
        en: 'Practicing together with friends feels especially joyful.',
        takeawayShortEn: 'Learning with friends makes study joyful',
        grammarTag: '和...一起...',
      },
      {
        cnTokens: [t('虽然', 'suīrán', 'although', 2), t('有点儿累', 'yǒudiǎnr lèi', 'a bit tired', 2), t('但是', 'dànshì', 'yet', 1), t('心里', 'xīnli', 'inside', 2), t('很满足', 'hěn mǎnzú', 'very satisfied', 2)],
        en: 'Although a little tired, the heart feels deeply satisfied.',
        takeawayShortEn: 'Satisfied despite feeling slightly tired',
        grammarTag: '虽然...但是...',
      },
      {
        cnTokens: [t('下次', 'xiàcì', 'next time', 2), t('还要', 'hái yào', 'still want to', 2), t('早一点儿', 'zǎo yìdiǎnr', 'a little earlier', 2), t('来这里', 'lái zhèlǐ', 'come here', 1)],
        en: 'Next time, coming here a little earlier will be even nicer.',
        takeawayShortEn: 'Plans to return even earlier next time',
        grammarTag: '下次还要...',
      },
    ],
  },

  // ============================================================
  // HSK 2 BLUEPRINT
  // ============================================================
  2: {
    hskLevel: 2,
    nextLevel: 3,
    protagonists: [
      { cn: '张伟', py: 'Zhāng Wěi', en: 'Zhang Wei', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '林小雪', py: 'Lín Xiǎoxuě', en: 'Lin Xiaoxue', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '马克', py: 'Mǎkè', en: 'Mark', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '苏敏', py: 'Sū Mǐn', en: 'Su Min', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '高远', py: 'Gāo Yuǎn', en: 'Gao Yuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '白露', py: 'Bái Lù', en: 'Bai Lu', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陈飞', py: 'Chén Fēi', en: 'Chen Fei', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '艾米', py: 'Àimǐ', en: 'Amy', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '赵阳', py: 'Zhào Yáng', en: 'Zhao Yang', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '许晴', py: 'Xǔ Qíng', en: 'Xu Qing', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '上个星期六', py: 'shàng ge xīngqīliù', en: 'last Saturday', hsk: 2 },
      { cn: '昨天傍晚', py: 'zuótiān bàngwǎn', en: 'yesterday evening', hsk: 2 },
      { cn: '这个周末', py: 'zhège zhōumò', en: 'this weekend', hsk: 2 },
      { cn: '星期二下班后', py: 'xīngqī’èr xiàbān hòu', en: 'after work on Tuesday', hsk: 2 },
      { cn: '放假的第一天', py: 'fàngjià de dì-yī tiān', en: 'on the first day of vacation', hsk: 2 },
      { cn: '下雪的早晨', py: 'xiàxuě de zǎochén', en: 'on a snowy morning', hsk: 2 },
      { cn: '春天的午后', py: 'chūntiān de wǔhòu', en: 'on a spring afternoon', hsk: 2 },
      { cn: '考试前一周', py: 'kǎoshì qián yì zhōu', en: 'a week before the exam', hsk: 2 },
      { cn: '中秋节晚上', py: 'Zhōngqiūjié wǎnshang', en: 'on Mid-Autumn evening', hsk: 3 },
      { cn: '雨停以后', py: 'yǔ tíng yǐhòu', en: 'after the rain stopped', hsk: 2 },
    ],
    places: [
      { cn: '城南的早市', py: 'chéngnán de zǎoshì', en: 'the southern morning market', hsk: 2, vibeCn: '热闹', vibePy: 'rènao', vibeEn: 'bustling', vibeHsk: 2 },
      { cn: '湖边的步道', py: 'húbiān de bùdào', en: 'the lakeside trail', hsk: 2, vibeCn: '清新', vibePy: 'qīngxīn', vibeEn: 'crisp and fresh', vibeHsk: 3 },
      { cn: '社区体育馆', py: 'shèqū tǐyùguǎn', en: 'the community gym', hsk: 3, vibeCn: '宽敞', vibePy: 'kuānchang', vibeEn: 'spacious', vibeHsk: 3 },
      { cn: '街角的老茶馆', py: 'jiējiǎo de lǎo cháguǎn', en: 'the corner teahouse', hsk: 2, vibeCn: '安静', vibePy: 'ānjìng', vibeEn: 'peaceful', vibeHsk: 2 },
      { cn: '火车站候车室', py: 'huǒchēzhàn hòuchēshì', en: 'the train station waiting hall', hsk: 2, vibeCn: '明亮', vibePy: 'míngliàng', vibeEn: 'bright', vibeHsk: 2 },
      { cn: '大学操场', py: 'dàxué cāochǎng', en: 'the university track', hsk: 2, vibeCn: '开阔', vibePy: 'kāikuò', vibeEn: 'open and airy', vibeHsk: 3 },
      { cn: '市中心的书城', py: 'shìzhōngxīn de shūchéng', en: 'the downtown bookshop', hsk: 2, vibeCn: '丰富', vibePy: 'fēngfù', vibeEn: 'well-stocked', vibeHsk: 3 },
      { cn: '外婆的小院', py: 'wàipó de xiǎoyuàn', en: 'Grandma’s courtyard', hsk: 2, vibeCn: '温馨', vibePy: 'wēnxīn', vibeEn: 'cozy', vibeHsk: 3 },
      { cn: '动物园门口', py: 'dòngwùyuán ménkǒu', en: 'the zoo entrance', hsk: 2, vibeCn: '有趣', vibePy: 'yǒuqù', vibeEn: 'lively', vibeHsk: 2 },
      { cn: '机场航站楼', py: 'jīchǎng hángzhànlóu', en: 'the airport terminal', hsk: 2, vibeCn: '现代', vibePy: 'xiàndài', vibeEn: 'modern', vibeHsk: 3 },
    ],
    activities: [
      {
        titleCn: '骑自行车锻炼',
        titlePy: 'Qí Zìxíngchē Duànliàn',
        titleEn: 'Cycling for Exercise',
        verbObjTokens: [t('骑', 'qí', 'ride', 2), t('自行车', 'zìxíngchē', 'a bicycle', 2), t('锻炼', 'duànliàn', 'exercise', 2), t('身体', 'shēntǐ', 'body/health', 2)],
        enAction: 'ride a bicycle for exercise',
        enPast: 'rode a bicycle for exercise',
        detailTokens: [t('一口气', 'yìkǒuqì', 'in one stretch', 3), t('骑了', 'qí le', 'cycled', 2), t('五公里', 'wǔ gōnglǐ', 'five kilometers', 2)],
        enDetail: 'cycled five kilometers without stopping',
        category: 'Culture & Life',
        keyWord: { cn: '锻炼', py: 'duànliàn', en: 'to exercise', hsk: 2 },
      },
      {
        titleCn: '挑生日礼物',
        titlePy: 'Tiāo Shēngrì Lǐwù',
        titleEn: 'Choosing a Birthday Gift',
        verbObjTokens: [t('给', 'gěi', 'for', 1), t('姐姐', 'jiějie', 'older sister', 1), t('挑选', 'tiāoxuǎn', 'pick out', 3), t('生日礼物', 'shēngrì lǐwù', 'a birthday gift', 2)],
        enAction: 'pick out a birthday gift for older sister',
        enPast: 'picked out a birthday gift for older sister',
        detailTokens: [t('最后', 'zuìhòu', 'in the end', 2), t('选了', 'xuǎn le', 'chose', 2), t('一个', 'yígè', 'a', 1), t('蓝色花瓶', 'lánsè huāpíng', 'blue vase', 2)],
        enDetail: 'eventually selected a handmade blue vase',
        category: 'Short Story',
        keyWord: { cn: '礼物', py: 'lǐwù', en: 'gift, present', hsk: 2 },
      },
      {
        titleCn: '学做家常菜',
        titlePy: 'Xué Zuò Jiāchángcài',
        titleEn: 'Learning Home Cooking',
        verbObjTokens: [t('学做', 'xué zuò', 'learn to cook', 2), t('西红柿', 'xīhóngshì', 'tomato', 2), t('炒鸡蛋', 'chǎo jīdàn', 'scrambled eggs', 2)],
        enAction: 'learn to cook stir-fried tomatoes with eggs',
        enPast: 'learned to cook stir-fried tomatoes with eggs',
        detailTokens: [t('味道', 'wèidào', 'flavor', 2), t('比', 'bǐ', 'than', 2), t('上次', 'shàngcì', 'last time', 2), t('香多了', 'xiāng duō le', 'much more fragrant', 2)],
        enDetail: 'found it turned out much tastier than last time',
        category: 'Culture & Life',
        keyWord: { cn: '味道', py: 'wèidào', en: 'taste, flavor', hsk: 2 },
      },
      {
        titleCn: '计划周末旅行',
        titlePy: 'Jìhuà Zhōumò Lǚxíng',
        titleEn: 'Planning a Weekend Trip',
        verbObjTokens: [t('上网', 'shàngwǎng', 'go online', 2), t('查', 'chá', 'check', 2), t('车票', 'chēpiào', 'train tickets', 2), t('计划', 'jìhuà', 'plan', 2), t('短途旅行', 'duǎntú lǚxíng', 'a short trip', 3)],
        enAction: 'check train tickets online to plan a short trip',
        enPast: 'checked train tickets online to plan a short trip',
        detailTokens: [t('订好了', 'dìnghǎo le', 'booked', 2), t('靠窗的', 'kàochuāng de', 'window', 3), t('早班座位', 'zǎobān zuòwèi', 'morning seats', 2)],
        enDetail: 'booked morning window seats ahead of time',
        category: 'Dialogue',
        keyWord: { cn: '计划', py: 'jìhuà', en: 'to plan; plan', hsk: 2 },
      },
      {
        titleCn: '参观博物馆',
        titlePy: 'Cānguān Bówùguǎn',
        titleEn: 'Visiting the History Museum',
        verbObjTokens: [t('参观', 'cānguān', 'visit, tour', 2), t('历史', 'lìshǐ', 'history', 2), t('展览', 'zhǎnlǎn', 'exhibition', 3)],
        enAction: 'tour a local history exhibition',
        enPast: 'toured a local history exhibition',
        detailTokens: [t('认真', 'rènzhēn', 'carefully', 2), t('听了', 'tīng le', 'listened to', 1), t('讲解员的', 'jiǎngjiěyuán de', 'the guide’s', 3), t('介绍', 'jièshào', 'introduction', 2)],
        enDetail: 'listened closely to the museum guide’s stories',
        category: 'Culture & Life',
        keyWord: { cn: '参观', py: 'cānguān', en: 'to visit, tour', hsk: 2 },
      },
      {
        titleCn: '整理房间',
        titlePy: 'Zhěnglǐ Fángjiān',
        titleEn: 'Tidying Up the Study Desk',
        verbObjTokens: [t('打扫', 'dǎsǎo', 'clean', 2), t('房间', 'fángjiān', 'the room', 2), t('整理', 'zhěnglǐ', 'organize', 3), t('旧书', 'jiùshū', 'old books', 2)],
        enAction: 'clean the room and organize old books',
        enPast: 'cleaned the room and organized old books',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 3), t('不用的', 'bú yòng de', 'unused', 2), t('书', 'shū', 'books', 1), t('送给了', 'sòng gěi le', 'donated to', 2), t('邻居', 'línjū', 'neighbors', 3)],
        enDetail: 'passed unused books along to neighbors',
        category: 'Short Story',
        keyWord: { cn: '房间', py: 'fángjiān', en: 'room', hsk: 2 },
      },
      {
        titleCn: '看篮球比赛',
        titlePy: 'Kàn Lánqiú Bǐsài',
        titleEn: 'Watching a Basketball Match',
        verbObjTokens: [t('和', 'hé', 'with', 1), t('朋友', 'péngyou', 'friends', 1), t('一起', 'yìqǐ', 'together', 1), t('看', 'kàn', 'watch', 1), t('篮球比赛', 'lánqiú bǐsài', 'a basketball game', 2)],
        enAction: 'watch a basketball game with friends',
        enPast: 'watched a basketball game with friends',
        detailTokens: [t('最后', 'zuìhòu', 'at the very end', 2), t('两队', 'liǎng duì', 'both teams', 2), t('打得', 'dǎ de', 'played', 2), t('非常精彩', 'fēicháng jīngcǎi', 'thrillingly well', 3)],
        enDetail: 'cheered through a thrilling final minute',
        category: 'Short Story',
        keyWord: { cn: '比赛', py: 'bǐsài', en: 'match, competition', hsk: 2 },
      },
      {
        titleCn: '去医院看朋友',
        titlePy: 'Qù Yīyuàn Kàn Péngyou',
        titleEn: 'Bringing Soup to a Friend',
        verbObjTokens: [t('带了', 'dài le', 'brought', 2), t('热汤', 'rètāng', 'hot soup', 2), t('看望', 'kànwàng', 'visit', 3), t('感冒的', 'gǎnmào de', 'who caught a cold', 2), t('同事', 'tóngshì', 'a coworker', 2)],
        enAction: 'bring warm soup to a coworker with a cold',
        enPast: 'brought warm soup to a coworker with a cold',
        detailTokens: [t('提醒', 'tíxǐng', 'reminded', 3), t('多喝', 'duō hē', 'to drink plenty of', 1), t('温水', 'wēnshuǐ', 'warm water', 2), t('好好休息', 'hǎohāo xiūxi', 'and rest well', 2)],
        enDetail: 'reminded them to drink warm water and rest well',
        category: 'Short Story',
        keyWord: { cn: '休息', py: 'xiūxi', en: 'to rest', hsk: 2 },
      },
      {
        titleCn: '练口语对话',
        titlePy: 'Liàn Kǒuyǔ Duìhuà',
        titleEn: 'Practicing Spoken Mandarin',
        verbObjTokens: [t('和', 'hé', 'with', 1), t('语伴', 'yǔbàn', 'a language partner', 3), t('练习', 'liànxí', 'practice', 2), t('日常', 'rìcháng', 'everyday', 3), t('对话', 'duìhuà', 'conversation', 2)],
        enAction: 'practice everyday Mandarin dialogue with a language partner',
        enPast: 'practiced everyday Mandarin dialogue with a language partner',
        detailTokens: [t('互相', 'hùxiāng', 'each other', 3), t('纠正了', 'jiūzhèng le', 'corrected', 3), t('声调', 'shēngdiào', 'tones', 3), t('和', 'hé', 'and', 1), t('语速', 'yǔsù', 'speaking pace', 3)],
        enDetail: 'helped each other polish tones and natural rhythm',
        category: 'Dialogue',
        keyWord: { cn: '对话', py: 'duìhuà', en: 'dialogue, conversation', hsk: 2 },
      },
      {
        titleCn: '逛花鸟市场',
        titlePy: 'Guàng Huāniǎo Shìchǎng',
        titleEn: 'Strolling the Flower Market',
        verbObjTokens: [t('挑', 'tiāo', 'pick out', 3), t('一盆', 'yì pén', 'a pot of', 3), t('绿色', 'lǜsè', 'green', 2), t('小植物', 'xiǎo zhíwù', 'small houseplant', 3)],
        enAction: 'pick out a small green plant for the windowsill',
        enPast: 'picked out a small green plant for the windowsill',
        detailTokens: [t('老板', 'lǎobǎn', 'the shopkeeper', 2), t('详细', 'xiángxì', 'in detail', 3), t('教了', 'jiāo le', 'taught', 2), t('怎么浇水', 'zěnme jiāoshuǐ', 'how to water it', 3)],
        enDetail: 'learned from the shopkeeper how often to water it',
        category: 'Culture & Life',
        keyWord: { cn: '绿色', py: 'lǜsè', en: 'green', hsk: 2 },
      },
    ],
    twists: [
      {
        problemTokens: [t('可是', 'kěshì', 'however', 2), t('半路上', 'bànlù shàng', 'halfway there', 3), t('公交车', 'gōngjiāochē', 'the bus', 2), t('堵车了', 'dǔchē le', 'got stuck in traffic', 3)],
        enProblem: 'halfway there, the bus got stuck in heavy traffic.',
        solutionTokens: [t('决定', 'juédìng', 'decided', 2), t('改坐', 'gǎizuò', 'switch to taking', 3), t('地铁', 'dìtiě', 'the subway', 2), t('准时', 'zhǔnshí', 'on time', 3), t('赶到了', 'gǎndào le', 'arrived', 3)],
        enSolution: 'switched to the subway and still arrived right on time.',
        solutionShortEn: 'Switched to the subway and arrived on time',
        stretchWord: { cn: '准时', py: 'zhǔnshí', en: 'on time, punctual', hsk: 3 },
      },
      {
        problemTokens: [t('天气', 'tiānqì', 'the weather', 1), t('比', 'bǐ', 'than', 2), t('预报的', 'yùbào de', 'forecasted', 3), t('冷得多', 'lěng de duō', 'much colder', 2)],
        enProblem: 'the weather turned out much colder than forecasted.',
        solutionTokens: [t('先', 'xiān', 'first', 2), t('买了', 'mǎi le', 'bought', 1), t('一杯热姜茶', 'yì bēi rè jiāngchá', 'a cup of hot ginger tea', 3), t('暖暖身子', 'nuǎnnuǎn shēnzi', 'to warm up', 3)],
        enSolution: 'bought a cup of hot ginger tea first to warm up.',
        solutionShortEn: 'Bought hot ginger tea to warm up',
        stretchWord: { cn: '预报', py: 'yùbào', en: 'forecast', hsk: 3 },
      },
      {
        problemTokens: [t('一开始', 'yì kāishǐ', 'at first', 2), t('方向', 'fāngxiàng', 'direction', 3), t('走反了', 'zǒufǎn le', 'went the wrong way', 3)],
        enProblem: 'walked in the wrong direction at first.',
        solutionTokens: [t('礼貌地', 'lǐmào de', 'politely', 3), t('向', 'xiàng', 'asked', 2), t('保安', 'bǎo’ān', 'a security guard', 3), t('打听了', 'dǎtīng le', 'inquired about', 3), t('近路', 'jìnlù', 'a shortcut', 3)],
        enSolution: 'politely asked a guard and discovered a faster shortcut.',
        solutionShortEn: 'Asked a guard and found a shortcut',
        stretchWord: { cn: '礼貌', py: 'lǐmào', en: 'polite', hsk: 3 },
      },
      {
        problemTokens: [t('原本', 'yuánběn', 'originally', 3), t('计划的', 'jìhuà de', 'planned', 2), t('那家店', 'nà jiā diàn', 'that shop', 2), t('刚好', 'gānghǎo', 'happened to be', 3), t('关门了', 'guānmén le', 'closed', 2)],
        enProblem: 'the originally planned shop happened to be closed.',
        solutionTokens: [t('拐进', 'guǎijìn', 'turned into', 3), t('隔壁', 'gébì', 'next-door', 3), t('小巷', 'xiǎoxiàng', 'small alley', 3), t('意外发现了', 'yìwài fāxiàn le', 'unexpectedly discovered', 3), t('更好的地方', 'gèng hǎo de dìfang', 'an even better spot', 2)],
        enSolution: 'turned into the next alley and stumbled upon an even better spot.',
        solutionShortEn: 'Found an even better spot in the next alley',
        stretchWord: { cn: '意外', py: 'yìwài', en: 'unexpected', hsk: 3 },
      },
      {
        problemTokens: [t('时间', 'shíjiān', 'time', 2), t('比', 'bǐ', 'than', 2), t('想象的', 'xiǎngxiàng de', 'imagined', 3), t('紧张', 'jǐnzhāng', 'tight', 3)],
        enProblem: 'the schedule was tighter than expected.',
        solutionTokens: [t('把', 'bǎ', 'disposal marker', 3), t('最重要的', 'zuì zhòngyào de', 'most important', 2), t('步骤', 'bùzhòu', 'steps', 3), t('先完成', 'xiān wánchéng', 'finished first', 3)],
        enSolution: 'completed the most important steps first without rushing.',
        solutionShortEn: 'Prioritized the most important steps first',
        stretchWord: { cn: '紧张', py: 'jǐnzhāng', en: 'tight, nervous', hsk: 3 },
      },
    ],
    insights: [
      {
        cnTokens: [t('提前', 'tíqián', 'in advance', 3), t('做好准备', 'zuòhǎo zhǔnbèi', 'prepare well', 2), t('事情', 'shìqing', 'things', 2), t('就会', 'jiù huì', 'will', 2), t('顺利得多', 'shùnlì de duō', 'go much more smoothly', 3)],
        en: 'Preparing in advance makes everything go much more smoothly.',
        takeawayShortEn: 'Preparing ahead makes plans go smoothly',
        grammarTag: '提前...就...',
      },
      {
        cnTokens: [t('有时候', 'yǒushíhou', 'sometimes', 2), t('小小的', 'xiǎoxiǎo de', 'small', 2), t('改变', 'gǎibiàn', 'changes', 3), t('会带来', 'huì dàilái', 'can bring', 3), t('惊喜', 'jīngxǐ', 'pleasant surprises', 3)],
        en: 'Sometimes small changes bring unexpected joy.',
        takeawayShortEn: 'Small changes can bring pleasant surprises',
        grammarTag: '会带来...',
      },
      {
        cnTokens: [t('只要', 'zhǐyào', 'as long as', 3), t('坚持', 'jiānchí', 'keep at it', 3), t('每周', 'měizhōu', 'every week', 2), t('就能', 'jiù néng', 'can soon', 2), t('看到变化', 'kàndào biànhuà', 'see real change', 3)],
        en: 'As long as you keep going, every week reveals real progress.',
        takeawayShortEn: 'Steady effort brings visible weekly growth',
        grammarTag: '只要...就...',
      },
      {
        cnTokens: [t('生活里', 'shēnghuó lǐ', 'in daily life', 2), t('慢慢', 'mànmàn', 'slowly', 2), t('体会', 'tǐhuì', 'savor, appreciate', 3), t('才更有意思', 'cái gèng yǒuyìsi', 'makes it far richer', 2)],
        en: 'Slowing down to savor everyday moments makes life far richer.',
        takeawayShortEn: 'Savoring small moments enriches daily life',
        grammarTag: '慢慢...才...',
      },
    ],
  },

  // ============================================================
  // HSK 3 BLUEPRINT
  // ============================================================
  3: {
    hskLevel: 3,
    nextLevel: 4,
    protagonists: [
      { cn: '沈默', py: 'Shěn Mò', en: 'Shen Mo', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '唐悦', py: 'Táng Yuè', en: 'Tang Yue', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陆凯', py: 'Lù Kǎi', en: 'Lu Kai', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '温晴', py: 'Wēn Qíng', en: 'Wen Qing', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '程航', py: 'Chéng Háng', en: 'Cheng Hang', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '江岚', py: 'Jiāng Lán', en: 'Jiang Lan', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '叶辰', py: 'Yè Chén', en: 'Ye Chen', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '罗琳', py: 'Luó Lín', en: 'Luo Lin', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '顾明', py: 'Gù Míng', en: 'Gu Ming', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '夏菲', py: 'Xià Fēi', en: 'Xia Fei', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '立秋那天下午', py: 'Lìqiū nà tiān xiàwǔ', en: 'on the afternoon of the Start of Autumn', hsk: 4 },
      { cn: '上周五下班后', py: 'shàng zhōuwǔ xiàbān hòu', en: 'after work last Friday', hsk: 3 },
      { cn: '新学期刚开始', py: 'xīn xuéqī gāng kāishǐ', en: 'just as the new semester began', hsk: 3 },
      { cn: '周末清晨六点', py: 'zhōumò qīngchén liù diǎn', en: 'at six on a weekend morning', hsk: 3 },
      { cn: '台风过境以后', py: 'táifēng guòjìng yǐhòu', en: 'after the storm passed', hsk: 4 },
      { cn: '端午节假期里', py: 'Duānwǔjié jiàqī lǐ', en: 'during the Dragon Boat holiday', hsk: 4 },
      { cn: '搬进新家第一周', py: 'bānjìn xīnjiā dì-yī zhōu', en: 'during the first week in a new apartment', hsk: 3 },
      { cn: '雨后的黄昏', py: 'yǔhòu de huánghūn', en: 'at dusk after the rain', hsk: 4 },
      { cn: '公司年度活动前', py: 'gōngsī niándù huódòng qián', en: 'before the company’s annual event', hsk: 4 },
      { cn: '冬至前的周末', py: 'Dōngzhì qián de zhōumò', en: 'on the weekend before Winter Solstice', hsk: 4 },
    ],
    places: [
      { cn: '老城区的胡同', py: 'lǎo chéngqū de hútòng', en: 'an old-town alley', hsk: 3, vibeCn: '宁静', vibePy: 'níngjìng', vibeEn: 'tranquil', vibeHsk: 4 },
      { cn: '社区公益图书馆', py: 'shèqū gōngyì túshūguǎn', en: 'the community public library', hsk: 4, vibeCn: '舒适', vibePy: 'shūshì', vibeEn: 'comfortable', vibeHsk: 4 },
      { cn: '江边骑行绿道', py: 'jiāngbiān qíxíng lǜdào', en: 'the riverside bike greenway', hsk: 3, vibeCn: '清爽', vibePy: 'qīngshuǎng', vibeEn: 'refreshing', vibeHsk: 4 },
      { cn: '创意手工坊', py: 'chuàngyì shǒugōngfāng', en: 'a creative craft studio', hsk: 4, vibeCn: '温馨', vibePy: 'wēnxīn', vibeEn: 'inviting', vibeHsk: 4 },
      { cn: '山脚下的民宿', py: 'shānjiǎo xià de mínsù', en: 'a guesthouse at the foot of the mountain', hsk: 4, vibeCn: '清幽', vibePy: 'qīngyōu', vibeEn: 'serene', vibeHsk: 4 },
      { cn: '城市植物园', py: 'chéngshì zhíwùyuán', en: 'the botanical garden', hsk: 3, vibeCn: '生机勃勃', vibePy: 'shēngjī bóbó', vibeEn: 'vibrant with life', vibeHsk: 4 },
      { cn: '旧书交换市集', py: 'jiùshū jiāohuàn shìjí', en: 'a used-book swap market', hsk: 4, vibeCn: '热闹', vibePy: 'rènao', vibeEn: 'lively', vibeHsk: 3 },
      { cn: '写字楼休息区', py: 'xiězìlóu xiūxiqū', en: 'the office building lounge', hsk: 3, vibeCn: '整齐', vibePy: 'zhěngqí', vibeEn: 'tidy', vibeHsk: 3 },
      { cn: '大学音乐厅', py: 'dàxué yīnyuètīng', en: 'the university concert hall', hsk: 3, vibeCn: '典雅', vibePy: 'diǎnyǎ', vibeEn: 'elegant', vibeHsk: 4 },
      { cn: '海边木栈道', py: 'hǎibiān mùzhàndào', en: 'the coastal wooden boardwalk', hsk: 4, vibeCn: '开阔', vibePy: 'kāikuò', vibeEn: 'wide open', vibeHsk: 4 },
    ],
    activities: [
      {
        titleCn: '参加志愿服务',
        titlePy: 'Cānjiā Zhìyuàn Fúwù',
        titleEn: 'Volunteering in the Community',
        verbObjTokens: [t('报名', 'bàomíng', 'sign up for', 3), t('参加', 'cānjiā', 'participate in', 3), t('社区', 'shèqū', 'community', 4), t('志愿活动', 'zhìyuàn huódòng', 'volunteer service', 4)],
        enAction: 'join a neighborhood volunteer event',
        enPast: 'joined a neighborhood volunteer event',
        detailTokens: [t('帮', 'bāng', 'helped', 2), t('老人', 'lǎorén', 'seniors', 2), t('学会了', 'xuéhuì le', 'learn to use', 2), t('线上挂号', 'xiànshàng guàhào', 'online clinic booking', 4)],
        enDetail: 'helped local seniors learn how to book clinic appointments online',
        category: 'Culture & Life',
        keyWord: { cn: '参加', py: 'cānjiā', en: 'to participate', hsk: 3 },
      },
      {
        titleCn: '学做手冲咖啡',
        titlePy: 'Xué Zuò Shǒuchōng Kāfēi',
        titleEn: 'Pour-Over Coffee Class',
        verbObjTokens: [t('体验', 'tǐyàn', 'experience', 4), t('手冲咖啡', 'shǒuchōng kāfēi', 'pour-over coffee', 4), t('入门课', 'rùménkè', 'an introductory workshop', 4)],
        enAction: 'take a pour-over coffee workshop',
        enPast: 'took a pour-over coffee workshop',
        detailTokens: [t('学会了', 'xuéhuì le', 'mastered', 2), t('控制', 'kòngzhì', 'controlling', 4), t('水温和时间', 'shuǐwēn hé shíjiān', 'water temperature and timing', 3)],
        enDetail: 'learned how water temperature and pouring speed shape flavor',
        category: 'Culture & Life',
        keyWord: { cn: '控制', py: 'kòngzhì', en: 'to control', hsk: 4 },
      },
      {
        titleCn: '养成晨跑习惯',
        titlePy: 'Yǎngchéng Chénpǎo Xíguàn',
        titleEn: 'Building a Morning Run Habit',
        verbObjTokens: [t('坚持', 'jiānchí', 'stick to', 4), t('每天', 'měitiān', 'daily', 1), t('慢跑', 'mànpǎo', 'jogging', 3), t('三十分钟', 'sānshí fēnzhōng', 'thirty minutes', 1)],
        enAction: 'stick to a thirty-minute morning jog',
        enPast: 'stuck to a thirty-minute morning jog',
        detailTokens: [t('精神', 'jīngshen', 'energy/spirit', 4), t('比', 'bǐ', 'than', 2), t('以前', 'yǐqián', 'before', 2), t('好多了', 'hǎo duō le', 'much better', 2)],
        enDetail: 'noticed daytime energy levels improved dramatically',
        category: 'Modern Essay',
        keyWord: { cn: '习惯', py: 'xíguàn', en: 'habit', hsk: 3 },
      },
      {
        titleCn: '交换喜欢的书',
        titlePy: 'Jiāohuàn Xǐhuan de Shū',
        titleEn: 'Swapping Favorite Books',
        verbObjTokens: [t('带着', 'dàizhe', 'bringing', 2), t('三本旧书', 'sān běn jiùshū', 'three old books', 2), t('和陌生人', 'hé mòshēngrén', 'with strangers', 4), t('交换阅读', 'jiāohuàn yuèdú', 'swap reads', 3)],
        enAction: 'swap three favorite books with fellow readers',
        enPast: 'swapped three favorite books with fellow readers',
        detailTokens: [t('每本书里', 'měi běn shū lǐ', 'inside every book', 2), t('都夹着', 'dōu jiāzhe', 'was tucked', 4), t('手写书评', 'shǒuxiě shūpíng', 'a handwritten review note', 4)],
        enDetail: 'found a thoughtful handwritten note tucked inside the swapped book',
        category: 'Short Story',
        keyWord: { cn: '交换', py: 'jiāohuàn', en: 'to exchange, swap', hsk: 3 },
      },
      {
        titleCn: '学习中国书法',
        titlePy: 'Xuéxí Zhōngguó Shūfǎ',
        titleEn: 'First Brush Calligraphy Lesson',
        verbObjTokens: [t('用', 'yòng', 'using', 1), t('毛笔', 'máobǐ', 'a calligraphy brush', 4), t('临摹', 'línmó', 'copy/trace', 4), t('楷书', 'kǎishū', 'regular script', 4)],
        enAction: 'practice regular script with an ink brush',
        enPast: 'practiced regular script with an ink brush',
        detailTokens: [t('体会到', 'tǐhuì dào', 'experienced', 4), t('一横一竖', 'yì héng yì shù', 'every horizontal and vertical stroke', 3), t('都要沉稳', 'dōu yào chénwěn', 'requires steady calm', 4)],
        enDetail: 'felt how every stroke demands calm breathing and patience',
        category: 'Culture & Life',
        keyWord: { cn: '毛笔', py: 'máobǐ', en: 'writing brush', hsk: 4 },
      },
      {
        titleCn: '准备汉语演讲',
        titlePy: 'Zhǔnbèi Hànyǔ Yǎnjiǎng',
        titleEn: 'Preparing a Mandarin Speech',
        verbObjTokens: [t('反复', 'fǎnfù', 'repeatedly', 4), t('修改', 'xiūgǎi', 'revise', 4), t('三分钟的', 'sān fēnzhōng de', 'a three-minute', 2), t('演讲稿', 'yǎnjiǎnggǎo', 'speech draft', 4)],
        enAction: 'revise and rehearse a three-minute Mandarin speech',
        enPast: 'revised and rehearsed a three-minute Mandarin speech',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 3), t('复杂的', 'fùzá de', 'complicated', 4), t('句子', 'jùzi', 'sentences', 3), t('改得更自然', 'gǎi de gèng zìrán', 'edited to sound more natural', 3)],
        enDetail: 'rewrote stiff sentences until they flowed naturally aloud',
        category: 'Short Story',
        keyWord: { cn: '修改', py: 'xiūgǎi', en: 'to revise, edit', hsk: 4 },
      },
      {
        titleCn: '制作陶瓷杯',
        titlePy: 'Zhìzuò Táocíbēi',
        titleEn: 'Throwing a Ceramic Mug',
        verbObjTokens: [t('亲手', 'qīnshǒu', 'with one’s own hands', 4), t('捏制', 'niēzhì', 'shape/mold', 4), t('一只', 'yì zhī', 'a', 3), t('陶瓷茶杯', 'táocí chábēi', 'ceramic teacup', 4)],
        enAction: 'shape a ceramic teacup on a pottery wheel',
        enPast: 'shaped a ceramic teacup on a pottery wheel',
        detailTokens: [t('虽然', 'suīrán', 'though', 2), t('杯口', 'bēikǒu', 'the rim', 3), t('不算完美', 'bú suàn wánměi', 'wasn’t flawless', 4), t('却独一无二', 'què dúyī-wú’èr', 'it was one of a kind', 4)],
        enDetail: 'loved its imperfect rim because it was truly one of a kind',
        category: 'Culture & Life',
        keyWord: { cn: '亲手', py: 'qīnshǒu', en: 'personally, by hand', hsk: 4 },
      },
      {
        titleCn: '记录旅行日记',
        titlePy: 'Jìlù Lǚxíng Rìjì',
        titleEn: 'Keeping a Travel Journal',
        verbObjTokens: [t('一边', 'yìbiān', 'while', 3), t('喝茶', 'hēchá', 'sipping tea', 1), t('一边', 'yìbiān', 'while', 3), t('写', 'xiě', 'writing', 1), t('旅行笔记', 'lǚxíng bǐjì', 'travel notes', 3)],
        enAction: 'write travel notes while sipping local tea',
        enPast: 'wrote travel notes while sipping local tea',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 3), t('沿途的', 'yántú de', 'along-the-way', 4), t('风景和对话', 'fēngjǐng hé duìhuà', 'scenery and conversations', 3), t('全记了下来', 'quán jì le xiàlái', 'recorded completely', 3)],
        enDetail: 'captured every small conversation and scene along the route',
        category: 'Short Story',
        keyWord: { cn: '风景', py: 'fēngjǐng', en: 'scenery, view', hsk: 3 },
      },
      {
        titleCn: '整理学习计划',
        titlePy: 'Zhěnglǐ Xuéxí Jìhuà',
        titleEn: 'Designing a Weekly Study Plan',
        verbObjTokens: [t('制定', 'zhìdìng', 'draw up', 4), t('一份', 'yí fèn', 'a', 3), t('清晰的', 'qīngxī de', 'clear', 4), t('阅读计划', 'yuèdú jìhuà', 'reading plan', 3)],
        enAction: 'design a structured weekly Mandarin reading plan',
        enPast: 'designed a structured weekly Mandarin reading plan',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 3), t('听力', 'tīnglì', 'listening', 3), t('和', 'hé', 'and', 1), t('语法', 'yǔfǎ', 'grammar', 3), t('结合在一起', 'jiéhé zài yìqǐ', 'combined together', 4)],
        enDetail: 'paired daily graded reading with listening and grammar drills',
        category: 'Modern Essay',
        keyWord: { cn: '清晰', py: 'qīngxī', en: 'clear, distinct', hsk: 4 },
      },
      {
        titleCn: '听一场民乐会',
        titlePy: 'Tīng Yì Chǎng Mínyuèhuì',
        titleEn: 'An Evening of Folk Music',
        verbObjTokens: [t('欣赏', 'xīnshǎng', 'appreciate', 4), t('一场', 'yì chǎng', 'a (performance)', 3), t('古筝', 'gǔzhēng', 'guzheng zither', 4), t('独奏会', 'dúzòuhuì', 'solo recital', 4)],
        enAction: 'attend a guzheng solo recital',
        enPast: 'attended a guzheng solo recital',
        detailTokens: [t('琴声', 'qínshēng', 'the music of the strings', 4), t('像', 'xiàng', 'like', 3), t('山间溪水', 'shānjiān xīshuǐ', 'a mountain stream', 4), t('一样清澈', 'yíyàng qīngchè', 'just as crystal clear', 4)],
        enDetail: 'marveled at notes flowing as clearly as a mountain stream',
        category: 'Culture & Life',
        keyWord: { cn: '欣赏', py: 'xīnshǎng', en: 'to appreciate, enjoy', hsk: 4 },
      },
    ],
    twists: [
      {
        problemTokens: [t('中途', 'zhōngtú', 'midway through', 4), t('遇到了', 'yùdào le', 'ran into', 3), t('一个', 'yígè', 'a', 1), t('意想不到的', 'yìxiǎngbúdào de', 'unexpected', 4), t('难题', 'nántí', 'difficulty', 4)],
        enProblem: 'encountered an unexpected snag midway through.',
        solutionTokens: [t('冷静', 'lěngjìng', 'calmly', 4), t('请教了', 'qǐngjiào le', 'consulted', 4), t('有经验的', 'yǒu jīngyàn de', 'experienced', 3), t('前辈', 'qiánbèi', 'a mentor', 4)],
        enSolution: 'stayed calm and asked an experienced mentor for advice.',
        solutionShortEn: 'Stayed calm and consulted an experienced mentor',
        stretchWord: { cn: '冷静', py: 'lěngjìng', en: 'calm, composed', hsk: 4 },
      },
      {
        problemTokens: [t('原本', 'yuánběn', 'originally', 4), t('以为', 'yǐwéi', 'assumed', 3), t('很快', 'hěn kuài', 'very quickly', 2), t('就能完成', 'jiù néng wánchéng', 'could finish', 3)],
        enProblem: 'initially assumed it would be finished in minutes.',
        solutionTokens: [t('放慢', 'fàngmàn', 'slowed down', 3), t('节奏', 'jiézòu', 'the pace', 4), t('一步步', 'yíbùbù', 'step by step', 3), t('把细节做好', 'bǎ xìjié zuòhǎo', 'got every detail right', 4)],
        enSolution: 'slowed down and perfected each detail step by step.',
        solutionShortEn: 'Slowed down and refined every detail step by step',
        stretchWord: { cn: '节奏', py: 'jiézòu', en: 'rhythm, pace', hsk: 4 },
      },
      {
        problemTokens: [t('周围', 'zhōuwéi', 'around', 3), t('一度', 'yídù', 'for a while', 4), t('变得', 'biànde', 'became', 3), t('有些吵闹', 'yǒuxiē chǎonào', 'somewhat noisy', 4)],
        enProblem: 'the surroundings briefly became quite noisy.',
        solutionTokens: [t('换到了', 'huàndào le', 'moved to', 3), t('靠窗的', 'kàochuāng de', 'a window-side', 3), t('安静角落', 'ānjìng jiǎoluò', 'quiet corner', 4)],
        enSolution: 'moved to a quiet corner by the window.',
        solutionShortEn: 'Moved to a quiet corner by the window',
        stretchWord: { cn: '角落', py: 'jiǎoluò', en: 'corner', hsk: 4 },
      },
      {
        problemTokens: [t('第一次', 'dì-yī cì', 'the first time', 2), t('尝试时', 'chángshì shí', 'when trying', 4), t('效果', 'xiàoguǒ', 'the result', 4), t('并不理想', 'bìng bù lǐxiǎng', 'was far from ideal', 4)],
        enProblem: 'the very first attempt fell short of expectations.',
        solutionTokens: [t('没有', 'méiyǒu', 'did not', 1), t('放弃', 'fàngqì', 'give up', 4), t('而是', 'érshì', 'but instead', 4), t('调整了', 'tiáozhěng le', 'adjusted', 4), t('方法', 'fāngfǎ', 'the approach', 3)],
        enSolution: 'did not give up, and instead adjusted the method for a second try.',
        solutionShortEn: 'Adjusted the method instead of giving up',
        stretchWord: { cn: '调整', py: 'tiáozhěng', en: 'to adjust', hsk: 4 },
      },
      {
        problemTokens: [t('临近结束时', 'línjìn jiéshù shí', 'near the end', 4), t('才发现', 'cái fāxiàn', 'realized', 3), t('漏掉了', 'lòudiào le', 'had missed', 4), t('关键一步', 'guānjiàn yíbù', 'a key step', 4)],
        enProblem: 'nearly at the finish line, noticed a crucial step had been skipped.',
        solutionTokens: [t('立刻', 'lìkè', 'immediately', 4), t('补上了', 'bǔshàng le', 'filled in', 4), t('遗漏的部分', 'yílòu de bùfen', 'the missing part', 4)],
        enSolution: 'promptly filled in the missing step before wrapping up.',
        solutionShortEn: 'Immediately completed the missed step',
        stretchWord: { cn: '关键', py: 'guānjiàn', en: 'crucial, key', hsk: 4 },
      },
    ],
    insights: [
      {
        cnTokens: [t('只要', 'zhǐyào', 'as long as', 3), t('把', 'bǎ', 'disposal marker', 3), t('目标', 'mùbiāo', 'goals', 4), t('拆小', 'chāixiǎo', 'break down', 4), t('执行起来', 'zhíxíng qǐlái', 'carrying them out', 4), t('就会越来越轻松', 'jiù huì yuèláiyuè qīngsōng', 'gets easier and easier', 3)],
        en: 'Breaking a goal into smaller steps makes carrying it out easier and easier.',
        takeawayShortEn: 'Breaking big goals into small steps makes them manageable',
        grammarTag: '把... + 越来越...',
      },
      {
        cnTokens: [t('真正', 'zhēnzhèng', 'truly', 4), t('让人成长的', 'ràng rén chéngzhǎng de', 'what helps us grow', 4), t('往往是', 'wǎngwǎng shì', 'is often', 4), t('解决问题的过程', 'jiějué wèntí de guòchéng', 'the process of solving problems', 3)],
        en: 'What truly builds growth is the process of working through each problem.',
        takeawayShortEn: 'Working through challenges drives real growth',
        grammarTag: '往往是...',
      },
      {
        cnTokens: [t('不但', 'búdàn', 'not only', 4), t('收获了', 'shōuhuò le', 'gained', 4), t('实用技能', 'shíyòng jìnéng', 'practical skills', 4), t('而且', 'érqiě', 'but also', 4), t('结识了新朋友', 'jiéshí le xīn péngyou', 'made new friends', 4)],
        en: 'Not only did it build practical skills, it also led to new friendships.',
        takeawayShortEn: 'Gained both practical skills and new friends',
        grammarTag: '不但...而且...',
      },
      {
        cnTokens: [t('把', 'bǎ', 'disposal marker', 3), t('专注', 'zhuānzhù', 'focus', 4), t('留给', 'liúgěi', 'reserve for', 3), t('热爱的事情', 'rè’ài de shìqing', 'things you love', 4), t('时间', 'shíjiān', 'time', 2), t('才更有意义', 'cái gèng yǒu yìyì', 'becomes truly meaningful', 4)],
        en: 'Saving your focus for what you genuinely care about makes time far more meaningful.',
        takeawayShortEn: 'Focusing on meaningful pursuits enriches time',
        grammarTag: '把...留给...',
      },
    ],
  },

  // ============================================================
  // HSK 4 BLUEPRINT
  // ============================================================
  4: {
    hskLevel: 4,
    nextLevel: 5,
    protagonists: [
      { cn: '方舟', py: 'Fāng Zhōu', en: 'Fang Zhou', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '林舒', py: 'Lín Shū', en: 'Lin Shu', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '宋明哲', py: 'Sòng Míngzhé', en: 'Song Mingzhe', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '许嘉宁', py: 'Xǔ Jiāníng', en: 'Xu Jianing', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陈默然', py: 'Chén Mòrán', en: 'Chen Moran', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '周思琪', py: 'Zhōu Sīqí', en: 'Zhou Siqi', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '梁宇', py: 'Liáng Yǔ', en: 'Liang Yu', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '韩若冰', py: 'Hán Ruòbīng', en: 'Han Ruobing', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '吴致远', py: 'Wú Zhìyuǎn', en: 'Wu Zhiyuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '叶知秋', py: 'Yè Zhīqiū', en: 'Ye Zhiqiu', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '今年春天', py: 'jīnnián chūntiān', en: 'this spring', hsk: 3 },
      { cn: '项目启动前夕', py: 'xiàngmù qǐdòng qiánxī', en: 'on the eve of the project launch', hsk: 5 },
      { cn: '连续加班一周后', py: 'liánxù jiābān yì zhōu hòu', en: 'after a week of overtime', hsk: 4 },
      { cn: '秋高气爽的周末', py: 'qiūgāo-qìshuǎng de zhōumò', en: 'on a crisp autumn weekend', hsk: 5 },
      { cn: '毕业后的第二年', py: 'bìyè hòu de dì-èr nián', en: 'in the second year after graduation', hsk: 4 },
      { cn: '出差回程的列车上', py: 'chūchāi huíchéng de lièchē shàng', en: 'on the return train from a business trip', hsk: 4 },
      { cn: '春节返乡期间', py: 'Chūnjié fǎnxiāng qījiān', en: 'while visiting home for Spring Festival', hsk: 4 },
      { cn: '梅雨季节的午后', py: 'méiyǔ jìjié de wǔhòu', en: 'on a rainy-season afternoon', hsk: 5 },
      { cn: '季度复盘会议后', py: 'jìdù fùpán huìyì hòu', en: 'after the quarterly review meeting', hsk: 5 },
      { cn: '城市马拉松前一个月', py: 'chéngshì mǎlāsōng qián yí ge yuè', en: 'a month before the city marathon', hsk: 4 },
    ],
    places: [
      { cn: '城郊的生态农场', py: 'chéngjiāo de shēngtài nóngchǎng', en: 'a suburban eco-farm', hsk: 5, vibeCn: '开阔', vibePy: 'kāikuò', vibeEn: 'expansive', vibeHsk: 4 },
      { cn: '独立设计书店', py: 'dúlì shèjì shūdiàn', en: 'an independent design bookstore', hsk: 4, vibeCn: '雅致', vibePy: 'yǎzhì', vibeEn: 'refined', vibeHsk: 5 },
      { cn: '科技园共享办公区', py: 'kējìyuán gòngxiǎng bàngōngqū', en: 'a tech-park coworking hub', hsk: 4, vibeCn: '高效', vibePy: 'gāoxiào', vibeEn: 'efficient', vibeHsk: 5 },
      { cn: '运河边的文化街区', py: 'yùnhébiān de wénhuà jiēqū', en: 'a canal-side cultural district', hsk: 4, vibeCn: '充满韵味', vibePy: 'chōngmǎn yùnwèi', vibeEn: 'full of charm', vibeHsk: 5 },
      { cn: '市博物馆特展厅', py: 'shì bówùguǎn tèzhǎntīng', en: 'the city museum’s special gallery', hsk: 4, vibeCn: '庄重', vibePy: 'zhuāngzhòng', vibeEn: 'dignified', vibeHsk: 5 },
      { cn: '高新区的青年社区', py: 'gāoxīnqū de qīngnián shèqū', en: 'a young professionals’ neighborhood', hsk: 4, vibeCn: '充满活力', vibePy: 'chōngmǎn huólì', vibeEn: 'energetic', vibeHsk: 4 },
      { cn: '大学创新实验室', py: 'dàxué chuàngxīn shíyànshì', en: 'a university innovation lab', hsk: 4, vibeCn: '严谨', vibePy: 'yánjǐn', vibeEn: 'rigorous', vibeHsk: 5 },
      { cn: '江南水乡古镇', py: 'Jiāngnán shuǐxiāng gǔzhèn', en: 'a Jiangnan canal town', hsk: 5, vibeCn: '恬静', vibePy: 'tiánjìng', vibeEn: 'serene', vibeHsk: 5 },
      { cn: '社区环保驿站', py: 'shèqū huánbǎo yìzhàn', en: 'a neighborhood recycling station', hsk: 4, vibeCn: '井井有条', vibePy: 'jǐngjǐng-yǒutiáo', vibeEn: 'well-organized', vibeHsk: 5 },
      { cn: '剧场排练厅', py: 'jùchǎng páiliàntīng', en: 'a theater rehearsal hall', hsk: 4, vibeCn: '专注', vibePy: 'zhuānzhù', vibeEn: 'focused', vibeHsk: 4 },
    ],
    activities: [
      {
        titleCn: '发起旧物循环计划',
        titlePy: 'Fāqǐ Jiùwù Xúnhuán Jìhuà',
        titleEn: 'Launching a Reuse Initiative',
        verbObjTokens: [t('组织', 'zǔzhī', 'organize', 4), t('邻居们', 'línjūmen', 'neighbors', 3), t('开展', 'kāizhǎn', 'launch', 5), t('闲置物品交换', 'xiánzhì wùpǐn jiāohuàn', 'an unused-item exchange', 5)],
        enAction: 'organize a neighborhood reuse exchange',
        enPast: 'organized a neighborhood reuse exchange',
        detailTokens: [t('短短', 'duǎnduǎn', 'in just', 4), t('两小时', 'liǎng xiǎoshí', 'two hours', 2), t('就有', 'jiù yǒu', 'already had', 2), t('八十多件物品', 'bāshí duō jiàn wùpǐn', 'over eighty items', 4), t('找到新主人', 'zhǎodào xīn zhǔrén', 'find new owners', 4)],
        enDetail: 'helped over eighty household items find new homes in two hours',
        category: 'Culture & Life',
        keyWord: { cn: '组织', py: 'zǔzhī', en: 'to organize', hsk: 4 },
      },
      {
        titleCn: '筹备跨界读书会',
        titlePy: 'Chóubèi Kuàjiè Dúshūhuì',
        titleEn: 'Hosting a Reading Salon',
        verbObjTokens: [t('主持', 'zhǔchí', 'host', 4), t('一场', 'yì chǎng', 'a', 3), t('关于城市历史', 'guānyú chéngshì lìshǐ', 'on urban history', 4), t('的读书沙龙', 'de dúshū shālóng', 'reading salon', 5)],
        enAction: 'host an urban-history reading salon',
        enPast: 'hosted an urban-history reading salon',
        detailTokens: [t('来自', 'láizì', 'coming from', 4), t('不同行业的', 'bùtóng hángyè de', 'different professions', 4), t('读者', 'dúzhě', 'readers', 4), t('热烈交流观点', 'rèliè jiāoliú guāndiǎn', 'exchanged lively viewpoints', 4)],
        enDetail: 'sparked lively exchanges among readers from diverse professions',
        category: 'Culture & Life',
        keyWord: { cn: '交流', py: 'jiāoliú', en: 'to exchange, communicate', hsk: 4 },
      },
      {
        titleCn: '尝试无手机周末',
        titlePy: 'Chángshì Wú Shǒujī Zhōumò',
        titleEn: 'A Screen-Free Weekend',
        verbObjTokens: [t('尝试', 'chángshì', 'try out', 4), t('度过', 'dùguò', 'spend', 4), t('完全不刷', 'wánquán bù shuā', 'without scrolling', 4), t('社交媒体的两天', 'shèjiāo méitǐ de liǎng tiān', 'social media for two days', 5)],
        enAction: 'spend two full days away from social media feeds',
        enPast: 'spent two full days away from social media feeds',
        detailTokens: [t('不仅', 'bùjǐn', 'not only', 4), t('读完了', 'dúwán le', 'finished reading', 2), t('半本小说', 'bàn běn xiǎoshuō', 'half a novel', 4), t('睡眠质量也提高', 'shuìmián zhìliàng yě tígāo', 'sleep quality also improved', 4)],
        enDetail: 'finished half a novel and slept far better than usual',
        category: 'Modern Essay',
        keyWord: { cn: '质量', py: 'zhìliàng', en: 'quality', hsk: 4 },
      },
      {
        titleCn: '调研本地非遗技艺',
        titlePy: 'Diàoyán Běndì Fēiyí Jìyì',
        titleEn: 'Documenting Local Heritage',
        verbObjTokens: [t('采访', 'cǎifǎng', 'interview', 4), t('从事', 'cóngshì', 'engaged in', 5), t('木版年画的', 'mùbǎn niánhuà de', 'woodblock printmaking', 5), t('老匠人', 'lǎo jiàngrén', 'master artisan', 5)],
        enAction: 'interview a master woodblock printmaker',
        enPast: 'interviewed a master woodblock printmaker',
        detailTokens: [t('用镜头', 'yòng jìngtóu', 'through a camera lens', 5), t('记录下', 'jìlù xià', 'documented', 4), t('刻版与上色', 'kèbǎn yǔ shàngsè', 'carving and coloring', 5), t('的全过程', 'de quán guòchéng', 'the entire craft process', 4)],
        enDetail: 'documented every stage of carving and hand-coloring on camera',
        category: 'Culture & Life',
        keyWord: { cn: '采访', py: 'cǎifǎng', en: 'to interview', hsk: 4 },
      },
      {
        titleCn: '优化团队协作流程',
        titlePy: 'Yōuhuà Tuánduì Xiézuò Liúchéng',
        titleEn: 'Streamlining Team Workflow',
        verbObjTokens: [t('重新梳理', 'chóngxīn shūlǐ', 'reorganize', 5), t('跨部门', 'kuà bùmén', 'cross-department', 5), t('沟通', 'gōutōng', 'communication', 4), t('机制', 'jīzhì', 'workflow', 5)],
        enAction: 'redesign the cross-department communication workflow',
        enPast: 'redesigned the cross-department communication workflow',
        detailTokens: [t('把', 'bǎ', 'disposal marker', 3), t('每周例会', 'měizhōu lìhuì', 'weekly sync meetings', 4), t('缩短了一半', 'suōduǎn le yíbàn', 'cut in half', 4), t('效率反而更高', 'xiàolǜ fǎn’ér gèng gāo', 'yet boosted output', 4)],
        enDetail: 'cut weekly meeting time in half while raising delivery clarity',
        category: 'Modern Essay',
        keyWord: { cn: '效率', py: 'xiàolǜ', en: 'efficiency', hsk: 4 },
      },
      {
        titleCn: '学习急救与安全课',
        titlePy: 'Xuéxí Jíjiù yǔ Ānquán Kè',
        titleEn: 'Community First-Aid Training',
        verbObjTokens: [t('参加', 'cānjiā', 'attend', 3), t('红十字会', 'Hóngshízìhuì', 'Red Cross', 4), t('组织的', 'zǔzhī de', 'organized', 4), t('实用急救培训', 'shíyòng jíjiù péixùn', 'practical first-aid training', 5)],
        enAction: 'complete practical community first-aid training',
        enPast: 'completed practical community first-aid training',
        detailTokens: [t('通过', 'tōngguò', 'through', 4), t('模拟演练', 'mónǐ yǎnliàn', 'hands-on simulations', 5), t('掌握了', 'zhǎngwò le', 'mastered', 4), t('关键技能', 'guānjiàn jìnéng', 'critical life-saving skills', 4)],
        enDetail: 'practiced hands-on simulations until every step felt natural',
        category: 'Culture & Life',
        keyWord: { cn: '掌握', py: 'zhǎngwò', en: 'to master, grasp', hsk: 4 },
      },
      {
        titleCn: '体验有机农耕日',
        titlePy: 'Tǐyàn Yǒujī Nónggēng Rì',
        titleEn: 'A Day of Organic Farming',
        verbObjTokens: [t('跟着', 'gēnzhe', 'following', 3), t('农艺师', 'nóngyìshī', 'an agronomist', 5), t('采摘', 'cǎizhāi', 'harvest', 5), t('当季蔬菜', 'dāngjì shūcài', 'seasonal vegetables', 4)],
        enAction: 'harvest seasonal vegetables alongside an agronomist',
        enPast: 'harvested seasonal vegetables alongside an agronomist',
        detailTokens: [t('真正理解了', 'zhēnzhèng lǐjiě le', 'truly understood', 4), t('顺应节气', 'shùnyìng jiéqì', 'following solar terms', 5), t('耕作的智慧', 'gēngzuò de zhìhuì', 'agricultural wisdom', 5)],
        enDetail: 'gained firsthand respect for farming in tune with the seasons',
        category: 'Culture & Life',
        keyWord: { cn: '理解', py: 'lǐjiě', en: 'to understand', hsk: 4 },
      },
      {
        titleCn: '录制双语播客',
        titlePy: 'Lùzhì Shuāngyǔ Bōkè',
        titleEn: 'Recording a Bilingual Podcast',
        verbObjTokens: [t('和', 'hé', 'with', 1), t('搭档', 'dādàng', 'a co-host', 5), t('录制', 'lùzhì', 'record', 5), t('一期', 'yì qī', 'an episode of', 4), t('文化播客', 'wénhuà bōkè', 'a culture podcast', 4)],
        enAction: 'record a bilingual culture podcast episode',
        enPast: 'recorded a bilingual culture podcast episode',
        detailTokens: [t('探讨了', 'tàntǎo le', 'explored', 5), t('年轻人', 'niánqīngrén', 'young people’s', 3), t('如何平衡', 'rúhé pínghéng', 'how to balance', 4), t('工作与生活', 'gōngzuò yǔ shēnghuó', 'work and life', 3)],
        enDetail: 'explored how young professionals balance ambition and rest',
        category: 'Dialogue',
        keyWord: { cn: '平衡', py: 'pínghéng', en: 'to balance; balance', hsk: 4 },
      },
      {
        titleCn: '筹划低碳徒步',
        titlePy: 'Chóuhuà Dītàn Túbù',
        titleEn: 'Organizing a Low-Carbon Hike',
        verbObjTokens: [t('带队', 'dàiduì', 'lead a group on', 4), t('走完', 'zǒuwán', 'complete', 3), t('十二公里', 'shí’èr gōnglǐ', 'twelve kilometers of', 3), t('森林步道', 'sēnlín bùdào', 'forest trail', 4)],
        enAction: 'lead a twelve-kilometer low-carbon forest hike',
        enPast: 'led a twelve-kilometer low-carbon forest hike',
        detailTokens: [t('大家', 'dàjiā', 'everyone', 1), t('自带水壶', 'zìdài shuǐhú', 'brought reusable bottles', 4), t('做到了', 'zuòdào le', 'achieved', 4), t('零垃圾出行', 'líng lājī chūxíng', 'zero-waste hiking', 4)],
        enDetail: 'achieved a completely zero-waste outing with reusable gear',
        category: 'Culture & Life',
        keyWord: { cn: '森林', py: 'sēnlín', en: 'forest', hsk: 4 },
      },
      {
        titleCn: '打磨公开演讲',
        titlePy: 'Dǎmó Gōngkāi Yǎnjiǎng',
        titleEn: 'Polishing a Public Presentation',
        verbObjTokens: [t('站在', 'zhàn zài', 'standing on', 3), t('舞台上', 'wǔtái shàng', 'the stage', 4), t('分享', 'fēnxiǎng', 'share', 4), t('跨文化经历', 'kuàwénhuà jīnglì', 'cross-cultural experiences', 4)],
        enAction: 'share cross-cultural stories on stage',
        enPast: 'shared cross-cultural stories on stage',
        detailTokens: [t('用', 'yòng', 'using', 1), t('真实的例子', 'zhēnshí de lìzi', 'authentic examples', 4), t('打动了', 'dǎdòng le', 'moved', 4), t('全场观众', 'quánchǎng guānzhòng', 'the entire audience', 4)],
        enDetail: 'won over the entire hall with sincere personal stories',
        category: 'Short Story',
        keyWord: { cn: '分享', py: 'fēnxiǎng', en: 'to share', hsk: 4 },
      },
    ],
    twists: [
      {
        problemTokens: [t('然而', 'rán’ér', 'however', 5), t('报名人数', 'bàomíng rénshù', 'sign-up numbers', 4), t('远远超过', 'yuǎnyuǎn chāoguò', 'far exceeded', 4), t('原定规模', 'yuándìng guīmó', 'the original capacity', 5)],
        enProblem: 'attendance far exceeded the original venue capacity.',
        solutionTokens: [t('临时', 'línshí', 'on short notice', 4), t('协调了', 'xiétiáo le', 'coordinated', 5), t('更大的场地', 'gèng dà de chǎngdì', 'a larger space', 4), t('保证', 'bǎozhèng', 'ensuring', 4), t('每人都能参与', 'měirén dōu néng cānyù', 'everyone could join', 4)],
        enSolution: 'coordinated a larger room on short notice so nobody was turned away.',
        solutionShortEn: 'Arranged a larger venue so everyone could participate',
        stretchWord: { cn: '协调', py: 'xiétiáo', en: 'to coordinate', hsk: 5 },
      },
      {
        problemTokens: [t('讨论中', 'tǎolùn zhōng', 'during discussion', 4), t('几位成员', 'jǐ wèi chéngyuán', 'several members', 5), t('产生了', 'chǎnshēng le', 'developed', 4), t('明显分歧', 'míngxiǎn fēnqí', 'clear disagreements', 5)],
        enProblem: 'sharp disagreements emerged among team members.',
        solutionTokens: [t('先', 'xiān', 'first', 2), t('倾听', 'qīngtīng', 'listened closely to', 5), t('各方诉求', 'gèfāng sùqiú', 'each side’s concerns', 5), t('再找出', 'zài zhǎochū', 'then found', 3), t('折中方案', 'zhézhōng fāng’àn', 'a balanced compromise', 5)],
        enSolution: 'listened patiently to every perspective and crafted a balanced compromise.',
        solutionShortEn: 'Listened to every side and found a compromise',
        stretchWord: { cn: '分歧', py: 'fēnqí', en: 'divergence, disagreement', hsk: 5 },
      },
      {
        problemTokens: [t('由于', 'yóuyú', 'due to', 4), t('设备', 'shèbèi', 'equipment', 5), t('突发故障', 'tūfā gùzhàng', 'a sudden malfunction', 5), t('进度', 'jìndù', 'progress', 5), t('一度受阻', 'yídù shòuzǔ', 'temporarily stalled', 5)],
        enProblem: 'a sudden equipment glitch briefly stalled everything.',
        solutionTokens: [t('立刻启用', 'lìkè qǐyòng', 'immediately switched to', 5), t('备用方案', 'bèiyòng fāng’àn', 'the backup plan', 5), t('顺利化解', 'shùnlì huàjiě', 'smoothly resolved', 5), t('危机', 'wēijī', 'the hiccup', 5)],
        enSolution: 'activated the backup plan immediately and kept everything running smoothly.',
        solutionShortEn: 'Switched to the backup plan smoothly',
        stretchWord: { cn: '故障', py: 'gùzhàng', en: 'malfunction, fault', hsk: 5 },
      },
      {
        problemTokens: [t('起初', 'qǐchū', 'initially', 5), t('不少人', 'bùshǎo rén', 'quite a few people', 3), t('对效果', 'duì xiàoguǒ', 'about the outcome', 4), t('持怀疑态度', 'chí huáiyí tàidu', 'were skeptical', 4)],
        enProblem: 'many onlookers were skeptical at the outset.',
        solutionTokens: [t('用', 'yòng', 'using', 1), t('清晰的成果', 'qīngxī de chéngguǒ', 'tangible results', 5), t('和透明数据', 'hé tòumíng shùjù', 'and transparent data', 5), t('赢得了信任', 'yíngdé le xìnrèn', 'won over their trust', 4)],
        enSolution: 'won over skeptics through tangible results and open data.',
        solutionShortEn: 'Earned trust through clear, measurable results',
        stretchWord: { cn: '透明', py: 'tòumíng', en: 'transparent', hsk: 5 },
      },
      {
        problemTokens: [t('天气突变', 'tiānqì tūbiàn', 'a sudden weather shift', 4), t('打乱了', 'dǎluàn le', 'disrupted', 5), t('原本的户外安排', 'yuánběn de hùwài ānpái', 'the original outdoor schedule', 4)],
        enProblem: 'a sudden storm disrupted the outdoor schedule.',
        solutionTokens: [t('迅速', 'xùnsù', 'swiftly', 5), t('将活动', 'jiāng huódòng', 'the event', 5), t('转入室内', 'zhuǎnrù shìnèi', 'moved indoors', 4), t('气氛反而更融洽', 'qìfēn fǎn’ér gèng róngqià', 'making the mood even warmer', 5)],
        enSolution: 'moved the gathering indoors, which made the atmosphere even closer.',
        solutionShortEn: 'Shifted indoors swiftly with an even warmer mood',
        stretchWord: { cn: '迅速', py: 'xùnsù', en: 'rapidly, swiftly', hsk: 5 },
      },
    ],
    insights: [
      {
        cnTokens: [t('既然', 'jìrán', 'since', 4), t('选择了', 'xuǎnzé le', 'chose', 3), t('值得做的事', 'zhídé zuò de shì', 'something worthwhile', 4), t('就应该', 'jiù yīnggāi', 'one ought to', 2), t('踏实坚持到底', 'tāshi jiānchí dàodǐ', 'see it through steadily', 5)],
        en: 'Once you choose something worthwhile, seeing it through steadily pays off.',
        takeawayShortEn: 'Committed follow-through makes worthwhile projects succeed',
        grammarTag: '既然...就...',
      },
      {
        cnTokens: [t('良好的沟通', 'liánghǎo de gōutōng', 'healthy communication', 4), t('不但', 'búdàn', 'not only', 4), t('能减少误会', 'néng jiǎnshǎo wùhuì', 'reduces misunderstandings', 4), t('而且', 'érqiě', 'but also', 4), t('激发新灵感', 'jīfā xīn línggǎn', 'sparks fresh ideas', 5)],
        en: 'Clear communication not only prevents misunderstandings, it sparks new ideas.',
        takeawayShortEn: 'Good communication prevents friction and sparks ideas',
        grammarTag: '不但...而且...',
      },
      {
        cnTokens: [t('主动', 'zhǔdòng', 'proactively', 4), t('走出舒适区', 'zǒuchū shūshìqū', 'stepping outside one’s comfort zone', 5), t('常常带来', 'chángcháng dàilái', 'often brings', 3), t('意料之外的收获', 'yìliào zhī wài de shōuhuò', 'unexpected rewards', 5)],
        en: 'Stepping outside your comfort zone often yields unexpected rewards.',
        takeawayShortEn: 'Stepping out of comfort zones brings growth',
        grammarTag: '主动...',
      },
      {
        cnTokens: [t('把复杂的事', 'bǎ fùzá de shì', 'complex matters', 4), t('讲得通俗易懂', 'jiǎng de tōngsú-yìdǒng', 'explained clearly and plainly', 5), t('本身就是一种能力', 'běnshēn jiù shì yì zhǒng nénglì', 'is a valuable skill in itself', 4)],
        en: 'Explaining complex ideas simply is a remarkable skill in itself.',
        takeawayShortEn: 'Clarity of explanation is a core strength',
        grammarTag: '把...讲得...',
      },
    ],
  },

  // ============================================================
  // HSK 5 BLUEPRINT
  // ============================================================
  5: {
    hskLevel: 5,
    nextLevel: 6,
    protagonists: [
      { cn: '沈砚', py: 'Shěn Yàn', en: 'Shen Yan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '林清歌', py: 'Lín Qīnggē', en: 'Lin Qingge', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陆川', py: 'Lù Chuān', en: 'Lu Chuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '苏禾', py: 'Sū Hé', en: 'Su He', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '顾远山', py: 'Gù Yuǎnshān', en: 'Gu Yuanshan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '秦婉', py: 'Qín Wǎn', en: 'Qin Wan', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '周明轩', py: 'Zhōu Míngxuān', en: 'Zhou Mingxuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '谢知微', py: 'Xiè Zhīwēi', en: 'Xie Zhiwei', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '江屿', py: 'Jiāng Yǔ', en: 'Jiang Yu', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '白素心', py: 'Bái Sùxīn', en: 'Bai Suxin', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '深秋微凉的清晨', py: 'shēnqiū wēiliáng de qīngchén', en: 'on a crisp late-autumn morning', hsk: 5 },
      { cn: '行业转型期的关键节点', py: 'hángyè zhuǎnxíngqī de guānjiàn jiédiǎn', en: 'at a turning point in the industry’s transition', hsk: 6 },
      { cn: '春节后的返岗首周', py: 'Chūnjié hòu de fǎngǎng shǒuzhōu', en: 'during the first week back after Spring Festival', hsk: 5 },
      { cn: '连续调研三个月之后', py: 'liánxù diàoyán sān ge yuè zhīhòu', en: 'after three months of field research', hsk: 5 },
      { cn: '暮色四合的江畔', py: 'mùsè-sìhé de jiāngpàn', en: 'as twilight settled along the river', hsk: 6 },
      { cn: '谷雨时节的江南', py: 'Gǔyǔ shíjié de Jiāngnán', en: 'during the Grain Rain season in Jiangnan', hsk: 6 },
      { cn: '新展揭幕前的深夜', py: 'xīnzhǎn jiēmù qián de shēnyè', en: 'late at night before the exhibition opening', hsk: 5 },
      { cn: '远程办公普及的今天', py: 'yuǎnchéng bàngōng pǔjí de jīntiān', en: 'in today’s era of widespread remote work', hsk: 5 },
      { cn: '夏末雷雨初歇之际', py: 'xiàmò léiyǔ chūxiē zhījì', en: 'just as a late-summer storm cleared', hsk: 6 },
      { cn: '年度总结临近之时', py: 'niándù zǒngjié línjìn zhīshí', en: 'as the annual review approached', hsk: 5 },
    ],
    places: [
      { cn: '老工业区改造的艺术馆', py: 'lǎo gōngyèqū gǎizào de yìshùguǎn', en: 'an art gallery converted from an old factory', hsk: 5, vibeCn: '富有张力', vibePy: 'fùyǒu zhānglì', vibeEn: 'strikingly atmospheric', vibeHsk: 6 },
      { cn: '山谷里的传统茶厂', py: 'shāngǔ lǐ de chuántǒng cháchǎng', en: 'a traditional hillside tea workshop', hsk: 5, vibeCn: '茶香四溢', vibePy: 'cháxiāng-sìyì', vibeEn: 'filled with tea aroma', vibeHsk: 6 },
      { cn: '城市湿地公园观测站', py: 'chéngshì shīdì gōngyuán guāncèzhàn', en: 'an urban wetland observation post', hsk: 6, vibeCn: '静谧', vibePy: 'jìngmì', vibeEn: 'hushed and peaceful', vibeHsk: 6 },
      { cn: '百年老字号书局', py: 'bǎinián lǎozìhào shūjú', en: 'a century-old publishing house', hsk: 5, vibeCn: '厚重', vibePy: 'hòuzhòng', vibeEn: 'steeped in history', vibeHsk: 6 },
      { cn: '沿海城市的港口物流园', py: 'yánhǎi chéngshì de gǎngkǒu wùliúyuán', en: 'a coastal port logistics park', hsk: 5, vibeCn: '繁忙有序', vibePy: 'fánmáng yǒuxù', vibeEn: 'busy yet orderly', vibeHsk: 5 },
      { cn: '古街深处的木作工坊', py: 'gǔjiē shēnchù de mùzuò gōngfāng', en: 'a woodworking studio tucked in an old lane', hsk: 5, vibeCn: '古朴', vibePy: 'gǔpǔ', vibeEn: 'rustic and timeless', vibeHsk: 6 },
      { cn: '高校跨学科研究院', py: 'gāoxiào kuàxuékē yánjiūyuàn', en: 'an interdisciplinary university institute', hsk: 6, vibeCn: '开放', vibePy: 'kāifàng', vibeEn: 'open-minded', vibeHsk: 5 },
      { cn: '西部高原的生态村', py: 'xībù gāoyuán de shēngtàicūn', en: 'a highland ecological village', hsk: 5, vibeCn: '纯净', vibePy: 'chúnjìng', vibeEn: 'pristine', vibeHsk: 6 },
      { cn: '夜间开放的市民书房', py: 'yèjiān kāifàng de shìmín shūfáng', en: 'a late-night public reading room', hsk: 5, vibeCn: '温暖静雅', vibePy: 'wēnnuǎn jìngyǎ', vibeEn: 'warm and quiet', vibeHsk: 6 },
      { cn: '现代农业科技大棚', py: 'xiàndài nóngyè kējì dàpéng', en: 'a smart agricultural greenhouse', hsk: 5, vibeCn: '生机盎然', vibePy: 'shēngjī-àngrán', vibeEn: 'brimming with vitality', vibeHsk: 6 },
    ],
    activities: [
      {
        titleCn: '探索传统与现代融合',
        titlePy: 'Tànsuǒ Chuántǒng yǔ Xiàndài Rónghé',
        titleEn: 'Blending Heritage and Modern Design',
        verbObjTokens: [t('尝试', 'chángshì', 'experiment with', 4), t('将', 'jiāng', 'disposal marker', 5), t('古老工艺', 'gǔlǎo gōngyì', 'ancient craftsmanship', 5), t('融入', 'róngrù', 'integrating into', 6), t('当代生活器物', 'dāngdài shēnghuó qìwù', 'everyday contemporary objects', 6)],
        enAction: 'integrate ancient craftsmanship into contemporary everyday objects',
        enPast: 'integrated ancient craftsmanship into contemporary everyday objects',
        detailTokens: [t('保留了', 'bǎoliú le', 'preserved', 5), t('天然材质的温润', 'tiānrán cáizhì de wēnrùn', 'the warmth of natural materials', 6), t('又兼顾实用性', 'yòu jiāngù shíyòngxìng', 'while ensuring practical utility', 6)],
        enDetail: 'preserved the tactile warmth of natural materials alongside modern practicality',
        category: 'Culture & Life',
        keyWord: { cn: '融合', py: 'rónghé', en: 'to blend, integrate', hsk: 6 },
      },
      {
        titleCn: '守护城市候鸟栖息地',
        titlePy: 'Shǒuhù Chéngshì Hòuniǎo Qīxīdì',
        titleEn: 'Protecting Urban Migratory Birds',
        verbObjTokens: [t('长期', 'chángqī', 'long-term', 5), t('监测', 'jiāncè', 'monitor', 6), t('湿地', 'shīdì', 'wetland', 6), t('候鸟迁徙', 'hòuniǎo qiānxǐ', 'migratory bird routes', 6)],
        enAction: 'track seasonal migratory birds across urban wetlands',
        enPast: 'tracked seasonal migratory birds across urban wetlands',
        detailTokens: [t('整理出的', 'zhěnglǐ chū de', 'compiled', 4), t('观测数据', 'guāncè shùjù', 'observation data', 5), t('为城市规划提供了依据', 'wèi chéngshì guīhuà tígōng le yījù', 'guided eco-friendly urban planning', 6)],
        enDetail: 'compiled field data that directly informed city conservation zoning',
        category: 'Modern Essay',
        keyWord: { cn: '依据', py: 'yījù', en: 'basis, grounds', hsk: 6 },
      },
      {
        titleCn: '重启慢节奏手写信',
        titlePy: 'Chóngqǐ Màn Jiézòu Shǒuxiěxìn',
        titleEn: 'Reviving Handwritten Letters',
        verbObjTokens: [t('坚持', 'jiānchí', 'keep up', 4), t('每月', 'měiyuè', 'each month', 2), t('给远方挚友', 'gěi yuǎnfāng zhìyǒu', 'to distant close friends', 6), t('寄一封手写信', 'jì yì fēng shǒuxiěxìn', 'mail a handwritten letter', 5)],
        enAction: 'mail a handwritten letter each month to distant friends',
        enPast: 'mailed a handwritten letter each month to distant friends',
        detailTokens: [t('纸上的', 'zhǐ shàng de', 'on paper', 2), t('字迹与温度', 'zìjì yǔ wēndù', 'handwriting and warmth', 5), t('是即时消息无法替代的', 'shì jíshí xiāoxi wúfǎ tìdài de', 'cannot be replaced by instant messages', 5)],
        enDetail: 'felt that ink on paper carries a warmth no instant chat can replicate',
        category: 'Modern Essay',
        keyWord: { cn: '替代', py: 'tìdài', en: 'to replace, substitute', hsk: 6 },
      },
      {
        titleCn: '推动零浪费社区厨房',
        titlePy: 'Tuīdòng Líng Làngfèi Shèqū Chúfáng',
        titleEn: 'Building a Zero-Waste Kitchen',
        verbObjTokens: [t('探索', 'tànsuǒ', 'explore', 5), t('如何减少', 'rúhé jiǎnshǎo', 'how to reduce', 4), t('餐饮环节的', 'cānyǐn huánjié de', 'food-service', 6), t('食材损耗', 'shícái sǔnhào', 'ingredient waste', 6)],
        enAction: 'cut ingredient waste through smarter menu design',
        enPast: 'cut ingredient waste through smarter menu design',
        detailTokens: [t('通过', 'tōngguò', 'through', 4), t('按需采购', 'ànxū cǎigòu', 'on-demand sourcing', 6), t('将厨余垃圾降低了四成', 'jiāng chúyú lājī jiàngdī le sìchéng', 'reduced food scraps by forty percent', 6)],
        enDetail: 'reduced kitchen food waste by forty percent via on-demand sourcing',
        category: 'Modern Essay',
        keyWord: { cn: '采购', py: 'cǎigòu', en: 'to procure, purchase', hsk: 6 },
      },
      {
        titleCn: '整理口述地方记忆',
        titlePy: 'Zhěnglǐ Kǒushù Dìfāng Jìyì',
        titleEn: 'Archiving Oral Street Histories',
        verbObjTokens: [t('挨家挨户', 'āijiā-āihù', 'from door to door', 6), t('记录', 'jìlù', 'record', 4), t('老居民口中的', 'lǎo jūmín kǒuzhōng de', 'elderly residents’', 5), t('街巷往事', 'jiēxiàng wǎngshì', 'neighborhood memories', 6)],
        enAction: 'collect oral histories from longtime neighborhood elders',
        enPast: 'collected oral histories from longtime neighborhood elders',
        detailTokens: [t('把珍贵的', 'bǎ zhēnguì de', 'precious', 5), t('方言与照片', 'fāngyán yǔ zhàopiàn', 'dialects and vintage photos', 5), t('编成了社区年鉴', 'biānchéng le shèqū niánjiàn', 'compiled into a community almanac', 6)],
        enDetail: 'compiled vintage photos and local sayings into a neighborhood almanac',
        category: 'Culture & Life',
        keyWord: { cn: '珍贵', py: 'zhēnguì', en: 'precious, valuable', hsk: 5 },
      },
    ],
    twists: [
      {
        problemTokens: [t('尽管', 'jǐnguǎn', 'even though', 5), t('前期投入', 'qiánqī tóurù', 'initial investment', 5), t('耗时耗力', 'hàoshí-hàolì', 'demanded heavy time and effort', 6), t('回报并不明显', 'huíbào bìng bù míngxiǎn', 'returns were not immediate', 5)],
        enProblem: 'the upfront effort was demanding with no immediate payoff.',
        solutionTokens: [t('依然', 'yīrán', 'still', 5), t('沉下心来', 'chén xià xīn lái', 'settled in patiently', 6), t('不断打磨', 'búduàn dǎmó', 'continuously refined', 6), t('核心环节', 'héxīn huánjié', 'the core craft', 6)],
        enSolution: 'remained patient and steadily refined the core work.',
        solutionShortEn: 'Stayed patient and kept refining the core craft',
        stretchWord: { cn: '依然', py: 'yīrán', en: 'still, as before', hsk: 5 },
      },
      {
        problemTokens: [t('在快速扩张与', 'zài kuàisù kuòzhāng yǔ', 'between rapid expansion and', 6), t('坚持品质之间', 'jiānchí pǐnzhì zhījiān', 'preserving quality', 5), t('面临两难抉择', 'miànlín liǎngnán juézé', 'faced a tough dilemma', 6)],
        enProblem: 'faced a genuine dilemma between scaling quickly and protecting quality.',
        solutionTokens: [t('宁可', 'nìngkě', 'would rather', 5), t('放慢脚步', 'fàngmàn jiǎobù', 'slow the pace', 5), t('也不愿', 'yě búyuàn', 'than willingly', 5), t('牺牲长期口碑', 'xīshēng chángqī kǒubēi', 'compromise long-term reputation', 6)],
        enSolution: 'chose to slow down rather than sacrifice hard-won trust.',
        solutionShortEn: 'Protected long-term quality instead of rushing growth',
        stretchWord: { cn: '抉择', py: 'juézé', en: 'difficult choice', hsk: 6 },
      },
      {
        problemTokens: [t('连', 'lián', 'even', 5), t('最熟悉业务的', 'zuì shúxī yèwù de', 'the most seasoned', 5), t('资深同行', 'zīshēn tóngháng', 'veteran peers', 6), t('都觉得难以突破', 'dōu juéde nányǐ tūpò', 'thought a breakthrough unlikely', 6)],
        enProblem: 'even seasoned veterans doubted a breakthrough was feasible.',
        solutionTokens: [t('换了一个视角', 'huàn le yígè shìjiǎo', 'shifted perspective', 6), t('从用户痛点出发', 'cóng yònghù tòngdiǎn chūfā', 'started from real user needs', 6), t('打开了新思路', 'dǎkāi le xīn sīlù', 'unlocked a fresh solution', 5)],
        enSolution: 'shifted perspective toward real human needs and unlocked a breakthrough.',
        solutionShortEn: 'Reframed the problem from real user needs',
        stretchWord: { cn: '突破', py: 'tūpò', en: 'breakthrough', hsk: 6 },
      },
      {
        problemTokens: [t('外界的质疑声', 'wàijiè de zhìyíshēng', 'outside skepticism', 6), t('一度让人', 'yídù ràng rén', 'briefly made everyone', 5), t('产生动摇', 'chǎnshēng dòngyáo', 'waver', 6)],
        enProblem: 'outside skepticism briefly tested everyone’s resolve.',
        solutionTokens: [t('用', 'yòng', 'through', 1), t('持续公开的进展', 'chíxù gōngkāi de jìnzhǎn', 'steady transparent progress', 5), t('回应了所有疑问', 'huíyìng le suǒyǒu yíwèn', 'answered every doubt', 5)],
        enSolution: 'answered every question through steady, transparent progress.',
        solutionShortEn: 'Answered doubts with steady transparent progress',
        stretchWord: { cn: '质疑', py: 'zhìyí', en: 'to question, doubt', hsk: 6 },
      },
    ],
    insights: [
      {
        cnTokens: [t('真正持久的价值', 'zhēnzhèng chíjiǔ de jiàzhí', 'truly lasting value', 5), t('往往诞生于', 'wǎngwǎng dànshēng yú', 'is often born from', 6), t('日复一日的专注', 'rìfù-yírì de zhuānzhù', 'day-after-day devotion', 6)],
        en: 'Enduring value is almost always born from quiet, day-after-day devotion.',
        takeawayShortEn: 'Lasting value grows from daily quiet focus',
        grammarTag: '往往诞生于...',
      },
      {
        cnTokens: [t('尽管', 'jǐnguǎn', 'even though', 5), t('时代变化飞快', 'shídài biànhuà fēikuài', 'the era shifts rapidly', 5), t('真诚与匠心', 'zhēnchéng yǔ jiàngxīn', 'sincerity and craftsmanship', 6), t('依然最具感染力', 'yīrán zuì jù gǎnrǎnlì', 'remain most compelling', 6)],
        en: 'Even as the times race forward, sincerity and craft remain deeply compelling.',
        takeawayShortEn: 'Sincerity and craftsmanship outlast fast trends',
        grammarTag: '尽管...依然...',
      },
      {
        cnTokens: [t('连细微之处', 'lián xìwēi zhīchù', 'even subtle details', 6), t('都认真对待', 'dōu rènzhēn duìdài', 'treated with genuine care', 5), t('才能成就真正的好作品', 'cái néng chéngjiù zhēnzhèng de hǎo zuòpǐn', 'produces truly remarkable work', 6)],
        en: 'Treating even the tiniest details with care is what elevates good work into great work.',
        takeawayShortEn: 'Attention to fine detail elevates any work',
        grammarTag: '连...都...',
      },
    ],
  },

  // ============================================================
  // HSK 6 BLUEPRINT
  // ============================================================
  6: {
    hskLevel: 6,
    nextLevel: 7,
    protagonists: [
      { cn: '许砚舟', py: 'Xǔ Yànzhōu', en: 'Xu Yanzhou', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '林若微', py: 'Lín Ruòwēi', en: 'Lin Ruowei', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陈景行', py: 'Chén Jǐngxíng', en: 'Chen Jingxing', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '顾清涟', py: 'Gù Qīnglián', en: 'Gu Qinglian', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '周致远', py: 'Zhōu Zhìyuǎn', en: 'Zhou Zhiyuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '苏言希', py: 'Sū Yánxī', en: 'Su Yanxi', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '陆知行', py: 'Lù Zhīxíng', en: 'Lu Zhixing', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '沈书瑶', py: 'Shěn Shūyáo', en: 'Shen Shuyao', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '叶明远', py: 'Yè Míngyuǎn', en: 'Ye Mingyuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '程安澜', py: 'Chéng Ānlán', en: 'Cheng Anlan', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '数字化浪潮席卷之际', py: 'shùzìhuà làngcháo xíjuǎn zhījì', en: 'amid a sweeping digital wave', hsk: 6 },
      { cn: '跨区域学术交流期间', py: 'kuà qūyù xuéshù jiāoliú qījiān', en: 'during an inter-regional academic symposium', hsk: 6 },
      { cn: '霜降前后的江南', py: 'Shuāngjiàng qiánhòu de Jiāngnán', en: 'around Frost’s Descent in Jiangnan', hsk: 7 },
      { cn: '产业绿色升级的十年间', py: 'chǎnyè lǜsè shēngjí de shí nián jiān', en: 'over a decade of green industrial upgrading', hsk: 6 },
      { cn: '城市更新步入深水区后', py: 'chéngshì gēngxīn bùrù shēnshuǐqū hòu', en: 'as urban renewal entered a deeper phase', hsk: 7 },
      { cn: '全球供应链重塑之时', py: 'quánqiú gōngyìngliàn chóngsù zhīshí', en: 'as global supply chains were reshaped', hsk: 6 },
      { cn: '初春茶山云开雾散之时', py: 'chūchūn cháshān yúnkāi-wùsàn zhīshí', en: 'as spring mist lifted over the tea hills', hsk: 7 },
      { cn: '公众审美日趋多元的当下', py: 'gōngzhòng shěnměi rìqū duōyuán de dāngxià', en: 'in an era of increasingly diverse public aesthetics', hsk: 6 },
    ],
    places: [
      { cn: '国家古籍修复中心', py: 'Guójiā Gǔjí Xiūfù Zhōngxīn', en: 'the National Rare Book Restoration Center', hsk: 6, vibeCn: '沉静肃穆', vibePy: 'chénjìng sùmù', vibeEn: 'quietly reverent', vibeHsk: 7 },
      { cn: '长三角科创走廊', py: 'Chángsānjiǎo Kēchuàng Zǒuláng', en: 'the Yangtze Delta Innovation Corridor', hsk: 6, vibeCn: '锐意进取', vibePy: 'ruìyì-jìnqǔ', vibeEn: 'forward-driving', vibeHsk: 7 },
      { cn: '苏州平江历史街区', py: 'Sūzhōu Píngjiāng Lìshǐ Jiēqū', en: 'Suzhou’s historic Pingjiang district', hsk: 6, vibeCn: '古今交融', vibePy: 'gǔjīn jiāoróng', vibeEn: 'blending past and present', vibeHsk: 6 },
      { cn: '西北荒漠生态修复带', py: 'xīběi huāngmò shēngtài xiūfùdài', en: 'a northwestern desert restoration belt', hsk: 6, vibeCn: '辽阔苍茫', vibePy: 'liáokuò cāngmáng', vibeEn: 'vast and untamed', vibeHsk: 7 },
      { cn: '滨海新能源示范港', py: 'bīnhǎi xīnnéngyuán shìfàngǎng', en: 'a coastal clean-energy demonstration port', hsk: 6, vibeCn: '井然有序', vibePy: 'jǐngrán-yǒuxù', vibeEn: 'precision-run', vibeHsk: 6 },
      { cn: '西南古茶道驿站', py: 'xīnán gǔchádào yìzhàn', en: 'an ancient southwestern tea-route post', hsk: 7, vibeCn: '沧桑厚重', vibePy: 'cāngsāng hòuzhòng', vibeEn: 'weathered yet enduring', vibeHsk: 7 },
      { cn: '当代建筑双年展现场', py: 'dāngdài jiànzhù shuāngniánzhǎn xiànchǎng', en: 'a contemporary architecture biennale', hsk: 6, vibeCn: '思辨浓厚', vibePy: 'sībiàn nónghòu', vibeEn: 'intellectually vibrant', vibeHsk: 7 },
      { cn: '岭南传统书院遗址', py: 'Lǐngnán chuántǒng shūyuàn yízhǐ', en: 'a historic Lingnan academy courtyard', hsk: 7, vibeCn: '清雅深邃', vibePy: 'qīngyǎ shēnsuì', vibeEn: 'serene and profound', vibeHsk: 7 },
    ],
    activities: [
      {
        titleCn: '古籍数字化保护实践',
        titlePy: 'Gǔjí Shùzìhuà Bǎohù Shíjiàn',
        titleEn: 'Digitizing Fragile Manuscripts',
        verbObjTokens: [t('借助', 'jièzhù', 'with the aid of', 6), t('高精度扫描', 'gāo jīngdù sǎomiáo', 'high-precision scanning', 6), t('为脆弱古籍', 'wèi cuìruò gǔjí', 'for fragile rare texts', 6), t('建立数字档案', 'jiànlì shùzì dàng’àn', 'build digital archives', 6)],
        enAction: 'create high-resolution digital archives for fragile manuscripts',
        enPast: 'created high-resolution digital archives for fragile manuscripts',
        detailTokens: [t('使原本', 'shǐ yuánběn', 'enabling previously', 6), t('深藏库房的典籍', 'shēncáng kùfáng de diǎnjí', 'vault-locked classics', 7), t('得以面向全球学者开放', 'déyǐ miànxiàng quánqiú xuézhě kāifàng', 'to become open to scholars worldwide', 6)],
        enDetail: 'opened centuries-old vault manuscripts to scholars across the globe',
        category: 'Modern Essay',
        keyWord: { cn: '脆弱', py: 'cuìruò', en: 'fragile, delicate', hsk: 6 },
      },
      {
        titleCn: '破解治沙与增收难题',
        titlePy: 'Pòjiě Zhìshā yǔ Zēngshōu Nántí',
        titleEn: 'Pairing Desert Restoration with Livelihoods',
        verbObjTokens: [t('探索', 'tànsuǒ', 'pioneer', 5), t('防沙治沙', 'fángshā zhìshā', 'desertification control', 6), t('与耐旱经济作物', 'yǔ nàihàn jīngjì zuòwù', 'and drought-tolerant crops', 7), t('协同发展模式', 'xiétóng fāzhǎn móshì', 'a synergistic model', 6)],
        enAction: 'pair sand-fixation forestry with drought-tolerant local crops',
        enPast: 'paired sand-fixation forestry with drought-tolerant local crops',
        detailTokens: [t('既恢复了', 'jì huīfù le', 'both restored', 5), t('脆弱生态', 'cuìruò shēngtài', 'fragile ecosystems', 6), t('又让当地农户实现稳步增收', 'yòu ràng dāngdì nónghù shíxiàn wěnbù zēngshōu', 'and steadily raised rural household incomes', 6)],
        enDetail: 'restored fragile soil while delivering steady income to local families',
        category: 'Modern Essay',
        keyWord: { cn: '协同', py: 'xiétóng', en: 'synergistic, coordinated', hsk: 6 },
      },
      {
        titleCn: '重塑公共空间的温度',
        titlePy: 'Chóngsù Gōnggòng Kōngjiān de Wēndù',
        titleEn: 'Human-Centered Civic Spaces',
        verbObjTokens: [t('重新审视', 'chóngxīn shěnshì', 're-examine', 6), t('社区广场', 'shèqū guǎngchǎng', 'public plazas', 5), t('对不同年龄层的', 'duì bùtóng niánlíngcéng de', 'across age groups', 6), t('包容性与可达性', 'bāoróngxìng yǔ kědáxìng', 'inclusivity and accessibility', 6)],
        enAction: 'rethink neighborhood plazas for multigenerational accessibility',
        enPast: 'rethought neighborhood plazas for multigenerational accessibility',
        detailTokens: [t('增设了', 'zēngshè le', 'added', 6), t('无障碍坡道', 'wúzhàng’ài pōdào', 'step-free ramps', 6), t('与林荫座椅', 'yǔ línyīn zuòyǐ', 'and shaded benches', 6)],
        enDetail: 'integrated step-free walkways and shaded seating for elders and children alike',
        category: 'Culture & Life',
        keyWord: { cn: '审视', py: 'shěnshì', en: 'to examine closely', hsk: 6 },
      },
      {
        titleCn: '跨学科解读古典美学',
        titlePy: 'Kuàxuékē Jiědú Gǔdiǎn Měixué',
        titleEn: 'Interdisciplinary Perspectives on Aesthetics',
        verbObjTokens: [t('从', 'cóng', 'from', 2), t('声学与建筑学', 'shēngxué yǔ jiànzhùxué', 'acoustics and architecture', 6), t('双重维度', 'shuāngchóng wéidù', 'dual perspectives', 6), t('剖析古戏台设计', 'pōuxī gǔ xìtái shèjì', 'analyze classical stage design', 7)],
        enAction: 'analyze classical wooden stages through acoustics and architecture',
        enPast: 'analyzed classical wooden stages through acoustics and architecture',
        detailTokens: [t('揭示了', 'jiēshì le', 'revealed', 6), t('无需扩音设备', 'wúxū kuòyīn shèbèi', 'without electronic amplification', 6), t('却声传百步的奥秘', 'què shēngchuán bǎibù de àomì', 'the acoustic secret projecting sound a hundred paces', 7)],
        enDetail: 'uncovered how curved timber roofs projected voices clearly without microphones',
        category: 'Culture & Life',
        keyWord: { cn: '揭示', py: 'jiēshì', en: 'to reveal, uncover', hsk: 6 },
      },
    ],
    twists: [
      {
        problemTokens: [t('然而', 'rán’ér', 'yet', 6), t('短期成本', 'duǎnqī chéngběn', 'short-term costs', 6), t('与长期效益之间的落差', 'yǔ chángqī xiàoyì zhījiān de luòchā', 'gap versus long-term return', 6), t('引发了广泛争论', 'yǐnfā le guǎngfàn zhēnglùn', 'sparked broad debate', 6)],
        enProblem: 'the gap between upfront cost and long-term benefit sparked intense debate.',
        solutionTokens: [t('通过', 'tōngguò', 'via', 4), t('分阶段试点', 'fēnjiēduàn shìdiǎn', 'phased pilot trials', 6), t('验证了方案的', 'yànzhèng le fāng’àn de', 'validated the proposal’s', 6), t('可持续性', 'kěchíxùxìng', 'sustainability', 6)],
        enSolution: 'used phased pilot trials to prove long-term sustainability step by step.',
        solutionShortEn: 'Ran phased pilot trials to prove sustainability',
        stretchWord: { cn: '验证', py: 'yànzhèng', en: 'to verify, validate', hsk: 6 },
      },
      {
        problemTokens: [t('传统经验与', 'chuántǒng jīngyàn yǔ', 'traditional know-how and', 5), t('算法模型', 'suànfǎ móxíng', 'algorithmic models', 6), t('在边界案例上', 'zài biānjiè ànlì shàng', 'on edge cases', 7), t('出现了显著偏差', 'chūxiàn le xiǎnzhù piānchā', 'diverged sharply', 6)],
        enProblem: 'traditional judgment and data models diverged sharply on edge cases.',
        solutionTokens: [t('建立起', 'jiànlì qǐ', 'established', 5), t('人工复核与', 'réngōng fùhé yǔ', 'human verification paired with', 6), t('动态校准机制', 'dòngtài jiàozhǔn jīzhì', 'dynamic calibration', 7)],
        enSolution: 'built a hybrid loop pairing expert review with dynamic calibration.',
        solutionShortEn: 'Combined human review with dynamic calibration',
        stretchWord: { cn: '偏差', py: 'piānchā', en: 'deviation, bias', hsk: 6 },
      },
      {
        problemTokens: [t('各方利益诉求', 'gèfāng lìyì sùqiú', 'competing stakeholder interests', 6), t('错综复杂', 'cuòzōng-fùzá', 'deeply intertwined', 7), t('一度令协商陷入僵局', 'yídù lìng xiéshāng xiànrù jiāngjú', 'briefly deadlocked negotiations', 7)],
        enProblem: 'entangled stakeholder priorities briefly pushed talks into deadlock.',
        solutionTokens: [t('引入', 'yǐnrù', 'brought in', 6), t('独立第三方评估', 'dúlì dì-sānfāng pínggū', 'an independent third-party assessment', 6), t('促成了多方共赢', 'cùchéng le duōfāng gòngyíng', 'brokered a win-win accord', 6)],
        enSolution: 'invited an independent review that unlocked a multi-party agreement.',
        solutionShortEn: 'Used an independent review to break the deadlock',
        stretchWord: { cn: '僵局', py: 'jiāngjú', en: 'deadlock, impasse', hsk: 7 },
      },
    ],
    insights: [
      {
        cnTokens: [t('与其', 'yǔqí', 'rather than', 6), t('在空谈中消耗热情', 'zài kōngtán zhōng xiāohào rèqíng', 'draining energy in abstract debate', 6), t('不如', 'bùrú', 'it is better to', 6), t('从小切口切入实践', 'cóng xiǎo qiēkǒu qiērù shíjiàn', 'start practicing from a focused entry point', 6)],
        en: 'Rather than exhausting momentum in abstract talk, it is wiser to begin with focused action.',
        takeawayShortEn: 'Focused action outperforms endless abstract debate',
        grammarTag: '与其...不如...',
      },
      {
        cnTokens: [t('这项探索', 'zhè xiàng tànsuǒ', 'this endeavor', 6), t('之所以', 'zhīsuǒyǐ', 'the reason why', 6), t('具有示范意义', 'jùyǒu shìfàn yìyì', 'holds exemplary significance', 6), t('是因为', 'shì yīnwèi', 'is because', 6), t('兼顾了理性与人文关怀', 'jiāngù le lǐxìng yǔ rénwén guānhuái', 'it balanced rigor with human warmth', 7)],
        en: 'The reason this work stands as a model is that it united analytical rigor with human care.',
        takeawayShortEn: 'Balancing rigor with human care creates lasting impact',
        grammarTag: '之所以...是因为...',
      },
      {
        cnTokens: [t('无论', 'wúlùn', 'no matter', 6), t('技术如何迭代', 'jìshù rúhé diédài', 'how rapidly tools evolve', 7), t('守住专业底线', 'shǒuzhù zhuānyè dǐxiàn', 'upholding professional integrity', 6), t('都是立足之本', 'dōu shì lìzú zhī běn', 'remains the bedrock', 7)],
        en: 'No matter how rapidly tools evolve, upholding professional standards remains the true foundation.',
        takeawayShortEn: 'Integrity stays foundational despite rapid change',
        grammarTag: '无论...都...',
      },
    ],
  },

  // ============================================================
  // HSK 7-9 BLUEPRINT
  // ============================================================
  7: {
    hskLevel: 7,
    nextLevel: 7,
    protagonists: [
      { cn: '林景渊', py: 'Lín Jǐngyuān', en: 'Lin Jingyuan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '谢清晏', py: 'Xiè Qīngyàn', en: 'Xie Qingyan', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '沈知言', py: 'Shěn Zhīyán', en: 'Shen Zhiyan', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '陆昭华', py: 'Lù Zhāohuá', en: 'Lu Zhaohua', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '周行简', py: 'Zhōu Xíngjiǎn', en: 'Zhou Xingjian', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '苏明微', py: 'Sū Míngwēi', en: 'Su Mingwei', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
      { cn: '顾承章', py: 'Gù Chéngzhāng', en: 'Gu Chengzhang', pronounCn: '他', pronounPy: 'tā', pronounEn: 'he', possEn: 'his' },
      { cn: '秦思远', py: 'Qín Sīyuǎn', en: 'Qin Siyuan', pronounCn: '她', pronounPy: 'tā', pronounEn: 'she', possEn: 'her' },
    ],
    times: [
      { cn: '在全球化语境深刻演变之际', py: 'zài quánqiúhuà yǔjìng shēnkè yǎnbiàn zhījì', en: 'as global discourse undergoes profound shifts', hsk: 7 },
      { cn: '历时五载田野考察之后', py: 'lìshí wǔzǎi tiányě kǎochá zhīhòu', en: 'after five years of sustained fieldwork', hsk: 7 },
      { cn: '岁末寒潮初临的书斋内', py: 'suìmò háncháo chūlín de shūzhāi nèi', en: 'inside a winter study as the year drew close', hsk: 7 },
      { cn: '跨世纪文献整理工程启动之时', py: 'kuàshìjì wénxiàn zhěnglǐ gōngchéng qǐdòng zhīshí', en: 'upon launching a monumental archival initiative', hsk: 7 },
      { cn: '人工智能重塑知识生产之际', py: 'réngōng zhìnéng chóngsù zhīshi shēngchǎn zhījì', en: 'as automation reshapes knowledge production', hsk: 7 },
      { cn: '清明烟雨笼罩江南古埠之际', py: 'Qīngmíng yānyǔ lǒngzhào Jiāngnán gǔbù zhījì', en: 'as Qingming mist veiled the historic Jiangnan docks', hsk: 7 },
    ],
    places: [
      { cn: '敦煌石窟数字文献库', py: 'Dūnhuáng Shíkū Shùzì Wénxiànkù', en: 'the Dunhuang Digital Manuscript Archive', hsk: 7, vibeCn: '恢宏静穆', vibePy: 'huīhóng jìngmù', vibeEn: 'monumental yet hushed', vibeHsk: 7 },
      { cn: '京杭运河水利遗产馆', py: 'Jīng-Háng Yùnhé Shuǐlì Yíchǎnguǎn', en: 'the Grand Canal Hydraulic Heritage Hall', hsk: 7, vibeCn: '气象万千', vibePy: 'qìxiàng-wànqiān', vibeEn: 'grand in historical sweep', vibeHsk: 7 },
      { cn: '青藏高原冰川观测基地', py: 'Qīngzàng Gāoyuán Bīngchuān Guāncè Jīdì', en: 'a Qinghai-Tibet glacier research station', hsk: 7, vibeCn: '高远澄澈', vibePy: 'gāoyuǎn chéngchè', vibeEn: 'austere and crystalline', vibeHsk: 7 },
      { cn: '江南历代刻本藏书楼', py: 'Jiāngnán Lìdài Kèběn Cángshūlóu', en: 'a classical Jiangnan woodblock library', hsk: 7, vibeCn: '墨香幽远', vibePy: 'mòxiāng yōuyuǎn', vibeEn: 'scented with aged ink', vibeHsk: 7 },
      { cn: '国际比较文学研讨会场', py: 'Guójì Bǐjiào Wénxué Yántǎo Huìchǎng', en: 'an international comparative-literature forum', hsk: 7, vibeCn: '思想激荡', vibePy: 'sīxiǎng jīdàng', vibeEn: 'alive with intellectual debate', vibeHsk: 7 },
      { cn: '海上丝路沉船考古中心', py: 'Hǎishàng Sīlù Chénchuán Kǎogǔ Zhōngxīn', en: 'the Maritime Silk Road Archaeology Center', hsk: 7, vibeCn: '严谨深邃', vibePy: 'yánjǐn shēnsuì', vibeEn: 'methodical and evocative', vibeHsk: 7 },
    ],
    activities: [
      {
        titleCn: '考辨丝路古瓷铭文',
        titlePy: 'Kǎobiàn Sīlù Gǔcí Míngwén',
        titleEn: 'Deciphering Maritime Porcelain Inscriptions',
        verbObjTokens: [t('比对', 'bǐduì', 'cross-reference', 7), t('跨海域出土的', 'kuà hǎiyù chūtǔ de', 'excavated across maritime regions', 7), t('外销瓷铭文', 'wàixiāocí míngwén', 'export porcelain inscriptions', 7)],
        enAction: 'cross-reference trade inscriptions on salvaged Song-Yuan porcelain',
        enPast: 'cross-referenced trade inscriptions on salvaged Song-Yuan porcelain',
        detailTokens: [t('由此勾勒出', 'yóucǐ gōulè chū', 'thereby sketched out', 7), t('古代港口商贸网络', 'gǔdài gǎngkǒu shāngmào wǎngluò', 'ancient maritime trade networks', 7), t('的真实图景', 'de zhēnshí tújǐng', 'a vivid historical map', 7)],
        enDetail: 'reconstructed a nuanced portrait of medieval maritime trade networks',
        category: 'Modern Essay',
        keyWord: { cn: '勾勒', py: 'gōulè', en: 'to outline, sketch out', hsk: 7 },
      },
      {
        titleCn: '论古典诗词的留白美学',
        titlePy: 'Lùn Gǔdiǎn Shīcí de Liúbái Měixué',
        titleEn: 'Negative Space in Classical Poetics',
        verbObjTokens: [t('阐释', 'chǎnshì', 'elucidate', 7), t('唐宋绝句中', 'Táng-Sòng juéjù zhōng', 'in Tang–Song quatrains', 7), p('“'), t('言有尽而意无穷', 'yán yǒu jìn ér yì wúqióng', 'finite words, boundless resonance', 7), p('”'), t('的审美机制', 'de shěnměi jīzhì', 'the aesthetic mechanism', 7)],
        enAction: 'examine how classical quatrains create resonance through restraint',
        enPast: 'examined how classical quatrains create resonance through restraint',
        detailTokens: [t('指出', 'zhǐchū', 'pointed out', 5), t('恰当的克制与留白', 'qiàdàng de kèzhì yǔ liúbái', 'measured restraint and negative space', 7), t('赋予读者广阔想象空间', 'fùyǔ dúzhě guǎngkuò xiǎngxiàng kōngjiān', 'grant readers vast imaginative room', 7)],
        enDetail: 'demonstrated how deliberate silence invites the reader into active co-creation',
        category: 'Culture & Life',
        keyWord: { cn: '阐释', py: 'chǎnshì', en: 'to expound, elucidate', hsk: 7 },
      },
      {
        titleCn: '解码古代运河生态智慧',
        titlePy: 'Jiěmǎ Gǔdài Yùnhé Shēngtài Zhìhuì',
        titleEn: 'Hydraulic Wisdom of the Grand Canal',
        verbObjTokens: [t('系统梳理', 'xìtǒng shūlǐ', 'systematically trace', 7), t('明清运河枢纽', 'Míng-Qīng yùnhé shūniǔ', 'Ming–Qing canal hubs', 7), p('“'), t('引清刷黄', 'yǐnqīng-shuāhuáng', 'channeling clear water to scour silt', 7), p('”'), t('的治水方略', 'de zhìshuǐ fānglüè', 'the hydraulic engineering strategy', 7)],
        enAction: 'analyze historic silt-management engineering along the Grand Canal',
        enPast: 'analyzed historic silt-management engineering along the Grand Canal',
        detailTokens: [t('展现了先民', 'zhǎnxiàn le xiānmín', 'revealed early engineers’', 7), t('因势利导', 'yīnshì-lìdǎo', 'guiding natural forces wisely', 7), t('而非强行对抗自然的哲思', 'ér fēi qiángxíng duìkàng zìrán de zhésī', 'philosophy of working with nature rather than against it', 7)],
        enDetail: 'highlighted a philosophy of channeling natural momentum instead of fighting it',
        category: 'Culture & Life',
        keyWord: { cn: '因势利导', py: 'yīnshì-lìdǎo', en: 'guide along natural trends', hsk: 7 },
      },
      {
        titleCn: '思辨算法时代的深度阅读',
        titlePy: 'Sībiàn Suànfǎ Shídài de Shēndù Yuèdú',
        titleEn: 'Critical Literacy in the Algorithmic Era',
        verbObjTokens: [t('探讨', 'tàntǎo', 'probe into', 6), t('信息过载背景下', 'xìnxī guòzài bèijǐng xià', 'against a backdrop of information overload', 7), t('如何维系独立思辨力', 'rúhé wéixì dúlì sībiànlì', 'how to sustain independent judgment', 7)],
        enAction: 'investigate how readers safeguard independent judgment amid information overload',
        enPast: 'investigated how readers safeguard independent judgment amid information overload',
        detailTokens: [t('主张', 'zhǔzhāng', 'advocated', 6), t('以慢读与溯源', 'yǐ màndú yǔ sùyuán', 'through slow reading and source tracing', 7), t('抵御碎片化情绪裹挟', 'dǐyù suìpiànhuà qíngxù guǒxié', 'resisting fragmented emotional sweeps', 7)],
        enDetail: 'argued for deliberate reading and primary-source verification as civic anchors',
        category: 'Modern Essay',
        keyWord: { cn: '溯源', py: 'sùyuán', en: 'trace to the origin', hsk: 7 },
      },
    ],
    twists: [
      {
        problemTokens: [t('史料残缺', 'shǐliào cánquē', 'fragmentary historical records', 7), t('且诸家考证众说纷纭', 'qiě zhūjiā kǎozhèng zhòngshuō-fēnyún', 'and conflicting scholarly interpretations', 7), t('令研究一度陷入瓶颈', 'lìng yánjiū yídù xiànrù píngjǐng', 'temporarily bottlenecked inquiry', 7)],
        enProblem: 'fragmentary archives and conflicting scholarly readings stalled progress.',
        solutionTokens: [t('转而结合', 'zhuǎn’ér jiéhé', 'pivoted to combining', 7), t('多语种旁证与实物检测', 'duōyǔzhǒng pángzhèng yǔ shíwù jiǎncè', 'multilingual corroboration and physical assays', 7), t('终令脉络豁然明朗', 'zhōng lìng màiluò huòrán mínglǎng', 'bringing the full thread into sharp clarity', 7)],
        enSolution: 'paired multilingual cross-evidence with physical testing until the timeline crystallized.',
        solutionShortEn: 'Combined multilingual evidence and physical testing',
        stretchWord: { cn: '众说纷纭', py: 'zhòngshuō-fēnyún', en: 'widely divergent opinions', hsk: 7 },
      },
      {
        problemTokens: [t('单一学科视角', 'dānyī xuékē shìjiǎo', 'a single-discipline lens', 7), t('难以解释', 'nányǐ jiěshì', 'struggled to account for', 6), t('复杂现象背后的深层动因', 'fùzá xiànxiàng bèihòu de shēncéng dòngyīn', 'the deeper drivers behind complex phenomena', 7)],
        enProblem: 'a single-discipline framework could not explain the underlying causes.',
        solutionTokens: [t('搭建', 'dājiàn', 'assembled', 6), t('跨界对话机制', 'kuàjiè duìhuà jīzhì', 'an interdisciplinary dialogue', 7), t('在碰撞中提炼出更具解释力的范式', 'zài pèngzhuàng zhōng tíliàn chū gèng jù jiěshìlì de fànshì', 'distilled a far more explanatory framework', 7)],
        enSolution: 'convened cross-disciplinary voices to forge a richer analytical paradigm.',
        solutionShortEn: 'Built an interdisciplinary analytical framework',
        stretchWord: { cn: '范式', py: 'fànshì', en: 'paradigm', hsk: 7 },
      },
      {
        problemTokens: [t('高海拔严寒环境', 'gāo hǎibá yánhán huánjìng', 'extreme high-altitude cold', 7), t('令常规仪器频频失灵', 'lìng chángguī yíqì pínpín shīlíng', 'repeatedly disabled standard instruments', 7)],
        enProblem: 'extreme altitude and cold repeatedly disabled standard field equipment.',
        solutionTokens: [t('哪怕', 'nǎpà', 'even when', 7), t('条件极为苛刻', 'tiáojiàn jíwéi kēkè', 'conditions were unforgiving', 7), t('团队也坚持手动校录', 'tuánduì yě jiānchí shǒudòng jiàolù', 'the team still maintained manual calibration logs', 7)],
        enSolution: 'maintained meticulous manual calibration logs even under unforgiving weather.',
        solutionShortEn: 'Sustained manual calibration despite harsh weather',
        stretchWord: { cn: '苛刻', py: 'kēkè', en: 'harsh, exacting', hsk: 7 },
      },
    ],
    insights: [
      {
        cnTokens: [t('技术革新固然可贵', 'jìshù géxīn gùrán kěguì', 'technological breakthroughs are admittedly valuable', 7), t('然而', 'rán’ér', 'yet', 6), t('穿透表象的追问精神', 'chuāntòu biǎoxiàng de zhuīwèn jīngshén', 'the spirit of probing beneath appearances', 7), t('方为学术长青之源', 'fāng wéi xuéshù chángqīng zhī yuán', 'is the true wellspring of enduring scholarship', 7)],
        en: 'Technological breakthroughs are admittedly prized, yet probing beneath the surface sustains enduring inquiry.',
        takeawayShortEn: 'Probing beyond surface appearances sustains scholarship',
        grammarTag: '固然...然而...',
      },
      {
        cnTokens: [t('要想在浮躁中沉淀真知', 'yào xiǎng zài fúzào zhōng chéndiàn zhēnzhī', 'to distill genuine insight amid clamor', 7), t('非', 'fēi', 'nothing short of', 7), t('坐得住冷板凳、下足笨功夫', 'zuò de zhù lěngbǎndèng, xiàzú bèngōngfu', 'patient solitude and unhurried rigor', 7), t('不可', 'bùkě', 'will suffice', 7)],
        en: 'Distilling genuine insight amid clamor demands nothing short of patient solitude and unhurried rigor.',
        takeawayShortEn: 'Genuine insight requires patient, unhurried rigor',
        grammarTag: '非...不可',
      },
      {
        cnTokens: [t('哪怕', 'nǎpà', 'even if', 7), t('每一代人只能推进寸步', 'měi yídài rén zhǐnéng tuījìn cùnbù', 'each generation advances only an inch', 7), t('也终将汇成文明的江河', 'yě zhōngjiāng huìchéng wénmíng de jiānghé', 'together those steps converge into civilization’s river', 7)],
        en: 'Even if each generation advances just an inch, those steps converge into the great river of civilization.',
        takeawayShortEn: 'Incremental generational effort builds lasting legacy',
        grammarTag: '哪怕...也...',
      },
    ],
  },
};

const TIER_BY_STORY_NUM = (n: number): ReadingDifficultyTier => {
  if (n <= 20) return 'Warm-Up';
  if (n <= 40) return 'Core';
  if (n <= 60) return 'Expanding';
  if (n <= 80) return 'Stretch';
  return 'Mastery';
};

const TIER_INDEX = (tier: ReadingDifficultyTier): number => {
  switch (tier) {
    case 'Warm-Up':
      return 1;
    case 'Core':
      return 2;
    case 'Expanding':
      return 3;
    case 'Stretch':
      return 4;
    case 'Mastery':
      return 5;
  }
};

function countCjkChars(sentences: ReadingSentence[]): number {
  let count = 0;
  for (const s of sentences) {
    for (const tok of s.tokens) {
      const matches = tok.text.match(/[\u3400-\u9fff]/g);
      if (matches) count += matches.length;
    }
  }
  return count;
}

function capitalize(str: string): string {
  return str ? str[0].toUpperCase() + str.slice(1) : str;
}

function buildProgressiveStory(
  blueprint: BandBlueprint,
  storyNumber: number,
  usedTitles: Set<string>
): GradedReading {
  const { hskLevel, nextLevel, protagonists, times, places, activities, twists, insights } =
    blueprint;

  const tier = TIER_BY_STORY_NUM(storyNumber);
  const tierNum = TIER_INDEX(tier);
  const idx = storyNumber - 1;

  // Coprime stride selection so all 100 stories explore unique scenario combinations
  const person = protagonists[(idx * 3 + Math.floor(idx / 7)) % protagonists.length];
  const time = times[(idx * 5 + Math.floor(idx / 11)) % times.length];
  const place = places[(idx * 7 + Math.floor(idx / 10)) % places.length];
  const activity = activities[(idx + Math.floor(idx / 10) * 3) % activities.length];
  const twist = twists[(idx * 2 + Math.floor(idx / 5)) % twists.length];
  const insight = insights[(idx * 3 + Math.floor(idx / 4)) % insights.length];

  const toTitleCase = (phrase: string) =>
    phrase
      .split(' ')
      .map((w, i) => {
        const lower = w.toLowerCase();
        if (i > 0 && ['the', 'of', 'a', 'an', 'in', 'at', 'on', 'to', 'for', 'and', 'near'].includes(lower)) {
          return lower;
        }
        return w ? w[0].toUpperCase() + w.slice(1) : w;
      })
      .join(' ');

  const placePhraseEn = /^(near|in|at|on|by)\b/i.test(place.en)
    ? toTitleCase(place.en)
    : `at ${place.en.startsWith('the ') || place.en.startsWith('an ') || place.en.startsWith('a ') ? place.en.split(' ')[0] + ' ' + toTitleCase(place.en.slice(place.en.indexOf(' ') + 1)) : toTitleCase(place.en)}`;

  // Build unique Chinese & English title for every story #1..#100
  const baseTitleCn = `${place.cn}的${activity.titleCn}`;
  const baseTitlePy = `${place.py} de ${activity.titlePy}`;
  const baseTitleEn = `${activity.titleEn} ${placePhraseEn}`;

  let titleChinese = baseTitleCn;
  let titlePinyin = baseTitlePy;
  let titleEnglish = baseTitleEn;
  if (usedTitles.has(titleChinese)) {
    titleChinese = `${person.cn}：${activity.titleCn}（${place.cn}）`;
    titlePinyin = `${person.py}: ${activity.titlePy} (${place.py})`;
    titleEnglish = `${person.en}’s ${activity.titleEn} (${toTitleCase(place.en)})`;
  }
  if (usedTitles.has(titleChinese)) {
    titleChinese = `${time.cn}·${activity.titleCn}（${storyNumber}）`;
    titlePinyin = `${time.py} · ${activity.titlePy}`;
    titleEnglish = `${activity.titleEn} — ${toTitleCase(time.en)}`;
  }
  usedTitles.add(titleChinese);

  const sentences: ReadingSentence[] = [];
  const nextBand = Math.min(7, nextLevel);

  // Sentence 1 (All tiers): Opening scene with Time + Protagonist + Place + Core Activity
  sentences.push({
    id: `h${hskLevel}-s${storyNumber}-1`,
    english: `${capitalize(time.en)}, ${person.en} went to ${place.en} to ${activity.enAction}.`,
    tokens: [
      t(time.cn, time.py, time.en, time.hsk),
      p('，'),
      t(person.cn, person.py, `${person.en} (name)`, 0),
      t('来到', 'láidào', 'came to, arrived at', Math.min(hskLevel, 3)),
      t(place.cn, place.py, place.en, place.hsk),
      p('，'),
      ...activity.verbObjTokens,
      p('。'),
    ],
  });

  // Sentence 2 (All tiers): Atmosphere & setting description
  sentences.push({
    id: `h${hskLevel}-s${storyNumber}-2`,
    english: `${capitalize(place.en)} felt especially ${place.vibeEn}, making ${person.en} feel immediately at ease.`,
    tokens: [
      t(place.cn, place.py, place.en, place.hsk),
      t('显得', 'xiǎnde', 'appeared, felt', Math.min(hskLevel, 4)),
      t('格外', 'géwài', 'especially, remarkably', Math.min(nextBand, Math.max(2, hskLevel))),
      t(place.vibeCn, place.vibePy, place.vibeEn, place.vibeHsk),
      p('，'),
      t('让', 'ràng', 'made, allowed', Math.min(hskLevel, 2)),
      t(person.pronounCn, person.pronounPy, person.pronounEn, 1),
      t('很快', 'hěn kuài', 'quickly', Math.min(hskLevel, 2)),
      t('静下心来', 'jìng xià xīn lái', 'settled down calmly', Math.min(nextBand, Math.max(2, hskLevel))),
      p('。'),
    ],
  });

  // Sentence 3 (All tiers): Concrete activity detail
  const firstDetailText = activity.detailTokens[0]?.text ?? '';
  const detailHasOwnSubject = [
    '他们',
    '本子上',
    '书里',
    '今天的',
    '一位',
    '味道',
    '最后',
    '老板',
    '精神',
    '每本书里',
    '虽然',
    '琴声',
    '短短',
    '来自',
    '大家',
    '整理出的',
    '纸上的',
  ].includes(firstDetailText);

  sentences.push({
    id: `h${hskLevel}-s${storyNumber}-3`,
    english: `${capitalize(person.pronounEn)} ${activity.enDetail}, savoring every step along the way.`,
    tokens: [
      ...(detailHasOwnSubject
        ? [t('这次', 'zhè cì', 'this time', Math.min(hskLevel, 2)), p('，')]
        : [t(person.pronounCn, person.pronounPy, person.pronounEn, 1)]),
      ...activity.detailTokens,
      p('，'),
      t('每一步', 'měi yí bù', 'every step', Math.min(hskLevel, 3)),
      t('都', 'dōu', 'all', 1),
      t('十分', 'shífēn', 'very, thoroughly', Math.min(nextBand, Math.max(2, hskLevel))),
      t('投入', 'tóurù', 'absorbed, engaged', Math.min(nextBand, Math.max(3, hskLevel))),
      p('。'),
    ],
  });

  // Sentence 4 (Tier 2+): Comparison / reflection on earlier experience
  if (tierNum >= 2) {
    sentences.push({
      id: `h${hskLevel}-s${storyNumber}-4`,
      english: `Compared with before, ${person.en} handled “${activity.keyWord.en}” much more confidently today.`,
      tokens: [
        t('和', 'hé', 'with', 1),
        t('以前', 'yǐqián', 'before, previously', Math.min(hskLevel, 2)),
        t('相比', 'xiāngbǐ', 'compared to', Math.min(nextBand, Math.max(3, hskLevel))),
        p('，'),
        t(person.cn, person.py, person.en, 0),
        t('今天', 'jīntiān', 'today', 1),
        t('对', 'duì', 'toward, regarding', Math.min(hskLevel, 2)),
        p('“'),
        t(activity.keyWord.cn, activity.keyWord.py, activity.keyWord.en, activity.keyWord.hsk),
        p('”'),
        t('更加', 'gèngjiā', 'even more', Math.min(nextBand, Math.max(3, hskLevel))),
        t('得心应手', 'déxīn-yìngshǒu', 'confident and proficient', Math.min(nextBand, Math.max(4, hskLevel))),
        p('。'),
      ],
    });
  }

  // Sentence 5 (Tier 3+): Complication / turning point introducing stretch vocabulary
  if (tierNum >= 3) {
    sentences.push({
      id: `h${hskLevel}-s${storyNumber}-5`,
      english: `Midway through, however, ${twist.enProblem}`,
      tokens: [
        t('不过', 'búguò', 'however', Math.min(hskLevel, 3)),
        p('，'),
        ...twist.problemTokens,
        p('。'),
      ],
    });
  }

  // Sentence 6 (Tier 4+): Active resolution showing growth & problem solving
  if (tierNum >= 4) {
    sentences.push({
      id: `h${hskLevel}-s${storyNumber}-6`,
      english: `Facing this moment, ${person.en} did not panic and ${twist.enSolution}`,
      tokens: [
        t('面对', 'miànduì', 'facing', Math.min(nextBand, Math.max(3, hskLevel))),
        t('这种情形', 'zhèzhǒng qíngxíng', 'this situation', Math.min(nextBand, Math.max(3, hskLevel))),
        p('，'),
        t(person.cn, person.py, person.en, 0),
        t('没有慌乱', 'méiyǒu huāngluàn', 'did not panic', Math.min(nextBand, Math.max(4, hskLevel))),
        p('，'),
        t('而是', 'érshì', 'but instead', Math.min(nextBand, Math.max(3, hskLevel))),
        ...twist.solutionTokens,
        p('。'),
      ],
    });
  }

  // Sentence 7 (Tier 5 Mastery): Secondary peer observation / bridge discourse
  if (tierNum >= 5) {
    sentences.push({
      id: `h${hskLevel}-s${storyNumber}-7`,
      english: `Those nearby noticed ${person.possEn} composure around “${twist.stretchWord.en}” and couldn’t help praising it.`,
      tokens: [
        t('旁边的', 'pángbiān de', 'nearby', Math.min(hskLevel, 2)),
        t('伙伴', 'huǒbàn', 'companions, peers', Math.min(nextBand, Math.max(3, hskLevel))),
        t('看在眼里', 'kàn zài yǎnlǐ', 'saw it clearly', Math.min(nextBand, Math.max(4, hskLevel))),
        p('，'),
        t('对', 'duì', 'for', Math.min(hskLevel, 2)),
        t(person.pronounCn, person.pronounPy, person.pronounEn, 1),
        t('这份', 'zhè fèn', 'this degree of', Math.min(nextBand, Math.max(3, hskLevel))),
        t('从容与专注', 'cóngróng yǔ zhuānzhù', 'poise and focus', nextBand),
        t('赞不绝口', 'zànbùjuékǒu', 'praised unceasingly', nextBand),
        p('。'),
      ],
    });
  }

  // Closing Sentence (All tiers): Reflection / takeaway anchoring target grammar
  sentences.push({
    id: `h${hskLevel}-s${storyNumber}-end`,
    english: `On the way back, ${person.en} reflected: “${insight.en}”`,
    tokens: [
      t('回去的路上', 'huíqù de lùshang', 'on the way back', Math.min(hskLevel, 2)),
      p('，'),
      t(person.cn, person.py, person.en, 0),
      t('由衷感慨', 'yóuzhōng gǎnkǎi', 'sincerely reflected', Math.min(nextBand, Math.max(3, hskLevel))),
      p('：'),
      ...insight.cnTokens,
      p('。'),
    ],
  });

  // Build 3 authentic story-specific comprehension questions with plausible distractors
  const distractorPlaces = places
    .filter((pl) => pl.cn !== place.cn)
    .slice(0, 3)
    .map((pl) => capitalize(pl.en));
  const q1CorrectPos = storyNumber % 4;
  const q1Options = [...distractorPlaces];
  q1Options.splice(q1CorrectPos, 0, capitalize(place.en));

  const distractorActivities = activities
    .filter((act) => act.titleCn !== activity.titleCn)
    .slice(0, 3)
    .map((act) => capitalize(act.enAction));
  const q2CorrectPos = (storyNumber + 1) % 4;
  const q2Options = [...distractorActivities];
  q2Options.splice(q2CorrectPos, 0, capitalize(activity.enAction));

  const targetVocab = tierNum >= 3 ? twist.stretchWord : activity.keyWord;
  const distractorMeanings = [
    ...activities.map((a) => a.keyWord.en),
    ...twists.map((tw) => tw.stretchWord.en),
  ]
    .filter((m) => m !== targetVocab.en)
    .filter((m, i, arr) => arr.indexOf(m) === i)
    .slice(0, 3);
  const q3CorrectPos = (storyNumber + 2) % 4;
  const q3Options = [...distractorMeanings];
  q3Options.splice(q3CorrectPos, 0, targetVocab.en);

  const questions: ReadingQuestion[] = [
    {
      id: `h${hskLevel}-s${storyNumber}-q1`,
      question: `Where did ${person.en} go ${time.en}?`,
      options: q1Options,
      correctIndex: q1CorrectPos,
      explanation: `Sentence 1 states ${person.cn}来到${place.cn} (${person.en} went to ${place.en}).`,
    },
    {
      id: `h${hskLevel}-s${storyNumber}-q2`,
      question: `What was ${person.en}’s main purpose in this passage?`,
      options: q2Options,
      correctIndex: q2CorrectPos,
      explanation: `The passage centers on ${activity.titleCn} (${activity.enAction}).`,
    },
    {
      id: `h${hskLevel}-s${storyNumber}-q3`,
      question: `In this passage, what does “${targetVocab.cn}” (${targetVocab.py}) mean?`,
      options: q3Options,
      correctIndex: q3CorrectPos,
      explanation: `“${targetVocab.cn}” (${targetVocab.py}) means “${targetVocab.en}”.`,
    },
  ];

  const wordCount = countCjkChars(sentences);
  const readTimeMinutes = Math.max(2, Math.min(7, Math.round(wordCount / 38) + (tierNum >= 4 ? 1 : 0)));

  return {
    id: `hsk${hskLevel}-story-${String(storyNumber).padStart(3, '0')}`,
    hskLevel,
    storyNumber,
    difficultyScore: storyNumber,
    difficultyTier: tier,
    wordCount,
    focusGrammar: insight.grammarTag,
    category: activity.category,
    titleChinese,
    titlePinyin,
    titleEnglish,
    summary: `${person.en} visits ${place.en} ${time.en} to ${activity.enAction}${
      tierNum >= 3 ? ` — ${twist.solutionShortEn.toLowerCase()}.` : '.'
    }`,
    readTimeMinutes,
    sentences,
    questions,
  };
}

const levelCache = new Map<number, GradedReading[]>();

/**
 * Returns exactly 100 graded reading materials for a given HSK level (1..6, 7 = HSK 7–9),
 * ordered strictly from easiest (#01 Warm-Up) to toughest (#100 Mastery).
 */
export function getReadingsForHskLevel(hskLevel: number): GradedReading[] {
  const safeLevel = Math.max(1, Math.min(7, Math.floor(hskLevel)));
  const cached = levelCache.get(safeLevel);
  if (cached) return cached;

  const blueprint = BAND_BLUEPRINTS[safeLevel] || BAND_BLUEPRINTS[1];
  const flagship = FLAGSHIP_READINGS.filter((r) => r.hskLevel === safeLevel);
  const usedTitles = new Set<string>();
  const results: GradedReading[] = [];

  // Place our handcrafted flagship stories at #01 and #02 as curated Warm-Up anchors
  flagship.slice(0, 2).forEach((story, idx) => {
    const storyNumber = idx + 1;
    usedTitles.add(story.titleChinese);
    results.push({
      ...story,
      storyNumber,
      difficultyScore: storyNumber,
      difficultyTier: 'Warm-Up',
      wordCount: countCjkChars(story.sentences),
      focusGrammar: story.focusGrammar ?? (safeLevel <= 2 ? 'Core SVO & Aspect' : 'Contextual Discourse'),
    });
  });

  // Generate remaining progressive readings through #100 with strictly increasing toughness
  for (let num = results.length + 1; num <= 100; num += 1) {
    results.push(buildProgressiveStory(blueprint, num, usedTitles));
  }

  levelCache.set(safeLevel, results);
  return results;
}

export const TOTAL_GRADED_READINGS_COUNT = 700;
export const READINGS_PER_HSK_LEVEL = 100;
