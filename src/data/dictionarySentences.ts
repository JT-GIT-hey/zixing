import { pinyin } from 'pinyin-pro';
import type { HanziEntry, HanziExample } from './hanziCatalog';
import type { FullHanziDict } from '../utils/datasetLoader';
import { convertChineseScript } from '../utils/hanziLogic';

export type SentenceUsageType =
  | 'Statement'
  | 'Negative'
  | 'Question'
  | 'Completed / Past'
  | 'Polite / Request'
  | 'Comparison'
  | 'Conditional'
  | 'Idiomatic';

export interface DictionaryExampleSentence {
  id: string;
  type: SentenceUsageType;
  chinese: string;
  pinyin: string;
  english: string;
  highlight: string;
  usageNote: string;
}

type RawSentence = Omit<DictionaryExampleSentence, 'id'>;

/**
 * Hand-authored 5-sentence contextual sets for high-frequency characters.
 * Every set showcases 5 distinct sentence types & grammatical usages.
 */
export const CURATED_CHAR_SENTENCES: Record<string, RawSentence[]> = {
  清: [
    {
      type: 'Statement',
      chinese: '山里的泉水非常清澈，一眼就能看到底。',
      pinyin: 'Shān lǐ de quánshuǐ fēicháng qīngchè, yì yǎn jiù néng kàndào dǐ.',
      english: 'The mountain spring water is crystal clear; you can see straight to the bottom.',
      highlight: '清澈',
      usageNote: 'Descriptive predicate using 清澈 (clear & transparent)',
    },
    {
      type: 'Negative',
      chinese: '外面太吵了，我刚才没听清你说的话。',
      pinyin: 'Wàimiàn tài chǎo le, wǒ gāngcái méi tīngqīng nǐ shuō de huà.',
      english: "It's too noisy outside—I didn't hear clearly what you just said.",
      highlight: '没听清',
      usageNote: 'Negative resultative complement 没 + V + 清',
    },
    {
      type: 'Question',
      chinese: '这两个发音很像，你分得清吗？',
      pinyin: 'Zhè liǎng gè fāyīn hěn xiàng, nǐ fēn de qīng ma?',
      english: 'These two pronunciations sound very similar—can you tell them apart?',
      highlight: '分得清',
      usageNote: 'Potential complement question V + 得 + 清 + 吗',
    },
    {
      type: 'Completed / Past',
      chinese: '经过半小时讨论，大家终于把问题搞清楚了。',
      pinyin: 'Jīngguò bàn xiǎoshí tǎolùn, dàjiā zhōngyú bǎ wèntí gǎo qīngchu le.',
      english: 'After half an hour of discussion, everyone finally got the issue straightened out.',
      highlight: '搞清楚了',
      usageNote: '把-structure with completed resultative 清楚 + 了',
    },
    {
      type: 'Comparison',
      chinese: '换了新镜头以后，照片比以前清晰多了。',
      pinyin: 'Huàn le xīn jìngtóu yǐhòu, zhàopiàn bǐ yǐqián qīngxī duō le.',
      english: 'After switching to the new lens, the photos are much sharper than before.',
      highlight: '清晰',
      usageNote: 'Comparison with 比 + 清晰 + 多了',
    },
  ],
  请: [
    {
      type: 'Polite / Request',
      chinese: '请把窗户打开透透气，屋里有点闷。',
      pinyin: 'Qǐng bǎ chuānghu dǎkāi tòutouqì, wū lǐ yǒudiǎn mēn.',
      english: 'Please open the window for fresh air; it is a bit stuffy inside.',
      highlight: '请',
      usageNote: 'Polite imperative 请 + action',
    },
    {
      type: 'Negative',
      chinese: '今天别客气，不用你请客，我来买单。',
      pinyin: 'Jīntiān bié kèqi, búyòng nǐ qǐngkè, wǒ lái mǎidān.',
      english: "Don't stand on ceremony today—no need for you to treat, I'll pay.",
      highlight: '不用你请客',
      usageNote: 'Polite negation with 不用 + 请客 (to treat)',
    },
    {
      type: 'Question',
      chinese: '请问，从这里去高铁站坐几路车最方便？',
      pinyin: 'Qǐngwèn, cóng zhèlǐ qù gāotiězhàn zuò jǐ lù chē zuì fāngbiàn?',
      english: 'Excuse me, which bus is most convenient to the high-speed rail station?',
      highlight: '请问',
      usageNote: 'Courteous question opener 请问 + wh-question',
    },
    {
      type: 'Completed / Past',
      chinese: '上个月搬家的时候，我请了两天年假。',
      pinyin: 'Shàng gè yuè bānjiā de shíhou, wǒ qǐng le liǎng tiān niánjià.',
      english: 'When I moved last month, I took two days of annual leave.',
      highlight: '请了两天年假',
      usageNote: 'Separable verb 请假 with duration 了两天',
    },
    {
      type: 'Conditional',
      chinese: '如果遇到看不懂的古文，你可以随时向教授请教。',
      pinyin: 'Rúguǒ yùdào kàn bu dǒng de gǔwén, nǐ kěyǐ suíshí xiàng jiàoshòu qǐngjiào.',
      english: 'If you run into classical Chinese you cannot read, feel free to ask the professor.',
      highlight: '请教',
      usageNote: 'Formal conditional 向 + person + 请教',
    },
  ],
  情: [
    {
      type: 'Statement',
      chinese: '听完这个好消息，她一整天的心情都很愉快。',
      pinyin: 'Tīngwán zhège hǎo xiāoxi, tā yì zhěngtiān de xīnqíng dōu hěn yúkuài.',
      english: 'After hearing the good news, she was in a great mood all day.',
      highlight: '心情',
      usageNote: 'Compound noun 心情 (mood / state of mind)',
    },
    {
      type: 'Negative',
      chinese: '具体情况还没查明，我们现在不能下结论。',
      pinyin: 'Jùtǐ qíngkuàng hái méi chámíng, wǒmen xiànzài bù néng xià jiélùn.',
      english: 'The exact situation has not been verified yet, so we cannot jump to conclusions.',
      highlight: '情况还没',
      usageNote: 'Unfinished negation 还没 with 情况 (situation)',
    },
    {
      type: 'Question',
      chinese: '你最近忙什么事情呢，怎么好久没联系？',
      pinyin: 'Nǐ zuìjìn máng shénme shìqing ne, zěnme hǎojiǔ méi liánxì?',
      english: 'What have you been busy with lately? We have not been in touch for ages.',
      highlight: '事情',
      usageNote: 'Conversational question using 事情 (matter / affair)',
    },
    {
      type: 'Completed / Past',
      chinese: '那次共同旅行加深了我们之间的感情。',
      pinyin: 'Nà cì gòngtóng lǚxíng jiāshēn le wǒmen zhījiān de gǎnqíng.',
      english: 'That trip together deepened the bond between us.',
      highlight: '感情',
      usageNote: 'Completed aspect 加深了 + 感情 (bond / affection)',
    },
    {
      type: 'Idiomatic',
      chinese: '老朋友一见面，大家立刻聊得热情洋溢。',
      pinyin: 'Lǎo péngyou yí jiànmiàn, dàjiā lìkè liáo de rèqíng yángyì.',
      english: 'As soon as the old friends met, everyone chatted with overflowing warmth.',
      highlight: '热情洋溢',
      usageNote: 'Four-character complement 热情洋溢',
    },
  ],
  晴: [
    {
      type: 'Statement',
      chinese: '雨过天晴，天空呈现出明亮的蔚蓝色。',
      pinyin: 'Yǔguòtiānqíng, tiānkōng chéngxiàn chū míngliàng de wèilánsè.',
      english: 'The sky cleared after the rain, revealing a bright azure blue.',
      highlight: '雨过天晴',
      usageNote: 'Classic weather expression 雨过天晴',
    },
    {
      type: 'Negative',
      chinese: '梅雨季节连着下了一周雨，天一直没放晴。',
      pinyin: 'Méiyǔ jìjié liánzhe xià le yì zhōu yǔ, tiān yìzhí méi fàngqíng.',
      english: 'It rained for a week straight and the sky never cleared up.',
      highlight: '没放晴',
      usageNote: 'Continuous negation 一直没 + 放晴 (clear up)',
    },
    {
      type: 'Question',
      chinese: '天气预报说明天是晴天还是多云？',
      pinyin: 'Tiānqì yùbào shuō míngtiān shì qíngtiān háishi duōyún?',
      english: 'Does the forecast say tomorrow will be sunny or cloudy?',
      highlight: '晴天',
      usageNote: 'Alternative choice question A 还是 B',
    },
    {
      type: 'Completed / Past',
      chinese: '好在出发前乌云散开，天气总算转晴了。',
      pinyin: 'Hǎozài chūfā qián wūyún sànkāi, tiānqì zǒngsuàn zhuǎnqíng le.',
      english: 'Thankfully the dark clouds dispersed and the weather finally turned sunny.',
      highlight: '转晴了',
      usageNote: 'Change-of-state 了 with 转晴 (turn clear)',
    },
    {
      type: 'Conditional',
      chinese: '只要周末天晴，我们就骑车去湖边野餐。',
      pinyin: 'Zhǐyào zhōumò tiānqíng, wǒmen jiù qíchē qù húbiān yěcān.',
      english: 'As long as it is sunny this weekend, we will bike to the lake for a picnic.',
      highlight: '天晴',
      usageNote: 'Sufficient condition 只要...就...',
    },
  ],
  永: [
    {
      type: 'Statement',
      chinese: '真正优秀的文学作品具有永恒的艺术魅力。',
      pinyin: 'Zhēnzhèng yōuxiù de wénxué zuòpǐn jùyǒu yǒnghéng de yìshù mèilì.',
      english: 'Truly great works of literature possess timeless artistic appeal.',
      highlight: '永恒',
      usageNote: 'Written adjective 永恒 (eternal / timeless)',
    },
    {
      type: 'Negative',
      chinese: '不管走得多远，我都永远不会忘记老师的教导。',
      pinyin: 'Bùguǎn zǒu de duō yuǎn, wǒ dōu yǒngyuǎn bú huì wàngjì lǎoshī de jiàodǎo.',
      english: 'No matter how far I go, I will never forget my teacher’s guidance.',
      highlight: '永远不会',
      usageNote: 'Emphatic future negation 永远不会',
    },
    {
      type: 'Question',
      chinese: '世界上真的有永远不变的事物吗？',
      pinyin: 'Shìjiè shàng zhēn de yǒu yǒngyuǎn bú biàn de shìwù ma?',
      english: 'Is there truly anything in the world that never changes?',
      highlight: '永远不变',
      usageNote: 'Reflective yes/no question with 吗',
    },
    {
      type: 'Completed / Past',
      chinese: '这座古老的木桥已经在历史中永远消失了。',
      pinyin: 'Zhè zuò gǔlǎo de mùqiáo yǐjīng zài lìshǐ zhōng yǒngyuǎn xiāoshī le.',
      english: 'This ancient wooden bridge has vanished forever into history.',
      highlight: '永远消失了',
      usageNote: 'Irreversible past change 已经 + 永远 + V + 了',
    },
    {
      type: 'Idiomatic',
      chinese: '保持好奇心与学习热情，才能让人永葆青春。',
      pinyin: 'Bǎochí hàoqíxīn yǔ xuéxí rèqíng, cái néng ràng rén yǒngbǎo qīngchūn.',
      english: 'Keeping curiosity and enthusiasm for learning keeps one forever young.',
      highlight: '永葆',
      usageNote: 'Literary compound 永葆 (preserve forever)',
    },
  ],
  汉: [
    {
      type: 'Statement',
      chinese: '她坚持每天朗读新闻，汉语口语进步很快。',
      pinyin: 'Tā jiānchí měitiān lǎngdú xīnwén, Hànyǔ kǒuyǔ jìnbù hěn kuài.',
      english: 'She reads news aloud daily, so her spoken Chinese has improved rapidly.',
      highlight: '汉语',
      usageNote: 'Standard language term 汉语 (Mandarin Chinese)',
    },
    {
      type: 'Negative',
      chinese: '刚学中文时，我连最简单的汉字都不会写。',
      pinyin: 'Gāng xué Zhōngwén shí, wǒ lián zuì jiǎndān de Hànzì dōu bú huì xiě.',
      english: 'When I started Chinese, I could not write even the simplest characters.',
      highlight: '汉字都不会写',
      usageNote: 'Emphatic negation 连...都 + 不会',
    },
    {
      type: 'Question',
      chinese: '你觉得学汉字是记住读音难，还是记住字形难？',
      pinyin: 'Nǐ juéde xué Hànzì shì jìzhù dúyīn nán, háishi jìzhù zìxíng nán?',
      english: 'In studying Hanzi, is remembering pronunciation or character shapes harder?',
      highlight: '汉字',
      usageNote: 'Choice question comparing two skills with 还是',
    },
    {
      type: 'Completed / Past',
      chinese: '这本汉英词典陪伴了我整个大学四年。',
      pinyin: 'Zhè běn Hàn-Yīng cídiǎn péibàn le wǒ zhěnggè dàxué sì nián.',
      english: 'This Chinese-English dictionary accompanied me through all four years of college.',
      highlight: '汉英词典',
      usageNote: 'Bilingual modifier 汉英 with completed 了',
    },
    {
      type: 'Idiomatic',
      chinese: '俗话说“不到长城非好汉”，来北京一定要去爬一次。',
      pinyin: 'Súhuà shuō "bú dào Chángchéng fēi hǎohàn", lái Běijīng yídìng yào qù pá yí cì.',
      english: 'As the saying goes, "Not reaching the Great Wall means you are no true hero."',
      highlight: '好汉',
      usageNote: 'Cultural proverb featuring 好汉 (true hero)',
    },
  ],
  字: [
    {
      type: 'Statement',
      chinese: '他的毛笔字结构匀称，笔力非常稳健。',
      pinyin: 'Tā de máobǐzì jiégòu yúnchèn, bǐlì fēicháng wěnjiàn.',
      english: 'His brush calligraphy has balanced proportions and steady brushwork.',
      highlight: '毛笔字',
      usageNote: 'Compound 毛笔字 (brush calligraphy)',
    },
    {
      type: 'Negative',
      chinese: '合同条款还没看仔细，千万不要急着签字。',
      pinyin: 'Hétong tiáokuǎn hái méi kàn zǐxì, qiānwàn búyào jízhe qiānzì.',
      english: 'You have not read the contract clauses carefully yet—do not rush to sign.',
      highlight: '不要急着签字',
      usageNote: 'Warning imperative 千万不要 + 签字 (sign)',
    },
    {
      type: 'Question',
      chinese: '不好意思，请问您的名字怎么写？',
      pinyin: 'Bùhǎoyìsi, qǐngwèn nín de míngzi zěnme xiě?',
      english: 'Excuse me, how do you write your name?',
      highlight: '名字',
      usageNote: 'Polite inquiry with 名字 (name)',
    },
    {
      type: 'Completed / Past',
      chinese: '我在文章里发现了一个错别字，已经改过来了。',
      pinyin: 'Wǒ zài wénzhāng lǐ fāxiàn le yí gè cuòbiézì, yǐjīng gǎi guòlái le.',
      english: 'I spotted a typo in the article and have already corrected it.',
      highlight: '错别字',
      usageNote: 'Completed action with 错别字 (miswritten character)',
    },
    {
      type: 'Comparison',
      chinese: '大号字体的排版读起来比小字轻松得多。',
      pinyin: 'Dàhào zìtǐ de páibǎn dú qǐlái bǐ xiǎozì qīngsōng de duō.',
      english: 'A layout with larger fonts is much easier to read than tiny print.',
      highlight: '字体',
      usageNote: 'Comparison 比...得多 using 字体 (font)',
    },
  ],
  国: [
    {
      type: 'Statement',
      chinese: '丝绸之路曾经连接了东西方许多国家。',
      pinyin: 'Sīchóu zhī Lù céngjīng liánjiē le dōng-xīfāng xǔduō guójiā.',
      english: 'The Silk Road once connected many countries across East and West.',
      highlight: '国家',
      usageNote: 'Standard noun 国家 (country / nation)',
    },
    {
      type: 'Negative',
      chinese: '我还没有出过国，但一直梦想去云南看看。',
      pinyin: 'Wǒ hái méiyǒu chū guo guó, dàn yìzhí mèngxiǎng qù Yúnnán kànkan.',
      english: 'I have not been abroad yet, though I have always dreamed of visiting Yunnan.',
      highlight: '没有出过国',
      usageNote: 'Negative experiential aspect 没有 + V + 过',
    },
    {
      type: 'Question',
      chinese: '这次国际学术会议将在哪个城市举办？',
      pinyin: 'Zhè cì guójì xuéshù huìyì jiāng zài nǎge chéngshì jǔbàn?',
      english: 'In which city will this international academic conference be held?',
      highlight: '国际',
      usageNote: 'Formal future question using 国际 (international)',
    },
    {
      type: 'Completed / Past',
      chinese: '留学三年后，她带着满满的收获回到了祖国。',
      pinyin: 'Liúxué sān nián hòu, tā dàizhe mǎnmǎn de shōuhuò huídào le zǔguó.',
      english: 'After three years studying abroad, she returned to her homeland with rich gains.',
      highlight: '祖国',
      usageNote: 'Completed arrival 回到了 + 祖国 (homeland)',
    },
    {
      type: 'Comparison',
      chinese: '国内高铁网络比十年前发达得多了。',
      pinyin: 'Guónèi gāotiě wǎngluò bǐ shí nián qián fādá de duō le.',
      english: 'The domestic high-speed rail network is far more developed than ten years ago.',
      highlight: '国内',
      usageNote: 'Comparison with 国内 (domestic)',
    },
  ],
  中: [
    {
      type: 'Statement',
      chinese: '公园中心有一片安静的竹林和一座石桥。',
      pinyin: 'Gōngyuán zhōngxīn yǒu yí piàn ānjìng de zhúlín hé yí zuò shíqiáo.',
      english: 'In the center of the park there is a quiet bamboo grove and a stone bridge.',
      highlight: '中心',
      usageNote: 'Location noun 中心 (center)',
    },
    {
      type: 'Negative',
      chinese: '讨论中途请不要随意打断别人的发言。',
      pinyin: 'Tǎolùn zhōngtú qǐng búyào suíyì dǎduàn biérén de fāyán.',
      english: 'Please do not randomly interrupt others midway through the discussion.',
      highlight: '中途',
      usageNote: 'Polite negative instruction with 中途 (midway)',
    },
    {
      type: 'Question',
      chinese: '你中午想吃面条还是米饭？',
      pinyin: 'Nǐ zhōngwǔ xiǎng chī miàntiáo háishi mǐfàn?',
      english: 'Would you like noodles or rice for lunch?',
      highlight: '中午',
      usageNote: 'Everyday time noun 中午 (noon / lunch)',
    },
    {
      type: 'Completed / Past',
      chinese: '他在激烈的比赛中沉着冷静，最终夺得了冠军。',
      pinyin: 'Tā zài jīliè de bǐsài zhōng chénzhuó lěngjìng, zuìzhōng duódé le guànjūn.',
      english: 'He stayed calm during the fierce competition and won the championship.',
      highlight: '比赛中',
      usageNote: 'Locative frame 在...中 (amidst / during)',
    },
    {
      type: 'Conditional',
      chinese: '只要在日常生活中使用中文，语感就会提升得很快。',
      pinyin: 'Zhǐyào zài rìcháng shēnghuó zhōng shǐyòng Zhōngwén, yǔgǎn jiù huì tíshēng de hěn kuài.',
      english: 'As long as you use Chinese daily, your feel for the language grows fast.',
      highlight: '中文',
      usageNote: 'Conditional pairing locative 在...中 + 中文',
    },
  ],
  爱: [
    {
      type: 'Statement',
      chinese: '她热爱古典音乐，每个周末都会去音乐厅听演出。',
      pinyin: 'Tā rèài gǔdiǎn yīnyuè, měi gè zhōumò dōu huì qù yīnyuètīng tīng yǎnchū.',
      english: 'She deeply loves classical music and attends concerts every weekend.',
      highlight: '热爱',
      usageNote: 'Formal verb 热爱 (passionately love)',
    },
    {
      type: 'Negative',
      chinese: '我不太爱吃太甜的点心，更喜欢黑巧克力。',
      pinyin: 'Wǒ bú tài ài chī tài tián de diǎnxin, gèng xǐhuan hēi qiǎokèlì.',
      english: 'I am not very fond of overly sweet pastries; I prefer dark chocolate.',
      highlight: '不太爱吃',
      usageNote: 'Softened negation 不太爱 + Verb',
    },
    {
      type: 'Question',
      chinese: '除了读书和旅行，你平时还有什么业余爱好？',
      pinyin: 'Chúle dúshū hé lǚxíng, nǐ píngshí hái yǒu shénme yèyú àihào?',
      english: 'Besides reading and traveling, what hobbies do you have?',
      highlight: '爱好',
      usageNote: 'Noun usage 爱好 (hobby) in 除了...还... question',
    },
    {
      type: 'Completed / Past',
      chinese: '只上了一节陶艺课，他就彻底爱上了手工制作。',
      pinyin: 'Zhǐ shàng le yì jié táoyì kè, tā jiù chèdǐ àishàng le shǒugōng zhìzuò.',
      english: 'After just one pottery class, he fell completely in love with crafting.',
      highlight: '爱上了',
      usageNote: 'Inchoative resultative 爱上 + 了 (fell in love with)',
    },
    {
      type: 'Polite / Request',
      chinese: '请大家爱护公共图书，不要在书页上乱画。',
      pinyin: 'Qǐng dàjiā àihù gōnggòng túshū, búyào zài shūyè shàng luànhuà.',
      english: 'Please take good care of library books and do not mark the pages.',
      highlight: '爱护',
      usageNote: 'Polite civic verb 爱护 (cherish / protect)',
    },
  ],
  学: [
    {
      type: 'Statement',
      chinese: '学习一门外语不仅要记单词，更要多听多说。',
      pinyin: 'Xuéxí yì mén wàiyǔ bùjǐn yào jì dāncí, gèng yào duō tīng duō shuō.',
      english: 'Learning a language requires not only vocabulary, but frequent listening and speaking.',
      highlight: '学习',
      usageNote: 'Progressive correlative 不仅...更... with 学习',
    },
    {
      type: 'Negative',
      chinese: '我以前从没学过编程，打算这学期开始入门。',
      pinyin: 'Wǒ yǐqián cóng méi xué guo biānchéng, dǎsuàn zhè xuéqī kāishǐ rùmén.',
      english: 'I have never studied programming before, and plan to begin this semester.',
      highlight: '从没学过',
      usageNote: 'Experiential negation 从没 + 学 + 过',
    },
    {
      type: 'Question',
      chinese: '你是在大学里学的汉语，还是自己在家自学的？',
      pinyin: 'Nǐ shì zài dàxué lǐ xué de Hànyǔ, háishi zìjǐ zài jiā zìxué de?',
      english: 'Did you learn Chinese at university, or teach yourself at home?',
      highlight: '自学',
      usageNote: '是...的 focus construction contrasting 学 and 自学',
    },
    {
      type: 'Completed / Past',
      chinese: '练了三个星期，她终于学会了骑自行车。',
      pinyin: 'Liàn le sān gè xīngqī, tā zhōngyú xuéhuì le qí zìxíngchē.',
      english: 'After three weeks of practice, she finally learned how to ride a bike.',
      highlight: '学会了',
      usageNote: 'Resultative complement 学会 + 了 (mastered)',
    },
    {
      type: 'Idiomatic',
      chinese: '知识更新很快，每个人都应保持终身学习的态度。',
      pinyin: 'Zhīshi gēngxīn hěn kuài, měi gè rén dōu yīng bǎochí zhōngshēn xuéxí de tàidu.',
      english: 'Knowledge updates fast; everyone should keep a mindset of lifelong learning.',
      highlight: '终身学习',
      usageNote: 'Modern collocation 终身学习 (lifelong learning)',
    },
  ],
  写: [
    {
      type: 'Statement',
      chinese: '他习惯用钢笔在笔记本上写下每天的思考。',
      pinyin: 'Tā xíguàn yòng gāngbǐ zài bǐjìběn shàng xiěxià měitiān de sīkǎo.',
      english: 'He writes down his daily reflections in a notebook with a fountain pen.',
      highlight: '写下',
      usageNote: 'Directional complement 写下 (write down)',
    },
    {
      type: 'Negative',
      chinese: '这个复杂的繁体字我没写对，少了一横。',
      pinyin: 'Zhège fùzá de fántǐzì wǒ méi xiě duì, shǎo le yì héng.',
      english: 'I did not write this complex traditional character right—I missed a horizontal stroke.',
      highlight: '没写对',
      usageNote: 'Negative resultative 没 + 写 + 对',
    },
    {
      type: 'Question',
      chinese: '请问“鼓励”的“励”字右边怎么写？',
      pinyin: 'Qǐngwèn "gǔlì" de "lì" zì yòubiān zěnme xiě?',
      english: 'Excuse me, how do you write the right side of the character "lì" in "gǔlì"?',
      highlight: '怎么写',
      usageNote: 'Practical learner question 怎么写 (how to write)',
    },
    {
      type: 'Completed / Past',
      chinese: '昨晚到十一点，我终于把这份调研报告写完了。',
      pinyin: 'Zuówǎn dào shíyī diǎn, wǒ zhōngyú bǎ zhè fèn diàoyán bàogào xiěwán le.',
      english: 'By eleven last night, I finally finished writing this research report.',
      highlight: '写完了',
      usageNote: '把-structure with completed 写完 + 了',
    },
    {
      type: 'Comparison',
      chinese: '多练了两个月字帖，她的楷书写得比以前工整多了。',
      pinyin: 'Duō liàn le liǎng gè yuè zìtiè, tā de kǎishū xiě de bǐ yǐqián gōngzhěng duō le.',
      english: 'After two months of copybook practice, her script is much neater than before.',
      highlight: '写得比以前工整',
      usageNote: 'Degree complement V + 得 + 比 + Adj',
    },
  ],
  书: [
    {
      type: 'Statement',
      chinese: '这家独立书店经常在周末举办作者分享会。',
      pinyin: 'Zhè jiā dúlì shūdiàn jīngcháng zài zhōumò jǔbàn zuòzhě fēnxiǎnghuì.',
      english: 'This independent bookstore often hosts author talks on weekends.',
      highlight: '书店',
      usageNote: 'Compound noun 书店 (bookstore)',
    },
    {
      type: 'Negative',
      chinese: '这本绝版画册在普通书店根本买不到。',
      pinyin: 'Zhè běn juébǎn huàcè zài pǔtōng shūdiàn gēnběn mǎi bu dào.',
      english: 'You simply cannot buy this out-of-print art book in regular bookstores.',
      highlight: '买不到',
      usageNote: 'Emphatic negation 根本 + potential complement',
    },
    {
      type: 'Question',
      chinese: '图书馆借的书到期前可以在网上续借吗？',
      pinyin: 'Túshūguǎn jiè de shū dàoqī qián kěyǐ zài wǎngshàng xùjiè ma?',
      english: 'Can library books be renewed online before the due date?',
      highlight: '图书馆借的书',
      usageNote: 'Permission question 可以...吗 with 图书馆 & 书',
    },
    {
      type: 'Completed / Past',
      chinese: '她读完了全套历史丛书，还整理了详细笔记。',
      pinyin: 'Tā dúwán le quántào lìshǐ cóngshū, hái zhěnglǐ le xiángxì bǐjì.',
      english: 'She finished reading the whole historical series and organized detailed notes.',
      highlight: '丛书',
      usageNote: 'Completed action with formal noun 丛书 (book series)',
    },
    {
      type: 'Idiomatic',
      chinese: '读万卷书，行万里路，理论与实践缺一不可。',
      pinyin: 'Dú wàn juàn shū, xíng wàn lǐ lù, lǐlùn yǔ shíjiàn quēyībùkě.',
      english: 'Read ten thousand volumes and travel ten thousand miles—theory and practice both matter.',
      highlight: '读万卷书',
      usageNote: 'Classical proverb featuring 书',
    },
  ],
  水: [
    {
      type: 'Statement',
      chinese: '运动后适量补充水分对恢复体力很重要。',
      pinyin: 'Yùndòng hòu shìliàng bǔchōng shuǐfèn duì huīfù tǐlì hěn zhòngyào.',
      english: 'Replenishing fluids after exercise is vital for recovering stamina.',
      highlight: '水分',
      usageNote: 'Health compound 水分 (fluids / moisture)',
    },
    {
      type: 'Negative',
      chinese: '湖水太深，不会游泳的人千万不要下水。',
      pinyin: 'Húshuǐ tài shēn, bú huì yóuyǒng de rén qiānwàn búyào xiàshuǐ.',
      english: 'The lake is too deep; non-swimmers must never enter the water.',
      highlight: '不要下水',
      usageNote: 'Negative warning 千万不要 + 下水',
    },
    {
      type: 'Question',
      chinese: '你平时更喜欢喝温开水，还是加柠檬的冰水？',
      pinyin: 'Nǐ píngshí gèng xǐhuan hē wēnkāishuǐ, háishi jiā níngméng de bīngshuǐ?',
      english: 'Do you usually prefer warm boiled water or iced lemon water?',
      highlight: '温开水',
      usageNote: 'Choice question contrasting 温开水 and 冰水',
    },
    {
      type: 'Completed / Past',
      chinese: '经过两年系统训练，他的汉语水平提高了一大截。',
      pinyin: 'Jīngguò liǎng nián xìtǒng xùnliàn, tā de Hànyǔ shuǐpíng tígāo le yí dà jié.',
      english: 'After two years of systematic training, his Mandarin level jumped dramatically.',
      highlight: '水平',
      usageNote: 'Figurative compound 水平 (proficiency level) + 提高',
    },
    {
      type: 'Idiomatic',
      chinese: '只要每天踏实积累，进步就是水到渠成的事。',
      pinyin: 'Zhǐyào měitiān tāshi jīlěi, jìnbù jiùshì shuǐdàoqúchéng de shì.',
      english: 'With steady daily accumulation, progress arrives naturally like water forming a channel.',
      highlight: '水到渠成',
      usageNote: 'Idiom 水到渠成 (success comes naturally when ripe)',
    },
  ],
  山: [
    {
      type: 'Statement',
      chinese: '清晨的雾气缭绕在山谷之间，宛如水墨画。',
      pinyin: 'Qīngchén de wùqì liáorào zài shāngǔ zhījiān, wǎnrú shuǐmòhuà.',
      english: 'Morning mist swirls through the valley like an ink-wash painting.',
      highlight: '山谷',
      usageNote: 'Poetic description with 山谷 (valley)',
    },
    {
      type: 'Negative',
      chinese: '天快黑了，山路不好走，我们别再往山顶爬了。',
      pinyin: 'Tiān kuài hēi le, shānlù bù hǎo zǒu, wǒmen bié zài wǎng shāndǐng pá le.',
      english: 'It is getting dark and the mountain path is rough—let us not climb higher.',
      highlight: '别再往山顶爬了',
      usageNote: 'Prohibitive 别再...了 with 山路 and 山顶',
    },
    {
      type: 'Question',
      chinese: '从山脚坐缆车到山顶大概需要多少分钟？',
      pinyin: 'Cóng shānjiǎo zuò lǎnchē dào shāndǐng dàgài xūyào duōshao fēnzhōng?',
      english: 'How many minutes does the cable car take from the foot to the summit?',
      highlight: '山脚...山顶',
      usageNote: 'Spatial pair 从山脚到山顶 in a duration question',
    },
    {
      type: 'Completed / Past',
      chinese: '去年秋天，我们全家一起去黄山看了日出。',
      pinyin: 'Qùnián qiūtiān, wǒmen quánjiā yìqǐ qù Huángshān kàn le rìchū.',
      english: 'Last autumn our whole family went to Mount Huangshan to watch the sunrise.',
      highlight: '黄山',
      usageNote: 'Proper geographical name 黄山 with completed 看 + 了',
    },
    {
      type: 'Idiomatic',
      chinese: '节假日的知名景点总是人山人海，最好错峰出行。',
      pinyin: 'Jiéjiàrì de zhīmíng jǐngdiǎn zǒngshì rénshānrénhǎi, zuìhǎo cuòfēng chūxíng.',
      english: 'Famous sights during holidays are always packed; travel off-peak if you can.',
      highlight: '人山人海',
      usageNote: 'Idiom 人山人海 (huge crowds of people)',
    },
  ],
  心: [
    {
      type: 'Statement',
      chinese: '她做科研既细心又有耐心，从不放过任何细节。',
      pinyin: 'Tā zuò kēyán jì xìxīn yòu yǒu nàixīn, cóng bù fàngguò rènhé xìjié.',
      english: 'She is both meticulous and patient in research, never missing a detail.',
      highlight: '细心...耐心',
      usageNote: 'Character-trait compounds 细心 & 耐心',
    },
    {
      type: 'Negative',
      chinese: '雨天路滑，骑车千万小心，不要分心看手机。',
      pinyin: 'Yǔtiān lù huá, qíchē qiānwàn xiǎoxīn, búyào fēnxīn kàn shǒujī.',
      english: 'Roads are slick in the rain—be careful cycling and do not get distracted.',
      highlight: '小心...不要分心',
      usageNote: 'Contrasting 小心 (careful) with 不要分心',
    },
    {
      type: 'Question',
      chinese: '快要上台演讲了，你现在心里紧张吗？',
      pinyin: 'Kuàiyào shàngtái yǎnjiǎng le, nǐ xiànzài xīnlǐ jǐnzhāng ma?',
      english: 'You are about to go onstage—are you feeling nervous inside?',
      highlight: '心里',
      usageNote: 'Inner-state noun 心里 (in one’s mind / heart)',
    },
    {
      type: 'Completed / Past',
      chinese: '听到父母平安抵达的消息，我悬着的心终于放下了。',
      pinyin: 'Tīngdào fùmǔ píngān dǐdá de xiāoxi, wǒ xuánzhe de xīn zhōngyú fàngxià le.',
      english: 'Hearing my parents arrived safely, my anxious heart was finally at ease.',
      highlight: '心终于放下了',
      usageNote: 'Expressive metaphor 悬着的心放下了',
    },
    {
      type: 'Idiomatic',
      chinese: '只要团队齐心协力，再大的难关也能闯过去。',
      pinyin: 'Zhǐyào tuánduì qíxīnxiélì, zài dà de nánguān yě néng chuǎng guòqù.',
      english: 'As long as the team works with one heart, any obstacle can be overcome.',
      highlight: '齐心协力',
      usageNote: 'Idiom 齐心协力 (pull together as one)',
    },
  ],
  好: [
    {
      type: 'Statement',
      chinese: '保持规律作息是一个受益终身的好习惯。',
      pinyin: 'Bǎochí guīlǜ zuòxī shì yí gè shòuyì zhōngshēn de hǎo xíguàn.',
      english: 'Keeping a regular schedule is a good habit that benefits you for life.',
      highlight: '好习惯',
      usageNote: 'Attributive adjective 好 + noun',
    },
    {
      type: 'Negative',
      chinese: '这件外套样子好看，可是面料不太好洗。',
      pinyin: 'Zhè jiàn wàitào yàngzi hǎokàn, kěshì miànliào bú tài hǎo xǐ.',
      english: 'This coat looks nice, but the fabric is not very easy to wash.',
      highlight: '不太好洗',
      usageNote: '好 + Verb ("easy to...") negated with 不太',
    },
    {
      type: 'Question',
      chinese: '晚上七点在地铁口见面，你看这样安排好不好？',
      pinyin: 'Wǎnshang qī diǎn zài dìtiěkǒu jiànmiàn, nǐ kàn zhèyàng ānpái hǎo bu hǎo?',
      english: 'Meeting at the subway exit at 7 PM—does that plan sound good?',
      highlight: '好不好',
      usageNote: 'A-not-A question 好不好 asking for confirmation',
    },
    {
      type: 'Completed / Past',
      chinese: '行前要带的证件和车票我都已经准备好了。',
      pinyin: 'Xíngqián yào dài de zhèngjiàn hé chēpiào wǒ dōu yǐjīng zhǔnbèi hǎo le.',
      english: 'I have already got all the IDs and tickets ready for the trip.',
      highlight: '准备好了',
      usageNote: 'Resultative complement V + 好 indicating completion',
    },
    {
      type: 'Comparison',
      chinese: '今天的精神状态比昨天好多了，看来休息够了。',
      pinyin: 'Jīntiān de jīngshen zhuàngtài bǐ zuótiān hǎo duō le, kànlái xiūxi gòu le.',
      english: 'My energy today is much better than yesterday; I clearly rested enough.',
      highlight: '好多了',
      usageNote: 'Comparative predicate 比...好多了',
    },
  ],
  吃: [
    {
      type: 'Statement',
      chinese: '北方人过冬至时习惯一家人一起吃饺子。',
      pinyin: 'Běifāngrén guò Dōngzhì shí xíguàn yì jiā rén yìqǐ chī jiǎozi.',
      english: 'Northerners traditionally eat dumplings together as a family on Winter Solstice.',
      highlight: '吃饺子',
      usageNote: 'Cultural habitual statement with 吃',
    },
    {
      type: 'Negative',
      chinese: '今天胃有点不舒服，我不想吃太油腻的菜。',
      pinyin: 'Jīntiān wèi yǒudiǎn bù shūfu, wǒ bù xiǎng chī tài yóunì de cài.',
      english: 'My stomach feels off today, so I do not want overly greasy dishes.',
      highlight: '不想吃',
      usageNote: 'Negative preference 不想 + 吃',
    },
    {
      type: 'Question',
      chinese: '你吃过正宗的四川麻婆豆腐吗？能吃辣吗？',
      pinyin: 'Nǐ chī guo zhèngzōng de Sìchuān Mápó dòufu ma? Néng chī là ma?',
      english: 'Have you tried authentic Sichuan Mapo tofu? Can you handle spicy food?',
      highlight: '吃过...吃辣',
      usageNote: 'Experiential question 吃过...吗 + 能吃辣吗',
    },
    {
      type: 'Completed / Past',
      chinese: '大家太饿了，不到二十分钟就把桌上菜吃光了。',
      pinyin: 'Dàjiā tài è le, bú dào èrshí fēnzhōng jiù bǎ zhuō shàng cài chīguāng le.',
      english: 'Everyone was starving and finished every dish in under twenty minutes.',
      highlight: '吃光了',
      usageNote: '把-structure + vivid resultative 吃光了',
    },
    {
      type: 'Idiomatic',
      chinese: '那个意外的消息让在场所有人都大吃一惊。',
      pinyin: 'Nàge yìwài de xiāoxi ràng zàichǎng suǒyǒu rén dōu dàchīyījīng.',
      english: 'That unexpected news took everyone present completely by surprise.',
      highlight: '大吃一惊',
      usageNote: 'Figurative idiom 大吃一惊 (be astonished)',
    },
  ],
  听: [
    {
      type: 'Statement',
      chinese: '通勤路上，我喜欢戴上耳机听播客和有声书。',
      pinyin: 'Tōngqín lùshang, wǒ xǐhuan dàishàng ěrjī tīng bōkè hé yǒushēngshū.',
      english: 'On my commute, I enjoy listening to podcasts and audiobooks.',
      highlight: '听',
      usageNote: 'Direct transitive verb 听 + audio content',
    },
    {
      type: 'Negative',
      chinese: '这段对话语速太快，第一遍我完全没听懂。',
      pinyin: 'Zhè duàn duìhuà yǔsù tài kuài, dì yī biàn wǒ wánquán méi tīngdǒng.',
      english: 'This dialogue was too fast; on the first listen I understood nothing.',
      highlight: '没听懂',
      usageNote: 'Negative resultative complement 没 + 听懂',
    },
    {
      type: 'Question',
      chinese: '你听说下个月城里要举办敦煌艺术展了吗？',
      pinyin: 'Nǐ tīngshuō xià gè yuè chéng lǐ yào jǔbàn Dūnhuáng yìshùzhǎn le ma?',
      english: 'Have you heard a Dunhuang art exhibition is opening next month?',
      highlight: '听说',
      usageNote: 'Conversational opener 听说 (hear say) + 了吗',
    },
    {
      type: 'Completed / Past',
      chinese: '听了医生的建议后，他开始每天散步半小时。',
      pinyin: 'Tīng le yīshēng de jiànyì hòu, tā kāishǐ měitiān sànbù bàn xiǎoshí.',
      english: 'After heeding the doctor’s advice, he began walking thirty minutes daily.',
      highlight: '听了',
      usageNote: '听 meaning "heed advice" + completed 了',
    },
    {
      type: 'Polite / Request',
      chinese: '先别急着下结论，请耐心地听我把事情讲完。',
      pinyin: 'Xiān bié jízhe xià jiélùn, qǐng nàixīn de tīng wǒ bǎ shìqing jiǎngwán.',
      english: 'Do not rush to conclusions; please listen patiently while I finish explaining.',
      highlight: '听我...讲完',
      usageNote: 'Polite request 请 + 听 + person + finish speaking',
    },
  ],
  说: [
    {
      type: 'Statement',
      chinese: '她不仅普通话标准，还会说流利的粤语。',
      pinyin: 'Tā bùjǐn Pǔtōnghuà biāozhǔn, hái huì shuō liúlì de Yuèyǔ.',
      english: 'Not only is her Mandarin standard, she also speaks fluent Cantonese.',
      highlight: '说',
      usageNote: 'Skill modal 会 + 说 + language',
    },
    {
      type: 'Negative',
      chinese: '这件事关系重大，正式公布前我谁也没说。',
      pinyin: 'Zhè jiàn shì guānxi zhòngdà, zhèngshì gōngbù qián wǒ shéi yě méi shuō.',
      english: 'This matter is crucial; before the announcement I told nobody.',
      highlight: '谁也没说',
      usageNote: 'Total negation 谁也没 + 说',
    },
    {
      type: 'Question',
      chinese: '请问这个专业术语用中文应该怎么说？',
      pinyin: 'Qǐngwèn zhège zhuānyè shùyǔ yòng Zhōngwén yīnggāi zěnme shuō?',
      english: 'Excuse me, how should this technical term be said in Chinese?',
      highlight: '怎么说',
      usageNote: 'Essential learner question 用中文怎么说',
    },
    {
      type: 'Completed / Past',
      chinese: '说明书我已经仔细看过一遍，安装步骤很明确。',
      pinyin: 'Shuōmíngshū wǒ yǐjīng zǐxì kànguo yí biàn, ānzhuāng bùzhòu hěn míngquè.',
      english: 'I have read through the manual carefully; the installation steps are clear.',
      highlight: '说明书',
      usageNote: 'Compound noun 说明书 (instruction manual)',
    },
    {
      type: 'Conditional',
      chinese: '如果方案里有不合理的地方，请你直说，不用顾虑。',
      pinyin: 'Rúguǒ fāngàn lǐ yǒu bù hélǐ de dìfang, qǐng nǐ zhíshuō, búyòng gùlǜ.',
      english: 'If anything in the plan seems unreasonable, please speak frankly.',
      highlight: '直说',
      usageNote: 'Conditional request with 直说 (speak directly)',
    },
  ],
  龙: [
    {
      type: 'Statement',
      chinese: '在中国传统文化中，龙象征着祥瑞、力量与生机。',
      pinyin: 'Zài Zhōngguó chuántǒng wénhuà zhōng, lóng xiàngzhēng zhe xiángruì, lìliàng yǔ shēngjī.',
      english: 'In Chinese culture, the dragon symbolizes auspiciousness, strength, and vitality.',
      highlight: '龙',
      usageNote: 'Cultural symbolism statement with 象征着',
    },
    {
      type: 'Negative',
      chinese: '这幅长卷气势磅礴，但还没点上龙的眼睛。',
      pinyin: 'Zhè fú chángjuàn qìshì pángbó, dàn hái méi diǎn shàng lóng de yǎnjing.',
      english: 'This scroll is full of vigor, yet the dragon’s eyes are not dotted in yet.',
      highlight: '龙的眼睛',
      usageNote: 'Allusion to 画龙点睛 with unfinished 还没',
    },
    {
      type: 'Question',
      chinese: '端午节那天，河边会有传统的赛龙舟表演吗？',
      pinyin: 'Duānwǔjié nà tiān, hébiān huì yǒu chuántǒng de sài lóngzhōu biǎoyǎn ma?',
      english: 'Will there be a traditional dragon boat race on Dragon Boat Festival?',
      highlight: '赛龙舟',
      usageNote: 'Festival compound 赛龙舟 (dragon boat racing)',
    },
    {
      type: 'Completed / Past',
      chinese: '元宵节的夜晚，大街上舞起了灯光璀璨的长龙。',
      pinyin: 'Yuánxiāojié de yèwǎn, dàjiē shàng wǔ qǐ le dēngguāng cuǐcàn de chánglóng.',
      english: 'On Lantern Festival night, a brilliantly lit dragon danced along the street.',
      highlight: '长龙',
      usageNote: 'Festive imagery 舞起了 + 长龙',
    },
    {
      type: 'Idiomatic',
      chinese: '演讲结尾那句点题总结，真是画龙点睛之笔。',
      pinyin: 'Yǎnjiǎng jiéwěi nà jù diǎntí zǒngjié, zhēn shì huàlóngdiǎnjīng zhī bǐ.',
      english: 'That closing summary sentence was truly the finishing touch that brought it to life.',
      highlight: '画龙点睛',
      usageNote: 'Classic idiom 画龙点睛 (add the decisive touch)',
    },
  ],
  茶: [
    {
      type: 'Statement',
      chinese: '中国茶文化讲究水温、茶具与品茶的心境。',
      pinyin: 'Zhōngguó chá wénhuà jiǎngjiu shuǐwēn, chájù yǔ pǐnchá de xīnjìng.',
      english: 'Chinese tea culture prizes water temperature, teaware, and calm mindfulness.',
      highlight: '茶文化',
      usageNote: 'Cultural compounds 茶文化 / 茶具 / 品茶',
    },
    {
      type: 'Negative',
      chinese: '刚沏好的热茶太烫，先别急着喝，放凉一点再品。',
      pinyin: 'Gāng qī hǎo de rèchá tài tàng, xiān bié jízhe hē, fàngliáng yìdiǎn zài pǐn.',
      english: 'The freshly steeped tea is too hot—do not rush to drink it yet.',
      highlight: '热茶',
      usageNote: 'Negative advice 别急着 with 热茶',
    },
    {
      type: 'Question',
      chinese: '绿茶、红茶和乌龙茶之间，你最常泡哪一种？',
      pinyin: 'Lǜchá, hóngchá hé wūlóngchá zhījiān, nǐ zuì cháng pào nǎ yì zhǒng?',
      english: 'Among green, black, and oolong tea, which kind do you brew most often?',
      highlight: '绿茶、红茶和乌龙茶',
      usageNote: 'Note: 红茶 is black tea in Chinese',
    },
    {
      type: 'Completed / Past',
      chinese: '周末下午我们在老茶馆里泡了一壶清香的铁观音。',
      pinyin: 'Zhōumò xiàwǔ wǒmen zài lǎo cháguǎn lǐ pào le yì hú qīngxiāng de Tiěguānyīn.',
      english: 'On Sunday afternoon we brewed a fragrant pot of Tieguanyin at an old teahouse.',
      highlight: '老茶馆',
      usageNote: 'Completed scene in 老茶馆 (teahouse)',
    },
    {
      type: 'Idiomatic',
      chinese: '一壶清茶、几盘点心，大家在茶余饭后聊起了往事。',
      pinyin: 'Yì hú qīngchá, jǐ pán diǎnxin, dàjiā zài cháyúfànhòu liáo qǐ le wǎngshì.',
      english: 'Over light tea and pastries, everyone reminisced at leisure after dinner.',
      highlight: '茶余饭后',
      usageNote: 'Idiom 茶余饭后 (at leisure after meals / over tea)',
    },
  ],
  道: [
    {
      type: 'Statement',
      chinese: '他讲的道理非常透彻，听完让人豁然开朗。',
      pinyin: 'Tā jiǎng de dàoli fēicháng tòuchè, tīngwán ràng rén huòránkāilǎng.',
      english: 'His reasoning was crystal clear and illuminating.',
      highlight: '道理',
      usageNote: 'Abstract noun 道理 (principle / reason)',
    },
    {
      type: 'Negative',
      chinese: '我对这个领域的背景不太知道，还需要多查资料。',
      pinyin: 'Wǒ duì zhège lǐngyù de bèijǐng bú tài zhīdào, hái xūyào duō chá zīliào.',
      english: 'I do not know much about this field’s background yet and need to read more.',
      highlight: '不太知道',
      usageNote: 'Everyday verb 知道 (know) negated with 不太',
    },
    {
      type: 'Question',
      chinese: '这道数学题你算出来了吗？能不能讲讲思路？',
      pinyin: 'Zhè dào shùxuétí nǐ suàn chūlái le ma? Néng bu néng jiǎngjiang sīlù?',
      english: 'Did you solve this math problem? Could you walk me through your method?',
      highlight: '这道',
      usageNote: 'Measure word 道 for questions, dishes, and beams of light',
    },
    {
      type: 'Completed / Past',
      chinese: '厨师刚端上来三道热气腾腾的特色江南菜。',
      pinyin: 'Chúshī gāng duān shànglái sān dào rèqìténgténg de tèsè Jiāngnán cài.',
      english: 'The chef just brought out three piping-hot Jiangnan signature dishes.',
      highlight: '三道',
      usageNote: 'Measure word 道 for dishes (三道菜)',
    },
    {
      type: 'Idiomatic',
      chinese: '做学问没有捷径可走，唯有脚踏实地，任重道远。',
      pinyin: 'Zuò xuéwèn méiyǒu jiéjìng kě zǒu, wéiyǒu jiǎotàshídì, rènzhòngdàoyuǎn.',
      english: 'Scholarship has no shortcuts—only steady effort on a long road of heavy responsibility.',
      highlight: '任重道远',
      usageNote: 'Classical idiom 任重道远',
    },
  ],
  和: [
    {
      type: 'Statement',
      chinese: '春天到了，温和的微风吹拂着河岸上的垂柳。',
      pinyin: 'Chūntiān dào le, wēnhé de wēifēng chuīfú zhe héàn shàng de chuíliǔ.',
      english: 'Spring has arrived, and a gentle breeze brushes the riverside willows.',
      highlight: '温和',
      usageNote: 'Adjective 温和 (mild / gentle)',
    },
    {
      type: 'Negative',
      chinese: '他性格随和，从不因为一点小事就和别人争吵。',
      pinyin: 'Tā xìnggé suíhé, cóng bù yīnwèi yìdiǎn xiǎoshì jiù hé biérén zhēngchǎo.',
      english: 'He is easygoing and never argues with others over trivial matters.',
      highlight: '随和...和别人',
      usageNote: 'Adjective 随和 (easygoing) + preposition 和 (with)',
    },
    {
      type: 'Question',
      chinese: '周末你想和我一起去美术馆看新展吗？',
      pinyin: 'Zhōumò nǐ xiǎng hé wǒ yìqǐ qù měishùguǎn kàn xīnzhǎn ma?',
      english: 'Would you like to visit the art museum with me this weekend?',
      highlight: '和我一起',
      usageNote: 'Preposition 和 + person + 一起 in an invitation',
    },
    {
      type: 'Completed / Past',
      chinese: '两位老朋友误会解开之后，很快就和好了。',
      pinyin: 'Liǎng wèi lǎo péngyou wùhuì jiěkāi zhīhòu, hěn kuài jiù héhǎo le.',
      english: 'Once the misunderstanding cleared up, the two old friends quickly reconciled.',
      highlight: '和好了',
      usageNote: 'Completed verb 和好 (reconcile)',
    },
    {
      type: 'Idiomatic',
      chinese: '家庭和睦、邻里相助，社区生活才会充满温度。',
      pinyin: 'Jiātíng hémù, línlǐ xiāngzhù, shèqū shēnghuó cái huì chōngmǎn wēndù.',
      english: 'When families live in harmony and neighbors help each other, community feels warm.',
      highlight: '和睦',
      usageNote: 'Cultural ideal 和睦 (harmonious)',
    },
  ],
  明: [
    {
      type: 'Statement',
      chinese: '今天天气明朗，站在阳台上可以远眺整座城市。',
      pinyin: 'Jīntiān tiānqì mínglǎng, zhàn zài yángtái shàng kěyǐ yuǎntiào zhěng zuò chéngshì.',
      english: 'The weather is bright and clear today; you can see across the whole city.',
      highlight: '明朗',
      usageNote: 'Descriptive adjective 明朗 (bright & clear)',
    },
    {
      type: 'Negative',
      chinese: '这段语法解释我还是不太明白，能再举个例子吗？',
      pinyin: 'Zhè duàn yǔfǎ jiěshì wǒ háishi bú tài míngbai, néng zài jǔ gè lìzi ma?',
      english: 'I still do not quite follow this grammar point—could you give another example?',
      highlight: '不太明白',
      usageNote: 'Negated comprehension verb 不太明白',
    },
    {
      type: 'Question',
      chinese: '你明天上午有空吗？我们可以一起核对一下演示文稿。',
      pinyin: 'Nǐ míngtiān shàngwǔ yǒukòng ma? Wǒmen kěyǐ yìqǐ héduì yíxià yǎnshì wéngǎo.',
      english: 'Are you free tomorrow morning to review the presentation together?',
      highlight: '明天',
      usageNote: 'Everyday time noun 明天 (tomorrow)',
    },
    {
      type: 'Completed / Past',
      chinese: '事实已经充分证明，这个环保方案是行之有效的。',
      pinyin: 'Shìshí yǐjīng chōngfèn zhèngmíng, zhège huánbǎo fāngàn shì xíngzhīyǒuxiào de.',
      english: 'Facts have amply proved that this environmental plan works.',
      highlight: '证明',
      usageNote: 'Formal verb 证明 (prove / demonstrate)',
    },
    {
      type: 'Comparison',
      chinese: '她不仅头脑聪明，做事也比同龄人更沉稳。',
      pinyin: 'Tā bùjǐn tóunǎo cōngming, zuòshì yě bǐ tónglíngrén gèng chénwěn.',
      english: 'Not only is she clever, she is also steadier than her peers.',
      highlight: '聪明',
      usageNote: 'Compound adjective 聪明 (intelligent)',
    },
  ],
  时: [
    {
      type: 'Statement',
      chinese: '合理规划时间能让我们在工作与生活间找到平衡。',
      pinyin: 'Hélǐ guīhuà shíjiān néng ràng wǒmen zài gōngzuò yǔ shēnghuó jiān zhǎodào pínghéng.',
      english: 'Planning time wisely helps us balance work and life.',
      highlight: '时间',
      usageNote: 'Core noun 时间 (time) as object of 规划',
    },
    {
      type: 'Negative',
      chinese: '这周日程排得太满了，我实在没时间参加聚会。',
      pinyin: 'Zhè zhōu rìchéng pái de tài mǎn le, wǒ shízài méi shíjiān cānjiā jùhuì.',
      english: 'My schedule is packed this week; I truly have no time for the gathering.',
      highlight: '没时间',
      usageNote: 'Negation 没时间 + Verb',
    },
    {
      type: 'Question',
      chinese: '你平时早上几点起床？什么时候精力最好？',
      pinyin: 'Nǐ píngshí zǎoshang jǐ diǎn qǐchuáng? Shénme shíhou jīnglì zuì hǎo?',
      english: 'What time do you usually get up? When is your energy highest?',
      highlight: '平时...什么时候',
      usageNote: 'Pairing 平时 (usually) and 什么时候 (when)',
    },
    {
      type: 'Completed / Past',
      chinese: '飞机非常准时，比预计时间还提前了十分钟降落。',
      pinyin: 'Fēijī fēicháng zhǔnshí, bǐ yùjì shíjiān hái tíqián le shí fēnzhōng jiàngluò.',
      english: 'The flight was punctual—landing ten minutes ahead of schedule.',
      highlight: '准时',
      usageNote: 'Compound adjective 准时 (on time / punctual)',
    },
    {
      type: 'Conditional',
      chinese: '如果遇到紧急情况，请随时给我打电话。',
      pinyin: 'Rúguǒ yùdào jǐnjí qíngkuàng, qǐng suíshí gěi wǒ dǎ diànhuà.',
      english: 'If an urgent situation comes up, please call me anytime.',
      highlight: '随时',
      usageNote: 'Adverb 随时 (at any time) in conditional request',
    },
  ],
  人: [
    {
      type: 'Statement',
      chinese: '每一位认真对待生活的人都值得被尊重。',
      pinyin: 'Měi yí wèi rènzhēn duìdài shēnghuó de rén dōu zhídé bèi zūnzhòng.',
      english: 'Everyone who treats life earnestly deserves respect.',
      highlight: '人',
      usageNote: 'Universal quantification 每...都 + 人',
    },
    {
      type: 'Negative',
      chinese: '周末清晨的博物馆里几乎没有人，逛起来很舒服。',
      pinyin: 'Zhōumò qīngchén de bówùguǎn lǐ jīhū méiyǒu rén, guàng qǐlái hěn shūfu.',
      english: 'There is almost nobody in the museum early on weekend mornings.',
      highlight: '没有人',
      usageNote: 'Existential negation 几乎没有人',
    },
    {
      type: 'Question',
      chinese: '刚才敲门的那个人你认识吗？',
      pinyin: 'Gāngcái qiāomén de nàge rén nǐ rènshi ma?',
      english: 'Do you know the person who just knocked on the door?',
      highlight: '那个人',
      usageNote: 'Topic-comment yes/no question',
    },
    {
      type: 'Completed / Past',
      chinese: '他的人生在决定转行做建筑师那年发生了转折。',
      pinyin: 'Tā de rénshēng zài juédìng zhuǎnháng zuò jiànzhùshī nà nián fāshēng le zhuǎnzhé.',
      english: 'His life took a turning point the year he switched to architecture.',
      highlight: '人生',
      usageNote: 'Abstract compound 人生 (human life)',
    },
    {
      type: 'Idiomatic',
      chinese: '三人行，必有我师焉——向身边人学习总能有所收获。',
      pinyin: 'Sān rén xíng, bì yǒu wǒ shī yān — xiàng shēnbiān rén xuéxí zǒng néng yǒusuǒ shōuhuò.',
      english: 'Among any three people walking together, one can be my teacher.',
      highlight: '三人行',
      usageNote: 'Analects quotation featuring 人',
    },
  ],
};

function cleanGloss(meaning: string): string {
  const first = meaning
    .split(/[;,]/)
    .map((s) => s.trim())
    .find((s) => s.length > 0 && !s.startsWith('CL:') && !s.startsWith('variant of'));
  return first || meaning.trim() || 'this concept';
}

function detectWordRole(gloss: string): 'verb' | 'adj' | 'noun' {
  const lower = gloss.toLowerCase();
  if (
    lower.startsWith('to ') ||
    /\b(do|make|go|run|take|give|hold|move|speak|write|eat|see|build|change|feel|think|study|help|use|find|open|close|drink|read|listen|wash|walk|fly|sleep|buy|sell)\b/.test(
      lower
    )
  ) {
    return 'verb';
  }
  if (
    /^(very |bright|clear|good|bad|big|small|long|short|warm|cold|quiet|happy|sad|fast|slow|new|old|high|low|deep|wide|soft|hard|clean|pure|beautiful|simple|complex|strong|weak|important|easy|difficult|rich|poor|calm|gentle|tall|red|blue|green|white|black|sunny|cloudy|elegant|smooth)\b/.test(
      lower
    ) ||
    /\b(ful|ous|ive|able|ible|ish|ic|al|less)\b/.test(lower)
  ) {
    return 'adj';
  }
  return 'noun';
}

function formatPinyinSentence(chinese: string): string {
  const raw = pinyin(chinese, { toneType: 'symbol', nonZh: 'consecutive' });
  const cleaned = raw
    .replace(/\s+([，。？！、；：“”‘’—])/g, '$1')
    .replace(/([“‘])\s+/g, '$1')
    .trim();
  if (!cleaned) return '';
  return cleaned[0].toUpperCase() + cleaned.slice(1);
}

function toTraditionalSentence(raw: RawSentence, targetChar: string): RawSentence {
  const tradChinese = convertChineseScript(raw.chinese, 'traditional');
  const tradHighlight = convertChineseScript(raw.highlight, 'traditional');
  return {
    ...raw,
    chinese: tradChinese,
    highlight: tradChinese.includes(tradHighlight) ? tradHighlight : targetChar,
    pinyin: formatPinyinSentence(tradChinese),
  };
}

/**
 * Returns 5 distinct, natural Mandarin example sentences (Statement, Negative,
 * Question, Completed/Past, plus Comparison/Conditional/Polite/Idiomatic) for ANY
 * of the 9,574 characters in Zixing's dictionary, including Traditional variants.
 */
export function getExampleSentencesForChar(
  entry: HanziEntry,
  compoundExamples: HanziExample[] = [],
  _fullDict?: FullHanziDict | null
): DictionaryExampleSentence[] {
  // 1. Direct curated set
  const direct = CURATED_CHAR_SENTENCES[entry.char];
  if (direct) {
    return direct.map((item, idx) => ({
      ...item,
      id: `${entry.char}-curated-${idx}`,
    }));
  }

  // 2. Traditional variant mapped to Simplified curated bank
  const simpEquiv = convertChineseScript(entry.char, 'simplified');
  if (simpEquiv !== entry.char && CURATED_CHAR_SENTENCES[simpEquiv]) {
    return CURATED_CHAR_SENTENCES[simpEquiv].map((item, idx) => ({
      ...toTraditionalSentence(item, entry.char),
      id: `${entry.char}-trad-${idx}`,
    }));
  }

  // 3. Linguistically grounded synthesis using top HSK compounds + POS role + pinyin-pro
  const usableCompounds = compoundExamples.filter(
    (ex) => ex.word && ex.word.includes(entry.char) && ex.word.length >= 2 && ex.word.length <= 4
  );
  const w1 = usableCompounds[0];
  const w2 = usableCompounds[1] || w1;
  const w3 = usableCompounds[2] || w1;

  const primaryWord = w1 ? w1.word : entry.char;
  const primaryGloss = cleanGloss(w1 ? w1.meaning : entry.meaning);
  const secondaryWord = w2 ? w2.word : primaryWord;
  const secondaryGloss = cleanGloss(w2 ? w2.meaning : primaryGloss);
  const thirdWord = w3 ? w3.word : primaryWord;
  const thirdGloss = cleanGloss(w3 ? w3.meaning : primaryGloss);

  const role = detectWordRole(primaryGloss);
  const charGloss = cleanGloss(entry.meaning);

  const build = (
    type: SentenceUsageType,
    chinese: string,
    english: string,
    highlight: string,
    usageNote: string,
    idx: number
  ): DictionaryExampleSentence => ({
    id: `${entry.char}-synth-${idx}`,
    type,
    chinese,
    pinyin: formatPinyinSentence(chinese),
    english,
    highlight,
    usageNote,
  });

  if (role === 'verb') {
    const verbPhrase = primaryGloss.replace(/^to\s+/i, '');
    return [
      build(
        'Statement',
        `在日常工作和学习中，我们需要认真${primaryWord}。`,
        `In daily work and study, we need to ${verbPhrase} carefully.`,
        primaryWord,
        `Affirmative modal statement 需要 + ${primaryWord}`,
        0
      ),
      build(
        'Negative',
        `在了解全部情况之前，大家先不要急着${primaryWord}。`,
        `Before understanding the whole situation, everyone should not rush to ${verbPhrase}.`,
        `不要急着${primaryWord}`,
        `Negative advice 不要急着 + verb`,
        1
      ),
      build(
        'Question',
        `关于这件事，你觉得现在应该怎么${primaryWord}才最合适？`,
        `Regarding this matter, how do you think we should ${verbPhrase} so it works best?`,
        `怎么${primaryWord}`,
        `Method question 应该怎么 + ${primaryWord}`,
        2
      ),
      build(
        'Completed / Past',
        `经过反复思考，他昨天终于顺利${secondaryWord}了。`,
        `After thinking it over repeatedly, he finally managed to "${secondaryGloss}" smoothly yesterday.`,
        `${secondaryWord}了`,
        `Completed action 终于 + ${secondaryWord} + 了`,
        3
      ),
      build(
        'Conditional',
        `只要方法得当，学会正确使用“${thirdWord}”并不困难。`,
        `As long as your method is sound, learning to use "${thirdWord}" (${thirdGloss}) accurately is not hard.`,
        thirdWord,
        `Conditional 只要... featuring ${thirdWord}`,
        4
      ),
    ];
  }

  if (role === 'adj') {
    return [
      build(
        'Statement',
        `这段描述用“${primaryWord}”来形容，显得非常贴切自然。`,
        `Using "${primaryWord}" (${primaryGloss}) to describe this feels vivid and natural.`,
        primaryWord,
        `Descriptive statement highlighting ${primaryWord}`,
        0
      ),
      build(
        'Negative',
        `从目前的结果来看，整体情况其实并没有那么${primaryWord}。`,
        `Judging from the current results, the overall situation is actually not that ${primaryGloss}.`,
        `没有那么${primaryWord}`,
        `Degree negation 并没有那么 + adjective`,
        1
      ),
      build(
        'Question',
        `在今天的语境里，你觉得这样表达够${primaryWord}吗？`,
        `In today’s context, do you think expressing it this way is ${primaryGloss} enough?`,
        `够${primaryWord}吗`,
        `Yes/no evaluation question 够 + ${primaryWord} + 吗`,
        2
      ),
      build(
        'Completed / Past',
        `经过一番细心调整之后，现在看起来比刚才${secondaryWord}多了。`,
        `After careful adjustments, it now looks much more "${secondaryGloss}" than before.`,
        `${secondaryWord}多了`,
        `Comparative change 比刚才 + ${secondaryWord} + 多了`,
        3
      ),
      build(
        'Conditional',
        `如果你想让文章更有层次，可以恰当地运用“${thirdWord}”一词。`,
        `If you want your writing to have richer nuance, weave in "${thirdWord}" (${thirdGloss}).`,
        thirdWord,
        `Conditional writing advice 如果...可以...`,
        4
      ),
    ];
  }

  const targetLabel = w1 ? `“${primaryWord}”` : `“${entry.char}”字`;
  return [
    build(
      'Statement',
      `这篇文章重点介绍了与${primaryWord}相关的背景与意义。`,
      `This article highlights the background and significance related to ${primaryGloss}.`,
      primaryWord,
      `Informative statement introducing ${primaryWord}`,
      0
    ),
    build(
      'Negative',
      `我以前对${primaryWord}并不熟悉，但查完资料后清晰了很多。`,
      `I was not familiar with ${primaryGloss} before, but after looking it up it became much clearer.`,
      `对${primaryWord}并不熟悉`,
      `Negated stative predicate 对...并不熟悉`,
      1
    ),
    build(
      'Question',
      `请问在日常中文里，${targetLabel}最常搭配哪些词语使用？`,
      `Excuse me, in everyday Chinese, which words does "${primaryWord}" (${primaryGloss}) most naturally pair with?`,
      primaryWord,
      `Practical question asking about natural collocations`,
      2
    ),
    build(
      'Completed / Past',
      `我在昨天的阅读材料里刚好遇到了“${secondaryWord}”，立刻记进了生词本。`,
      `I came across "${secondaryWord}" (${secondaryGloss}) in yesterday’s reading and saved it right away.`,
      secondaryWord,
      `Completed past encounter 遇到了 + ${secondaryWord}`,
      3
    ),
    build(
      'Comparison',
      `把“${entry.char}”（${charGloss}）放进“${thirdWord}”里记，比单独背字容易得多。`,
      `Remembering "${entry.char}" (${charGloss}) inside "${thirdWord}" (${thirdGloss}) is far easier than memorizing it alone.`,
      thirdWord,
      `Comparison 比...容易得多 linking character & compound`,
      4
    ),
  ];
}
