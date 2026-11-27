import type { HskVocabEntry } from '../utils/datasetLoader';

export interface GeneratedTextbookLesson {
  id: string;
  bookLabel: string;
  title: string;
  chineseTitle?: string;
  subtitle?: string;
  words: { word: string; traditional: string; pinyin: string; meaning: string }[];
}

interface LessonBlueprint {
  cn: string;
  en: string;
  /** Exact canonical words for this lesson (placed first in exact order) */
  seedWords?: string[];
  /** Semantic keywords matched against English meanings & Chinese words to fill the lesson */
  keywords?: string[];
  /** Target word count if filling from pool (ignored when exactOnly is true) */
  targetCount?: number;
  /** If true, use only seedWords (exact official textbook lesson list) */
  exactOnly?: boolean;
}

interface BookBlueprint {
  label: string;
  hskMode: 'hsk3' | 'hsk2' | 'both';
  levels: number[];
  /** Optional regex filter on meaning/word to keep domain-focused courses (e.g. BCT) strictly on-topic */
  domainFilter?: RegExp;
  lessons: LessonBlueprint[];
  /** If true, distribute remaining unused pool words across lessons without ever repeating */
  fillRemaining?: boolean;
}

/**
 * Curated fallback dictionary for textbook seed words that may not appear verbatim in hsk-vocab.json
 * (e.g. polite phrases or compound forms taught in HSK Standard Course / Integrated Chinese).
 */
const SEED_WORD_FALLBACKS: Record<string, { traditional: string; pinyin: string; meaning: string }> = {
  你好: { traditional: '你好', pinyin: 'nǐ hǎo', meaning: 'hello; hi' },
  你们: { traditional: '你們', pinyin: 'nǐmen', meaning: 'you (plural)' },
  贵姓: { traditional: '貴姓', pinyin: 'guìxìng', meaning: 'your honorable surname (polite)' },
  打球: { traditional: '打球', pinyin: 'dǎqiú', meaning: 'to play ball sports' },
  看电视: { traditional: '看電視', pinyin: 'kàn diànshì', meaning: 'to watch television' },
  看书: { traditional: '看書', pinyin: 'kànshū', meaning: 'to read a book' },
  看电影: { traditional: '看電影', pinyin: 'kàn diànyǐng', meaning: 'to watch a movie' },
  听音乐: { traditional: '聽音樂', pinyin: 'tīng yīnyuè', meaning: 'to listen to music' },
  请客: { traditional: '請客', pinyin: 'qǐngkè', meaning: 'to treat someone to a meal; to host' },
  有意思: { traditional: '有意思', pinyin: 'yǒuyìsi', meaning: 'interesting; fun; meaningful' },
  玩儿: { traditional: '玩兒', pinyin: 'wánr', meaning: 'to play; to have fun' },
  有空: { traditional: '有空', pinyin: 'yǒukòng', meaning: 'to have free time' },
  生词: { traditional: '生詞', pinyin: 'shēngcí', meaning: 'new vocabulary word' },
  早饭: { traditional: '早飯', pinyin: 'zǎofàn', meaning: 'breakfast' },
  午饭: { traditional: '午飯', pinyin: 'wǔfàn', meaning: 'lunch' },
  写信: { traditional: '寫信', pinyin: 'xiěxìn', meaning: 'to write a letter' },
  找钱: { traditional: '找錢', pinyin: 'zhǎoqián', meaning: 'to give change (money)' },
  换: { traditional: '換', pinyin: 'huàn', meaning: 'to change; to exchange; to transfer' },
  不客气: { traditional: '不客氣', pinyin: 'bú kèqi', meaning: "you're welcome; don't mention it" },
  没关系: { traditional: '沒關係', pinyin: 'méi guānxi', meaning: "it doesn't matter; never mind" },
  对不起: { traditional: '對不起', pinyin: 'duìbuqǐ', meaning: "I'm sorry; excuse me" },
  打电话: { traditional: '打電話', pinyin: 'dǎ diànhuà', meaning: 'to make a phone call' },
  米饭: { traditional: '米飯', pinyin: 'mǐfàn', meaning: 'cooked rice' },
  下雨: { traditional: '下雨', pinyin: 'xiàyǔ', meaning: 'to rain' },
  出租车: { traditional: '出租車', pinyin: 'chūzūchē', meaning: 'taxi; cab' },
  公共汽车: { traditional: '公共汽車', pinyin: 'gōnggòng qìchē', meaning: 'public bus' },
  自行车: { traditional: '自行車', pinyin: 'zìxíngchē', meaning: 'bicycle' },
  开车: { traditional: '開車', pinyin: 'kāichē', meaning: 'to drive a car' },
  走路: { traditional: '走路', pinyin: 'zǒulù', meaning: 'to walk' },
  买东西: { traditional: '買東西', pinyin: 'mǎi dōngxi', meaning: 'to go shopping; to buy things' },
  听写: { traditional: '聽寫', pinyin: 'tīngxiě', meaning: 'dictation' },
  写字: { traditional: '寫字', pinyin: 'xiězì', meaning: 'to write Chinese characters' },
  喝茶: { traditional: '喝茶', pinyin: 'hēchá', meaning: 'to drink tea' },
  喝水: { traditional: '喝水', pinyin: 'hēshuǐ', meaning: 'to drink water' },
  人民币: { traditional: '人民幣', pinyin: 'Rénmínbì', meaning: 'Renminbi (Chinese currency)' },
  看病: { traditional: '看病', pinyin: 'kànbìng', meaning: 'to see a doctor' },
  租房子: { traditional: '租房子', pinyin: 'zū fángzi', meaning: 'to rent an apartment or house' },
  生日: { traditional: '生日', pinyin: 'shēngrì', meaning: 'birthday' },
  请问: { traditional: '請問', pinyin: 'qǐngwèn', meaning: 'excuse me; may I ask' },
  不好意思: { traditional: '不好意思', pinyin: 'bù hǎoyìsi', meaning: 'excuse me; embarrassed' },
  请问怎么走: { traditional: '請問怎麼走', pinyin: 'qǐngwèn zěnme zǒu', meaning: 'excuse me, how do I get there?' },
  多少钱: { traditional: '多少錢', pinyin: 'duōshao qián', meaning: 'how much money?' },
  刷卡: { traditional: '刷卡', pinyin: 'shuākǎ', meaning: 'to pay by card' },
  买单: { traditional: '買單', pinyin: 'mǎidān', meaning: 'to pay the bill' },
};

const BUSINESS_DOMAIN_REGEX =
  /\b(business|company|firm|office|work|job|career|manager|boss|staff|employee|colleague|client|customer|market|trade|export|import|price|cost|profit|loss|tax|bank|finance|financial|fund|invest|capital|stock|share|contract|agreement|sign|meeting|conference|plan|project|report|budget|salary|wage|hire|recruit|interview|resume|product|brand|quality|service|deliver|supply|factory|industry|economy|economic|policy|law|legal|rule|regulation|risk|strategy|partner|cooperate|cooperation|negotiate|deal|order|invoice|account|receipt|payment|currency|exchange|credit|loan|debt|asset|revenue|sales|sell|buy|promote|advertising|media|schedule|deadline|department|director|president|executive|leader|team|organize|manage|operate|efficiency|goal|target|standard|develop|growth|global|international|enterprise|commercial|retail|wholesale|logistics|transport|shipping|insurance|patent|copyright|license|audit|consult|proposal|approve|confirm|notify|announce|email|document|file|data|analysis|research|compete|competition|advantage|opportunity|crisis|solution|value|wealth|property|estate|rent|lease)\b|公司|工作|经理|老板|客户|市场|贸易|合同|会议|项目|计划|报告|经济|金融|银行|投资|管理|企业|产品|服务|业务|部门|员工|职员|招聘|面试|工资|收入|成本|利润|价格|销售|商业|合作|谈判|签|订单|发票|财务|预算|风险|策略|标准|效率|品牌|广告|物流|关税|政策|法律|专利|竞争|优势|资源|目标|方案|通知|文件|数据|分析/;

const COURSE_BLUEPRINTS: Record<string, BookBlueprint[]> = {
  // =========================================================================
  // 1. HSK STANDARD COURSE (HSK标准教程 · Official BLCUP Books 1–6)
  // =========================================================================
  'hsk-standard-course': [
    {
      label: 'Book 1 (HSK 1)',
      hskMode: 'hsk2',
      levels: [1],
      lessons: [
        { cn: '你好', en: 'Hello', seedWords: ['你好', '你', '好', '您', '你们', '对不起', '没关系'], exactOnly: true },
        { cn: '谢谢你', en: 'Thank You', seedWords: ['谢谢', '不', '不客气', '再见'], exactOnly: true },
        { cn: '你叫什么名字', en: "What's Your Name?", seedWords: ['叫', '什么', '名字', '我', '是', '老师', '吗', '学生', '人', '中国', '美国'], exactOnly: true },
        { cn: '她是我的汉语老师', en: 'She Is My Chinese Teacher', seedWords: ['她', '谁', '的', '汉语', '哪', '国', '呢', '他', '同学', '朋友'], exactOnly: true },
        { cn: '她女儿今年二十岁', en: 'Her Daughter Is 20 This Year', seedWords: ['家', '有', '口', '女儿', '几', '岁', '了', '今年', '多', '大', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'], exactOnly: true },
        { cn: '我会说汉语', en: 'I Can Speak Chinese', seedWords: ['会', '说', '妈妈', '菜', '很', '好吃', '做', '写', '汉字', '字', '怎么', '读'], exactOnly: true },
        { cn: '今天几号', en: "What's the Date Today?", seedWords: ['请', '问', '今天', '号', '月', '星期', '昨天', '明天', '去', '学校', '看', '书'], exactOnly: true },
        { cn: '我想喝茶', en: "I'd Like Some Tea", seedWords: ['想', '喝', '茶', '吃', '米饭', '下午', '商店', '买', '个', '杯子', '这', '多少', '钱', '块', '那'], exactOnly: true },
        { cn: '你儿子在哪儿工作', en: 'Where Does Your Son Work?', seedWords: ['小', '猫', '在', '那儿', '狗', '椅子', '下面', '哪儿', '工作', '儿子', '医院', '医生', '爸爸'], exactOnly: true },
        { cn: '我能坐这儿吗', en: 'Can I Sit Here?', seedWords: ['桌子', '上', '电脑', '和', '本', '里', '前面', '后面', '这儿', '没有', '能', '坐'], exactOnly: true },
        { cn: '现在几点', en: 'What Time Is It Now?', seedWords: ['现在', '点', '分', '中午', '吃饭', '时候', '回', '我们', '电影', '住', '前', '北京'], exactOnly: true },
        { cn: '明天天气怎么样', en: 'What Will the Weather Be Like Tomorrow?', seedWords: ['天气', '怎么样', '太', '热', '冷', '下雨', '下', '雨', '小姐', '来', '身体', '爱', '些', '水果', '水'], exactOnly: true },
        { cn: '他在学做中国菜呢', en: 'He Is Learning to Cook Chinese Food', seedWords: ['喂', '也', '学习', '上午', '睡觉', '电视', '喜欢', '给', '打电话', '吧'], exactOnly: true },
        { cn: '她买了不少衣服', en: 'She Bought Quite a Few Clothes', seedWords: ['东西', '一点儿', '苹果', '看见', '先生', '开', '车', '回来', '分钟', '后', '衣服', '漂亮', '啊', '少', '不少', '这些', '都'], exactOnly: true },
        { cn: '我是坐飞机来的', en: 'I Came Here by Air', seedWords: ['认识', '年', '大学', '饭店', '出租车', '一起', '高兴', '听', '飞机', '零'], exactOnly: true },
      ],
    },
    {
      label: 'Book 2 (HSK 2)',
      hskMode: 'hsk2',
      levels: [2],
      fillRemaining: true,
      lessons: [
        { cn: '九月去北京旅游最好', en: 'September Is the Best Time to Visit Beijing', seedWords: ['旅游', '觉得', '最', '为什么', '也', '运动', '踢足球', '一起', '要', '新'], keywords: ['travel', 'sport', 'ball', 'play', 'football', 'basketball'] },
        { cn: '我每天六点起床', en: 'I Get Up at Six Every Day', seedWords: ['生病', '每', '早上', '跑步', '起床', '药', '身体', '出院', '高', '米', '知道', '休息'], keywords: ['health', 'morning', 'wake', 'sleep', 'run', 'medicine', 'sick'] },
        { cn: '左边那个红色的是我的', en: 'The Red One on the Left Is Mine', seedWords: ['手表', '千', '报纸', '送', '一下', '牛奶', '房间', '丈夫', '旁边', '真', '粉色', '颜色', '左边', '红色'], keywords: ['color', 'left', 'right', 'side', 'room', 'watch', 'gift'] },
        { cn: '这个工作是他帮我介绍的', en: 'He Recommended Me for This Job', seedWords: ['生日', '快乐', '给', '接', '晚上', '问', '非常', '开始', '已经', '长', '两', '帮', '介绍'], keywords: ['work', 'job', 'introduce', 'help', 'birthday', 'party'] },
        { cn: '就买这件吧', en: 'Take This One', seedWords: ['外面', '准备', '就', '鱼', '吧', '件', '还', '可以', '不错', '考试', '意思', '咖啡', '对', '以后'], keywords: ['buy', 'wear', 'cloth', 'coffee', 'food', 'eat', 'drink'] },
        { cn: '你怎么不吃了', en: 'Why Do You Stop Eating?', seedWords: ['门', '外', '自行车', '羊肉', '好吃', '面条', '打篮球', '因为', '所以', '游泳', '经常', '公斤', '姐姐'], keywords: ['food', 'noodle', 'meat', 'swim', 'often', 'because', 'therefore'] },
        { cn: '你家离公司远吗', en: 'Do You Live Far from Your Company?', seedWords: ['教室', '机场', '路', '离', '公司', '远', '公共汽车', '小时', '慢', '快', '过', '走', '到'], keywords: ['company', 'far', 'near', 'bus', 'road', 'airport', 'hour', 'slow', 'fast'] },
        { cn: '让我想想再告诉你', en: 'Let Me Think About It and Tell You Later', seedWords: ['再', '让', '告诉', '等', '找', '事情', '服务员', '白', '黑', '贵'], keywords: ['tell', 'wait', 'ask', 'matter', 'service', 'price', 'expensive'] },
        { cn: '题太多，我没做完', en: 'There Were Too Many Questions; I Did Not Finish', seedWords: ['错', '从', '跳舞', '第一', '希望', '问题', '欢迎', '上班', '懂', '完', '题', '课'], keywords: ['question', 'exam', 'class', 'finish', 'understand', 'wrong', 'hope'] },
        { cn: '别找了，手机在桌子上呢', en: 'Stop Looking — Your Phone Is on the Desk', seedWords: ['课', '帮助', '别', '哥哥', '鸡蛋', '西瓜', '正在', '手机', '洗'], keywords: ['phone', 'find', 'wash', 'fruit', 'egg', 'brother', 'family'] },
        { cn: '他比我大三岁', en: 'He Is Three Years Older Than Me', seedWords: ['唱歌', '男', '女', '孩子', '右边', '比', '便宜', '说话', '可能', '去年', '姓'], keywords: ['compare', 'than', 'cheap', 'sing', 'child', 'year', 'possible'] },
        { cn: '你穿得太少了', en: 'You Wear Too Little', seedWords: ['得', '妻子', '雪', '零', '度', '穿', '进', '弟弟', '近'], keywords: ['wear', 'snow', 'weather', 'cold', 'wife', 'enter', 'degree'] },
        { cn: '门开着呢', en: 'The Door Is Open', seedWords: ['着', '手', '拿', '铅笔', '班', '长', '笑', '宾馆', '一直', '往', '路口'], keywords: ['hold', 'pencil', 'laugh', 'hotel', 'direction', 'straight', 'open'] },
        { cn: '你看过那个电影吗', en: 'Have You Seen That Movie?', seedWords: ['有意思', '但是', '虽然', '次', '玩', '晴', '百', '大家'], keywords: ['movie', 'although', 'but', 'time', 'sunny', 'everyone', 'hundred'] },
        { cn: '新年就要到了', en: 'The New Year Is Coming', seedWords: ['日', '新年', '票', '火车站', '阴', '宾馆', '卖', '忙'], keywords: ['year', 'ticket', 'train', 'station', 'cloudy', 'busy', 'sell'] },
      ],
    },
    {
      label: 'Book 3 (HSK 3)',
      hskMode: 'hsk2',
      levels: [3],
      fillRemaining: true,
      lessons: [
        { cn: '周末你有什么打算', en: 'What Are Your Plans for the Weekend?', keywords: ['weekend', 'plan', 'intend', 'holiday', 'game', 'play', 'review'] },
        { cn: '他什么时候回来', en: 'When Is He Coming Back?', keywords: ['leg', 'hurt', 'office', 'manager', 'umbrella', 'stair', 'return', 'bring'] },
        { cn: '桌子上放着很多饮料', en: 'There Are Plenty of Drinks on the Table', keywords: ['drink', 'tea', 'fruit', 'sweet', 'shirt', 'clothes', 'choose', 'fresh'] },
        { cn: '她总是笑着跟客人说话', en: 'She Always Smiles When Talking to Customers', keywords: ['customer', 'smile', 'enthusiastic', 'supermarket', 'game', 'young', 'serious'] },
        { cn: '我最近越来越胖了', en: 'I Am Getting Fatter Lately', keywords: ['health', 'fever', 'cough', 'cold', 'doctor', 'fat', 'thin', 'season', 'spring', 'summer', 'autumn', 'winter'] },
        { cn: '怎么突然找不到了', en: 'Why Are They Suddenly Missing?', keywords: ['glasses', 'suddenly', 'leave', 'clear', 'just', 'help', 'busy', 'care'] },
        { cn: '我跟她都认识五年了', en: 'I Have Known Her for Five Years', keywords: ['colleague', 'before', 'bank', 'interest', 'marry', 'welcome', 'late', 'half'] },
        { cn: '你去哪儿我就去哪儿', en: 'I Will Go Wherever You Go', keywords: ['again', 'satisfied', 'elevator', 'floor', 'afraid', 'panda', 'meet', 'quiet'] },
        { cn: '她的汉语说得跟中国人一样好', en: 'She Speaks Chinese Like a Native', keywords: ['Chinese', 'language', 'level', 'improve', 'practice', 'finish', 'pronounce', 'sentence'] },
        { cn: '数学比历史难多了', en: 'Math Is Much Harder Than History', keywords: ['math', 'history', 'geography', 'physics', 'sport', 'convenient', 'bicycle', 'old', 'new'] },
        { cn: '别忘了把空调关了', en: "Don't Forget to Turn Off the Air Conditioner", keywords: ['library', 'borrow', 'dictionary', 'return', 'light', 'meeting', 'end', 'forget', 'air'] },
        { cn: '把重要的东西放在我这儿吧', en: 'Leave the Important Items with Me', keywords: ['sun', 'west', 'east', 'south', 'north', 'angry', 'bag', 'passport', 'discover', 'important'] },
        { cn: '我是走回来的', en: 'I Walked Back', keywords: ['finally', 'grandfather', 'grandmother', 'gift', 'encounter', 'side', 'walk', 'past', 'generally'] },
        { cn: '你把水果拿过来', en: 'Please Bring the Fruit Here', keywords: ['clean', 'sweep', 'refrigerator', 'program', 'moon', 'story', 'sound', 'menu'] },
        { cn: '其他都没什么问题', en: 'Everything Else Is Fine', keywords: ['other', 'culture', 'news', 'river', 'climb', 'mountain', 'careful', 'map', 'solve'] },
      ],
    },
    {
      label: 'Book 4 (HSK 4)',
      hskMode: 'hsk2',
      levels: [4],
      fillRemaining: true,
      lessons: [
        { cn: '简单的爱情', en: 'Simple Love & Friendship', keywords: ['love', 'marry', 'friend', 'humorous', 'personality', 'happy', 'romantic', 'impress'] },
        { cn: '真正的朋友', en: 'True Friends', keywords: ['friend', 'adapt', 'exchange', 'trust', 'polite', 'contact', 'chat', 'understand'] },
        { cn: '经理对我印象不错', en: 'The Manager Has a Good Impression of Me', keywords: ['interview', 'job', 'manager', 'company', 'ability', 'resume', 'hire', 'work'] },
        { cn: '不要太着急赚钱', en: "Don't Be Too Anxious to Make Money", keywords: ['salary', 'money', 'earn', 'experience', 'press', 'effort', 'succeed', 'fail'] },
        { cn: '只买对的，不买贵的', en: 'Buy What Is Right, Not What Is Expensive', keywords: ['shop', 'price', 'discount', 'quality', 'brand', 'cheap', 'expensive', 'spend', 'worth'] },
        { cn: '一分钱一分货', en: 'You Get What You Pay For', keywords: ['goods', 'sell', 'market', 'advertise', 'customer', 'choose', 'satisfy', 'guarantee'] },
        { cn: '最好的医生是自己', en: 'The Best Doctor Is Yourself', keywords: ['doctor', 'health', 'habit', 'diet', 'sleep', 'exercise', 'smoke', 'stress', 'body'] },
        { cn: '生活中不缺少美', en: 'Life Does Not Lack Beauty', keywords: ['life', 'beauty', 'art', 'music', 'happy', 'attitude', 'feel', 'mind', 'emotion'] },
        { cn: '阳光总在风雨后', en: 'Sunshine Always Follows the Storm', keywords: ['difficult', 'challenge', 'brave', 'give up', 'persist', 'hope', 'encourage', 'future'] },
        { cn: '幸福的标准', en: 'The Standard of Happiness', keywords: ['happy', 'standard', 'rich', 'poor', 'simple', 'family', 'content', 'dream'] },
        { cn: '读书好，读好书，好读书', en: 'Reading Good Books', keywords: ['read', 'book', 'knowledge', 'author', 'article', 'magazine', 'internet', 'learn', 'study'] },
        { cn: '用心发现世界', en: 'Discover the World with Your Heart', keywords: ['world', 'travel', 'scenery', 'nature', 'city', 'culture', 'language', 'explore'] },
        { cn: '喝着茶看京剧', en: 'Drinking Tea and Watching Peking Opera', keywords: ['opera', 'tradition', 'culture', 'festival', 'custom', 'history', 'tea', 'performance'] },
        { cn: '保护地球母亲', en: 'Protecting Mother Earth', keywords: ['earth', 'protect', 'environment', 'pollute', 'plastic', 'save', 'energy', 'garbage', 'nature'] },
        { cn: '教育孩子的艺术', en: 'The Art of Educating Children', keywords: ['educate', 'child', 'parent', 'criticize', 'praise', 'grow', 'encourage', 'strict'] },
        { cn: '生活可以更美好', en: 'Life Can Be Even Better', keywords: ['society', 'science', 'technology', 'modern', 'convenient', 'change', 'develop', 'plan'] },
      ],
    },
    {
      label: 'Book 5 (HSK 5)',
      hskMode: 'hsk2',
      levels: [5],
      fillRemaining: true,
      lessons: [
        { cn: '爱的细节', en: 'Details of Love & Family', keywords: ['love', 'family', 'parent', 'care', 'detail', 'warm', 'touch', 'memory', 'heart'] },
        { cn: '留串钥匙给父母', en: 'Leaving a Key for Parents', keywords: ['home', 'elder', 'visit', 'accompany', 'miss', 'return', 'grateful', 'respect'] },
        { cn: '人生有选择，一切可改变', en: 'Choices and Turning Points', keywords: ['choose', 'decide', 'change', 'chance', 'fate', 'goal', 'pursue', 'realize'] },
        { cn: '子罕弗受玉', en: 'Integrity & Classical Wisdom', keywords: ['honest', 'moral', 'virtue', 'jade', 'wealth', 'value', 'respect', 'ancient', 'wise'] },
        { cn: '闹钟的危害', en: 'Modern Habits & Health', keywords: ['health', 'sleep', 'brain', 'disease', 'prevent', 'medical', 'nutrition', 'energy'] },
        { cn: '海外用户玩微信', en: 'Digital Communication & Media', keywords: ['network', 'internet', 'software', 'media', 'message', 'share', 'digital', 'mobile', 'communicate'] },
        { cn: '成语故事两则', en: 'Idioms & Literary Expression', keywords: ['idiom', 'story', 'literature', 'poem', 'express', 'language', 'meaning', 'classic'] },
        { cn: '“朝三暮四”的古今义', en: 'Language, Logic & Debate', keywords: ['argue', 'logic', 'reason', 'opinion', 'debate', 'prove', 'concept', 'explain'] },
        { cn: '别急着买单', en: 'Social Etiquette & Customs', keywords: ['polite', 'custom', 'guest', 'host', 'banquet', 'respect', 'manner', 'social'] },
        { cn: '职场竞争力', en: 'Career & Workplace Strategy', keywords: ['career', 'workplace', 'company', 'manage', 'compete', 'interview', 'promote', 'leader'] },
        { cn: '消费与理财', en: 'Economics & Personal Finance', keywords: ['economy', 'finance', 'consume', 'invest', 'bank', 'money', 'price', 'market', 'trade'] },
        { cn: '建筑与城市记忆', en: 'Architecture & Urban Heritage', keywords: ['build', 'architecture', 'city', 'street', 'design', 'museum', 'bridge', 'heritage'] },
        { cn: '自然界的奇妙现象', en: 'Nature & Scientific Discovery', keywords: ['nature', 'science', 'animal', 'plant', 'climate', 'ocean', 'forest', 'research', 'experiment'] },
        { cn: '旅行的意义', en: 'Travel & Cultural Horizons', keywords: ['travel', 'journey', 'scenery', 'local', 'culture', 'horizon', 'experience', 'adventure'] },
        { cn: '情绪与自我调节', en: 'Psychology & Inner Balance', keywords: ['psychology', 'emotion', 'mood', 'calm', 'stress', 'confident', 'optimistic', 'adjust'] },
        { cn: '面向未来的创新', en: 'Innovation & Global Society', keywords: ['innovate', 'future', 'technology', 'global', 'society', 'develop', 'progress', 'reform'] },
      ],
    },
    {
      label: 'Book 6 (HSK 6)',
      hskMode: 'hsk2',
      levels: [6],
      fillRemaining: true,
      lessons: [
        { cn: '孩子给我们的启示', en: 'Humanity, Insight & Growth', keywords: ['inspire', 'human', 'soul', 'character', 'grow', 'educate', 'wisdom', 'reflect'] },
        { cn: '原谅的艺术', en: 'Empathy, Forgiveness & Relationships', keywords: ['forgive', 'empathy', 'emotion', 'relationship', 'trust', 'conflict', 'reconcile', 'kind'] },
        { cn: '文化传承与丝绸之路', en: 'Civilization & Historical Heritage', keywords: ['history', 'dynasty', 'civilization', 'heritage', 'culture', 'ancient', 'relic', 'tradition'] },
        { cn: '科学与探索精神', en: 'Science, Space & Discovery', keywords: ['science', 'universe', 'explore', 'theory', 'discover', 'technology', 'invent', 'research'] },
        { cn: '生态平衡与可持续发展', en: 'Ecology & Sustainability', keywords: ['ecology', 'environment', 'climate', 'species', 'resource', 'energy', 'disaster', 'conserve'] },
        { cn: '全球经济与商业格局', en: 'Macroeconomics & Global Trade', keywords: ['economy', 'trade', 'capital', 'market', 'enterprise', 'finance', 'crisis', 'invest', 'industry'] },
        { cn: '法治、伦理与公共治理', en: 'Law, Ethics & Civic Governance', keywords: ['law', 'justice', 'rights', 'government', 'policy', 'system', 'court', 'regulation', 'ethic'] },
        { cn: '文学、艺术与审美修养', en: 'Literature, Aesthetics & Fine Arts', keywords: ['literature', 'art', 'aesthetic', 'poem', 'paint', 'music', 'drama', 'create', 'style'] },
        { cn: '信息时代与媒体素养', en: 'Information Age & Public Discourse', keywords: ['media', 'information', 'press', 'news', 'opinion', 'digital', 'broadcast', 'spread'] },
        { cn: '医疗前沿与生命科学', en: 'Medicine, Biology & Wellbeing', keywords: ['medicine', 'biology', 'gene', 'cell', 'health', 'cure', 'symptom', 'surgery', 'mental'] },
        { cn: '哲学思辨与处世之道', en: 'Philosophy, Rhetoric & Strategy', keywords: ['philosophy', 'logic', 'truth', 'principle', 'strategy', 'debate', 'dialectic', 'thought'] },
        { cn: '高级成语与书面语精粹', en: 'Advanced Idioms & Formal Prose', keywords: ['idiom', 'formal', 'literary', 'proverb', 'metaphor', 'concise', 'eloquent', 'classic'] },
      ],
    },
  ],

  // =========================================================================
  // 2. NEW HSK COURSE (新HSK教程 · Official Implemented HSK 3.0 — ZERO DUPLICATES!)
  // =========================================================================
  'new-hsk-course': [
    {
      label: 'Band 1 · 300 Words',
      hskMode: 'hsk3',
      levels: [1],
      fillRemaining: true,
      lessons: [
        { cn: '问候与称谓', en: 'Greetings & Pronouns', seedWords: ['你', '您', '你们', '我', '我们', '他', '他们', '她', '她们', '好', '谢谢', '不客气', '对不起', '没关系', '再见', '请', '问', '叫', '名字', '谁'] },
        { cn: '数字与数量', en: 'Numbers & Measure Words', seedWords: ['零', '一', '二', '两', '三', '四', '五', '六', '七', '八', '九', '十', '百', '半', '几', '多少', '个', '本', '块', '岁'] },
        { cn: '家庭与人物', en: 'Family & People', seedWords: ['家', '爸爸', '妈妈', '哥哥', '姐姐', '弟弟', '妹妹', '儿子', '女儿', '孩子', '男', '女', '人', '朋友', '同学', '老师', '学生', '医生', '先生', '小姐'] },
        { cn: '时间与日期', en: 'Time, Days & Dates', seedWords: ['年', '今年', '去年', '明年', '月', '日', '号', '星期', '今天', '昨天', '明天', '早上', '上午', '中午', '下午', '晚上', '现在', '点', '分', '时候'] },
        { cn: '饮食与水果', en: 'Food, Tea & Dining', seedWords: ['吃', '吃饭', '喝', '水', '茶', '咖啡', '牛奶', '米饭', '面条儿', '包子', '鸡蛋', '菜', '水果', '苹果', '西瓜', '杯子', '饭店', '好吃', '饿', '渴'] },
        { cn: '学习与语言', en: 'Study, School & Chinese', seedWords: ['学校', '大学', '教室', '课', '学习', '学', '汉语', '汉字', '字', '书', '读', '写', '听', '说', '说话', '看', '问', '考试', '题', '懂'] },
        { cn: '居家与日常物品', en: 'Home & Everyday Objects', seedWords: ['房间', '门', '桌子', '椅子', '床', '电脑', '电视', '手机', '电影', '衣服', '东西', '钱', '报纸', '电话', '狗', '猫', '花', '书包', '铅笔', '雨伞'] },
        { cn: '方位与场所', en: 'Locations & Places', seedWords: ['这', '这儿', '那', '那儿', '哪', '哪儿', '上', '下', '前', '前面', '后', '后面', '里', '外', '左边', '右边', '旁边', '医院', '商店', '公司'] },
        { cn: '出行与交通', en: 'City, Travel & Transport', seedWords: ['中国', '北京', '去', '来', '回', '回来', '走', '坐', '开', '车', '出租车', '公共汽车', '火车', '飞机', '地铁', '路', '站', '机场', '票', '旅游'] },
        { cn: '天气与自然', en: 'Weather, Colors & Nature', keywords: ['weather', 'rain', 'snow', 'wind', 'cold', 'hot', 'warm', 'cool', 'sun', 'sky', 'white', 'black', 'red', 'color', 'mountain', 'river', 'tree'] },
        { cn: '日常动作与起居', en: 'Daily Actions & Routines', keywords: ['get up', 'sleep', 'rest', 'work', 'buy', 'sell', 'give', 'find', 'wait', 'help', 'wash', 'wear', 'play', 'sing', 'dance', 'run', 'call'] },
        { cn: '身体与健康', en: 'Body, Health & Feelings', keywords: ['body', 'head', 'eye', 'hand', 'sick', 'medicine', 'happy', 'glad', 'love', 'like', 'laugh', 'cry', 'tired', 'busy'] },
        { cn: '常见形容词', en: 'Essential Adjectives', keywords: ['big', 'small', 'many', 'few', 'long', 'short', 'tall', 'new', 'old', 'fast', 'slow', 'near', 'far', 'expensive', 'cheap', 'beautiful', 'clean', 'true', 'right', 'wrong'] },
        { cn: '高频动词拓展', en: 'Core Action Verbs', keywords: ['can', 'want', 'think', 'know', 'recognize', 'hope', 'prepare', 'start', 'finish', 'enter', 'exit', 'use', 'make', 'do', 'take', 'put', 'open', 'close'] },
        { cn: '核心语法与虚词', en: 'Core Grammar & Connectors', keywords: ['particle', 'and', 'but', 'also', 'all', 'very', 'too', 'already', 'still', 'just', 'not', 'no', 'from', 'to', 'for', 'with', 'than', 'because', 'so', 'if'] },
      ],
    },
    {
      label: 'Band 2 · 200 Words',
      hskMode: 'hsk3',
      levels: [2],
      fillRemaining: true,
      lessons: [
        { cn: '交际与礼貌表达', en: 'Polite Conversation & Interaction', keywords: ['greet', 'welcome', 'introduce', 'invite', 'thank', 'apologize', 'polite', 'guest', 'visit', 'chat', 'tell', 'answer'] },
        { cn: '校园与考试学习', en: 'Campus Life & Study Habits', keywords: ['school', 'class', 'exam', 'test', 'review', 'practice', 'homework', 'grade', 'library', 'dictionary', 'pencil', 'notebook', 'study', 'read', 'write'] },
        { cn: '家庭、年龄与称呼', en: 'Family, Age & Relationships', keywords: ['family', 'husband', 'wife', 'parent', 'child', 'kid', 'brother', 'sister', 'grand', 'neighbor', 'colleague', 'friend', 'marry'] },
        { cn: '餐饮与购物消费', en: 'Dining, Groceries & Shopping', keywords: ['eat', 'drink', 'cook', 'taste', 'sweet', 'salt', 'fruit', 'vegetable', 'meat', 'fish', 'shop', 'market', 'buy', 'sell', 'price', 'cheap', 'expensive', 'pay'] },
        { cn: '交通与方向问路', en: 'Directions, Routes & Commuting', keywords: ['road', 'street', 'map', 'direction', 'turn', 'cross', 'bus', 'train', 'subway', 'bike', 'car', 'airport', 'station', 'arrive', 'leave', 'far', 'near'] },
        { cn: '运动、娱乐与爱好', en: 'Sports, Hobbies & Leisure', keywords: ['sport', 'ball', 'swim', 'run', 'climb', 'music', 'song', 'movie', 'game', 'travel', 'photo', 'draw', 'paint', 'hobby', 'fun', 'interesting'] },
        { cn: '健康、医疗与作息', en: 'Health, Medicine & Daily Routine', keywords: ['health', 'sick', 'ill', 'hospital', 'medicine', 'doctor', 'fever', 'cold', 'hurt', 'pain', 'tired', 'sleep', 'wake', 'wash', 'clean'] },
        { cn: '季节、气候与自然', en: 'Seasons, Weather & Environment', keywords: ['spring', 'summer', 'autumn', 'winter', 'season', 'weather', 'sunny', 'cloudy', 'rain', 'snow', 'wind', 'tree', 'grass', 'animal', 'bird', 'mountain', 'river'] },
        { cn: '状态与品质描写', en: 'Descriptions, Qualities & Feelings', keywords: ['happy', 'sad', 'angry', 'worry', 'afraid', 'quiet', 'clean', 'fresh', 'simple', 'difficult', 'easy', 'important', 'convenient', 'safe', 'special', 'clear'] },
        { cn: '高频连接与副词', en: 'Connectors, Adverbs & Grammar', keywords: ['although', 'but', 'however', 'because', 'therefore', 'if', 'then', 'always', 'often', 'sometimes', 'suddenly', 'already', 'finally', 'almost', 'only', 'must', 'should'] },
      ],
    },
    {
      label: 'Band 3 · 500 Words',
      hskMode: 'hsk3',
      levels: [3],
      fillRemaining: true,
      lessons: [
        { cn: '社交、沟通与态度', en: 'Socializing, Attitude & Dialogue', keywords: ['talk', 'chat', 'communicate', 'polite', 'smile', 'invite', 'welcome', 'introduce', 'greet', 'promise', 'agree', 'refuse', 'apologize'] },
        { cn: '情感、心理与性格', en: 'Emotions, Mindset & Personality', keywords: ['feel', 'mood', 'emotion', 'happy', 'sad', 'angry', 'worry', 'nervous', 'anxious', 'afraid', 'confident', 'brave', 'shy', 'patient', 'careful', 'serious'] },
        { cn: '家庭、婚姻与成长', en: 'Home Life, Family & Growing Up', keywords: ['family', 'parent', 'child', 'marry', 'wedding', 'birth', 'grow', 'age', 'young', 'old', 'elder', 'neighbor', 'care', 'raise'] },
        { cn: '教育、课程与知识', en: 'Education, Subjects & Knowledge', keywords: ['school', 'study', 'subject', 'math', 'history', 'science', 'language', 'grammar', 'dictionary', 'exam', 'score', 'grade', 'graduate', 'teach', 'review', 'knowledge'] },
        { cn: '职场、办公与计划', en: 'Work, Office & Planning', keywords: ['work', 'job', 'office', 'company', 'manager', 'colleague', 'meeting', 'plan', 'schedule', 'task', 'report', 'busy', 'salary', 'retire', 'profession'] },
        { cn: '消费、银行与理财', en: 'Shopping, Banking & Money', keywords: ['shop', 'buy', 'sell', 'store', 'market', 'price', 'cost', 'cheap', 'expensive', 'discount', 'bank', 'money', 'cash', 'card', 'save', 'spend', 'borrow', 'lend'] },
        { cn: '饮食、烹饪与营养', en: 'Cuisine, Cooking & Taste', keywords: ['food', 'eat', 'drink', 'cook', 'kitchen', 'restaurant', 'menu', 'order', 'taste', 'spicy', 'sweet', 'sour', 'bitter', 'fresh', 'fruit', 'meat', 'soup'] },
        { cn: '居住、房屋与家居', en: 'Housing, Furniture & Chores', keywords: ['house', 'home', 'room', 'rent', 'move', 'furniture', 'kitchen', 'bathroom', 'window', 'door', 'key', 'clean', 'sweep', 'wash', 'repair', 'electric'] },
        { cn: '交通、地图与旅行', en: 'Travel, Transit & Navigation', keywords: ['travel', 'trip', 'tour', 'map', 'direction', 'road', 'traffic', 'drive', 'car', 'train', 'plane', 'flight', 'passport', 'luggage', 'hotel', 'scenery', 'ticket'] },
        { cn: '健康、医疗与运动', en: 'Wellness, Fitness & Medicine', keywords: ['health', 'body', 'doctor', 'hospital', 'medicine', 'ill', 'sick', 'fever', 'cough', 'pain', 'check', 'sport', 'exercise', 'match', 'race', 'win', 'lose'] },
        { cn: '文化、艺术与娱乐', en: 'Culture, Arts & Entertainment', keywords: ['culture', 'art', 'music', 'concert', 'movie', 'drama', 'book', 'novel', 'poem', 'paint', 'photo', 'museum', 'festival', 'tradition', 'custom', 'perform'] },
        { cn: '科技、网络与媒体', en: 'Tech, Internet & Media', keywords: ['computer', 'internet', 'online', 'phone', 'message', 'email', 'news', 'newspaper', 'magazine', 'program', 'television', 'camera', 'technology', 'modern', 'machine'] },
        { cn: '自然、动植物与地理', en: 'Nature, Wildlife & Geography', keywords: ['nature', 'earth', 'sky', 'sun', 'moon', 'star', 'mountain', 'river', 'lake', 'sea', 'forest', 'tree', 'flower', 'animal', 'bird', 'season', 'weather', 'climate'] },
        { cn: '社会、安全与规则', en: 'Society, Safety & Rules', keywords: ['society', 'city', 'country', 'world', 'public', 'safe', 'danger', 'police', 'rule', 'law', 'protect', 'environment', 'pollute', 'problem', 'solve'] },
        { cn: '高频实用动词 A', en: 'High-Frequency Verbs I', keywords: ['decide', 'choose', 'change', 'discover', 'notice', 'remember', 'forget', 'believe', 'doubt', 'explain', 'express', 'compare', 'suggest', 'continue', 'stop'] },
        { cn: '高频实用动词 B', en: 'High-Frequency Verbs II', keywords: ['bring', 'take', 'carry', 'send', 'receive', 'hold', 'put', 'move', 'open', 'close', 'turn', 'break', 'fix', 'build', 'create', 'use', 'save', 'waste'] },
        { cn: '品质与外观形容词', en: 'Qualities & Appearance', keywords: ['beautiful', 'pretty', 'handsome', 'neat', 'tidy', 'dirty', 'bright', 'dark', 'quiet', 'noisy', 'loud', 'soft', 'hard', 'heavy', 'light', 'thick', 'thin', 'wide', 'narrow'] },
        { cn: '程度、频率与时间', en: 'Time, Frequency & Degree', keywords: ['recent', 'past', 'future', 'now', 'soon', 'early', 'late', 'always', 'usually', 'often', 'sometimes', 'seldom', 'never', 'suddenly', 'gradually', 'immediately'] },
        { cn: '逻辑关联与句式', en: 'Logic, Cause & Sentence Patterns', keywords: ['because', 'therefore', 'although', 'however', 'but', 'if', 'unless', 'whether', 'besides', 'except', 'only', 'even', 'especially', 'actually', 'originally', 'finally'] },
        { cn: '综合巩固与拓展', en: 'Band 3 Mastery & Consolidation', keywords: ['general', 'common', 'normal', 'special', 'main', 'important', 'necessary', 'possible', 'certain', 'sure', 'real', 'true', 'false'] },
      ],
    },
    {
      label: 'Band 4 · 1,000 Words',
      hskMode: 'hsk3',
      levels: [4],
      fillRemaining: true,
      lessons: [
        { cn: '人际交往与礼仪', en: 'Interpersonal Relations & Etiquette', keywords: ['friend', 'relation', 'polite', 'respect', 'trust', 'apologize', 'forgive', 'greet', 'communicate', 'social'] },
        { cn: '职场竞争与团队合作', en: 'Career, Teamwork & Leadership', keywords: ['work', 'job', 'company', 'career', 'interview', 'manager', 'staff', 'team', 'cooperate', 'task', 'salary', 'hire'] },
        { cn: '商业、消费与市场', en: 'Commerce, Markets & Consumption', keywords: ['market', 'business', 'shop', 'price', 'brand', 'quality', 'customer', 'advertise', 'sell', 'profit', 'discount'] },
        { cn: '教育、科研与学术', en: 'Education, Research & Scholarship', keywords: ['educate', 'university', 'study', 'research', 'science', 'theory', 'experiment', 'exam', 'major', 'degree', 'professor'] },
        { cn: '健康、医疗与生活方式', en: 'Health, Medicine & Lifestyle', keywords: ['health', 'medical', 'doctor', 'hospital', 'disease', 'prevent', 'diet', 'nutrition', 'exercise', 'sleep', 'stress'] },
        { cn: '心理、性格与情绪', en: 'Psychology, Character & Emotions', keywords: ['psychology', 'emotion', 'mood', 'character', 'personality', 'confident', 'optimistic', 'anxious', 'calm', 'brave', 'proud'] },
        { cn: '家庭、育儿与代际关系', en: 'Family, Parenting & Generations', keywords: ['family', 'parent', 'child', 'marry', 'couple', 'elder', 'grow', 'raise', 'educate', 'care', 'home'] },
        { cn: '数字科技与人工智能', en: 'Technology, Internet & Digital Life', keywords: ['technology', 'computer', 'internet', 'digital', 'software', 'data', 'network', 'phone', 'smart', 'modern', 'machine'] },
        { cn: '交通、城市与基础设施', en: 'Urban Life, Transit & Travel', keywords: ['city', 'urban', 'traffic', 'transport', 'train', 'flight', 'travel', 'hotel', 'guide', 'bridge', 'road', 'build'] },
        { cn: '文化、传统与历史', en: 'Culture, History & Heritage', keywords: ['culture', 'history', 'tradition', 'custom', 'festival', 'ancient', 'dynasty', 'museum', 'heritage', 'language'] },
        { cn: '艺术、文学与传媒', en: 'Arts, Literature & Media', keywords: ['art', 'literature', 'music', 'film', 'drama', 'author', 'novel', 'news', 'media', 'publish', 'perform', 'design'] },
        { cn: '环境、能源与自然生态', en: 'Environment, Energy & Ecology', keywords: ['environment', 'nature', 'earth', 'climate', 'pollute', 'protect', 'energy', 'resource', 'forest', 'animal', 'plant', 'green'] },
        { cn: '社会、法律与公共事务', en: 'Society, Law & Public Affairs', keywords: ['society', 'public', 'law', 'rule', 'policy', 'government', 'right', 'duty', 'safe', 'crime', 'court', 'citizen'] },
        { cn: '金融、经济与理财', en: 'Finance, Economy & Wealth', keywords: ['economy', 'finance', 'bank', 'invest', 'fund', 'money', 'tax', 'loan', 'rich', 'poor', 'budget', 'trade'] },
        { cn: '分析、判断与论证', en: 'Analysis, Judgment & Reasoning', keywords: ['analyze', 'judge', 'reason', 'logic', 'prove', 'evidence', 'opinion', 'view', 'agree', 'oppose', 'discuss', 'debate'] },
        { cn: '行动、变化与结果', en: 'Actions, Processes & Outcomes', keywords: ['change', 'develop', 'increase', 'reduce', 'improve', 'achieve', 'succeed', 'fail', 'cause', 'result', 'effect', 'solve'] },
        { cn: '状态、特征与评价', en: 'Qualities, Traits & Evaluation', keywords: ['excellent', 'ordinary', 'strict', 'flexible', 'stable', 'clear', 'complex', 'simple', 'practical', 'effective', 'reasonable'] },
        { cn: '时间、空间与范围', en: 'Time, Space & Scope', keywords: ['period', 'century', 'stage', 'moment', 'area', 'region', 'range', 'limit', 'center', 'border', 'distance'] },
        { cn: '常用书面虚词与连词', en: 'Formal Connectors & Adverbs', keywords: ['however', 'therefore', 'moreover', 'meanwhile', 'otherwise', 'instead', 'regardless', 'according', 'despite', 'indeed'] },
        { cn: '四级核心综合拓展', en: 'Band 4 Comprehensive Mastery', keywords: ['general', 'specific', 'standard', 'system', 'method', 'way', 'form', 'type', 'level', 'degree'] },
      ],
    },
    {
      label: 'Band 5 · 1,600 Words',
      hskMode: 'hsk3',
      levels: [5],
      fillRemaining: true,
      lessons: [
        { cn: '经济贸易与市场格局', en: 'Economics, Trade & Markets', keywords: ['economy', 'trade', 'market', 'finance', 'capital', 'enterprise', 'profit', 'tax', 'invest', 'stock', 'bank'] },
        { cn: '企业管理与职场战略', en: 'Management, HR & Strategy', keywords: ['manage', 'strategy', 'company', 'executive', 'staff', 'recruit', 'promote', 'efficient', 'operate', 'project'] },
        { cn: '科技创新与工程制造', en: 'Innovation, Engineering & Tech', keywords: ['science', 'technology', 'invent', 'engineer', 'machine', 'energy', 'software', 'data', 'research', 'digital', 'space'] },
        { cn: '法律制度与公共治理', en: 'Law, Policy & Governance', keywords: ['law', 'legal', 'policy', 'government', 'system', 'court', 'judge', 'crime', 'right', 'rule', 'reform', 'regulate'] },
        { cn: '社会现象与民生议题', en: 'Society, Demographics & Welfare', keywords: ['society', 'social', 'population', 'welfare', 'urban', 'rural', 'poverty', 'community', 'public', 'volunteer'] },
        { cn: '文化交流与历史脉络', en: 'Civilization, History & Culture', keywords: ['history', 'culture', 'civilization', 'tradition', 'dynasty', 'heritage', 'religion', 'custom', 'classic', 'ethnic'] },
        { cn: '文学审美与艺术创作', en: 'Literature, Aesthetics & Fine Arts', keywords: ['literature', 'art', 'poem', 'novel', 'paint', 'music', 'theater', 'aesthetic', 'style', 'create', 'masterpiece'] },
        { cn: '媒体传播与公共舆论', en: 'Media, Journalism & Discourse', keywords: ['media', 'news', 'press', 'publish', 'broadcast', 'opinion', 'report', 'editor', 'audience', 'spread'] },
        { cn: '医学健康与生命科学', en: 'Medicine, Biology & Mental Health', keywords: ['medicine', 'medical', 'health', 'disease', 'cure', 'cell', 'biology', 'surgery', 'symptom', 'psychology', 'mental'] },
        { cn: '生态环保与自然地理', en: 'Ecology, Climate & Geography', keywords: ['ecology', 'environment', 'climate', 'disaster', 'forest', 'ocean', 'mountain', 'river', 'species', 'resource', 'conserve'] },
        { cn: '教育理念与人才培养', en: 'Education & Talent Development', keywords: ['educate', 'academic', 'scholar', 'campus', 'curriculum', 'train', 'talent', 'mentor', 'ability', 'knowledge'] },
        { cn: '思辨表达与逻辑论证', en: 'Critical Thinking & Rhetoric', keywords: ['logic', 'argue', 'debate', 'prove', 'concept', 'principle', 'theory', 'assume', 'conclude', 'contrast'] },
        { cn: '心理洞察与人际智慧', en: 'Emotional Intelligence & Ethics', keywords: ['emotion', 'moral', 'ethic', 'virtue', 'honest', 'sincere', 'empathy', 'forgive', 'respect', 'dignity'] },
        { cn: '建筑空间与城市设计', en: 'Architecture, Design & Living', keywords: ['architecture', 'build', 'design', 'structure', 'space', 'bridge', 'monument', 'facility', 'decorate', 'construct'] },
        { cn: '书面高频动词精讲', en: 'Formal Written Verbs', keywords: ['implement', 'establish', 'maintain', 'promote', 'enhance', 'resolve', 'obtain', 'provide', 'require', 'indicate'] },
        { cn: '高级成语与精练表达', en: 'Band 5 Idioms & Consolidation', keywords: ['idiom', 'proverb', 'metaphor', 'concise', 'vivid', 'profound', 'significant', 'fundamental'] },
      ],
    },
    {
      label: 'Band 6 · 1,800 Words',
      hskMode: 'hsk3',
      levels: [6],
      fillRemaining: true,
      lessons: [
        { cn: '宏观经济与全球金融', en: 'Macroeconomics & Global Finance', keywords: ['economy', 'finance', 'currency', 'capital', 'trade', 'tariff', 'inflation', 'invest', 'bank', 'debt', 'asset'] },
        { cn: '国际关系与外交视野', en: 'International Affairs & Diplomacy', keywords: ['international', 'global', 'diplomat', 'nation', 'treaty', 'border', 'peace', 'alliance', 'conflict', 'foreign'] },
        { cn: '政治体制与法治建设', en: 'Governance, Law & Justice', keywords: ['law', 'justice', 'constitution', 'court', 'government', 'authority', 'policy', 'regulate', 'enforce', 'citizen'] },
        { cn: '前沿科学与宇宙探索', en: 'Frontier Science & Discovery', keywords: ['science', 'physics', 'chemistry', 'universe', 'space', 'planet', 'atom', 'theory', 'experiment', 'discover', 'technology'] },
        { cn: '生态危机与气候治理', en: 'Climate, Ecology & Sustainability', keywords: ['climate', 'ecology', 'species', 'extinct', 'pollute', 'disaster', 'earthquake', 'flood', 'drought', 'conserve', 'nature'] },
        { cn: '历史典籍与哲学思想', en: 'History, Classics & Philosophy', keywords: ['history', 'ancient', 'dynasty', 'philosophy', 'classic', 'heritage', 'empire', 'emperor', 'scholar', 'thought'] },
        { cn: '文学评论与艺术鉴赏', en: 'Literary Criticism & Aesthetics', keywords: ['literature', 'art', 'aesthetic', 'poem', 'calligraphy', 'sculpture', 'symphony', 'symbol', 'rhetoric', 'create'] },
        { cn: '社会心理与群体行为', en: 'Social Psychology & Behavior', keywords: ['psychology', 'behavior', 'instinct', 'conscious', 'prejudice', 'impulse', 'desire', 'dignity', 'character', 'soul'] },
        { cn: '医疗前沿与公共卫生', en: 'Biomedicine & Public Health', keywords: ['medical', 'gene', 'virus', 'immune', 'surgery', 'diagnosis', 'clinic', 'therapy', 'anatomy', 'organ', 'health'] },
        { cn: '商业创新与产业转型', en: 'Industry, Strategy & Enterprise', keywords: ['enterprise', 'industry', 'manufacture', 'patent', 'monopoly', 'brand', 'compete', 'strategy', 'supply', 'logistics'] },
        { cn: '高级书面动词与句法', en: 'Academic Verbs & Syntax', keywords: ['demonstrate', 'illustrate', 'constitute', 'derive', 'imply', 'attribute', 'incorporate', 'transform', 'sustain'] },
        { cn: '六级成语与典雅书面语', en: 'Band 6 Idioms & Formal Register', keywords: ['idiom', 'literary', 'formal', 'eloquent', 'profound', 'subtle', 'irony', 'paradox', 'metaphor'] },
      ],
    },
    {
      label: 'Band 7–9 · Advanced',
      hskMode: 'hsk3',
      levels: [7],
      fillRemaining: false,
      lessons: [
        { cn: '学术论证与研究方法', en: 'Academic Discourse & Methodology', keywords: ['theory', 'hypothesis', 'empirical', 'methodology', 'thesis', 'scholar', 'academic', 'paradigm', 'verify', 'cite'], targetCount: 30 },
        { cn: '宏大历史与文明演进', en: 'World History & Civilization', keywords: ['dynasty', 'empire', 'ancient', 'chronicle', 'civilization', 'archaeology', 'feudal', 'revolution', 'sovereign', 'treaty'], targetCount: 30 },
        { cn: '金融衍生与资本市场', en: 'Capital Markets & Monetary Policy', keywords: ['equity', 'bond', 'dividend', 'macro', 'fiscal', 'monetary', 'inflation', 'recession', 'audit', 'bankrupt', 'asset', 'finance'], targetCount: 30 },
        { cn: '宪政司法与国际法理', en: 'Jurisprudence & Public Governance', keywords: ['statute', 'verdict', 'litigation', 'arbitrate', 'jurisdiction', 'legislate', 'constitution', 'prosecute', 'legal', 'court'], targetCount: 30 },
        { cn: '古典诗文与修辞美学', en: 'Classical Poetics & Aesthetics', keywords: ['poem', 'verse', 'rhyme', 'elegy', 'calligraphy', 'ink', 'aesthetic', 'rhetoric', 'metaphor', 'literary'], targetCount: 30 },
        { cn: '生命科学与尖端工程', en: 'Biotechnology & Frontier Engineering', keywords: ['genome', 'molecular', 'quantum', 'algorithm', 'semiconductor', 'aerospace', 'nuclear', 'catalyst', 'synthesis', 'biology'], targetCount: 30 },
        { cn: '地缘政治与国际贸易', en: 'Geopolitics & Global Trade', keywords: ['diplomacy', 'sovereignty', 'sanction', 'bilateral', 'multilateral', 'tariff', 'embassy', 'geopolitics', 'alliance', 'strategic'], targetCount: 30 },
        { cn: '哲学思辨与伦理体系', en: 'Philosophy, Logic & Ethics', keywords: ['philosophy', 'dialectic', 'ethics', 'morality', 'epistemology', 'paradox', 'fallacy', 'metaphysics', 'virtue', 'reason'], targetCount: 30 },
        { cn: '生态地质与天体物理', en: 'Earth Systems & Astrophysics', keywords: ['geology', 'tectonic', 'atmosphere', 'ecosystem', 'biodiversity', 'glacier', 'astronomy', 'galaxy', 'orbit', 'gravity'], targetCount: 30 },
        { cn: '高级成语与典故精萃', en: 'Classical Idioms & Allusions', keywords: ['idiom', 'proverb', 'allusion', 'fable', 'allegory', 'figurative', 'saying', 'maxim'], targetCount: 30 },
      ],
    },
  ],

  // =========================================================================
  // 3. INTEGRATED CHINESE 4th Ed. (中文听说读写 · Volumes 1–4)
  // =========================================================================
  'integrated-chinese': [
    {
      label: 'Volume 1 (L1–L10)',
      hskMode: 'hsk3',
      levels: [1, 2],
      lessons: [
        { cn: '问好', en: 'Greetings', seedWords: ['你好', '请问', '贵姓', '姓', '叫', '名字', '先生', '小姐', '我', '你', '是', '老师', '学生', '中国', '美国', '人', '也', '吗', '呢', '不'], targetCount: 20 },
        { cn: '家庭', en: 'Family', seedWords: ['家', '爸爸', '妈妈', '哥哥', '姐姐', '弟弟', '妹妹', '儿子', '女儿', '孩子', '照片', '几', '口', '谁', '有', '没有', '工作', '医生', '男', '女'], targetCount: 20 },
        { cn: '时间', en: 'Dates and Time', seedWords: ['今年', '年', '月', '号', '星期', '今天', '明天', '昨天', '生日', '岁', '现在', '点', '分', '半', '早上', '晚上', '吃饭', '怎么样', '太', '好'], targetCount: 20 },
        { cn: '爱好', en: 'Hobbies', seedWords: ['周末', '打球', '看电视', '唱歌', '跳舞', '听音乐', '看书', '看电影', '喜欢', '觉得', '有意思', '常常', '一起', '请客', '运动', '游泳', '跑步', '想', '去', '玩儿'], targetCount: 20 },
        { cn: '看朋友', en: 'Visiting Friends', seedWords: ['朋友', '进', '快', '介绍', '一下', '高兴', '漂亮', '坐', '在', '哪儿', '学校', '喝', '茶', '咖啡', '水', '牛奶', '吧', '聊天儿', '苹果', '水果'], targetCount: 20 },
        { cn: '约时间', en: 'Making Appointments', seedWords: ['给', '打电话', '喂', '问题', '开会', '上午', '下午', '中午', '时间', '帮', '准备', '考试', '以后', '有空', '方便', '等', '忙', '别', '客气', '回来'], targetCount: 20 },
        { cn: '学中文', en: 'Studying Chinese', seedWords: ['学习', '汉语', '汉字', '字', '说话', '写', '读', '听', '容易', '难', '复习', '生词', '懂', '清楚', '练习', '听写', '题', '错', '慢', '真'], targetCount: 20 },
        { cn: '学校生活', en: 'School Life', seedWords: ['起床', '洗澡', '早饭', '教室', '上课', '午饭', '图书馆', '正在', '电脑', '写信', '告诉', '最近', '希望', '开始', '完', '休息', '睡觉', '报纸', '书', '同学'], targetCount: 20 },
        { cn: '买东西', en: 'Shopping', seedWords: ['商店', '买', '东西', '衣服', '颜色', '红', '黑', '白', '蓝', '便宜', '贵', '大', '小', '多少', '钱', '块', '件', '找钱', '卖', '新'], targetCount: 20 },
        { cn: '交通', en: 'Transportation', seedWords: ['公共汽车', '地铁', '出租车', '飞机', '火车', '骑', '自行车', '开车', '走路', '站', '换', '远', '近', '机场', '票', '路', '小时', '分钟', '回', '到'], targetCount: 20 },
      ],
    },
    {
      label: 'Volume 2 (L11–L20)',
      hskMode: 'hsk3',
      levels: [2, 3],
      lessons: [
        { cn: '谈天气', en: 'Talking About the Weather', seedWords: ['天气', '春天', '夏天', '秋天', '冬天', '热', '冷', '暖和', '凉快', '下雨', '下雪', '刮风', '晴', '阴', '预报', '比', '更'], keywords: ['weather', 'season', 'rain', 'snow', 'wind', 'temperature'], targetCount: 20 },
        { cn: '吃饭', en: 'Dining', seedWords: ['饭馆', '服务员', '点菜', '菜单', '饺子', '面条儿', '米饭', '汤', '甜', '酸', '辣', '咸', '筷子', '碗', '盘子', '饿', '渴', '饱'], keywords: ['food', 'eat', 'restaurant', 'cook', 'taste'], targetCount: 20 },
        { cn: '问路', en: 'Asking Directions', seedWords: ['地图', '东', '西', '南', '北', '左边', '右边', '前面', '后面', '对面', '旁边', '一直', '往', '拐', '路口', '红绿灯', '过', '离'], keywords: ['direction', 'road', 'street', 'map', 'turn', 'cross'], targetCount: 20 },
        { cn: '生日晚会', en: 'Birthday Party', seedWords: ['生日', '晚会', '蛋糕', '礼物', '送', '祝', '快乐', '聪明', '可爱', '热情', '欢迎', '表扬', '笑', '开心', '热闹', '参加'], keywords: ['party', 'gift', 'celebrate', 'birthday', 'cake', 'happy'], targetCount: 20 },
        { cn: '看病', en: 'Seeing a Doctor', seedWords: ['看病', '生病', '医院', '医生', '护士', '发烧', '感冒', '咳嗽', '疼', '头', '肚子', '药', '打针', '检查', '休息', '健康', '身体'], keywords: ['doctor', 'hospital', 'sick', 'medicine', 'health', 'pain'], targetCount: 20 },
        { cn: '约会', en: 'Dating & Invitations', seedWords: ['约会', '电影', '音乐会', '公园', '散步', '见面', '印象', '记得', '忘记', '迟到', '提前', '安排', '打算', '决定', '愿意', '担心'], keywords: ['date', 'meet', 'invite', 'plan', 'concert', 'park'], targetCount: 20 },
        { cn: '租房子', en: 'Renting an Apartment', seedWords: ['租房子', '房东', '房租', '公寓', '客厅', '卧室', '厨房', '洗手间', '家具', '安静', '吵', '干净', '方便', '附近', '环境', '条件'], keywords: ['house', 'rent', 'room', 'apartment', 'furniture', 'clean'], targetCount: 20 },
        { cn: '运动', en: 'Sports & Fitness', seedWords: ['运动', '锻炼', '踢足球', '打篮球', '乒乓球', '网球', '比赛', '赢', '输', '加油', '体育', '健身', '胖', '瘦', '坚持', '习惯'], keywords: ['sport', 'ball', 'exercise', 'match', 'win', 'team'], targetCount: 20 },
        { cn: '旅行', en: 'Travel & Sightseeing', seedWords: ['旅行', '旅游', '导游', '风景', '名胜古迹', '长城', '故宫', '照相', '相机', '护照', '签证', '行李', '预订', '宾馆', '航班', '首都'], keywords: ['travel', 'tour', 'scenery', 'hotel', 'photo', 'passport'], targetCount: 20 },
        { cn: '在机场', en: 'At the Airport', seedWords: ['机场', '飞机', '起飞', '降落', '登机', '安检', '托运', '行李箱', '机票', '准时', '晚点', '送行', '接机', '一路平安', '联系', '保重'], keywords: ['airport', 'flight', 'plane', 'ticket', 'luggage', 'depart'], targetCount: 20 },
      ],
    },
    {
      label: 'Volume 3 (L1–L10)',
      hskMode: 'hsk3',
      levels: [3, 4],
      lessons: [
        { cn: '开学', en: 'Starting School', keywords: ['school', 'campus', 'register', 'semester', 'university', 'freshman', 'dormitory', 'adapt', 'major', 'student'], targetCount: 20 },
        { cn: '宿舍', en: 'Dormitory Life', keywords: ['room', 'roommate', 'live', 'quiet', 'noisy', 'tidy', 'clean', 'habit', 'share', 'convenient', 'sleep'], targetCount: 20 },
        { cn: '在饭馆儿', en: 'At a Restaurant', keywords: ['restaurant', 'dish', 'cook', 'flavor', 'spicy', 'vegetarian', 'menu', 'order', 'service', 'bill', 'delicious'], targetCount: 20 },
        { cn: '买东西与讨价还价', en: 'Shopping & Bargaining', keywords: ['shop', 'bargain', 'price', 'discount', 'quality', 'style', 'brand', 'receipt', 'exchange', 'worth', 'cheap'], targetCount: 20 },
        { cn: '选课', en: 'Choosing Classes', keywords: ['course', 'class', 'credit', 'professor', 'major', 'math', 'history', 'literature', 'science', 'exam', 'grade'], targetCount: 20 },
        { cn: '交朋友', en: 'Dating & Relationships', keywords: ['friend', 'love', 'personality', 'humorous', 'sincere', 'trust', 'care', 'communicate', 'understand', 'marry'], targetCount: 20 },
        { cn: '电脑和网络', en: 'Computers & the Internet', keywords: ['computer', 'internet', 'online', 'website', 'email', 'download', 'software', 'search', 'message', 'digital', 'network'], targetCount: 20 },
        { cn: '打工', en: 'Part-Time Jobs', keywords: ['work', 'job', 'part-time', 'salary', 'wage', 'experience', 'resume', 'interview', 'boss', 'earn', 'independent'], targetCount: 20 },
        { cn: '教育', en: 'Education', keywords: ['educate', 'parent', 'child', 'strict', 'pressure', 'exam', 'college', 'tutor', 'talent', 'encourage', 'future'], targetCount: 20 },
        { cn: '中国地理', en: 'Chinese Geography', keywords: ['geography', 'mountain', 'river', 'province', 'north', 'south', 'east', 'west', 'population', 'climate', 'area', 'border'], targetCount: 20 },
      ],
    },
    {
      label: 'Volume 4 (L11–L20)',
      hskMode: 'hsk3',
      levels: [4, 5],
      lessons: [
        { cn: '中国的节日', en: 'Chinese Festivals', keywords: ['festival', 'holiday', 'celebrate', 'custom', 'tradition', 'reunion', 'lunar', 'lantern', 'moon', 'ancestor'], targetCount: 20 },
        { cn: '中国的变化', en: 'Changes in China', keywords: ['change', 'develop', 'reform', 'modern', 'economy', 'city', 'high-speed', 'architecture', 'progress', 'society'], targetCount: 20 },
        { cn: '去云南旅游', en: 'Travel in Yunnan', keywords: ['travel', 'scenery', 'ethnic', 'minority', 'mountain', 'lake', 'culture', 'local', 'nature', 'explore'], targetCount: 20 },
        { cn: '生活与健康', en: 'Lifestyle & Health', keywords: ['health', 'diet', 'nutrition', 'exercise', 'stress', 'sleep', 'prevent', 'medicine', 'mental', 'balance'], targetCount: 20 },
        { cn: '男女平等', en: 'Gender Equality', keywords: ['equal', 'woman', 'man', 'family', 'career', 'right', 'society', 'respect', 'status', 'opportunity'], targetCount: 20 },
        { cn: '环境保护', en: 'Environmental Protection', keywords: ['environment', 'protect', 'pollute', 'recycle', 'energy', 'climate', 'forest', 'earth', 'conserve', 'green'], targetCount: 20 },
        { cn: '理财与投资', en: 'Wealth Management & Investing', keywords: ['finance', 'invest', 'bank', 'stock', 'save', 'budget', 'risk', 'profit', 'consume', 'economy'], targetCount: 20 },
        { cn: '中国历史', en: 'Chinese History', keywords: ['history', 'dynasty', 'ancient', 'emperor', 'civilization', 'heritage', 'invent', 'silk', 'classic', 'culture'], targetCount: 20 },
        { cn: '面试与求职', en: 'Job Interview & Career', keywords: ['interview', 'resume', 'hire', 'recruit', 'company', 'ability', 'career', 'manager', 'workplace', 'compete'], targetCount: 20 },
        { cn: '世界变小了', en: 'The World Is Getting Smaller', keywords: ['global', 'international', 'world', 'exchange', 'culture', 'trade', 'technology', 'communicate', 'cooperate', 'future'], targetCount: 20 },
      ],
    },
  ],

  // =========================================================================
  // 4. BCT STANDARD COURSE (BCT标准教程 · Strictly Business & Workplace Vocabulary!)
  // =========================================================================
  'bct-standard-course': [
    {
      label: 'BCT Book 1 · Workplace',
      hskMode: 'hsk3',
      levels: [2, 3, 4],
      domainFilter: BUSINESS_DOMAIN_REGEX,
      lessons: [
        { cn: '公司与组织架构', en: 'Company & Organization', seedWords: ['公司', '部门', '经理', '老板', '同事', '员工', '办公室', '工作', '岗位', '领导'], keywords: ['company', 'office', 'department', 'manager', 'staff', 'boss', 'colleague', 'team'], targetCount: 18 },
        { cn: '商务会议与日程', en: 'Meetings & Schedules', seedWords: ['开会', '会议', '安排', '计划', '通知', '准时', '讨论', '决定', '意见', '总结'], keywords: ['meeting', 'schedule', 'plan', 'notify', 'agenda', 'discuss', 'confirm', 'report'], targetCount: 18 },
        { cn: '客户接待与沟通', en: 'Client Reception & Etiquette', keywords: ['client', 'customer', 'guest', 'service', 'polite', 'introduce', 'contact', 'communicate', 'email', 'document'], targetCount: 18 },
        { cn: '商务出差与行程', en: 'Business Travel & Logistics', keywords: ['travel', 'flight', 'hotel', 'schedule', 'transport', 'deliver', 'arrange', 'international', 'foreign'], targetCount: 18 },
        { cn: '项目执行与效率', en: 'Projects, Goals & Efficiency', keywords: ['project', 'goal', 'target', 'task', 'efficiency', 'standard', 'quality', 'manage', 'operate', 'plan'], targetCount: 18 },
        { cn: '求职招聘与培训', en: 'Hiring, Interviews & Training', keywords: ['hire', 'recruit', 'interview', 'resume', 'salary', 'wage', 'job', 'career', 'employee', 'train'], targetCount: 18 },
        { cn: '产品介绍与服务', en: 'Products & Customer Service', keywords: ['product', 'brand', 'service', 'quality', 'sell', 'buy', 'market', 'customer', 'price', 'guarantee'], targetCount: 18 },
        { cn: '办公文件与报告', en: 'Reports, Data & Office Files', keywords: ['report', 'file', 'document', 'data', 'analysis', 'research', 'record', 'email', 'approve', 'announce'], targetCount: 18 },
      ],
    },
    {
      label: 'BCT Book 2 · Trade & Ops',
      hskMode: 'hsk3',
      levels: [4, 5],
      domainFilter: BUSINESS_DOMAIN_REGEX,
      lessons: [
        { cn: '市场调研与分析', en: 'Market Research & Analysis', keywords: ['market', 'research', 'analysis', 'data', 'survey', 'demand', 'trend', 'customer', 'compete'], targetCount: 20 },
        { cn: '报价、成本与定价', en: 'Pricing, Costs & Quotations', keywords: ['price', 'cost', 'profit', 'loss', 'discount', 'value', 'budget', 'fee', 'quote', 'invoice'], targetCount: 20 },
        { cn: '商务谈判与合作', en: 'Negotiations & Partnerships', keywords: ['negotiate', 'cooperate', 'cooperation', 'partner', 'deal', 'agree', 'proposal', 'compromise', 'advantage'], targetCount: 20 },
        { cn: '合同签署与条款', en: 'Contracts & Legal Terms', keywords: ['contract', 'agreement', 'sign', 'law', 'legal', 'rule', 'regulation', 'clause', 'obligation', 'license'], targetCount: 20 },
        { cn: '生产制造与质量控制', en: 'Manufacturing & Quality Control', keywords: ['factory', 'industry', 'product', 'quality', 'standard', 'supply', 'inspect', 'guarantee', 'produce'], targetCount: 20 },
        { cn: '进出口与国际物流', en: 'Import, Export & Logistics', keywords: ['trade', 'export', 'import', 'logistics', 'shipping', 'transport', 'deliver', 'order', 'customs', 'global'], targetCount: 20 },
        { cn: '营销推广与品牌建设', en: 'Marketing, Branding & PR', keywords: ['brand', 'advertising', 'promote', 'sales', 'media', 'commercial', 'retail', 'wholesale', 'market'], targetCount: 20 },
        { cn: '人力资源与绩效管理', en: 'HR & Performance Management', keywords: ['manage', 'staff', 'employee', 'salary', 'recruit', 'director', 'executive', 'leader', 'efficiency', 'evaluate'], targetCount: 20 },
      ],
    },
    {
      label: 'BCT Book 3 · Finance & Exec',
      hskMode: 'hsk3',
      levels: [5, 6],
      domainFilter: BUSINESS_DOMAIN_REGEX,
      lessons: [
        { cn: '银行结算与货币汇率', en: 'Banking, Currency & Settlement', keywords: ['bank', 'currency', 'exchange', 'payment', 'account', 'credit', 'loan', 'debt', 'transfer', 'receipt'], targetCount: 20 },
        { cn: '财务会计与税务筹划', en: 'Accounting, Audit & Taxation', keywords: ['finance', 'financial', 'tax', 'budget', 'audit', 'revenue', 'asset', 'profit', 'cost', 'account'], targetCount: 20 },
        { cn: '资本市场与投资风控', en: 'Investment, Stocks & Risk', keywords: ['invest', 'capital', 'stock', 'share', 'fund', 'risk', 'wealth', 'property', 'estate', 'insurance'], targetCount: 20 },
        { cn: '企业战略与并购增长', en: 'Corporate Strategy & Growth', keywords: ['strategy', 'enterprise', 'develop', 'growth', 'compete', 'competition', 'opportunity', 'crisis', 'solution', 'leader'], targetCount: 20 },
        { cn: '知识产权与商业法规', en: 'IP, Compliance & Commercial Law', keywords: ['patent', 'copyright', 'law', 'legal', 'policy', 'regulation', 'license', 'contract', 'standard', 'rule'], targetCount: 20 },
        { cn: '宏观经济与全球贸易', en: 'Macroeconomics & Global Trade', keywords: ['economy', 'economic', 'global', 'international', 'trade', 'industry', 'policy', 'export', 'import', 'market'], targetCount: 20 },
      ],
    },
  ],

  // =========================================================================
  // 5. HANYU JIAOCHENG (汉语教程 · BLCU Books 1A–3A)
  // =========================================================================
  'hanyu-jiaocheng': [
    {
      label: 'Book 1A (Foundations)',
      hskMode: 'hsk3',
      levels: [1],
      lessons: [
        { cn: '你好', en: 'Hello', seedWords: ['你好', '你', '好', '一', '五', '八', '大', '不', '口', '白', '女', '马'], targetCount: 15 },
        { cn: '汉语不太难', en: "Chinese Isn't Too Hard", seedWords: ['忙', '吗', '很', '汉语', '难', '太', '爸爸', '妈妈', '他', '她', '男', '哥哥', '弟弟', '妹妹'], targetCount: 15 },
        { cn: '明天见', en: 'See You Tomorrow', seedWords: ['学', '英语', '对', '明天', '见', '去', '学校', '银行', '取', '钱', '六', '七', '九', '今天', '天'], targetCount: 15 },
        { cn: '你去哪儿', en: 'Where Are You Going?', seedWords: ['今天', '昨天', '星期', '哪儿', '那儿', '我', '回', '学校', '再见', '对不起', '没关系', '谢谢', '不客气', '请', '坐'], targetCount: 15 },
        { cn: '这是王老师', en: 'This Is Teacher Wang', seedWords: ['这', '是', '老师', '您', '请', '进', '坐', '喝', '茶', '谢谢', '不客气', '工作', '身体', '十', '四'], targetCount: 15 },
        { cn: '我学习汉语', en: 'I Study Chinese', seedWords: ['请问', '贵姓', '姓', '叫', '名字', '哪', '国', '中国', '美国', '人', '学习', '汉字', '什么', '书', '谁', '的'], targetCount: 15 },
        { cn: '你吃什么', en: 'What Are You Eating?', seedWords: ['中午', '吃', '吃饭', '米饭', '包子', '面条儿', '鸡蛋', '汤', '啤酒', '这些', '那些', '饺子', '菜', '茶', '喝'], targetCount: 15 },
        { cn: '苹果一斤多少钱', en: 'How Much Are Apples?', seedWords: ['买', '水果', '苹果', '西瓜', '多少', '钱', '块', '贵', '便宜', '两', '还', '别的', '一共', '给', '找'], targetCount: 15 },
        { cn: '我换人民币', en: 'Exchanging Currency', seedWords: ['下午', '上午', '图书馆', '换', '人民币', '先生', '小姐', '百', '千', '等', '一会儿', '数', '对', '谢谢', '走'], targetCount: 15 },
        { cn: '他住哪儿', en: 'Where Does He Live?', seedWords: ['办公室', '住', '楼', '门', '房间', '号', '知道', '电话', '手机', '号码', '零', '在', '家', '医院', '公司'], targetCount: 15 },
      ],
    },
    {
      label: 'Book 1B (Daily Fluency)',
      hskMode: 'hsk3',
      levels: [2],
      fillRemaining: true,
      lessons: [
        { cn: '我们都是留学生', en: 'We Are All International Students', keywords: ['student', 'class', 'school', 'teacher', 'study', 'friend', 'introduce', 'welcome'] },
        { cn: '你在哪儿学习', en: 'Where Do You Study?', keywords: ['university', 'language', 'grammar', 'read', 'write', 'speak', 'listen', 'practice'] },
        { cn: '这是不是中药', en: 'Is This Chinese Medicine?', keywords: ['medicine', 'box', 'heavy', 'light', 'new', 'old', 'color', 'black', 'white', 'red'] },
        { cn: '你的车是新的还是旧的', en: 'Is Your Bike New or Old?', keywords: ['bike', 'car', 'bus', 'road', 'fast', 'slow', 'near', 'far', 'convenient'] },
        { cn: '你们公司有多少职员', en: 'How Many Staff Work at Your Company?', keywords: ['company', 'work', 'staff', 'family', 'photo', 'many', 'few', 'number'] },
        { cn: '你常去图书馆吗', en: 'Do You Often Go to the Library?', keywords: ['library', 'often', 'sometimes', 'always', 'borrow', 'return', 'evening', 'morning', 'weekend'] },
        { cn: '他在做什么呢', en: 'What Is He Doing Right Now?', keywords: ['do', 'make', 'play', 'watch', 'listen', 'sing', 'dance', 'cook', 'wash', 'call'] },
        { cn: '我去邮局寄包裹', en: 'Going to Send a Package', keywords: ['send', 'mail', 'shop', 'buy', 'sell', 'ticket', 'train', 'plane', 'travel'] },
        { cn: '可以试试吗', en: 'May I Try It On?', keywords: ['clothes', 'wear', 'try', 'size', 'cheap', 'expensive', 'beautiful', 'suitable'] },
        { cn: '祝你生日快乐', en: 'Happy Birthday to You', keywords: ['birthday', 'happy', 'gift', 'party', 'year', 'month', 'day', 'date', 'weather', 'season'] },
      ],
    },
    {
      label: 'Book 2A–2B (Intermediate)',
      hskMode: 'hsk3',
      levels: [3],
      fillRemaining: true,
      lessons: [
        { cn: '我比你更喜欢音乐', en: 'Comparing Interests & Tastes', keywords: ['music', 'sport', 'hobby', 'compare', 'like', 'prefer', 'interesting', 'concert'] },
        { cn: '我们那儿的冬天跟北京一样冷', en: 'Seasons & Regional Climates', keywords: ['winter', 'summer', 'spring', 'autumn', 'weather', 'climate', 'cold', 'warm', 'rain', 'snow'] },
        { cn: '冬天快要到了', en: 'Anticipating Change & Time', keywords: ['soon', 'already', 'past', 'future', 'change', 'recent', 'gradually', 'suddenly'] },
        { cn: '快上来吧，要开车了', en: 'Transit, Directions & Journeys', keywords: ['train', 'bus', 'subway', 'flight', 'drive', 'road', 'map', 'direction', 'arrive', 'leave'] },
        { cn: '我听过钢琴协奏曲《黄河》', en: 'Experiences, Arts & Culture', keywords: ['culture', 'art', 'movie', 'book', 'history', 'museum', 'perform', 'story', 'experience'] },
        { cn: '我是吃素的人', en: 'Food Culture & Health Habits', keywords: ['food', 'eat', 'cook', 'taste', 'health', 'doctor', 'hospital', 'medicine', 'exercise', 'diet'] },
        { cn: '把我的护照拿出来', en: 'Everyday Tasks & Problem Solving', keywords: ['passport', 'luggage', 'hotel', 'bag', 'key', 'clean', 'repair', 'move', 'bring', 'take'] },
        { cn: '我的眼镜摔坏了', en: 'Accidents, Repairs & Care', keywords: ['break', 'fix', 'careful', 'danger', 'safe', 'lose', 'find', 'worry', 'help', 'solve'] },
        { cn: '生活与职场交流', en: 'Work, Banking & Social Life', keywords: ['work', 'job', 'company', 'bank', 'money', 'shop', 'price', 'plan', 'meeting', 'communicate'] },
        { cn: '观点、情感与逻辑表达', en: 'Opinions, Feelings & Logic', keywords: ['think', 'believe', 'decide', 'choose', 'explain', 'agree', 'mood', 'emotion', 'because', 'although'] },
      ],
    },
    {
      label: 'Book 3A–3B (Upper Interm.)',
      hskMode: 'hsk3',
      levels: [4],
      lessons: [
        { cn: '语言与跨文化沟通', en: 'Language & Cross-Cultural Exchange', keywords: ['language', 'culture', 'communicate', 'exchange', 'custom', 'tradition', 'translate', 'foreign'], targetCount: 22 },
        { cn: '当代城市与生活方式', en: 'Modern Cities & Lifestyles', keywords: ['city', 'modern', 'life', 'habit', 'convenient', 'traffic', 'housing', 'environment'], targetCount: 22 },
        { cn: '校园、求学与自我成长', en: 'Higher Education & Personal Growth', keywords: ['university', 'study', 'educate', 'knowledge', 'research', 'exam', 'grow', 'ability', 'dream'], targetCount: 22 },
        { cn: '职业规划与社会分工', en: 'Career Paths & Society', keywords: ['career', 'work', 'job', 'company', 'salary', 'interview', 'society', 'compete', 'cooperate'], targetCount: 22 },
        { cn: '科技进步与信息时代', en: 'Technology & the Information Age', keywords: ['technology', 'science', 'internet', 'computer', 'media', 'news', 'digital', 'modern'], targetCount: 22 },
        { cn: '自然生态与环境保护', en: 'Nature & Environmental Stewardship', keywords: ['nature', 'environment', 'earth', 'protect', 'pollute', 'energy', 'climate', 'animal', 'plant'], targetCount: 22 },
        { cn: '家庭伦理与人际信任', en: 'Family, Ethics & Trust', keywords: ['family', 'parent', 'marry', 'friend', 'trust', 'respect', 'forgive', 'love', 'care'], targetCount: 22 },
        { cn: '理性思考与深度表达', en: 'Reasoning & Structured Argument', keywords: ['analyze', 'reason', 'logic', 'prove', 'opinion', 'debate', 'view', 'result', 'cause'], targetCount: 22 },
      ],
    },
  ],

  // =========================================================================
  // 6. DEVELOPING CHINESE (发展汉语 · Comprehensive Track)
  // =========================================================================
  'developing-chinese': [
    {
      label: 'Elementary I',
      hskMode: 'hsk3',
      levels: [1],
      fillRemaining: true,
      lessons: [
        { cn: '初次见面', en: 'First Encounters', seedWords: ['你好', '您', '我', '你', '他', '她', '请问', '姓', '叫', '名字', '是', '老师', '学生', '认识', '高兴'] },
        { cn: '我的家人与朋友', en: 'Family & Friends', seedWords: ['家', '爸爸', '妈妈', '哥哥', '姐姐', '弟弟', '妹妹', '朋友', '同学', '人', '中国', '有', '没有', '谁', '爱'] },
        { cn: '数字、日期与时间', en: 'Numbers, Dates & Clock Time', seedWords: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '今天', '明天', '昨天', '年', '月', '星期', '现在', '点', '分', '岁'] },
        { cn: '校园与课堂生活', en: 'Campus & Classroom Life', keywords: ['school', 'class', 'study', 'book', 'read', 'write', 'Chinese', 'character', 'listen', 'speak', 'exam', 'question'] },
        { cn: '美食、饮茶与餐厅', en: 'Food, Tea & Dining Out', keywords: ['eat', 'drink', 'tea', 'water', 'coffee', 'rice', 'noodle', 'fruit', 'apple', 'restaurant', 'delicious', 'cup'] },
        { cn: '购物、颜色与衣物', en: 'Shopping, Colors & Clothing', keywords: ['buy', 'sell', 'shop', 'money', 'price', 'clothes', 'color', 'white', 'black', 'red', 'big', 'small', 'new'] },
        { cn: '出行、方向与城市', en: 'Getting Around the City', keywords: ['go', 'come', 'return', 'walk', 'sit', 'car', 'bus', 'train', 'plane', 'road', 'hospital', 'company', 'left', 'right', 'front', 'back'] },
        { cn: '天气、居家与日常', en: 'Weather, Home & Daily Life', keywords: ['weather', 'rain', 'cold', 'hot', 'room', 'table', 'chair', 'computer', 'phone', 'sleep', 'rest', 'happy', 'work'] },
      ],
    },
    {
      label: 'Elementary II',
      hskMode: 'hsk3',
      levels: [2],
      fillRemaining: true,
      lessons: [
        { cn: '周末休闲与爱好', en: 'Weekend Leisure & Hobbies', keywords: ['weekend', 'hobby', 'sport', 'ball', 'swim', 'run', 'music', 'movie', 'sing', 'dance', 'play', 'fun'] },
        { cn: '旅行与名胜风光', en: 'Travel & Landmarks', keywords: ['travel', 'tour', 'hotel', 'ticket', 'airport', 'station', 'map', 'photo', 'mountain', 'river'] },
        { cn: '健康、医疗与锻炼', en: 'Health, Clinic & Fitness', keywords: ['health', 'sick', 'ill', 'doctor', 'hospital', 'medicine', 'body', 'tired', 'sleep', 'exercise'] },
        { cn: '四季变化与自然', en: 'Four Seasons & Nature', keywords: ['spring', 'summer', 'autumn', 'winter', 'season', 'snow', 'wind', 'sunny', 'cloudy', 'tree', 'bird'] },
        { cn: '人际交往与待客', en: 'Hospitality & Relationships', keywords: ['friend', 'guest', 'welcome', 'introduce', 'invite', 'help', 'thank', 'gift', 'birthday', 'family'] },
        { cn: '学习策略与校园', en: 'Study Methods & Exams', keywords: ['study', 'exam', 'test', 'review', 'practice', 'understand', 'mistake', 'finish', 'hope', 'prepare'] },
        { cn: '购物消费与家居', en: 'Shopping & Household Life', keywords: ['shop', 'buy', 'cheap', 'expensive', 'wear', 'clean', 'wash', 'room', 'food', 'fruit'] },
        { cn: '表达观点与比较', en: 'Comparisons & Everyday Logic', keywords: ['compare', 'more', 'most', 'because', 'therefore', 'although', 'but', 'possible', 'must', 'should'] },
      ],
    },
    {
      label: 'Intermediate I–II',
      hskMode: 'hsk3',
      levels: [3, 4],
      lessons: [
        { cn: '文化传统与当代风貌', en: 'Tradition & Modern Culture', keywords: ['culture', 'tradition', 'history', 'custom', 'festival', 'art', 'opera', 'heritage', 'ancient'], targetCount: 22 },
        { cn: '都市交通与社区生活', en: 'Urban Mobility & Community', keywords: ['city', 'traffic', 'subway', 'community', 'neighbor', 'rent', 'environment', 'convenient'], targetCount: 22 },
        { cn: '消费心理与商业观察', en: 'Consumer Trends & Commerce', keywords: ['market', 'brand', 'quality', 'price', 'advertise', 'consume', 'business', 'shop', 'service'], targetCount: 22 },
        { cn: '数字生活与网络沟通', en: 'Digital Life & Online Culture', keywords: ['internet', 'computer', 'digital', 'network', 'media', 'message', 'software', 'technology'], targetCount: 22 },
        { cn: '教育观察与职业理想', en: 'Education & Career Aspirations', keywords: ['educate', 'university', 'career', 'job', 'interview', 'salary', 'ability', 'dream', 'effort'], targetCount: 22 },
        { cn: '健康管理与情绪平衡', en: 'Wellbeing & Emotional Balance', keywords: ['health', 'diet', 'stress', 'emotion', 'mood', 'psychology', 'calm', 'optimistic', 'exercise'], targetCount: 22 },
        { cn: '生态保护与绿色发展', en: 'Ecology & Green Development', keywords: ['environment', 'protect', 'pollute', 'energy', 'climate', 'forest', 'nature', 'earth', 'save'], targetCount: 22 },
        { cn: '思辨阅读与观点写作', en: 'Analytical Reading & Writing', keywords: ['analyze', 'opinion', 'argue', 'prove', 'reason', 'logic', 'article', 'express', 'conclude'], targetCount: 22 },
      ],
    },
    {
      label: 'Advanced I–II',
      hskMode: 'hsk3',
      levels: [5, 6],
      lessons: [
        { cn: '中华书法与审美哲学', en: 'Calligraphy & Aesthetic Philosophy', keywords: ['art', 'aesthetic', 'literature', 'poem', 'paint', 'style', 'classic', 'heritage', 'culture'], targetCount: 22 },
        { cn: '社会转型与公共议题', en: 'Social Transformation & Civic Issues', keywords: ['society', 'reform', 'public', 'policy', 'welfare', 'law', 'justice', 'system', 'citizen'], targetCount: 22 },
        { cn: '全球经济与产业变革', en: 'Global Economy & Industry', keywords: ['economy', 'finance', 'trade', 'market', 'enterprise', 'invest', 'capital', 'global', 'industry'], targetCount: 22 },
        { cn: '科学精神与前沿探索', en: 'Scientific Inquiry & Innovation', keywords: ['science', 'technology', 'research', 'theory', 'discover', 'invent', 'universe', 'biology', 'data'], targetCount: 22 },
        { cn: '人文关怀与伦理思辨', en: 'Humanism, Ethics & Reflection', keywords: ['philosophy', 'moral', 'ethic', 'human', 'dignity', 'virtue', 'wisdom', 'soul', 'reflect'], targetCount: 22 },
        { cn: '典雅书面语与修辞', en: 'Formal Prose & Rhetoric', keywords: ['idiom', 'formal', 'literary', 'rhetoric', 'metaphor', 'eloquent', 'profound', 'demonstrate'], targetCount: 22 },
      ],
    },
  ],

  // =========================================================================
  // 7. KUAILE HANYU (快乐汉语 · Youth & Beginner-Friendly Books 1–3)
  // =========================================================================
  'kuaile-hanyu': [
    {
      label: 'Book 1 · School & Family',
      hskMode: 'hsk2',
      levels: [1],
      fillRemaining: true,
      lessons: [
        { cn: '你好！我叫……', en: 'Hello! My Name Is…', seedWords: ['你好', '你', '我', '叫', '什么', '名字', '老师', '学生', '同学', '朋友', '再见', '谢谢'] },
        { cn: '我的家庭', en: 'My Family', seedWords: ['家', '爸爸', '妈妈', '儿子', '女儿', '他', '她', '有', '几', '口', '人', '爱', '岁'] },
        { cn: '数字与时间', en: 'Numbers & Clock Time', seedWords: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '今天', '明天', '昨天', '星期', '月', '号', '现在', '点', '分'] },
        { cn: '校园与教室', en: 'School & Classroom', seedWords: ['学校', '大学', '书', '汉字', '汉语', '写', '读', '听', '说', '学习', '看', '桌子', '椅子', '电脑'] },
        { cn: '美食与水果', en: 'Food & Fruit', seedWords: ['吃', '吃饭', '喝', '水', '茶', '米饭', '菜', '苹果', '水果', '杯子', '好吃', '想', '喜欢'] },
        { cn: '天气与动物', en: 'Weather & Animals', seedWords: ['天气', '热', '冷', '下雨', '小', '大', '猫', '狗', '漂亮', '高兴', '衣服', '买', '商店', '钱'] },
        { cn: '去哪里玩', en: 'Places & Getting Around', keywords: ['go', 'come', 'home', 'hospital', 'hotel', 'bus', 'car', 'plane', 'movie', 'Beijing', 'China', 'sleep', 'work'] },
      ],
    },
    {
      label: 'Book 2 · Hobbies & Seasons',
      hskMode: 'hsk2',
      levels: [2],
      fillRemaining: true,
      lessons: [
        { cn: '我的爱好与运动', en: 'My Hobbies & Sports', keywords: ['sport', 'ball', 'swim', 'run', 'sing', 'dance', 'play', 'movie', 'interesting'] },
        { cn: '颜色与穿着', en: 'Colors & Clothing', keywords: ['color', 'red', 'white', 'black', 'wear', 'new', 'beautiful', 'watch', 'gift'] },
        { cn: '四季与天气', en: 'Seasons & Weather', keywords: ['snow', 'sunny', 'cloudy', 'weather', 'cold', 'warm', 'year', 'morning', 'evening'] },
        { cn: '家人与生日会', en: 'Family & Birthday Party', keywords: ['birthday', 'happy', 'brother', 'sister', 'husband', 'wife', 'child', 'welcome', 'laugh'] },
        { cn: '日常作息与健康', en: 'Daily Routine & Staying Healthy', keywords: ['wake', 'get up', 'sleep', 'rest', 'wash', 'sick', 'medicine', 'body', 'food', 'egg', 'milk', 'noodle', 'fish'] },
        { cn: '问路与出行', en: 'Directions & Going Places', keywords: ['road', 'left', 'right', 'side', 'far', 'near', 'bus', 'bike', 'train', 'airport', 'ticket', 'travel', 'hotel'] },
        { cn: '学习与进步', en: 'Study, Questions & Progress', keywords: ['class', 'exam', 'question', 'understand', 'finish', 'pencil', 'help', 'introduce', 'tell', 'know'] },
      ],
    },
    {
      label: 'Book 3 · Culture & World',
      hskMode: 'hsk2',
      levels: [3],
      fillRemaining: true,
      lessons: [
        { cn: '节日与传统文化', en: 'Festivals & Traditional Culture', keywords: ['culture', 'festival', 'history', 'story', 'moon', 'gift', 'music', 'draw', 'paint'] },
        { cn: '校园科目与兴趣', en: 'School Subjects & Curiosity', keywords: ['math', 'history', 'geography', 'library', 'dictionary', 'homework', 'grade', 'review', 'practice'] },
        { cn: '自然风光与动物', en: 'Nature, Landscapes & Wildlife', keywords: ['mountain', 'river', 'spring', 'summer', 'autumn', 'winter', 'season', 'panda', 'tree', 'flower', 'fresh'] },
        { cn: '健康饮食与运动', en: 'Healthy Eating & Active Living', keywords: ['health', 'fever', 'cough', 'doctor', 'fruit', 'sweet', 'drink', 'sport', 'exercise', 'fat', 'thin'] },
        { cn: '城市生活与旅行', en: 'City Adventures & Travel', keywords: ['city', 'supermarket', 'subway', 'map', 'passport', 'elevator', 'bank', 'umbrella', 'convenient'] },
        { cn: '成长、友谊与梦想', en: 'Growing Up, Friendship & Dreams', keywords: ['friend', 'colleague', 'smile', 'happy', 'afraid', 'angry', 'careful', 'serious', 'plan', 'hope', 'solve'] },
      ],
    },
  ],

  // =========================================================================
  // 8. SHORT-TERM SPOKEN CHINESE (汉语口语速成 · Fixed Key & Spoken Track!)
  // =========================================================================
  'short-term-spoken-chinese': [
    {
      label: 'Threshold · Survival',
      hskMode: 'hsk3',
      levels: [1],
      lessons: [
        { cn: '开口问好与自我介绍', en: 'First Greetings & Introductions', seedWords: ['你好', '您', '请问', '叫', '什么', '名字', '我', '是', '中国', '美国', '人', '认识', '高兴', '谢谢', '不客气', '对不起', '没关系', '再见'], targetCount: 18 },
        { cn: '点餐、喝茶与地道美食', en: 'Ordering Food & Tea', seedWords: ['吃', '吃饭', '喝', '水', '茶', '咖啡', '米饭', '面条儿', '包子', '菜', '水果', '苹果', '杯子', '好吃', '饭店', '想', '要', '多少'], targetCount: 18 },
        { cn: '购物砍价与结账', en: 'Shopping, Prices & Paying', seedWords: ['买', '卖', '商店', '东西', '衣服', '多少钱', '钱', '块', '贵', '便宜', '大', '小', '这', '那', '个', '件', '刷卡', '买单'], targetCount: 18 },
        { cn: '问路、打车与乘地铁', en: 'Directions, Taxis & Subway', seedWords: ['哪儿', '这儿', '那儿', '去', '来', '走', '坐', '出租车', '公共汽车', '地铁', '火车', '飞机', '机场', '站', '路', '前面', '后面', '右边'], targetCount: 18 },
        { cn: '约时间与日常安排', en: 'Scheduling & Telling Time', seedWords: ['今天', '明天', '昨天', '现在', '点', '分', '半', '上午', '中午', '下午', '晚上', '星期', '月', '号', '时候', '等', '忙', '打电话'], targetCount: 18 },
        { cn: '聊天气、家庭与日常', en: 'Small Talk: Weather & Family', seedWords: ['天气', '怎么样', '热', '冷', '下雨', '家', '爸爸', '妈妈', '朋友', '工作', '学习', '喜欢', '看电影', '听', '说话', '休息', '睡觉', '快乐'], targetCount: 18 },
      ],
    },
    {
      label: 'Elementary · Daily Talk',
      hskMode: 'hsk3',
      levels: [2, 3],
      lessons: [
        { cn: '寒暄、邀约与礼貌回应', en: 'Invitations & Polite Responses', keywords: ['invite', 'welcome', 'polite', 'chat', 'greet', 'meet', 'visit', 'guest', 'thank', 'sorry', 'agree', 'refuse'], targetCount: 18 },
        { cn: '看病买药与表达不适', en: 'At the Clinic & Describing Symptoms', keywords: ['doctor', 'hospital', 'sick', 'ill', 'fever', 'cough', 'cold', 'pain', 'hurt', 'medicine', 'health', 'check'], targetCount: 18 },
        { cn: '租房、搬家与生活琐事', en: 'Renting, Repairs & Daily Errands', keywords: ['rent', 'house', 'room', 'clean', 'wash', 'repair', 'key', 'neighbor', 'quiet', 'noisy', 'convenient', 'move'], targetCount: 18 },
        { cn: '银行、快递与手机支付', en: 'Banking, Delivery & Mobile Life', keywords: ['bank', 'money', 'cash', 'card', 'phone', 'send', 'receive', 'mail', 'message', 'online', 'change', 'pay'], targetCount: 18 },
        { cn: '旅行攻略与订票住店', en: 'Booking Trips & Hotel Check-In', keywords: ['travel', 'tour', 'hotel', 'ticket', 'flight', 'train', 'passport', 'luggage', 'map', 'scenery', 'photo', 'guide'], targetCount: 18 },
        { cn: '兴趣爱好与周末计划', en: 'Hobbies, Sports & Weekend Plans', keywords: ['hobby', 'sport', 'ball', 'swim', 'music', 'movie', 'book', 'game', 'weekend', 'plan', 'interesting', 'fun'], targetCount: 18 },
      ],
    },
    {
      label: 'Intermediate · Fluency',
      hskMode: 'hsk3',
      levels: [3, 4],
      lessons: [
        { cn: '讲故事与描述经历', en: 'Storytelling & Past Experiences', keywords: ['story', 'experience', 'remember', 'forget', 'suddenly', 'finally', 'discover', 'notice', 'happen', 'laugh'], targetCount: 20 },
        { cn: '表达看法、赞同与反驳', en: 'Sharing Opinions & Disagreeing', keywords: ['opinion', 'view', 'agree', 'oppose', 'discuss', 'explain', 'reason', 'believe', 'doubt', 'actually', 'however'], targetCount: 20 },
        { cn: '职场沟通与面试对答', en: 'Workplace Talk & Interviews', keywords: ['work', 'job', 'interview', 'company', 'manager', 'colleague', 'salary', 'plan', 'meeting', 'pressure', 'effort'], targetCount: 20 },
        { cn: '吐槽、情绪与安慰他人', en: 'Emotions, Venting & Comforting', keywords: ['emotion', 'mood', 'worry', 'anxious', 'angry', 'sad', 'encourage', 'calm', 'confident', 'forgive', 'care'], targetCount: 20 },
        { cn: '文化差异与热点讨论', en: 'Cultural Differences & Current Topics', keywords: ['culture', 'custom', 'tradition', 'society', 'news', 'media', 'internet', 'environment', 'educate', 'modern'], targetCount: 20 },
        { cn: '实用口语高频连接词', en: 'Natural Conversational Connectors', keywords: ['although', 'therefore', 'because', 'if', 'unless', 'besides', 'except', 'especially', 'otherwise', 'instead'], targetCount: 20 },
      ],
    },
    {
      label: 'Advanced · Debate',
      hskMode: 'hsk3',
      levels: [5, 6],
      lessons: [
        { cn: '即兴演讲与逻辑陈词', en: 'Impromptu Speaking & Rhetoric', keywords: ['argue', 'debate', 'logic', 'prove', 'persuade', 'express', 'opinion', 'conclude', 'rhetoric', 'speech'], targetCount: 20 },
        { cn: '商业洽谈与危机应对', en: 'Negotiations & Problem Resolution', keywords: ['negotiate', 'cooperate', 'strategy', 'crisis', 'solution', 'compromise', 'risk', 'partner', 'deal', 'benefit'], targetCount: 20 },
        { cn: '社会观察与媒体评论', en: 'Social Commentary & Media', keywords: ['society', 'media', 'public', 'opinion', 'phenomenon', 'trend', 'reform', 'policy', 'value', 'impact'], targetCount: 20 },
        { cn: '地道成语与幽默表达', en: 'Idioms, Wit & Nuance', keywords: ['idiom', 'humor', 'irony', 'metaphor', 'vivid', 'subtle', 'proverb', 'eloquent', 'wise'], targetCount: 20 },
      ],
    },
  ],
};

function scoreWordForLesson(entry: HskVocabEntry, keywords: string[]): number {
  if (!keywords || keywords.length === 0) return 0;
  const hay = `${entry.meaning} ${entry.simplified}`.toLowerCase();
  let score = 0;
  for (const kw of keywords) {
    const lower = kw.toLowerCase();
    // Exact word-boundary match in English gets higher score
    const wordRegex = new RegExp(`\\b${lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    if (wordRegex.test(hay)) {
      score += 3;
    } else if (hay.includes(lower)) {
      score += 1;
    }
  }
  return score;
}

/**
 * Builds genuinely authentic, zero-duplication multi-book & multi-lesson curricula
 * for all 8 Chinese textbook series using canonical textbook lesson sequences
 * + semantic topic clustering over the official implemented HSK dataset.
 */
export function buildAuthenticTextbookLessons(
  seriesId: string,
  vocab: HskVocabEntry[]
): GeneratedTextbookLesson[] {
  const books = COURSE_BLUEPRINTS[seriesId] || COURSE_BLUEPRINTS['hsk-standard-course'];

  // Fast exact lookup by simplified word (prefer lowest HSK3/HSK2 level if homographs exist)
  const bySimplified = new Map<string, HskVocabEntry>();
  for (const item of vocab) {
    const existing = bySimplified.get(item.simplified);
    if (
      !existing ||
      (item.hsk3 > 0 && (existing.hsk3 === 0 || item.hsk3 < existing.hsk3))
    ) {
      bySimplified.set(item.simplified, item);
    }
  }

  const allLessons: GeneratedTextbookLesson[] = [];

  for (const book of books) {
    // 1. Build clean book-level candidate pool (deduplicated by simplified word)
    const poolSeen = new Set<string>();
    const bookPool: HskVocabEntry[] = [];
    for (const item of vocab) {
      if (poolSeen.has(item.simplified)) continue;
      const lv =
        book.hskMode === 'hsk3'
          ? item.hsk3
          : book.hskMode === 'hsk2'
            ? item.hsk2
            : item.hsk3 || item.hsk2;
      if (!book.levels.includes(lv)) continue;
      if (book.domainFilter && !book.domainFilter.test(`${item.meaning} ${item.simplified}`)) {
        continue;
      }
      poolSeen.add(item.simplified);
      bookPool.push(item);
    }

    // Track words already used inside this book so NO word ever repeats across lessons
    const usedInBook = new Set<string>();
    const lessonBuckets: {
      bp: LessonBlueprint;
      words: { word: string; traditional: string; pinyin: string; meaning: string }[];
    }[] = book.lessons.map((bp) => ({ bp, words: [] }));

    // 2. First pass: place exact canonical seedWords into their designated lessons
    for (const bucket of lessonBuckets) {
      for (const sw of bucket.bp.seedWords || []) {
        if (usedInBook.has(sw)) continue;
        const found = bySimplified.get(sw);
        if (found) {
          bucket.words.push({
            word: found.simplified,
            traditional: found.traditional,
            pinyin: found.pinyin,
            meaning: found.meaning,
          });
          usedInBook.add(sw);
        } else if (SEED_WORD_FALLBACKS[sw]) {
          const fb = SEED_WORD_FALLBACKS[sw];
          bucket.words.push({
            word: sw,
            traditional: fb.traditional,
            pinyin: fb.pinyin,
            meaning: fb.meaning,
          });
          usedInBook.add(sw);
        }
      }
    }

    // 3. Second pass: semantically match unused bookPool words to their best-fitting lesson
    const nonExactBuckets = lessonBuckets.filter((b) => !b.bp.exactOnly);
    if (nonExactBuckets.length > 0) {
      const targetPerLesson = (b: typeof lessonBuckets[number]) =>
        b.bp.targetCount ||
        Math.max(12, Math.ceil(bookPool.length / Math.max(1, nonExactBuckets.length)));

      // Score each unused pool entry against all non-exact lessons and assign to highest-scoring lesson with space
      const scoredAssignments: { entry: HskVocabEntry; bucketIdx: number; score: number }[] = [];
      const unmatched: HskVocabEntry[] = [];

      for (const entry of bookPool) {
        if (usedInBook.has(entry.simplified)) continue;
        let bestIdx = -1;
        let bestScore = 0;
        for (let i = 0; i < nonExactBuckets.length; i++) {
          const kws = nonExactBuckets[i].bp.keywords;
          if (!kws || kws.length === 0) continue;
          const sc = scoreWordForLesson(entry, kws);
          if (sc > bestScore) {
            bestScore = sc;
            bestIdx = i;
          }
        }
        if (bestIdx >= 0 && bestScore > 0) {
          scoredAssignments.push({ entry, bucketIdx: bestIdx, score: bestScore });
        } else {
          unmatched.push(entry);
        }
      }

      // Highest semantic confidence assigned first
      scoredAssignments.sort((a, b) => b.score - a.score);
      const overflow: HskVocabEntry[] = [];

      for (const { entry, bucketIdx } of scoredAssignments) {
        const bucket = nonExactBuckets[bucketIdx];
        const cap = targetPerLesson(bucket);
        if (bucket.words.length < cap && !usedInBook.has(entry.simplified)) {
          bucket.words.push({
            word: entry.simplified,
            traditional: entry.traditional,
            pinyin: entry.pinyin,
            meaning: entry.meaning,
          });
          usedInBook.add(entry.simplified);
        } else {
          overflow.push(entry);
        }
      }

      // 4. Third pass: fill remaining capacity cleanly (without ever repeating a word!)
      const remainingPool = [...overflow, ...unmatched].filter((e) => !usedInBook.has(e.simplified));
      let remCursor = 0;

      // First bring every non-exact lesson up to its targetCount
      for (const bucket of nonExactBuckets) {
        const cap = targetPerLesson(bucket);
        while (bucket.words.length < cap && remCursor < remainingPool.length) {
          const entry = remainingPool[remCursor++];
          if (usedInBook.has(entry.simplified)) continue;
          bucket.words.push({
            word: entry.simplified,
            traditional: entry.traditional,
            pinyin: entry.pinyin,
            meaning: entry.meaning,
          });
          usedInBook.add(entry.simplified);
        }
      }

      // If fillRemaining is true, evenly distribute any leftover words from the book's syllabus (zero repeats!)
      if (book.fillRemaining && remCursor < remainingPool.length) {
        let rr = 0;
        while (remCursor < remainingPool.length) {
          const entry = remainingPool[remCursor++];
          if (usedInBook.has(entry.simplified)) continue;
          const bucket = nonExactBuckets[rr % nonExactBuckets.length];
          bucket.words.push({
            word: entry.simplified,
            traditional: entry.traditional,
            pinyin: entry.pinyin,
            meaning: entry.meaning,
          });
          usedInBook.add(entry.simplified);
          rr++;
        }
      }
    }

    // 5. Emit clean lesson objects
    lessonBuckets.forEach((bucket, idx) => {
      if (bucket.words.length === 0) return;
      allLessons.push({
        id: `${seriesId}-${book.label}-l${idx + 1}`,
        bookLabel: book.label,
        chineseTitle: bucket.bp.cn,
        subtitle: bucket.bp.en,
        title: `Lesson ${idx + 1} · ${bucket.bp.cn} — ${bucket.bp.en}`,
        words: bucket.words,
      });
    });
  }

  return allLessons;
}
