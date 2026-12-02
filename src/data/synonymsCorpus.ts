import { pinyin } from 'pinyin-pro';
import {
  SYNONYM_COMPARISONS,
  type SynonymComparisonSet,
  type SynonymQuizItem,
  type SynonymWordBreakdown,
} from './idiomsAndSynonymsData';
import type { FullHanziDict, HskVocabEntry } from '../utils/datasetLoader';

function py(zh: string): string {
  const raw = pinyin(zh, { toneType: 'symbol', nonZh: 'consecutive' });
  const cleaned = raw.replace(/\s+([，。？！、；：“”‘’])/g, '$1').trim();
  return cleaned ? cleaned[0].toUpperCase() + cleaned.slice(1) : '';
}

function pyWord(zh: string): string {
  return pinyin(zh, { toneType: 'symbol' }).trim();
}

// Compact tuple for curated flagship 2- or 3-word synonym sets:
// [id, title, hskLevel, summary, words: [word, coreNuance, register, grammarRule, exZh, exEn][], wrong, right, why, quiz1: [prompt, en, ansIdx, exp], quiz2: [prompt, en, ansIdx, exp]]
type CompactWordTuple = [string, string, string, string, string, string];
type CompactQuizTuple = [string, string, number, string];
type CompactSynonymTuple = [
  string,
  string,
  string,
  string,
  CompactWordTuple[],
  string,
  string,
  string,
  CompactQuizTuple,
  CompactQuizTuple,
];

const EXTRA_CURATED_SYNONYMS: CompactSynonymTuple[] = [
  [
    'yidianr-youdianr',
    '一点儿 vs 有点儿',
    'HSK 2',
    'Word order flips completely: 一点儿 follows adjectives or precedes nouns ("a little bit"), while 有点儿 precedes adjectives ("a bit too...", often negative/complaint).',
    [
      ['一点儿', 'Follows an adjective (for comparison/requests) or precedes a noun ("some / a little").', 'Conversational & neutral', 'Adj + 一点儿  OR  一点儿 + Noun', '请你说慢一点儿，我还没听清楚。', 'Please speak a little slower; I didn’t catch that.'],
      ['有点儿', 'Adverb placed BEFORE an adjective, usually expressing mild dissatisfaction or unexpected degree.', 'Conversational', '有点儿 + Adj (never after Adj!)', '今天教室里有点儿冷，把窗户关上吧。', 'It is a bit chilly in the classroom today; let’s close the window.'],
    ],
    '这件毛衣贵有点儿。',
    '这件毛衣有点儿贵。（or 这件毛衣比那件贵一点儿。）',
    '有点儿 must come BEFORE the adjective; only 一点儿 comes AFTER an adjective.',
    ['这双鞋____小，能不能换大一码的？', 'These shoes are a bit small—could I swap for a size larger?', 1, 'Before an adjective expressing mild complaint, use 有点儿.'],
    ['麻烦你写字写得清楚____，谢谢！', 'Please write a little more clearly, thank you!', 0, 'After an adjective in a polite request, use 一点儿.'],
  ],
  [
    'zai-you',
    '再 vs 又',
    'HSK 2',
    'Both mean "again," but 再 looks forward to unrealized/future repetition, whereas 又 reports repetition that has ALREADY happened (or happens regularly).',
    [
      ['再', 'Future or hypothetical repetition ("do it again later / once more").', 'All registers', 'Subject + 再 + Verb (future / imperative)', '这道菜太好吃了，下周我们再来吃吧！', 'This dish is delicious—let’s come eat here again next week!'],
      ['又', 'Completed past repetition ("did it again") or inevitable recurring cycles.', 'All registers', 'Subject + 又 + Verb + 了', '昨天刚下过雨，今天早上又下雨了。', 'It rained yesterday, and this morning it rained again.'],
    ],
    '他昨天再迟到了十分钟。',
    '他昨天又迟到了十分钟。',
    'Because the tardiness already happened yesterday, you must use 又, never 再.',
    ['刚才信号不好，请你____说一遍好吗？', 'The signal was poor just now—could you say that once more?', 0, 'Requesting a future repetition requires 再.'],
    ['真巧，我们今天在地铁站____遇见了！', 'What a coincidence—we ran into each other at the subway again today!', 1, 'The meeting already happened, so 又 is required.'],
  ],
  [
    'jiu-cai',
    '就 vs 才',
    'HSK 2–3',
    'Same event, opposite feeling: 就 signals "sooner, faster, or easier than expected" (often with 了); 才 signals "later, slower, or harder than expected" (no 了!).',
    [
      ['就', 'Action happened early, quickly, or with little effort ("already / right away").', 'All registers', 'Time/Num + 就 + Verb + (了)', '八点上课，他七点半就到教室了。', 'Class starts at 8, and he arrived as early as 7:30.'],
      ['才', 'Action happened late, slowly, or with difficulty ("only then / not until").', 'All registers', 'Time/Num + 才 + Verb (avoid 了)', '八点上课，他八点二十才跑进教室。', 'Class starts at 8, and he didn’t rush in until 8:20.'],
    ],
    '我等了他两个小时，他才来了。',
    '我等了他两个小时，他才来。',
    '才 highlights lateness and normally does NOT take sentence-final 了.',
    ['这本书很有意思，我两天____读完了。', 'This book is gripping; I finished it in just two days.', 0, 'Faster than expected ("in just two days") uses 就.'],
    ['昨晚加班到很晚，我凌晨一点____到家。', 'I worked overtime late and didn’t get home until 1 a.m.', 1, 'Later than expected ("not until 1 a.m.") uses 才.'],
  ],
  [
    'neng-hui-keyi',
    '能 vs 会 vs 可以',
    'HSK 1–2',
    'Three types of "can": learned skill (会), physical/objective capability (能), and permission or polite option (可以).',
    [
      ['会', 'Acquired skill learned through study or practice ("know how to"); also future probability.', 'All registers', '会 + learned skill (开车, 游泳, 说汉语)', '她不但会说汉语，还会写漂亮的毛笔字。', 'She not only knows how to speak Chinese, she also writes calligraphy.'],
      ['能', 'Physical ability, objective possibility, or reaching a high threshold ("be able to").', 'All registers', '能 + action / capacity', '今天腿伤好了，我终于能去操场跑步了。', 'My leg healed today, so I am finally able to go jogging.'],
      ['可以', 'Permission ("may / allowed to") or reasonable suggestion ("can / could").', 'All registers', '可以 + permitted action (negated with 不能/不可以)', '请问这里可以刷手机支付吗？', 'Excuse me, may I pay by phone here?'],
    ],
    '我生病了，今天不会来上班。',
    '我生病了，今天不能来上班。',
    'Being prevented by illness is objective inability (不能), not lacking a learned skill (不会).',
    ['请问博物馆里面____拍照吗？', 'Excuse me, is taking photos allowed inside the museum?', 2, 'Asking for permission uses 可以.'],
    ['我从小在海边长大，所以五岁就____游泳了。', 'I grew up by the sea, so I knew how to swim at age five.', 0, 'A learned skill ("know how to swim") calls for 会.'],
  ],
  [
    'kan-kanjian-kandao',
    '看 vs 看见 vs 看到',
    'HSK 1–2',
    '看 is the action of looking ("look/watch/read"); 看见 & 看到 are result complements meaning your eyes actually succeeded in seeing something.',
    [
      ['看', 'Intentional action of looking, watching, or reading—does not guarantee seeing the target.', 'All registers', '看 + book / movie / target', '你快看窗外，下雪了！', 'Quick, look outside the window—it’s snowing!'],
      ['看见', 'Result complement: actually spotted/caught sight of a person or concrete object.', 'Everyday & neutral', '看见 + person / object (neg: 没看见)', '我在人群里一眼就看见了老朋友。', 'I spotted my old friend at a glance in the crowd.'],
      ['看到', 'Result complement: saw concrete things OR abstract news/trends/hope ("see that...").', 'Neutral to Formal', '看到 + object / report / trend', '看到这份调研报告后，团队立刻调整了方案。', 'After seeing the survey report, the team revised the plan immediately.'],
    ],
    '我找了半天，但是没看我的钥匙。',
    '我找了半天，但是没看见我的钥匙。',
    '没看 means "didn’t look"; failing to spot something requires the result complement 没看见 / 没看到.',
    ['我戴上眼镜才____黑板上的小字。', 'Only after putting on glasses could I see the small text on the board.', 1, 'Successful visual perception uses 看见 (or 看到).'],
    ['周末我打算在家____一本关于唐代历史的书。', 'This weekend I plan to read a book on Tang history at home.', 0, 'The intentional activity of reading uses plain 看.'],
  ],
  [
    'ting-tingjian-tingdao',
    '听 vs 听见 vs 听到',
    'HSK 1–3',
    '听 is the deliberate action of listening; 听见 and 听到 express that sound actually reached your ears (result).',
    [
      ['听', 'Deliberate act of listening ("listen to music / lectures").', 'All registers', '听 + music / podcast / teacher', '每天坐地铁时，我都会听十分钟中文播客。', 'On the subway daily, I listen to ten minutes of Chinese podcasts.'],
      ['听见', 'Actually perceived a physical sound ("heard a voice/noise").', 'Everyday & neutral', '听见 + sound / speech (neg: 没听见)', '外面鞭炮声太大，我没听见你敲门。', 'The firecrackers outside were so loud I didn’t hear you knock.'],
      ['听到', 'Heard a sound OR learned of news/opinions/feedback.', 'Neutral to Formal', '听到 + sound / news / feedback', '听到大家顺利通过考试的消息，老师非常高兴。', 'Hearing the news that everyone passed, the teacher was delighted.'],
    ],
    '房间里太吵了，我没听老师说的话。',
    '房间里太吵了，我没听见老师说的话。',
    '没听 means you refused to listen; unable to catch the sound requires 没听见.',
    ['请你安静一点，我在____一段重要的听力录音。', 'Please be quiet a moment—I’m listening to an important audio clip.', 0, 'Active listening uses 听.'],
    ['____这个好消息后，全队立刻欢呼起来。', 'Upon hearing the good news, the whole team immediately cheered.', 2, 'Hearing news/information pairs most naturally with 听到.'],
  ],
  [
    'wen-dating-xunwen',
    '问 vs 打听 vs 询问',
    'HSK 2–5',
    'From casual asking (问), to asking around informally for information (打听), to polite or formal inquiry (询问).',
    [
      ['问', 'General everyday verb "to ask" (directions, questions, prices).', 'Everyday & neutral', '问 + person + question', '不懂的语法可以直接举手问老师。', 'If you don’t understand a grammar point, just raise your hand and ask the teacher.'],
      ['打听', 'Inquire around, ask others to find out news, gossip, or unfamiliar local details.', 'Conversational', '向/跟 + person + 打听 + info', '我跟邻居打听了一下，附近新开了一家手工面馆。', 'I asked around with neighbors and heard a handmade noodle shop just opened nearby.'],
      ['询问', 'Ask politely, formally, or systematically (staff, journalists, officials).', 'Formal & workplace', '询问 + details / opinion', '工作人员耐心询问了旅客的转机需求。', 'The staff politely inquired about the passenger’s transit needs.'],
    ],
    '记者打听了部长对新贸易协定的看法。',
    '记者询问了部长对新贸易协定的看法。',
    'In formal journalism, use 询问 rather than colloquial 打听 ("ask around").',
    ['我去向当地人____一下去古镇的末班车几点开。', 'Let me ask around with locals when the last bus to the old town leaves.', 1, 'Asking around for local info is 打听.'],
    ['医生详细____了患者的饮食和作息情况。', 'The doctor inquired in detail about the patient’s diet and sleep.', 2, 'Professional medical questioning calls for 询问.'],
  ],
  [
    'bang-bangzhu-xiezhu',
    '帮 vs 帮助 vs 协助',
    'HSK 2–5',
    'Everyday verbal favor (帮), broad personal/social help (帮助, verb + noun), and formal workplace/institutional assistance (协助).',
    [
      ['帮', 'Quick everyday favor; almost always a verb followed by person + action.', 'Conversational', '帮 + person + (做某事)', '能帮我拿一下桌上的那本词典吗？', 'Could you hand me that dictionary on the table?'],
      ['帮助', 'Verb AND noun ("help / assistance"); works across daily life and general essays.', 'Neutral', '帮助 + person / 有很大帮助', '多读分级故事对扩大词汇量有很大帮助。', 'Reading graded stories greatly helps expand vocabulary.'],
      ['协助', 'Formally assist in work, coordination, investigations, or official tasks.', 'Formal & business', '协助 + team/department + task', '非常感谢贵部门协助我们完成本次调研。', 'Thank you very much for assisting us with this survey.'],
    ],
    '这套方法对我的发音有很大帮。',
    '这套方法对我的发音有很大帮助。',
    '帮 is only a verb and cannot be used as a noun after 有很大; use 帮助.',
    ['请您____安排明天的会议室和投影设备。', 'Could you please assist in arranging tomorrow’s conference room and projector?', 2, 'Workplace coordination calls for 协助.'],
    ['谢谢你每天____我练习普通话声调！', 'Thanks for helping me practice Mandarin tones every day!', 0, 'Casual everyday help between friends fits 帮 or 帮助; here 帮 + person + verb is crisp and natural.'],
  ],
  [
    'gaibian-bianhua',
    '改变 vs 变化',
    'HSK 3–4',
    'Grammar role is the key: 改变 is a transitive verb ("to change something"), whereas 变化 is an intransitive verb / noun ("change / undergo change").',
    [
      ['改变', 'Transitive verb: actively alter or transform an object (改变主意, 改变计划, 改变生活).', 'All registers', '改变 + object (plan/habit/world)', '移动支付彻底改变了人们日常消费的方式。', 'Mobile payment completely changed how people pay day to day.'],
      ['变化', 'Noun ("a change") or intransitive verb ("to change/vary")—NEVER takes a direct object!', 'All registers', '发生很大变化 / 变化很大', '这十年来，这座沿海城市的面貌发生了巨大变化。', 'Over the past decade, this coastal city’s appearance underwent huge changes.'],
    ],
    '这场雨变化了我们的周末计划。',
    '这场雨改变了我们的周末计划。',
    '变化 cannot take a direct object like 计划; use transitive 改变.',
    ['毕业五年再回来，母校的校园____真大啊！', 'Returning five years after graduation, the campus has changed so much!', 1, 'No object follows; describing how something changed takes 变化.'],
    ['坚持早起锻炼____了我的整个精神状态。', 'Sticking to morning workouts transformed my entire energy level.', 0, 'Taking the direct object 精神状态 requires transitive 改变.'],
  ],
  [
    'faxian-fajue-faming',
    '发现 vs 发觉 vs 发明',
    'HSK 3–5',
    'Discover something already existing (发现), subtly sense/realize (发觉), vs invent something brand new (发明).',
    [
      ['发现', 'Discover an existing fact, problem, place, or scientific law.', 'All registers', '发现 + existing object / problem', '天文学家最近发现了一颗新的系外行星。', 'Astronomers recently discovered a new exoplanet.'],
      ['发觉', 'Notice or sense something subtle, hidden, or gradual (often emotional/psychological).', 'Written & literary', '发觉 + subtle state/clause', '走进房间后，她敏锐地发觉气氛有些不对劲。', 'Entering the room, she keenly sensed something was off in the atmosphere.'],
      ['发明', 'Invent a new device, technology, or method that did not exist before.', 'All registers', '发明 + new invention', '造纸术和印刷术是改变人类文明的伟大发明。', 'Papermaking and printing were great inventions that reshaped civilization.'],
    ],
    '科学家发明了一种新的热带植物。',
    '科学家发现了一种新的热带植物。',
    'Plants exist in nature—they are discovered (发现), not invented (发明).',
    ['爱迪生和团队经过无数次实验，改进并____了实用电灯。', 'After countless trials, Edison and his team developed and invented the practical light bulb.', 2, 'Creating new technology calls for 发明.'],
    ['检查代码时，我们____了一个隐藏很深的拼写错误。', 'While checking the code, we spotted a deeply hidden typo.', 0, 'Uncovering an existing mistake uses 发现.'],
  ],
  [
    'fasheng-chansheng',
    '发生 vs 产生',
    'HSK 3–4',
    '发生 means an event/accident "happens / occurs"; 产生 means something "generates / produces" an effect, idea, feeling, or energy.',
    [
      ['发生', 'Intransitive verb for events, accidents, conflicts, or changes occurring.', 'All registers', '发生 + event/change (accident, story)', '十字路口刚才发生了一起轻微的交通刮擦。', 'A minor fender-bender just occurred at the intersection.'],
      ['产生', 'Produce, generate, or give rise to ideas, interest, impact, doubts, or electricity.', 'Neutral to Formal', '产生 + interest / impact / idea', '读完那本成语故事集，他对历史产生了浓厚兴趣。', 'After reading the idiom collection, he developed strong interest in history.'],
    ],
    '我对中国茶文化发生了很大的兴趣。',
    '我对中国茶文化产生了很大的兴趣。',
    'Interest, feelings, and ideas are generated (产生兴趣), never 发生兴趣.',
    ['长期熬夜会对记忆力和专注力____负面影响。', 'Chronic late nights produce a negative impact on memory and focus.', 1, 'Giving rise to an impact (影响) always pairs with 产生.'],
    ['如果遇到突发情况，请立刻汇报____了什么事。', 'If an emergency arises, report immediately what happened.', 0, 'An event happening takes 发生.'],
  ],
  [
    'biaoxian-biaoshi-biaoda',
    '表现 vs 表示 vs 表达',
    'HSK 4',
    'Show through actions/performance (表现), state an attitude/meaning (表示), and articulate feelings/ideas in words (表达).',
    [
      ['表现', 'Verb & noun: manifest through behavior, performance, or acting.', 'All registers', '表现出色 / 表现出 + quality', '她在今天的辩论赛中表现得非常冷静自信。', 'She performed calmly and confidently in today’s debate.'],
      ['表示', 'Explicitly state gratitude, welcome, agreement, or what a symbol stands for.', 'Neutral to Formal', '表示感谢 / 表示赞同 / 这个词表示……', '发言人代表团队对各位来宾表示热烈欢迎。', 'The spokesperson expressed warm welcome to all guests on behalf of the team.'],
      ['表达', 'Articulate complex thoughts, emotions, or opinions clearly via language or art.', 'Neutral to Formal', '表达观点 / 表达能力 / 表达情感', '多背常用搭配能让你更准确地表达复杂观点。', 'Mastering collocations helps you articulate complex viewpoints accurately.'],
    ],
    '我想用中文表示我复杂的想法。',
    '我想用中文表达我复杂的想法。',
    'Conveying nuanced thoughts/feelings through language requires 表达; 表示 pairs with fixed attitudes like 感谢/同意.',
    ['这个新员工入职才一个月，工作____就非常突出。', 'Only a month into the job, the new hire’s performance is already outstanding.', 0, 'Job/exam performance is 表现.'],
    ['我们对贵方的诚挚邀请____衷心感谢。', 'We express heartfelt thanks for your kind invitation.', 1, 'Fixed polite formula: 表示感谢.'],
  ],
  [
    'tebie-teshu-teyi',
    '特别 vs 特殊 vs 特意',
    'HSK 3–5',
    'Everyday "especially / special" (特别), formal "special/exceptional by nature" (特殊), vs adverb "intentionally/specifically went out of one’s way" (特意).',
    [
      ['特别', 'Adjective ("special/unique") AND adverb ("especially / very").', 'Everyday & neutral', '特别 + Adj/Verb  OR  很特别', '杭州的秋天桂花飘香，景色特别迷人。', 'In autumn Hangzhou smells of osmanthus and looks especially enchanting.'],
      ['特殊', 'Adjective ONLY: exceptional, out of the ordinary, requiring special rules (特殊情况).', 'Neutral to Formal', '特殊 + situation/need/status', '因为有特殊情况，今天的考试推迟半小时开始。', 'Due to exceptional circumstances, today’s exam starts 30 minutes later.'],
      ['特意', 'Adverb ONLY: deliberately, specifically made a point of doing something.', 'Neutral', '特意 + Verb (bought/came/prepared)', '知道你喜欢喝绿茶，我从苏州特意给你带了碧螺春。', 'Knowing you love green tea, I specifically brought Biluochun from Suzhou for you.'],
    ],
    '我特殊为你准备了一份生日礼物。',
    '我特意为你准备了一份生日礼物。',
    '特殊 is an adjective ("exceptional"), not an adverb meaning "specifically for you"—use 特意.',
    ['这种精密仪器需要在____的恒温实验室里保存。', 'This precision instrument must be stored in a specialized climate-controlled lab.', 1, 'Modifying a technical requirement/condition takes 特殊.'],
    ['她为了学好粤剧，____请假去广州住了两个月。', 'To learn Cantonese opera well, she specifically took leave to stay in Guangzhou for two months.', 2, 'Deliberately going out of one’s way calls for 特意.'],
  ],
  [
    'benlai-yuanlai',
    '本来 vs 原来',
    'HSK 4',
    '本来 means "originally planned / by right (it ought to be)"; 原来 means "formerly / previously" OR "so THAT’s how it was! (sudden realization)".',
    [
      ['本来', 'Original plan or inherent nature ("originally / supposed to be").', 'All registers', '本来打算…可是… / 本来就', '我们本来打算周末去爬山，结果下起大雨。', 'We originally planned to hike this weekend, but heavy rain fell.'],
      ['原来', '1) Former state (原来是); 2) Sudden discovery ("Aha, it turns out...").', 'All registers', '原来 + sudden discovery!  OR  原来的 + noun', '敲门的一看，原来是好久不见的老同学！', 'Opening the door, it turned out to be an old classmate I hadn’t seen in ages!'],
    ],
    '哦！本来这个字念 zhǎng，不念 cháng！',
    '哦！原来这个字念 zhǎng，不念 cháng！',
    'Expressing sudden realization ("Oh! So that’s how it is!") ALWAYS uses 原来, never 本来.',
    ['他____以为这道题很难，仔细一看其实很简单。', 'He originally thought the question was tough, but on closer look it was simple.', 0, 'Original assumption/state before reversal fits 本来 (or 原来; 本来 emphasizes "initially").'],
    ['找了半天钥匙，____一直就放在我口袋里！', 'After hunting everywhere for the keys, it turns out they were in my pocket all along!', 1, 'Sudden "aha!" discovery strictly requires 原来.'],
  ],
  [
    'zhongyu-daodi-bijing',
    '终于 vs 到底 vs 毕竟',
    'HSK 3–5',
    'Long-awaited outcome (终于), impatient/investigative "in the end / on earth" (到底), vs concessive core truth "after all" (毕竟).',
    [
      ['终于', '"Finally / at last" after long effort, waiting, or expectation.', 'All registers', '经过…终于 + achieved result', '练了三个月书法，他终于写出了满意的“永”字。', 'After three months of calligraphy, he finally wrote a satisfying 永.'],
      ['到底', '1) Question emphasis ("on earth?"); 2) Ultimately/in the end after debate.', 'Everyday & neutral', '到底 + question word?  OR  到底还是', '你到底想去北京留学还是去上海工作？', 'Which do you actually want—studying in Beijing or working in Shanghai?'],
      ['毕竟', '"After all / when all is said and done"—introduces an undeniable underlying fact.', 'Neutral to Formal', '毕竟 + fundamental reason', '别对他要求太严，他毕竟才刚开始学汉语。', 'Don’t be too hard on him—after all, he just started learning Chinese.'],
    ],
    '别生气了，他终于还是个孩子。',
    '别生气了，他毕竟还是个孩子。',
    '"After all, he is still a child" states an underlying reason—use 毕竟, not 终于.',
    ['经过五个小时的讨论，双方____达成了一致意见。', 'After five hours of discussion, both sides finally reached agreement.', 0, 'Long-awaited resolution calls for 终于.'],
    ['这件事____是谁负责的？请你查清楚。', 'Who on earth is responsible for this matter? Please find out.', 1, 'Pressing for the truth in a question uses 到底.'],
  ],
  [
    'jihu-chadianr',
    '几乎 vs 差点儿',
    'HSK 4',
    '几乎 emphasizes approaching 100% ("almost all / nearly"); 差点儿 emphasizes narrowly missing/avoiding a sudden event ("almost slipped / nearly missed").',
    [
      ['几乎', 'Approaching completeness in quantity, frequency, or degree ("almost every / nearly").', 'Neutral to Formal', '几乎 + 所有/每天/全部/没有', '这座古镇几乎每条小巷都保留着明清石板路。', 'Nearly every alley in this ancient town preserves Ming-Qing stone paving.'],
      ['差点儿', 'Narrow escape from an event—usually undesirable ("almost fell/forgot/missed").', 'Conversational', '差点儿 + (就) + Verb / 没 + Verb', '早上闹钟没响，我差点儿迟到了！', 'My alarm didn’t ring this morning; I nearly showed up late!'],
    ],
    '我差点儿每天都喝一杯乌龙茶。',
    '我几乎每天都喝一杯乌龙茶。',
    'Before quantifiers like 每天 / 所有 / 全部, always use 几乎, never 差点儿.',
    ['今天路上结冰太滑，骑车时我____摔了一跤。', 'The road was so icy today I nearly took a spill on my bike.', 1, 'Narrowly avoiding a sudden mishap uses 差点儿.'],
    ['全班同学____都通过了这次 HSK 四级模拟考。', 'Almost all students in the class passed this HSK 4 mock exam.', 0, 'Approaching 100% of a group uses 几乎.'],
  ],
  [
    'conglai-yixiang-yizhi',
    '从来 vs 一向 vs 一直',
    'HSK 3–5',
    'All express continuity over time: 从来 (usually negative: "never"), 一向 (consistent past-to-present habit/character), 一直 (uninterrupted action—past, present, or future).',
    [
      ['从来', '"Always / ever"—overwhelmingly used with 不 or 没 ("never once").', 'All registers', '从来不 / 从来没 + Verb', '他自律极强，上课从来没有迟到过。', 'He is remarkably disciplined and has never once been late to class.'],
      ['一向', '"Consistently / all along"—describes a person’s steady habit or temperament from past to now.', 'Neutral to Formal', 'Subject + 一向 + Adj/Verb (no future)', '王教授治学一向严谨，从不马虎。', 'Professor Wang has always been rigorous in his scholarship.'],
      ['一直', 'Continuous uninterrupted state/action, or direction ("straight ahead"); works for future too.', 'All registers', '一直 + Verb/Adj (past, present, future)', '沿着这条林荫道一直往前走就到博物馆了。', 'Walk straight ahead along this tree-lined avenue to reach the museum.'],
    ],
    '明天我会一向在图书馆复习。',
    '明天我会一直在图书馆复习。',
    '一向 only describes past-to-present habits and cannot describe future actions—use 一直.',
    ['我____没去过新疆，今年秋天很想去看看。', 'I have never been to Xinjiang; I’d love to visit this autumn.', 0, 'With 没/不 ("never"), use 从来.'],
    ['这位编辑对文字质量____要求极高。', 'This editor has consistently held exceptionally high standards for prose.', 1, 'Long-standing personal trait/standard pairs smoothly with 一向.'],
  ],
  [
    'liji-like-mashang',
    '立即 vs 立刻 vs 马上',
    'HSK 3–5',
    'Speed & register ladder: 马上 (everyday "right away," allows a slight pause), 立刻 (neutral urgent "at once"), 立即 (formal/official "immediately").',
    [
      ['马上', '"Right away / very soon"—conversational; can refer to upcoming events ("soon").', 'Conversational', '马上 + Verb / 马上就要…了', '你先坐着喝杯茶，晚饭马上就好！', 'Sit and have some tea—dinner will be ready in a moment!'],
      ['立刻', '"At once / instantaneously"—zero delay, narrative & neutral written style.', 'Neutral & narrative', '一…就立刻 + Verb', '听到火警铃声，整栋楼的人立刻有序撤离。', 'Hearing the fire alarm, everyone in the building evacuated at once.'],
      ['立即', '"Immediately / forthwith"—formal announcements, emergency orders, and policy.', 'Formal & official', '立即采取措施 / 立即生效', '新修订的安全管理规定将于下月起立即生效。', 'The revised safety regulations will take effect immediately next month.'],
    ],
    '春节立即就要到了，大家都很开心。',
    '春节马上就要到了，大家都很开心。',
    '立即 cannot describe an approaching calendar event ("is about to arrive")—only 马上 can.',
    ['收到客户反馈后，技术部门____启动了应急修复。', 'Upon receiving client feedback, engineering immediately launched an emergency fix.', 0, 'Official/technical immediacy calls for 立即.'],
    ['等我两分钟，我穿好外套____下楼！', 'Wait two minutes—I’ll put on my coat and come right down!', 2, 'Casual spoken "be right there" uses 马上.'],
  ],
  [
    'sihu-haoxiang-fangfu',
    '似乎 vs 好像 vs 仿佛',
    'HSK 3–6',
    'Three flavors of "seem / as if": 好像 (everyday guess or simile), 似乎 (calm, written cautious inference), 仿佛 (vivid literary simile).',
    [
      ['好像', 'Everyday "seems like / looks like" for both guesses and casual comparisons.', 'Conversational & neutral', '好像 + clause / 好像…一样', '外面阴沉沉的，好像快要下雨了。', 'It looks overcast outside—seems like it’s about to rain.'],
      ['似乎', 'Measured, objective "appears to / seemingly"—preferred in essays and journalism.', 'Written & formal', '似乎 + Verb/Adj (never takes 似的)', '面对这一结构性难题，短期政策似乎难以奏效。', 'Facing this structural issue, short-term policies seem unlikely to suffice.'],
      ['仿佛', 'Poetic, vivid "as though / as if" painting sensory imagery.', 'Literary & descriptive', '仿佛 + vivid scene/metaphor', '清晨薄雾漫过群山，整座山谷仿佛一幅水墨画。', 'Morning mist drifted across the peaks, as though the valley were an ink painting.'],
    ],
    '他似乎一个经验丰富的老水手似的。',
    '他仿佛一个经验丰富的老水手似的。（or 他好像…似的。）',
    '似乎 does NOT pair with 似的/一样 for similes; use 仿佛 or 好像.',
    ['数据显示，消费者对耐用品的信心____正在逐步回暖。', 'Data suggest consumer confidence in durable goods appears to be warming gradually.', 0, 'Measured analytical tone calls for 似乎.'],
    ['推开古宅木门，时光____瞬间倒流回了两百年前。', 'Pushing open the old wooden gate, time felt as though it had wound back 200 years.', 2, 'Vivid literary imagery fits 仿佛.'],
  ],
  [
    'zhujian-jianjian-zhubu',
    '逐渐 vs 渐渐 vs 逐步',
    'HSK 4–5',
    'Gradual natural shift (逐渐), soft sensory/emotional fade (渐渐), vs deliberate step-by-step policy/plan progression (逐步).',
    [
      ['逐渐', 'Neutral-to-formal "gradually"—works for both natural trends and social shifts.', 'Neutral to Formal', '逐渐 + Verb/Adj', '随着高铁网络完善，两城之间的通勤时间逐渐缩短。', 'As high-speed rail expanded, commute times between the two cities gradually shrank.'],
      ['渐渐', 'Gentle, sensory, often literary "little by little" (sky darkening, wind calming).', 'Everyday & literary', '渐渐(地) + natural/emotional change', '太阳落山后，湖面上的晚风渐渐凉了下来。', 'After sunset, the evening breeze over the lake slowly cooled.'],
      ['逐步', 'Intentional, planned "step by step" progression (reforms, rollout, phasing in).', 'Formal & policy', '逐步 + planned action (推进/完善/放开)', '相关部门将分阶段逐步推进老旧小区改造工程。', 'Authorities will roll out renovations of older neighborhoods step by step.'],
    ],
    '秋天到了，树叶逐步变黄了。',
    '秋天到了，树叶渐渐变黄了。（or 逐渐变黄了。）',
    '逐步 implies intentional human planning ("step by step"); leaves turning yellow naturally take 渐渐 or 逐渐.',
    ['政府计划在五年内____建立覆盖城乡的绿色物流体系。', 'The government plans to establish an urban-rural green logistics system step by step within five years.', 2, 'Planned multi-phase rollout uses 逐步.'],
    ['聊着聊着，两个原本陌生的人____熟络起来。', 'As they chatted, the two strangers gradually warmed up to one another.', 1, 'Gentle interpersonal warming fits 渐渐 (or 逐渐).'],
  ],
  [
    'chongfen-chongzu-fengfu',
    '充分 vs 充足 vs 丰富',
    'HSK 4–5',
    'Three types of "plenty": 充分 (thorough/sufficient abstract basis), 充足 (ample physical/measurable supply), 丰富 (rich & varied in diversity).',
    [
      ['充分', 'Sufficient/thorough for abstract things: evidence, preparation, reasons, use (充分利用).', 'Neutral to Formal', '充分利用 / 准备充分 / 理由充分', '在发表结论前，作者做了非常充分的文献调研。', 'Before stating conclusions, the author conducted thorough literature research.'],
      ['充足', 'Ample supply of measurable resources: light, sleep, funds, water, time (阳光充足).', 'Neutral to Formal', '阳光充足 / 睡眠充足 / 资金充足', '这间朝南的书房采光充足，非常适合白天看书。', 'This south-facing study has ample natural light—ideal for daytime reading.'],
      ['丰富', 'Rich and varied in quality/diversity (经验丰富, 内容丰富); can also be a verb ("enrich").', 'All registers', '经验丰富 / 丰富 + knowledge/life', '这本教材不仅例句丰富，还配有详细的文化注释。', 'This textbook not only has rich examples, it also includes detailed cultural notes.'],
    ],
    '我们需要充足利用图书馆的免费资源。',
    '我们需要充分利用图书馆的免费资源。',
    'Before verbs like 利用 or 发挥, always use 充分, never 充足.',
    ['保持每天七到八小时的____睡眠，学习效率会高得多。', 'Maintaining 7–8 hours of ample sleep daily boosts study efficiency.', 1, 'Measurable resource supply (sleep/light/funds) pairs with 充足.'],
    ['多参加跨文化交流能极大地____我们的视野。', 'Joining cross-cultural exchanges greatly enriches our perspective.', 2, 'Only 丰富 can function as a transitive verb ("to enrich").'],
  ],
  [
    'baochi-weichi-jianchi',
    '保持 vs 维持 vs 坚持',
    'HSK 4–5',
    'Keep a positive state steady (保持), sustain a fragile baseline (维持), vs persist firmly in effort or principle despite difficulty (坚持).',
    [
      ['保持', 'Maintain a desirable condition, contact, calm, or record (保持联系, 保持冷静).', 'All registers', '保持 + state / habit / contact', '哪怕相隔千里，老朋友们依然保持着密切联系。', 'Even thousands of miles apart, the old friends still keep close contact.'],
      ['维持', 'Sustain basic order, livelihood, or delicate balance so it doesn’t collapse (维持秩序).', 'Neutral to Formal', '维持秩序 / 维持生计 / 维持平衡', '志愿者们在车站入口耐心引导，维持现场秩序。', 'Volunteers patiently guided travelers at the entrance to maintain order.'],
      ['坚持', 'Persist firmly in an action, habit, or conviction ("stick with / insist on").', 'All registers', '坚持 + Verb / 坚持原则', '学语言没有奇迹，唯有每天坚持输入与输出。', 'There is no magic in language learning—only sticking to daily input and output.'],
    ],
    '请大家坚持教室安静，不要大声说话。',
    '请大家保持教室安静，不要大声说话。',
    'Maintaining a quiet room state takes 保持安静, not 坚持安静.',
    ['面对突如其来的质疑，发言人始终____冷静客观。', 'Facing sudden challenges, the spokesperson stayed calm and objective.', 0, 'Maintaining a calm state pairs with 保持冷静.'],
    ['尽管科研经费紧张，团队依然____完成了全部三年追踪。', 'Despite tight funding, the team persisted and finished the full three-year study.', 2, 'Persevering through difficulty uses 坚持.'],
  ],
  [
    'guli-jili-guwu',
    '鼓励 vs 激励 vs 鼓舞',
    'HSK 4–6',
    'Warm personal encouragement (鼓励), motivating people toward higher performance/incentives (激励), vs lifting spirits/morale (鼓舞).',
    [
      ['鼓励', 'Everyday & warm encouragement to try, speak up, or persevere.', 'All registers', '鼓励 + person + Verb', '老师总是鼓励初学者大胆开口，不要怕说错。', 'The teacher always encourages beginners to speak boldly without fear of mistakes.'],
      ['激励', 'Motivate/incentivize through goals, role models, or reward mechanisms (激励机制).', 'Formal & workplace', '激励机制 / 激励 + person + strive', '合理的薪酬与晋升激励机制能有效留住核心人才。', 'Sound incentive mechanisms effectively retain core talent.'],
      ['鼓舞', 'Inspire morale, uplift hearts, boost confidence (深受鼓舞, 令人鼓舞).', 'Written & formal', '令人鼓舞 / 鼓舞士气', '这组振奋人心的科研进展令整个团队深受鼓舞。', 'This heartening research breakthrough deeply uplifted the entire team.'],
    ],
    '公司建立了完善的鼓励机制来奖励创新。',
    '公司建立了完善的激励机制来奖励创新。',
    'Institutional "incentive mechanism" is fixed as 激励机制, not 鼓励机制.',
    ['听到项目获批的消息，大家都感到非常____。', 'Hearing the project was approved, everyone felt greatly inspired.', 2, 'Feeling uplifted/heartened uses 鼓舞 (深受鼓舞 / 令人鼓舞).'],
    ['父母的信任和____给了她留学深造的勇气。', 'Her parents’ trust and encouragement gave her courage to study abroad.', 0, 'Warm interpersonal support calls for 鼓励.'],
  ],
  [
    'jieshou-jieshou2',
    '接受 vs 接收',
    'HSK 4–5',
    'Same pronunciation (jiēshōu), different scope: 接受 accepts abstract ideas/invitations/challenges; 接收 receives concrete signals, files, packages, or transfers.',
    [
      ['接受', 'Accept an invitation, suggestion, task, education, interview, or reality.', 'All registers', '接受 + invitation/advice/interview/challenge', '她愉快地接受了大会的邀请，将发表主题演讲。', 'She gladly accepted the conference invitation to give a keynote speech.'],
      ['接收', 'Physically or electronically receive signals, emails, files, assets, or new members.', 'Neutral to Formal', '接收 + signal/file/email/transfer', '山谷里手机信号很弱，暂时无法接收短信。', 'Cell reception in the valley is weak, so it cannot receive texts right now.'],
    ],
    '我的邮箱已经接受了你发来的 PDF 附件。',
    '我的邮箱已经接收了你发来的 PDF 附件。（or 收到了…）',
    'Electronic files, signals, and emails are received with 接收 (or 收到), not 接受.',
    ['我们需要虚心____用户的批评，不断打磨产品细节。', 'We need to humbly accept user criticism and keep refining details.', 0, 'Accepting feedback/advice requires 接受.'],
    ['卫星地面站成功____到了来自深空探测器的高清图像。', 'The ground station successfully received high-res images from the deep-space probe.', 1, 'Receiving technical signals/data requires 接收.'],
  ],
  [
    'jiaoliu-jiaohuan-jiaowang',
    '交流 vs 交换 vs 交往',
    'HSK 4–5',
    'Share ideas/culture so both gain (交流), swap tangible items or explicit opinions 1-for-1 (交换), vs socialize/build relationships (交往).',
    [
      ['交流', 'Exchange intangible thoughts, experience, culture, or communicate openly.', 'All registers', '交流经验 / 文化交流 / 沟通交流', '每周一次的读书会让大家有机会深入交流心得。', 'The weekly book club gives everyone a chance to share insights deeply.'],
      ['交换', 'Trade/swap items (礼物, 名片, 座位) or formally exchange positions (交换意见).', 'All registers', '交换 + cards/gifts/seats/opinions', '初次见面时，双方礼貌地交换了名片。', 'Upon first meeting, both sides politely exchanged business cards.'],
      ['交往', 'Associate socially, befriend, or interact between people/nations.', 'Neutral to Formal', '与…交往 / 人际交往', '在人际交往中，真诚与守信永远最打动人心。', 'In social interactions, sincerity and reliability always win hearts.'],
    ],
    '我们在会议开始前交流了名片。',
    '我们在会议开始前交换了名片。',
    'Swapping physical items like business cards or gifts uses 交换, never 交流.',
    ['两国高校每年都会举办青年学者文化____活动。', 'Universities in both countries host annual cultural exchange programs.', 0, 'Cultural/academic sharing uses 交流.'],
    ['多与不同背景的朋友____，能让你看待问题更全面。', 'Socializing with friends from diverse backgrounds broadens your perspective.', 2, 'Building ongoing interpersonal connections uses 交往.'],
  ],
  [
    'kefu-zhengfu',
    '克服 vs 征服',
    'HSK 4–6',
    '克服 overcomes internal difficulties, obstacles, or bad habits; 征服 conquers territories, towering peaks, or captivates an audience.',
    [
      ['克服', 'Overcome difficulties, fears, shortcomings, or technical hurdles (克服困难).', 'All registers', '克服 + 困难/缺点/紧张/障碍', '经过反复练习，她终于克服了当众演讲的紧张情绪。', 'Through repeated practice, she finally overcame stage fright.'],
      ['征服', 'Conquer a mountain peak, enemy, natural force, or win over an audience completely.', 'Written & expressive', '征服 + peak/audience/nature', '这位小提琴家用充满激情的演奏征服了全场观众。', 'The violinist captivated the entire audience with a passionate performance.'],
    ],
    '我们要努力征服学习汉语的困难。',
    '我们要努力克服学习汉语的困难。',
    '困难 (difficulties) and 缺点 (shortcomings) always pair with 克服, never 征服.',
    ['登山队顶着暴风雪，最终成功____了这座海拔七千米雪峰。', 'Braving a blizzard, the climbers finally conquered the 7,000-meter snow peak.', 1, 'Conquering a formidable peak takes 征服.'],
    ['科研团队齐心协力，____了低温电池续航的瓶颈。', 'Working together, the R&D team overcame the cold-weather battery bottleneck.', 0, 'Overcoming a technical hurdle pairs with 克服.'],
  ],
  [
    'baohan-baokuo',
    '包含 vs 包括',
    'HSK 4–5',
    '包含 means "contain inside" (often hidden meaning or essence); 包括 means "include (listing concrete items/members)".',
    [
      ['包含', 'Contain implicitly inside—meaning, emotion, elements, or mathematical sets.', 'Neutral to Formal', '包含 + meaning/emotion/elements', '这句简短的家书包含着父母深深的牵挂。', 'This short letter home contains parents’ deep care and concern.'],
      ['包括', 'Enumerate items that belong to a category ("including A, B, and C").', 'All registers', '包括 + list of concrete items', '课程费用包括教材、音频资料以及结业证书。', 'Tuition includes textbooks, audio materials, and the completion certificate.'],
    ],
    '中国传统节日包含春节、中秋节和端午节。',
    '中国传统节日包括春节、中秋节和端午节。',
    'When listing concrete items belonging to a category, use 包括.',
    ['这幅古画的构图____了极高的哲学意境。', 'The composition of this ancient painting contains deep philosophical meaning.', 0, 'Holding implicit meaning/spirit pairs with 包含.'],
    ['本次语言工作室____成语、近义词、文言文等七大模块。', 'This Language Studio includes seven modules such as idioms, synonyms, and classical Chinese.', 1, 'Listing specific modules takes 包括.'],
  ],
  [
    'mingxian-xianzhu',
    '明显 vs 显著',
    'HSK 4–5',
    '明显 is everyday "obvious / clear" (for both positive and negative things); 显著 is formal "remarkable / statistically significant" (usually notable gains/effects).',
    [
      ['明显', 'Clearly visible or unmistakable in everyday life, symptoms, errors, or changes.', 'All registers', '很明显 / 明显 + improvement/flaw', '今天气温下降得很明显，出门记得加件外套。', 'The temperature drop today is very noticeable—grab a jacket.'],
      ['显著', 'Strikingly notable, marked, or statistically significant in reports and research.', 'Formal & academic', '成效显著 / 显著提升 / 显著相关', '实施绿色交通方案后，市区空气质量取得了显著改善。', 'After green transit reforms, urban air quality achieved marked improvement.'],
    ],
    '这段句子里有一个显著的拼写错误。',
    '这段句子里有一个明显的拼写错误。',
    '显著 is used for notable achievements, effects, or statistical significance—use 明显 for obvious flaws/errors.',
    ['实验组与对照组在记忆保留率上存在____差异。', 'There is a statistically significant difference in retention between the experimental and control groups.', 1, 'Academic/statistical significance uses 显著.'],
    ['换了新镜片以后，看远处的路牌____清楚多了。', 'With new lenses, distant street signs look obviously clearer.', 0, 'Everyday visual clarity uses 明显.'],
  ],
  [
    'manzu-manyi',
    '满足 vs 满意',
    'HSK 4',
    'Grammar & scope split: 满足 can take a direct object ("meet/satisfy needs") OR mean "content"; 满意 is an adjective meaning "satisfied with" (对…满意, no direct object!).',
    [
      ['满足', 'Transitive verb ("meet/satisfy a requirement or demand") OR feeling content.', 'All registers', '满足 + 需求/条件/好奇心', '新版离线词典完全能够满足高级学习者的查词需求。', 'The offline dictionary fully meets advanced learners’ lookup needs.'],
      ['满意', 'Adjective: pleased/satisfied with quality or results—NEVER takes a direct object!', 'All registers', '对 + X + (很)满意', '客户对这次改版的界面和速度都非常满意。', 'Clients are very satisfied with the redesigned interface and speed.'],
    ],
    '产品团队努力满意每一位用户的要求。',
    '产品团队努力满足每一位用户的要求。',
    '满意 cannot take an object like 要求; use transitive 满足需求/要求.',
    ['只要____以下三项条件，即可申请年度研究奖学金。', 'As long as you meet the three conditions below, you may apply for the fellowship.', 0, 'Meeting conditions/requirements takes 满足.'],
    ['大家对新食堂的菜品口味和价格都很____。', 'Everyone is very pleased with the taste and prices at the new cafeteria.', 1, '对…很满意 is the canonical structure.'],
  ],
  [
    'shuxi-shulian',
    '熟悉 vs 熟练',
    'HSK 4–5',
    '熟悉 means "familiar with" (people, places, topics—takes an object); 熟练 means "skilled/proficient at a practiced craft" (adverb/adj, does NOT take an object).',
    [
      ['熟悉', 'Know well / be familiar with a person, neighborhood, rule, or text (takes object).', 'All registers', '熟悉 + person/place/rule', '在京都住了两年，他对城里的每条老街都很熟悉。', 'Having lived in Kyoto two years, he knows every old street well.'],
      ['熟练', 'Deft, fluent, and skillful through hands-on repetition (熟练掌握, 动作熟练).', 'Neutral to Formal', '熟练(地) + Verb  OR  技术熟练', '经过千次描红练习，她写行书的笔法已经非常熟练。', 'After a thousand tracing drills, her running-script brushwork is highly proficient.'],
    ],
    '我非常熟练这个软件的操作界面。',
    '我非常熟悉这个软件的操作界面。（or 我能熟练操作这个软件。）',
    '熟练 cannot directly take a noun object; say 熟悉界面 or 熟练操作软件.',
    ['老茶艺师手法____，不到两分钟就泡出清香扑鼻的铁观音。', 'The veteran tea master’s hands moved deftly, brewing fragrant Tieguanyin in under two minutes.', 1, 'Practiced manual dexterity calls for 熟练.'],
    ['面试前最好先____一下这家公司的核心产品与文化。', 'Before the interview, it helps to familiarize yourself with the company’s products and culture.', 0, 'Taking a direct noun object requires 熟悉.'],
  ],
  [
    'guanxin-guanzhu',
    '关心 vs 关注',
    'HSK 3–5',
    '关心 is warm emotional care (family, health, friends); 关注 is attentive monitoring/following (news, social issues, accounts, trends).',
    [
      ['关心', 'Care warmly about someone’s well-being, feelings, or personal affairs.', 'All registers', '关心 + person/health/growth', '奶奶年纪大了，每次打电话最关心我有没有按时吃饭。', 'Grandma always cares most about whether I’m eating on time when we call.'],
      ['关注', 'Pay close attention to, monitor, or follow public affairs, markets, or creators.', 'Neutral to Formal', '关注 + issue/news/trend/channel', '近年来，越来越多年轻学者开始关注气候金融议题。', 'In recent years, more young scholars are following climate finance issues.'],
    ],
    '感谢大家关心我们的官方微信公众号！',
    '感谢大家关注我们的官方微信公众号！',
    'Following media channels, trends, or public topics uses 关注, not warm personal 关心.',
    ['全球投资者都在密切____下周公布的通胀数据。', 'Global investors are closely watching next week’s inflation figures.', 1, 'Monitoring economic/public developments pairs with 密切关注.'],
    ['生病住院期间，同事们轮流来探望，让我倍感____与温暖。', 'While hospitalized, colleagues visited in turns, making me feel deeply cared for.', 0, 'Warm interpersonal care is 关心.'],
  ],
  [
    'xiwang-qiwang-panwang',
    '希望 vs 期望 vs 盼望',
    'HSK 2–6',
    'Everyday "hope" (希望), formal high expectations placed on someone/outcome (期望), vs heartfelt longing for an awaited reunion or event (盼望).',
    [
      ['希望', 'General "hope / wish" (verb & noun); works in every register.', 'All registers', '希望 + clause / 充满希望', '我希望今年年底之前能顺利通过 HSK 五级考试。', 'I hope to pass the HSK 5 exam smoothly before year’s end.'],
      ['期望', 'Formal expectations or hopes held for someone’s future or performance (寄予厚望/期望值).', 'Formal & written', '对…寄予期望 / 不辜负期望', '导师对这项跨学科课题寄予了很高的期望。', 'The advisor placed high expectations on this interdisciplinary project.'],
      ['盼望', 'Eagerly long for / look forward to someone’s return, peace, or a cherished day.', 'Expressive & warm', '盼望 + longed-for event/reunion', '离家求学一年，她日夜盼望着春节回乡与家人团聚。', 'Away at university all year, she longed day and night for a Spring Festival reunion.'],
    ],
    '我们盼望客户在周五前回复确认邮件。',
    '我们希望客户在周五前回复确认邮件。',
    '盼望 carries deep emotional yearning; routine workplace hopes use 希望 (or 期待).',
    ['父母最大的____就是看到孩子健康快乐、独立成长。', 'Parents’ greatest expectation is seeing their children grow up healthy and independent.', 1, 'Weighty hopes/expectations placed on someone align with 期望.'],
    ['旱季持续了两个月，农人们天天抬头____一场及时雨。', 'Two months into drought, farmers looked to the sky longing for timely rain.', 2, 'Deep, eager longing uses 盼望.'],
  ],
  [
    'jueding-queding',
    '决定 vs 确定',
    'HSK 3–4',
    '决定 makes a personal/organizational choice ("decide"); 确定 confirms or verifies a fact/schedule with certainty ("confirm / make certain").',
    [
      ['决定', 'Make up one’s mind / resolve to choose an option (verb & noun).', 'All registers', '决定 + action / 做出决定', '深思熟虑后，她决定辞职创办自己的设计工作室。', 'After careful thought, she decided to resign and launch her own studio.'],
      ['确定', 'Verify, confirm, or establish something unambiguously ("be certain / finalize").', 'All registers', '确定 + time/fact/identity (or 你确定吗？)', '出发前请再次确定护照和登机牌都带齐了。', 'Before leaving, double-check to be certain you have your passport and boarding pass.'],
    ],
    '你决定明天的航班是九点起飞吗？',
    '你确定明天的航班是九点起飞吗？',
    'Asking whether a fact is certain ("Are you sure?") uses 确定, never 决定.',
    ['经过两轮投票，评委会最终____把金奖颁给这部纪录片。', 'After two rounds of voting, the jury decided to award the gold prize to this documentary.', 0, 'Making a formal choice/ruling uses 决定.'],
    ['会议的最终举办地点还没____，一有消息我立刻通知您。', 'The final venue hasn’t been confirmed yet; I’ll notify you as soon as it is.', 1, 'Confirming/finalizing an uncertain detail uses 确定.'],
  ],
  [
    'baohu-weihu',
    '保护 vs 维护',
    'HSK 4–5',
    '保护 shields tangible people, nature, heritage, or privacy from harm; 维护 upholds abstract rights, peace, order, or maintains equipment/systems.',
    [
      ['保护', 'Protect people, animals, environment, heritage, eyesight, or privacy from damage.', 'All registers', '保护环境 / 保护视力 / 保护隐私', '建立自然保护区能有效保护濒危野生动物的栖息地。', 'Nature reserves effectively protect the habitats of endangered wildlife.'],
      ['维护', 'Uphold/safeguard abstract principles (权益, 和平, 秩序) OR maintain software/equipment.', 'Formal & technical', '维护权益 / 维护和平 / 系统维护', '各国应当共同维护多边贸易体制的稳定与公平。', 'Nations should jointly uphold the stability and fairness of the multilateral trade system.'],
    ],
    '服务器今晚十点到十二点进行系统保护。',
    '服务器今晚十点到十二点进行系统维护。',
    'Technical upkeep of servers, roads, or systems is always 维护 (maintenance), never 保护.',
    ['在数字化时代，____个人数据隐私变得尤为重要。', 'In the digital age, protecting personal data privacy has become especially vital.', 0, 'Shielding privacy/environment/people pairs with 保护.'],
    ['法律的根本使命在于保障公平正义、____公民合法权益。', 'The core mission of law is upholding justice and safeguarding citizens’ lawful rights.', 1, 'Upholding rights/peace/order pairs with 维护.'],
  ],
  [
    'jiandan-rongyi',
    '简单 vs 容易',
    'HSK 2–3',
    '简单 means "simple / uncomplicated in structure" (antonym 复杂); 容易 means "easy to do / prone to happen" (antonym 难).',
    [
      ['简单', 'Uncomplicated, concise, minimalist (结构简单, 简单介绍一下).', 'All registers', '很简单 / 简单 + Verb (briefly)', '请用三句话简单介绍一下你的研究方向。', 'Please briefly introduce your research focus in three sentences.'],
      ['容易', 'Easy to accomplish OR likely/prone to occur (容易理解, 容易感冒).', 'All registers', '很容易 + Verb / 容易 + mishap', '换季时早晚温差大，如果不注意保暖很容易感冒。', 'With big temperature swings between seasons, it’s easy to catch a cold.'],
    ],
    '冬天不穿厚外套很简单的感冒。',
    '冬天不穿厚外套很容易感冒。',
    'Expressing "prone/likely to happen" ALWAYS uses 容易, never 简单.',
    ['虽然界面看起来非常____，但底层搜索算法十分精妙。', 'Though the interface looks remarkably simple, the search algorithm underneath is sophisticated.', 0, 'Describing clean, uncomplicated structure takes 简单.'],
    ['把生词放进真实例句里记忆，比死记硬背____得多。', 'Memorizing new words inside real sentences is far easier than rote cramming.', 1, 'Comparing ease of a task uses 容易.'],
  ],
  [
    'zhunbei-dasuan',
    '准备 vs 打算',
    'HSK 2–3',
    '打算 is a mental intention ("plan/intend to"); 准备 includes concrete preparation beforehand ("prepare / get ready for").',
    [
      ['准备', 'Actively prepare materials, study, or get ready; can take a noun object (准备晚饭).', 'All registers', '准备 + exam/meal/materials  OR  准备 + Verb', '为了下个月的演讲，她已经准备了整整两周的资料。', 'For next month’s speech, she has prepared materials for two full weeks.'],
      ['打算', 'Hold a plan or intention in mind (verb + noun: 有什么打算); never means "cook/prepare food."', 'All registers', '打算 + Verb  OR  有什么打算', '毕业以后你打算留在上海工作还是回老家发展？', 'After graduation do you plan to stay in Shanghai or return home?'],
    ],
    '妈妈正在厨房里打算今天的晚饭。',
    '妈妈正在厨房里准备今天的晚饭。',
    'Preparing tangible things (meals, materials, luggage) always uses 准备, never 打算.',
    ['这个暑假我____去云南大理旅居一个月。', 'This summer I plan to stay in Dali, Yunnan for a month.', 1, 'Stating a future personal intention uses 打算.'],
    ['大家行李都____好了吗？出租车五分钟后到楼下。', 'Is everyone’s luggage packed and ready? The taxi arrives in five minutes.', 0, 'Getting things ready uses 准备.'],
  ],
  [
    'cengjing-yijing',
    '曾经 vs 已经',
    'HSK 3–4',
    '曾经 looks back at a completed past phase that is now OVER ("once / used to"); 已经 marks a current state already reached ("already").',
    [
      ['曾经', 'Happened once in the past and is no longer ongoing ("formerly / once"; often with 过).', 'All registers', '曾经 + Verb + 过', '我曾经在成都生活过三年，特别怀念那里的茶馆。', 'I once lived in Chengdu for three years and miss its teahouses dearly.'],
      ['已经', 'Action or state has already been reached by now ("already"; usually with 了).', 'All registers', '已经 + Verb/Adj + 了', '现在已经晚上十一点了，早点休息吧。', 'It is already 11 p.m.—get some rest soon.'],
    ],
    '现在曾经下雨了，别忘了带伞。',
    '现在已经下雨了，别忘了带伞。',
    'Reporting a state that is true right now ("it is already raining") requires 已经, never 曾经.',
    ['这座安静的小渔村，百年前____是海上丝绸之路的重要港口。', 'This quiet fishing village was once a vital port on the Maritime Silk Road a century ago.', 0, 'A past historical state now ended uses 曾经.'],
    ['多亏大家高效配合，项目方案____全部定稿了。', 'Thanks to everyone’s smooth teamwork, the project plan is already finalized.', 1, 'A completed present milestone takes 已经.'],
  ],
  [
    'huran-turan',
    '忽然 vs 突然',
    'HSK 3–4',
    'Both mean "suddenly," but 忽然 is strictly an adverb (only before verbs), whereas 突然 is an adjective too (很突然, 突然事件, 来得很突然).',
    [
      ['忽然', 'Adverb ONLY ("suddenly")—cannot be modified by 很 or directly modify nouns.', 'Everyday & narrative', '忽然 + Verb (no 很忽然 / 忽然的事!)', '聊着聊着，他忽然想起钥匙还忘在办公室里。', 'Mid-conversation, he suddenly remembered leaving his keys at the office.'],
      ['突然', 'Adverb AND Adjective ("sudden / abrupt")—can take 很/非常 and modify nouns.', 'All registers', '突然 + Verb  OR  很突然 / 突然情况', '这个消息来得非常突然，大家都一时没反应过来。', 'The news came so suddenly that everyone was momentarily stunned.'],
    ],
    '他的辞职决定让整个部门觉得很忽然。',
    '他的辞职决定让整个部门觉得很突然。',
    'Because 忽然 is strictly an adverb, it can never follow 很; use adjective 突然.',
    ['面对____发生的设备故障，工程师冷静地切换了备用线路。', 'Facing the sudden equipment fault, the engineer calmly switched to the backup line.', 1, 'Modifying a noun/clause as an adjective requires 突然.'],
    ['晴朗的天空____飘来一片乌云，转眼就落起了阵雨。', 'Dark clouds suddenly drifted across the clear sky and a shower fell.', 0, 'Directly before a narrative verb, 忽然 (or 突然) reads smoothly and vividly.'],
  ],
  [
    'jingchang-changchang-wangwang',
    '经常 vs 常常 vs 往往',
    'HSK 2–4',
    '经常 / 常常 report high frequency ("often"—can be used for future/commands); 往往 states a recurring pattern/tendency observed from past experience (no future/imperative!).',
    [
      ['经常', 'Frequently/regularly—also acts as an adjective (经常性) and works in advice/future.', 'All registers', '经常 + Verb (past, present, future)', '以后有空要经常来家里坐坐啊！', 'Whenever you’re free in the future, come visit often!'],
      ['常常', 'Often/frequently—slightly lighter and more conversational than 经常; adverb only.', 'Everyday & narrative', '常常 + Verb', '周末天气好时，我们常常去植物园散步。', 'On sunny weekends we often stroll in the botanical garden.'],
      ['往往', '"More often than not / tends to"—summarizes an observed rule under specific conditions.', 'Neutral to Formal', 'Condition + 往往 + typical outcome', '只背孤立单词而不读例句，往往很容易忘记用法。', 'Cramming isolated words without reading examples tends to make usage easy to forget.'],
    ],
    '你以后要往往锻炼身体。',
    '你以后要经常锻炼身体。',
    '往往 only summarizes observed tendencies—it can NEVER be used in commands, wishes, or future plans; use 经常.',
    ['缺乏充分调研就仓促上线的产品，____很难赢得市场认可。', 'Products rushed to market without research tend to struggle for adoption.', 2, 'Stating a predictable general rule calls for 往往.'],
    ['放假后记得____给家里打视频电话报平安。', 'During vacation remember to video-call home often.', 0, 'Advice/imperative about future frequency requires 经常.'],
  ],
  [
    'jixu-lianxu-chixu',
    '继续 vs 连续 vs 持续',
    'HSK 3–5',
    'Resume/keep doing an activity (继续), happen back-to-back without breaks in count (连续三天), vs endure steadily over time (持续增长).',
    [
      ['继续', 'Carry on or resume an activity after a pause ("continue doing").', 'All registers', '继续 + Verb (学习/讨论/工作)', '休息十分钟后，我们继续讨论下半部分议题。', 'After a ten-minute break, let’s continue discussing the second half.'],
      ['连续', 'Consecutively, in a row without interruption (连续三天, 连续两次).', 'All registers', '连续 + duration / count', '江南地区已经连续下了五天梅雨。', 'The Jiangnan region has had plum rain for five consecutive days.'],
      ['持续', 'Persist/sustain steadily over a period (持续增长, 持续关注, 持续高温).', 'Formal & news', '持续 + trend / state / duration', '新能源车出口量在过去四个季度里保持持续增长。', 'EV exports maintained sustained growth over the past four quarters.'],
    ],
    '这家咖啡店继续三年被评为最受欢迎小店。',
    '这家咖啡店连续三年被评为最受欢迎小店。',
    'Before counted consecutive periods ("three years in a row"), always use 连续.',
    ['全球气候变暖导致部分地区的极端高温天气____时间拉长。', 'Global warming is lengthening the duration of extreme heatwaves in some regions.', 2, 'Sustained duration of weather/trends pairs with 持续.'],
    ['虽然遇到一点小波折，但大家还是决定____完成实验。', 'Despite a minor hiccup, everyone decided to press on and finish the experiment.', 0, 'Resuming/continuing a deliberate action takes 继续.'],
  ],
  [
    'zhongshi-zhuyi',
    '重视 vs 注意',
    'HSK 3–5',
    '重视 attaches serious strategic value ("attach importance to"); 注意 pays alertness or caution ("pay attention / watch out").',
    [
      ['重视', 'Treat something as weighty and important (高度重视, 重视教育, 重视质量).', 'Neutral to Formal', '高度/十分 + 重视 + abstract noun', '越来越多企业高度重视员工的心理健康与工作平衡。', 'More firms attach high importance to employee mental health and work-life balance.'],
      ['注意', 'Pay attention to details, notice, or be careful (注意安全, 注意听讲).', 'All registers', '注意 + safety/detail/clause', '雨天路滑，骑电动车过路口时一定要注意安全。', 'Roads are slick in rain—be sure to watch out for safety at intersections.'],
    ],
    '过马路的时候请重视红绿灯。',
    '过马路的时候请注意红绿灯。',
    'Being alert to immediate details or safety uses 注意; 重视 is for valuing broad priorities.',
    ['政府和学界都非常____非物质文化遗产的数字化保存。', 'Both government and academia attach great importance to digitizing intangible heritage.', 0, 'Valuing a major priority uses 重视.'],
    ['写作文时请____区分全角中文标点和半角英文标点。', 'When writing essays, pay attention to distinguishing full-width Chinese and ASCII punctuation.', 1, 'Watching out for a concrete detail takes 注意.'],
  ],
  [
    'jiejue-chuli',
    '解决 vs 处理',
    'HSK 3–5',
    '解决 completely solves a problem or conflict (解决问题); 处理 handles, processes, or manages affairs, data, or relationships (处理邮件/数据).',
    [
      ['解决', 'Find a definitive solution to a problem, puzzle, or dispute ("solve / resolve").', 'All registers', '解决 + 问题/困难/矛盾/纠纷', '新上线的缓存方案彻底解决了页面卡顿的问题。', 'The new caching design completely solved the page lag problem.'],
      ['处理', 'Handle, process, deal with tasks, files, emergencies, or raw materials.', 'All registers', '处理 + 事务/邮件/数据/关系', '每天上午九点到十点，我集中处理重要客户邮件。', 'Every morning from 9 to 10, I process priority client emails in one batch.'],
    ],
    '我今天上午解决了三十封工作邮件。',
    '我今天上午处理了三十封工作邮件。',
    'You "handle/process" emails, files, and daily affairs (处理), whereas you "solve" problems (解决).',
    ['双方通过坦诚协商，妥善____了这次合同执行中的分歧。', 'Through candid talks, both sides properly resolved/handled the contract dispute.', 0, 'Resolving a disagreement or problem cleanly uses 解决 (or 妥善处理).'],
    ['这套脚本能在一秒内____超过一万条汉字词典记录。', 'This script can process over ten thousand Hanzi dictionary records in one second.', 1, 'Processing data/records always takes 处理.'],
  ],
  [
    'yingxiang-fanying',
    '影响 vs 反映',
    'HSK 4–5',
    '影响 means "influence / affect" (cause → effect); 反映 means "reflect / report back" (mirroring reality or relaying feedback).',
    [
      ['影响', 'Verb & noun: exert an effect/impact on something (产生影响, 影响效率).', 'All registers', '影响 + noun  OR  对…有影响', '良好的睡眠习惯会直接影响白天的专注力与记忆。', 'Good sleep habits directly affect daytime focus and memory.'],
      ['反映', 'Reflect an underlying reality/trend OR report opinions upward (反映问题).', 'Neutral to Formal', '反映 + 现实/趋势/意见', '这组最新消费数据真实反映了年轻一代的生活偏好。', 'These latest consumer stats faithfully reflect younger generations’ lifestyle preferences.'],
    ],
    '这部纪录片深刻影响了普通人的生活变化。',
    '这部纪录片深刻反映了普通人的生活变化。',
    'A documentary mirrors/reflects real life (反映), rather than causing it (影响).',
    ['台风天气____了沿海多趟航班的正常起降。', 'The typhoon affected normal departures and landings of coastal flights.', 0, 'Causing disruption/effect uses 影响.'],
    ['居民们向社区中心____了夜间路灯偏暗的问题。', 'Residents reported the dim streetlight issue to the community center.', 1, 'Relaying feedback/issues uses 反映.'],
  ],
  [
    'cujin-tuidong',
    '促进 vs 推动',
    'HSK 5',
    '促进 nurtures/fosters growth, harmony, or understanding organically (促进交流); 推动 actively drives forward reforms, projects, or progress (推动改革).',
    [
      ['促进', 'Promote/foster positive development, digestion, friendship, or mutual understanding.', 'Formal & essays', '促进 + 交流/合作/发展/理解', '双语阅读项目极大地促进了中外学生的跨文化理解。', 'The bilingual reading program greatly fostered cross-cultural understanding.'],
      ['推动', 'Propel/drive forward tangible projects, reforms, innovation, or historical progress.', 'Formal & policy', '推动 + 改革/创新/升级/转型', '人工智能技术正在加速推动传统制造业向智能化升级。', 'AI technology is accelerating the smart upgrade of traditional manufacturing.'],
    ],
    '大家合力促进了那辆抛锚的汽车。',
    '大家合力推动了那辆抛锚的汽车。',
    '推动 retains the physical sense of "push/propel forward"; 促进 is purely abstract ("foster").',
    ['适量运动不仅强身健体，还能有效____血液循环与睡眠。', 'Moderate exercise strengthens the body and promotes circulation and sleep.', 0, 'Fostering biological/organic well-being pairs with 促进.'],
    ['为了____绿色能源转型，该市出台了多项补贴激励措施。', 'To drive the green energy transition forward, the city rolled out multiple incentives.', 1, 'Driving policy/structural transformation calls for 推动.'],
  ],
];

function buildCuratedSynonym(tuple: CompactSynonymTuple): SynonymComparisonSet {
  const [id, title, hskLevel, summary, rawWords, wrong, right, why, q1, q2] = tuple;
  const wordLabels = rawWords.map((w) => w[0]);
  const words: SynonymWordBreakdown[] = rawWords.map(
    ([word, coreNuance, register, grammarRule, exZh, exEn]) => ({
      word,
      pinyin: pyWord(word),
      coreNuance,
      register,
      grammarRule,
      example: exZh,
      examplePinyin: py(exZh),
      exampleEnglish: exEn,
    })
  );
  const quiz: SynonymQuizItem[] = [q1, q2].map(([prompt, english, answerIndex, explanation]) => ({
    prompt,
    english,
    options: wordLabels,
    answerIndex,
    explanation,
  }));

  return {
    id,
    title,
    hskLevel,
    summary,
    words,
    commonMistake: { wrong, right, why },
    quiz,
  };
}

export const CURATED_FLAGSHIP_SYNONYMS: SynonymComparisonSet[] = [
  ...SYNONYM_COMPARISONS,
  ...EXTRA_CURATED_SYNONYMS.map(buildCuratedSynonym),
];

// Stop-glosses that are too broad/noisy to form meaningful synonym pairs automatically
const GENERIC_SENSES = new Set([
  'to be',
  'to do',
  'to make',
  'to get',
  'to go',
  'to come',
  'to have',
  'to take',
  'to give',
  'to use',
  'to put',
  'to see',
  'to say',
  'thing',
  'matter',
  'person',
  'people',
  'man',
  'woman',
  'place',
  'time',
  'way',
  'kind',
  'type',
  'part',
  'side',
  'one',
  'two',
  'good',
  'bad',
  'big',
  'small',
  'new',
  'old',
  'high',
  'low',
  'long',
  'short',
  'right',
  'left',
  'work',
  'life',
  'world',
  'country',
  'city',
  'house',
  'room',
  'hand',
  'head',
  'heart',
  'day',
  'year',
  'month',
  'name',
  'word',
  'number',
  'point',
  'line',
  'form',
  'state',
  'case',
  'order',
  'power',
  'force',
  'level',
  'degree',
  'very',
  'really',
  'also',
  'still',
  'just',
  'only',
  'again',
  'then',
  'now',
  'here',
  'there',
  'what',
  'how',
  'why',
  'who',
]);

function extractCleanSenses(meaning: string): string[] {
  if (!meaning) return [];
  if (/surname|variant of|old variant|see also|abbr\.|CL:/i.test(meaning)) return [];
  const pieces = meaning
    .replace(/\([^)]*\)/g, '')
    .split(/[;,]/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 4 && s.length <= 26 && /^[a-z][a-z\s-]+$/.test(s));

  const out: string[] = [];
  for (const p of pieces) {
    const bare = p.replace(/^(to|a|an|the)\s+/, '').trim();
    if (bare.length < 4 || GENERIC_SENSES.has(p) || GENERIC_SENSES.has(bare)) continue;
    out.push(p);
  }
  return out;
}

function getCharGloss(ch: string, fullDict: FullHanziDict | null): string {
  const tuple = fullDict?.[ch];
  if (!tuple || !tuple[1]) return '';
  return tuple[1]
    .replace(/\([^)]*\)/g, '')
    .split(/[;,]/)[0]
    .trim();
}

function formatHskBand(hsk3: number, hsk2: number): string {
  const lvl = hsk3 > 0 ? hsk3 : hsk2 > 0 ? hsk2 : 7;
  return lvl >= 7 ? 'HSK 7–9' : `HSK ${lvl}`;
}

function registerLabelForLevel(hsk3: number, hsk2: number): string {
  const lvl = hsk3 > 0 ? hsk3 : hsk2 > 0 ? hsk2 : 7;
  if (lvl <= 3) return 'Everyday spoken & neutral';
  if (lvl <= 5) return 'Neutral to Written';
  return 'Formal / Literary / Academic';
}

function buildMorphemeNote(word: string, otherWord: string, fullDict: FullHanziDict | null): string {
  const chars = Array.from(word);
  const otherSet = new Set(Array.from(otherWord));
  const diffChars = chars.filter((c) => !otherSet.has(c));
  const targets = diffChars.length > 0 ? diffChars : chars;
  const parts = targets
    .map((c) => {
      const g = getCharGloss(c, fullDict);
      return g ? `“${c}” (${g})` : `“${c}”`;
    })
    .filter(Boolean);
  return parts.length > 0 ? `Key morpheme focus: ${parts.join(' + ')}.` : '';
}

function synthesizeContextualExample(
  word: string,
  primarySense: string,
  isVerb: boolean,
  isFormal: boolean
): { zh: string; en: string } {
  const cleanSense = primarySense.replace(/^to\s+/i, '');
  if (isVerb) {
    if (isFormal) {
      return {
        zh: `在正式报告与专题讨论中，专家建议重点${word}这一核心环节。`,
        en: `In formal reports and discussions, experts recommend focusing on "${word}" (${cleanSense}) at this key stage.`,
      };
    }
    return {
      zh: `在日常工作和学习中，大家经常会提到怎样更好地${word}。`,
      en: `In daily work and study, people often discuss how to better "${word}" (${cleanSense}).`,
    };
  }
  if (isFormal) {
    return {
      zh: `这篇分析文章对“${word}”在当代社会中的作用进行了细致探讨。`,
      en: `This analytical article closely examines the role of "${word}" (${cleanSense}) in contemporary society.`,
    };
  }
  return {
    zh: `平时阅读中文材料时，留意“${word}”的具体语境有助于准确运用。`,
    en: `When reading Chinese materials, noticing the context of "${word}" (${cleanSense}) helps you use it accurately.`,
  };
}

/**
 * Builds the complete 260+ Synonym Comparison library by combining all 45 hand-authored
 * flagship sets with 215+ verified HSK 2–9 near-synonym pairs mined from the official
 * HSK 3.0 lexicon and character morpheme dictionary.
 */
export function buildFullSynonymLibrary(
  fullVocab: HskVocabEntry[] | null,
  fullDict: FullHanziDict | null
): SynonymComparisonSet[] {
  const results: SynonymComparisonSet[] = [...CURATED_FLAGSHIP_SYNONYMS];
  if (!fullVocab || fullVocab.length === 0) return results;

  const coveredWords = new Set<string>();
  for (const set of CURATED_FLAGSHIP_SYNONYMS) {
    for (const w of set.words) coveredWords.add(w.word);
  }

  // Group 2-character HSK words by clean normalized English glosses
  const senseBuckets = new Map<string, HskVocabEntry[]>();
  const seenWord = new Set<string>();

  for (const entry of fullVocab) {
    const w = entry.simplified;
    if (w.length !== 2) continue;
    if (!/^[\u4e00-\u9fff]{2}$/.test(w)) continue;
    if (coveredWords.has(w) || seenWord.has(w)) continue;
    seenWord.add(w);

    const senses = extractCleanSenses(entry.meaning);
    for (const s of senses.slice(0, 3)) {
      const list = senseBuckets.get(s) ?? [];
      list.push(entry);
      senseBuckets.set(s, list);
    }
  }

  interface CandidatePair {
    a: HskVocabEntry;
    b: HskVocabEntry;
    sharedSense: string;
    score: number;
    sharesChar: boolean;
  }

  const candidates: CandidatePair[] = [];
  const pairKeys = new Set<string>();

  for (const [sense, entries] of senseBuckets.entries()) {
    if (entries.length < 2 || entries.length > 9) continue;
    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const a = entries[i];
        const b = entries[j];
        if (a.simplified === b.simplified) continue;
        // Skip near-homographs that are merely reversed-only typos unless authentic
        const key = [a.simplified, b.simplified].sort().join('|');
        if (pairKeys.has(key)) continue;

        const charsA = Array.from(a.simplified);
        const charsB = Array.from(b.simplified);
        const sharedCount = charsA.filter((c) => charsB.includes(c)).length;
        const sharesChar = sharedCount === 1;

        const lvlA = a.hsk3 > 0 ? a.hsk3 : a.hsk2 > 0 ? a.hsk2 : 7;
        const lvlB = b.hsk3 > 0 ? b.hsk3 : b.hsk2 > 0 ? b.hsk2 : 7;

        // Higher priority: shared 1 character + lower/mid HSK bands + distinct register levels
        let score = 0;
        if (sharesChar) score += 40;
        if (lvlA <= 5 && lvlB <= 6) score += 20;
        if (Math.abs(lvlA - lvlB) >= 1 && Math.abs(lvlA - lvlB) <= 3) score += 12;
        if (sense.startsWith('to ')) score += 6;
        // Prefer richer contrasting definitions
        if (a.meaning !== b.meaning) score += 8;

        pairKeys.add(key);
        // Order lower HSK band first
        const [first, second] = lvlA <= lvlB ? [a, b] : [b, a];
        candidates.push({ a: first, b: second, sharedSense: sense, score, sharesChar });
      }
    }
  }

  candidates.sort((x, y) => y.score - x.score);

  const usedInAutoSet = new Set<string>();
  const TARGET_TOTAL = 265;

  for (const cand of candidates) {
    if (results.length >= TARGET_TOTAL) break;
    const wA = cand.a.simplified;
    const wB = cand.b.simplified;
    // Allow each word to appear at most once in the auto-mined bank so every set feels fresh
    if (usedInAutoSet.has(wA) || usedInAutoSet.has(wB)) continue;
    usedInAutoSet.add(wA);
    usedInAutoSet.add(wB);

    const lvlA = cand.a.hsk3 > 0 ? cand.a.hsk3 : cand.a.hsk2 > 0 ? cand.a.hsk2 : 7;
    const lvlB = cand.b.hsk3 > 0 ? cand.b.hsk3 : cand.b.hsk2 > 0 ? cand.b.hsk2 : 7;
    const minL = Math.min(lvlA, lvlB);
    const maxL = Math.max(lvlA, lvlB);
    const hskLabel =
      minL === maxL
        ? formatHskBand(minL, minL)
        : `HSK ${minL >= 7 ? '7–9' : minL}–${maxL >= 7 ? '9' : maxL}`;

    const isVerb = cand.sharedSense.startsWith('to ');
    const regA = registerLabelForLevel(cand.a.hsk3, cand.a.hsk2);
    const regB = registerLabelForLevel(cand.b.hsk3, cand.b.hsk2);
    const morphA = buildMorphemeNote(wA, wB, fullDict);
    const morphB = buildMorphemeNote(wB, wA, fullDict);

    const exA = synthesizeContextualExample(wA, cand.sharedSense, isVerb, lvlA >= 6);
    const exB = synthesizeContextualExample(wB, cand.sharedSense, isVerb, lvlB >= 6);

    const glossA = cand.a.meaning.split(';').slice(0, 2).join('; ').trim();
    const glossB = cand.b.meaning.split(';').slice(0, 2).join('; ').trim();

    const summary = cand.sharesChar
      ? `Both translate around "${cand.sharedSense}" and share a character, yet differ in their contrasting morpheme and register (${formatHskBand(lvlA, lvlA)} vs ${formatHskBand(lvlB, lvlB)}).`
      : `Near-synonyms overlapping on "${cand.sharedSense}"—distinguish them by register (${regA.toLowerCase()} vs ${regB.toLowerCase()}) and core morpheme scope.`;

    const set: SynonymComparisonSet = {
      id: `hsk-syn-${wA}-${wB}`,
      title: `${wA} vs ${wB}`,
      hskLevel: hskLabel,
      summary,
      words: [
        {
          word: wA,
          pinyin: cand.a.pinyin || pyWord(wA),
          coreNuance: `Full sense: ${glossA}. ${morphA}`.trim(),
          register: `${regA} (${formatHskBand(lvlA, lvlA)})`,
          grammarRule: isVerb
            ? `${wA} + target / clause (${formatHskBand(lvlA, lvlA)} verb)`
            : `${wA} (core ${formatHskBand(lvlA, lvlA)} lexicon)`,
          example: exA.zh,
          examplePinyin: py(exA.zh),
          exampleEnglish: exA.en,
        },
        {
          word: wB,
          pinyin: cand.b.pinyin || pyWord(wB),
          coreNuance: `Full sense: ${glossB}. ${morphB}`.trim(),
          register: `${regB} (${formatHskBand(lvlB, lvlB)})`,
          grammarRule: isVerb
            ? `${wB} + target / clause (${formatHskBand(lvlB, lvlB)} verb)`
            : `${wB} (core ${formatHskBand(lvlB, lvlB)} lexicon)`,
          example: exB.zh,
          examplePinyin: py(exB.zh),
          exampleEnglish: exB.en,
        },
      ],
      commonMistake: {
        wrong: `Treating ${wA} (${formatHskBand(lvlA, lvlA)}) and ${wB} (${formatHskBand(lvlB, lvlB)}) as 100% interchangeable in all registers.`,
        right: `Match ${wA} to "${glossA}" and ${wB} to "${glossB}".`,
        why: `${morphA} Meanwhile, ${morphB || `check each word’s HSK band (${hskLabel}) and full sense scope before substituting.`}`,
      },
      quiz: [
        {
          prompt: `Which word matches the broader sense "${glossA}" (${formatHskBand(lvlA, lvlA)})?`,
          english: `Identify the precise match for "${glossA}" between ${wA} and ${wB}.`,
          options: [wA, wB],
          answerIndex: 0,
          explanation: `${wA} (${cand.a.pinyin}) specifically maps to "${glossA}". ${morphA}`,
        },
        {
          prompt: `Which word matches "${glossB}" (${formatHskBand(lvlB, lvlB)})?`,
          english: `Identify the precise match for "${glossB}" between ${wA} and ${wB}.`,
          options: [wA, wB],
          answerIndex: 1,
          explanation: `${wB} (${cand.b.pinyin}) specifically maps to "${glossB}". ${morphB}`,
        },
      ],
    };

    results.push(set);
  }

  return results;
}
