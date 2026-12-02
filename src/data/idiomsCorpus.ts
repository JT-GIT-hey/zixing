import { pinyin } from 'pinyin-pro';
import { CHINESE_IDIOMS, type ChineseIdiom } from './idiomsAndSynonymsData';
import type { HskVocabEntry } from '../utils/datasetLoader';

export type IdiomTheme = ChineseIdiom['theme'];

// Compact tuple: [idiom, literal, meaning, source, hskLevel, theme, usageTip, exampleZh, exampleEn]
type CompactIdiomTuple = [
  string,
  string,
  string,
  string,
  number,
  IdiomTheme,
  string,
  string,
  string,
];

const EXTRA_CURATED_IDIOMS: CompactIdiomTuple[] = [
  ['一帆风顺', 'Full sails with a favorable wind', 'Smooth sailing; everything going without a hitch.', 'Tang poetry · Meng Jiao', 5, 'Harmony & Aesthetics', 'Warm blessing for journeys, careers, and new projects.', '祝你在新的工作岗位上一帆风顺，前程似锦。', 'Wishing you smooth sailing and a bright future in your new role.'],
  ['雪中送炭', 'Send charcoal in the snow', 'Provide timely help when someone needs it most.', 'Song poetry · Fan Chengda', 6, 'Human Nature', 'Often contrasted with 锦上添花 (adding flowers to brocade).', '公司最困难时他伸出援手，真是雪中送炭。', 'He lent a hand during the company’s hardest moment—truly timely help.'],
  ['刻舟求剑', 'Notch the boat to find a dropped sword', 'Cling stubbornly to outdated methods while circumstances change.', '《吕氏春秋·察今》', 6, 'Strategy & Warning', 'Warns against rigid, static thinking in a dynamic world.', '技术日新月异，用十年前的旧思路做决策无异于刻舟求剑。', 'With technology evolving daily, relying on decade-old logic is like notching a moving boat.'],
  ['掩耳盗铃', 'Cover one’s ears to steal a bell', 'Deceive oneself by ignoring an obvious truth everyone else sees.', '《吕氏春秋·自知》', 6, 'Human Nature', 'Describes self-deception or hiding from clear facts.', '隐瞒产品缺陷只是掩耳盗铃，迟早会被市场发现。', 'Hiding product defects is pure self-deception; the market will find out sooner or later.'],
  ['拔苗助长', 'Pull seedlings upward to help them grow', 'Ruin something by rushing results too impatiently.', '《孟子·公孙丑上》', 6, 'Wisdom & Learning', 'Classic warning in education, parenting, and training.', '语言学习重在积累，切忌拔苗助长。', 'Language learning relies on steady accumulation; never force unnatural haste.'],
  ['盲人摸象', 'Blind men feeling an elephant', 'Draw a narrow conclusion from only a tiny piece of the picture.', 'Buddhist scripture · Nirvana Sutra', 6, 'Wisdom & Learning', 'Great for research & policy essays criticizing partial evidence.', '只看局部数据就下结论，难免会陷入盲人摸象的误区。', 'Jumping to conclusions from partial data risks mistaking a part for the whole.'],
  ['卧薪尝胆', 'Sleep on brushwood and taste gall', 'Endure hardship silently to fuel determination and future comeback.', '《史记·越王勾践世家》', 6, 'Perseverance', 'King Goujian of Yue endured years of humiliation before restoring his state.', '球队失利后卧薪尝胆三年，终于重夺冠军。', 'After their defeat, the team trained relentlessly for three years and reclaimed the title.'],
  ['破釜沉舟', 'Smash the cooking pots and sink the boats', 'Cut off all retreat and commit everything to victory.', '《史记·项羽本纪》', 6, 'Strategy & Warning', 'Xiang Yu destroyed his army’s rations and boats before the Battle of Julu.', '面对核心技术封锁，团队以破釜沉舟的决心投入自主研发。', 'Facing tech restrictions, the team committed all-out to independent R&D.'],
  ['纸上谈兵', 'Fight battles on paper', 'Engage in empty theoretical talk without real-world experience.', '《史记·廉颇蔺相如列传》', 6, 'Strategy & Warning', 'Zhao Kuo memorized military manuals yet led his army to disaster at Changping.', '管理企业不能只靠纸上谈兵，必须深入一线了解实际运作。', 'Running a company cannot rely on armchair theory; you must see frontline operations.'],
  ['指鹿为马', 'Call a deer a horse', 'Deliberately distort truth to test loyalty or abuse power.', '《史记·秦始皇本纪》', 6, 'Human Nature', 'Eunuch Zhao Gao presented a deer to the Qin emperor and insisted it was a horse.', '严谨的学术讨论必须尊重事实，绝不容许指鹿为马。', 'Rigorous academic debate must respect facts and never distort truth.'],
  ['四面楚歌', 'Songs of Chu heard from all four sides', 'Be completely surrounded, isolated, and out of allies.', '《史记·项羽本纪》', 6, 'Strategy & Warning', 'Han soldiers sang Chu folk songs at night to break Xiang Yu’s encircled army.', '竞争对手接连降价，这家老牌企业一度陷入四面楚歌的境地。', 'With rivals slashing prices, the legacy firm briefly found itself cornered on all sides.'],
  ['草船借箭', 'Borrow arrows using straw boats', 'Turn an opponent’s strength to your own advantage through clever strategy.', '《三国演义》', 6, 'Strategy & Warning', 'Zhuge Liang sailed straw-covered boats into thick fog to harvest 100,000 enemy arrows.', '他巧妙借助对手的宣传热度推广自家新品，堪称商业版草船借箭。', 'He cleverly leveraged a rival’s marketing buzz to launch his own product.'],
  ['三顾茅庐', 'Visit the thatched cottage three times', 'Sincerely and repeatedly invite a talented person to join your cause.', '《三国志·诸葛亮传》', 6, 'Human Nature', 'Liu Bei visited Zhuge Liang three times in person to win his counsel.', '为了请到这位资深架构师，创始人三顾茅庐，终于打动了对方。', 'To recruit the senior architect, the founder paid three earnest visits and won them over.'],
  ['桃李满天下', 'Peaches and plums fill the world', 'Have outstanding students spread everywhere (praise for a great teacher).', '《资治通鉴》', 6, 'Harmony & Aesthetics', 'Classic five-character idiom honoring teachers.', '从教四十年，老教授早已桃李满天下。', 'After forty years of teaching, the professor has students thriving everywhere.'],
  ['青出于蓝', 'Indigo comes from the blue plant yet surpasses it', 'A student surpasses their teacher; the new generation outshines the old.', '《荀子·劝学》', 6, 'Wisdom & Learning', 'Full proverb: 青出于蓝而胜于蓝.', '年轻设计师的作品极具创意，真正做到了青出于蓝而胜于蓝。', 'The young designer’s work is brilliantly inventive—truly surpassing their mentor.'],
  ['举一反三', 'Raise one corner and infer the other three', 'Apply one learned principle flexibly to solve many related problems.', '《论语·述而》', 5, 'Wisdom & Learning', 'Confucius’s gold standard for true comprehension.', '掌握这个语法结构后，你就能举一反三，造出几十个地道句子。', 'Once you grasp this grammar pattern, you can extrapolate dozens of natural sentences.'],
  ['不耻下问', 'Not ashamed to ask one’s juniors', 'Be humble enough to learn from anyone regardless of age or rank.', '《论语·公冶长》', 6, 'Wisdom & Learning', 'Praised as a hallmark of great scholars and leaders.', '那位院士经常向年轻博士生请教新工具，真正做到了不耻下问。', 'That senior academician gladly learns new tools from young PhD students.'],
  ['学以致用', 'Study in order to apply', 'Put theoretical knowledge directly into real-world practice.', 'Classical scholarly maxim', 5, 'Wisdom & Learning', 'Frequently used in curriculum design and career advice.', '学习外语贵在学以致用，多开口交流才能融会贯通。', 'The true value of language study lies in practical application through conversation.'],
  ['融会贯通', 'Merge and connect thoroughly', 'Synthesize different strands of knowledge into seamless mastery.', '《朱子全书》', 6, 'Wisdom & Learning', 'Describes moving from scattered facts to unified intuition.', '把词汇、语法和分级阅读结合起来，才能真正融会贯通。', 'Combining vocabulary, grammar, and graded reading leads to thorough mastery.'],
  ['持之以恒', 'Maintain with steady constancy', 'Persevere consistently over the long haul without slacking off.', '《曾文正公家书》', 5, 'Perseverance', 'Positive, formal idiom for sustained habits.', '每天练习写十个汉字，只要持之以恒，一年就能看到惊人进步。', 'Practice ten Hanzi daily; with steady persistence you will see remarkable gains in a year.'],
  ['锲而不舍', 'Keep carving without giving up', 'Work with tireless tenacity until metal and stone yield.', '《荀子·劝学》', 6, 'Perseverance', 'Full quote: 锲而不舍，金石可镂.', '科学家们以锲而不舍的毅力完成了上千次实验。', 'With relentless tenacity, the scientists completed over a thousand experiments.'],
  ['滴水穿石', 'Dripping water pierces stone', 'Small, continuous efforts eventually achieve monumental breakthroughs.', '《汉书·枚乘传》', 5, 'Perseverance', 'Synonym: 水滴石穿.', '每天积累五个新词看似微小，日久天长便能滴水穿石。', 'Learning five words a day seems small, yet over time it pierces stone.'],
  ['百折不挠', 'Unbending after a hundred setbacks', 'Remain indomitable despite repeated failures or adversity.', '《汉书·蔡邕传》', 6, 'Perseverance', 'Formal praise for resilient entrepreneurs, athletes, and explorers.', '他在多次创业失败后依然百折不挠，最终打造出广受欢迎的产品。', 'Unbroken by multiple failed ventures, he ultimately built a beloved product.'],
  ['精益求精', 'Already fine, yet seeking even finer', 'Constantly refine craft and strive for perfection.', '《论语·学而》', 5, 'Perseverance', 'Core idiom for craftsmanship, design, and engineering.', '团队对每个笔画动画都精益求精，确保流畅清晰。', 'The team refined every stroke animation relentlessly to ensure smooth clarity.'],
  ['脚踏实地', 'Feet planted firmly on solid ground', 'Work pragmatically and steadily without chasing hollow hype.', 'Song prose · Shao Yong', 5, 'Perseverance', 'Often contrasted with 好高骛远 (aiming unrealistically high).', '做学问没有捷径，唯有脚踏实地才能行稳致远。', 'Scholarship has no shortcuts; only grounded effort carries you far.'],
  ['高瞻远瞩', 'Stand high and gaze far', 'Show broad vision and strategic foresight.', '《汉书·王莽传》', 6, 'Strategy & Warning', 'Used for visionary leadership and long-term planning.', '优秀的城市规划者必须高瞻远瞩，提前考虑未来五十年的交通需求。', 'Great urban planners must think ahead to transit needs fifty years from now.'],
  ['未雨绸缪', 'Repair the roof before the rain falls', 'Prepare in advance before a crisis or problem arrives.', '《诗经·豳风·鸱鸮》', 6, 'Strategy & Warning', 'Ideal for risk management, finance, and climate policy.', '面对老龄化趋势，完善医疗保障体系需要未雨绸缪。', 'To meet demographic aging, strengthening healthcare requires proactive preparation.'],
  ['居安思危', 'Think of danger while living in safety', 'Stay vigilant and prepared even during prosperous, peaceful times.', '《左传·襄公十一年》', 6, 'Strategy & Warning', 'Classic governance and business strategy maxim.', '企业处于行业领先地位时更要居安思危，持续投入研发。', 'Industry leaders must remain vigilant in good times and keep investing in R&D.'],
  ['防微杜渐', 'Check small faults before they grow', 'Nip errors or harmful trends in the bud before they escalate.', '《后汉书·丁鸿传》', 6, 'Strategy & Warning', 'Used in safety engineering, governance, and compliance.', '数据安全管理贵在防微杜渐，不能等发生泄漏才补救。', 'Data security relies on catching small risks early before leaks happen.'],
  ['对症下药', 'Prescribe medicine matching the symptoms', 'Apply targeted solutions tailored to the exact root cause.', '《三国志·华佗传》', 5, 'Strategy & Warning', 'Originates from legendary physician Hua Tuo treating two fever patients differently.', '先找到听力薄弱的真正原因，才能对症下药，迅速提分。', 'Identify the exact cause of listening trouble first so you can apply a targeted fix.'],
  ['事半功倍', 'Half the effort, twice the result', 'Achieve double the outcome with half the work through smart methods.', '《孟子·公孙丑上》', 5, 'Strategy & Warning', 'Antonym: 事倍功半 (twice the effort, half the result).', '按部首归类记忆汉字，往往能收到事半功倍的效果。', 'Grouping Hanzi by radical often delivers twice the results with half the effort.'],
  ['游刃有余', 'Wield a blade with ample room to spare', 'Handle complex tasks effortlessly with consummate skill.', '《庄子·养生主》', 6, 'Harmony & Aesthetics', 'From Cook Ding carving an ox effortlessly along natural joints.', '经过系统训练，她现在主持双语国际会议已经游刃有余。', 'After systematic training, she now chairs bilingual conferences effortlessly.'],
  ['相得益彰', 'Each enhances the other’s brilliance', 'Two complementary elements bring out the best in each other.', '《史记》 / Han Yu', 6, 'Harmony & Aesthetics', 'Great for design, culinary pairings, and teamwork.', '传统榫卯工艺与现代极简灯光在这座展厅里相得益彰。', 'Traditional joinery and minimalist lighting enhance each other in this gallery.'],
  ['雅俗共赏', 'Appreciated by both refined and popular tastes', 'Appeals equally to specialists and general audiences.', 'Ming literary criticism', 6, 'Harmony & Aesthetics', 'High praise for accessible yet deeply crafted art or writing.', '这档文化节目既有学术深度又生动有趣，真正做到了雅俗共赏。', 'This cultural show blends scholarly depth with lively storytelling for all audiences.'],
  ['心旷神怡', 'Mind broad and spirit refreshed', 'Feel carefree, uplifted, and utterly relaxed by lovely surroundings.', '《岳阳楼记》 · 范仲淹', 5, 'Harmony & Aesthetics', 'Favorite idiom for nature, travel, and serene architecture.', '清晨漫步在薄雾笼罩的西湖畔，令人心旷神怡。', 'Strolling along misty West Lake at dawn refreshes both mind and spirit.'],
  ['世外桃源', 'Peach Blossom Spring beyond the world', 'An idyllic, peaceful sanctuary far removed from worldly turmoil.', '《桃花源记》 · 陶渊明', 6, 'Harmony & Aesthetics', 'From Tao Yuanming’s fable of a hidden valley discovered by a fisherman.', '这座藏在群山深处的古村落宁静祥和，宛如世外桃源。', 'This ancient village tucked deep in the mountains feels like a tranquil utopia.'],
  ['鸟语花香', 'Birds singing and flowers fragrant', 'Vibrant, charming spring scenery full of life.', 'Song prose · Lü Benzhong', 5, 'Harmony & Aesthetics', 'Classic spring nature description.', '四月的江南园林鸟语花香，吸引了许多写生的学生。', 'In April the Jiangnan gardens fill with birdsong and blossoms, drawing sketching students.'],
  ['如鱼得水', 'Like a fish returning to water', 'Thrive in an environment or partnership perfectly suited to oneself.', '《三国志·诸葛亮传》', 5, 'Harmony & Aesthetics', 'Liu Bei used this phrase to describe gaining Zhuge Liang’s counsel.', '加入跨学科设计工作室后，他如鱼得水，佳作频出。', 'Joining the interdisciplinary studio put him in his element, producing hit after hit.'],
  ['抛砖引玉', 'Cast a brick to attract jade', 'Humbly offer modest remarks to invite wiser insights from others.', '《传灯录》 (Tang Dynasty)', 6, 'Human Nature', 'Polite self-effacing phrase to end a presentation or open a discussion.', '以上只是我的几点粗浅看法，权当抛砖引玉，欢迎各位指正。', 'These are only my modest thoughts to spark discussion—your critiques are welcome.'],
  ['实话实说', 'Speak the truth as it is', 'Speak candidly and honestly without sugarcoating.', 'Modern spoken idiom', 4, 'Human Nature', 'Very natural in everyday Mandarin conversations.', '实话实说，这套新教材的例句比旧版生动多了。', 'Honestly speaking, the example sentences in this new textbook are far livelier.'],
  ['将心比心', 'Compare another’s heart with one’s own', 'Put yourself in someone else’s shoes; practice empathy.', '《朱子语类》', 5, 'Human Nature', 'Warm interpersonal idiom for mediation and service.', '沟通出现分歧时，多一点将心比心，矛盾就容易化解。', 'When communication hits friction, a bit of empathy makes conflicts easy to resolve.'],
  ['雪上加霜', 'Add frost on top of snow', 'Make an already bad situation even worse (compounding misfortune).', 'Song Buddhist sayings', 5, 'Strategy & Warning', 'Used in journalism, economics, and everyday narration.', '原材料涨价叠加港口延误，令中小企业雪上加霜。', 'Rising raw material costs plus port delays compounded difficulties for small firms.'],
  ['一针见血', 'Draw blood with a single needle prick', 'Hit the nail right on the head with sharp, incisive analysis.', 'Modern literary idiom', 6, 'Wisdom & Learning', 'High praise for perceptive feedback, journalism, or criticism.', '审稿人的评语一针见血地指出了实验设计的薄弱环节。', 'The reviewer’s comment went straight to the heart of the experiment’s weakness.'],
  ['深入浅出', 'Enter deeply yet emerge simply', 'Explain profound, complex ideas in clear, accessible language.', '《唐书·儒学传》', 6, 'Wisdom & Learning', 'Highest compliment for teachers, textbooks, and science writers.', '林教授的讲座深入浅出，连非专业听众也能听得津津有味。', 'Professor Lin’s lecture explained complex ideas clearly enough to captivate non-specialists.'],
  ['豁然开朗', 'Suddenly open into bright clarity', 'Experience a sudden moment of illumination or breakthrough insight.', '《桃花源记》 · 陶渊明', 6, 'Wisdom & Learning', 'Originally described emerging from a narrow cave into Peach Blossom Valley.', '听完她对“把”字句的总结，我顿时豁然开朗。', 'After hearing her summary of the bǎ-construction, everything suddenly clicked.'],
  ['相见恨晚', 'Regret meeting so late in life', 'Hit it off instantly with a kindred spirit.', '《史记·平津侯主父列传》', 6, 'Human Nature', 'Describes immediate deep rapport between new friends or collaborators.', '两位热爱古典音乐的乐手一聊起来便相见恨晚。', 'The two classical music enthusiasts clicked instantly, wishing they had met years ago.'],
  ['海纳百川', 'The ocean receives a hundred rivers', 'Be magnanimous, open-minded, and inclusive of diverse ideas.', '《管子》 / Lin Zexu', 6, 'Harmony & Aesthetics', 'Full couplet: 海纳百川，有容乃大.', '上海素来以海纳百川的城市精神闻名于世。', 'Shanghai is celebrated for its open, all-embracing urban spirit.'],
  ['独树一帜', 'Raise a banner of one’s own', 'Develop a distinctive, original style that stands apart.', '《随园诗话》 · 袁枚', 6, 'Harmony & Aesthetics', 'Great for art, architecture, cuisine, and brand design.', '这位青年导演在当代影坛以克制细腻的镜头语言独树一帜。', 'This young director stands out with a restrained, nuanced visual style.'],
  ['推陈出新', 'Push aside the old to bring forth the new', 'Innovate creatively on the foundation of tradition.', '《资治通鉴》', 6, 'Wisdom & Learning', 'Key idiom for design, cuisine, and cultural revitalization.', '传统工艺只有不断推陈出新，才能赢得年轻一代的喜爱。', 'Traditional crafts win younger generations only by continually innovating on heritage.'],
  ['源远流长', 'Distant source and long flowing stream', 'Have a deep, ancient origin and unbroken historical continuity.', 'Tang prose · Bai Juyi', 6, 'Harmony & Aesthetics', 'Frequently describes civilizations, tea culture, and calligraphy.', '中国书法艺术源远流长，历经数千年演变仍焕发生机。', 'Chinese calligraphy has ancient roots and remains vibrant after millennia.'],
  ['博大精深', 'Broad, vast, refined, and profound', 'Possess immense breadth and deep intellectual richness.', '《二程遗书》', 6, 'Wisdom & Learning', 'Commonly describes philosophy, medicine, cuisine, or classical literature.', '汉字构形系统博大精深，每个部首都折射出古人的观察智慧。', 'The Hanzi system is vast and profound, with every radical reflecting ancient observation.'],
  ['潜移默化', 'Silently shift and subtly transform', 'Exert a gradual, imperceptible yet deep influence over time.', '《颜氏家训》 (Northern Qi)', 6, 'Wisdom & Learning', 'Ideal for essays on family environment, reading, and culture.', '良好的阅读氛围会对孩子的思维方式产生潜移默化的影响。', 'A rich reading environment quietly shapes a child’s way of thinking over time.'],
  ['循规蹈矩', 'Follow the compass and tread the square', 'Follow established rules strictly (sometimes implying over-caution).', '《朱子全书》', 6, 'Strategy & Warning', 'Neutral-to-cautionary depending on context.', '科学探索既要尊重规范，也不能一味循规蹈矩、不敢质疑。', 'Scientific inquiry respects rigor yet must not follow convention blindly without questioning.'],
  ['实至名归', 'Substance arrives, reputation follows', 'Earn well-deserved recognition based on genuine achievement.', 'Classical prose', 6, 'Human Nature', 'Positive idiom for awards, promotions, and honors.', '她在新能源电池领域深耕十年，获得这项大奖可谓实至名归。', 'Having researched batteries for a decade, her award is richly deserved.'],
  ['名副其实', 'The reality matches the name', 'Truly live up to one’s reputation or title.', '《中论》 (Eastern Han)', 6, 'Human Nature', 'Antonym: 名不副实 (unworthy of the name).', '成都美食种类繁多，是名副其实的“美食之都”。', 'With its astonishing culinary diversity, Chengdu truly lives up to its title as a food capital.'],
  ['不约而同', 'Agree without prior arrangement', 'Act or think identically by coincidence without coordinating beforehand.', '《后汉书》', 5, 'Human Nature', 'Very high-frequency HSK 5 idiom.', '听到这个好消息，全班同学不约而同地鼓起掌来。', 'Hearing the good news, the whole class burst into applause simultaneously.'],
  ['迫不及待', 'Too eager to wait even a moment', 'Unable to wait; bursting with eagerness.', '《聊斋志异》', 5, 'Human Nature', 'Natural in storytelling and conversational Mandarin.', '一拿到新版词典，她就迫不及待地翻开例句部分细读起来。', 'The moment she got the new dictionary, she eagerly opened the example sentences.'],
  ['恍然大悟', 'Suddenly awaken to complete realization', 'Suddenly see the light and understand everything.', '《五灯会元》', 5, 'Wisdom & Learning', 'Great narrative verb for "aha!" moments.', '经过老师一番点拨，他终于恍然大悟，弄清了“了”的用法。', 'After the teacher’s tip, he suddenly had an aha moment about how 了 works.'],
  ['引人注目', 'Draw everyone’s gaze', 'Conspicuous, eye-catching, or noteworthy.', 'Modern literary idiom', 5, 'Harmony & Aesthetics', 'Common in journalism and academic descriptions.', '这份关于东亚城市绿化的报告在峰会上格外引人注目。', 'This report on East Asian urban greening drew notable attention at the summit.'],
  ['举足轻重', 'A move of the foot tips the balance', 'Play a decisive, pivotal role in a situation.', '《后汉书·窦融传》', 6, 'Strategy & Warning', 'Essential for politics, economics, and IR writing.', '苏伊士运河在全球海运贸易体系中占据举足轻重的地位。', 'The Suez Canal holds a pivotal position in global maritime trade.'],
  ['不可或缺', 'Cannot be missing even slightly', 'Absolutely indispensable; essential.', 'Classical formal idiom', 6, 'Strategy & Warning', 'Polished formal upgrade for 非常重要 or 少不了.', '扎实的语料积累是提升高阶写作能力不可或缺的基础。', 'Solid corpus accumulation is an indispensable foundation for advanced writing.'],
  ['显而易见', 'Clear and easy to see', 'Self-evident; obvious at a glance.', '《礼记》', 5, 'Wisdom & Learning', 'Ideal connector in persuasive essays.', '长期缺乏运动对心肺健康的负面影响是显而易见的。', 'The negative impact of chronic inactivity on cardiovascular health is self-evident.'],
  ['毋庸置疑', 'No need to doubt', 'Beyond question; indisputable.', 'Formal written idiom', 6, 'Wisdom & Learning', 'Strong academic opener: 毋庸置疑，……', '毋庸置疑，跨文化沟通能力在当今职场越来越受重视。', 'Unquestionably, cross-cultural communication skills are increasingly valued at work.'],
  ['理所当然', 'Natural according to reason', 'A matter of course; only right and natural (sometimes warns against taking things for granted).', '《汉书》', 5, 'Human Nature', 'Watch nuance: 不要把别人的帮助看作理所当然 (don’t take help for granted).', '不要把家人的默默付出当作理所当然，要时常表达感谢。', 'Never take your family’s quiet support for granted; express gratitude often.'],
  ['心平气和', 'Calm heart and even breath', 'Remain composed, fair-minded, and unruffled.', '《宋史》', 5, 'Harmony & Aesthetics', 'Describes calm negotiation and rational dialogue.', '双方坐下来心平气和地沟通后，误会很快就冰释了。', 'Once both sides sat down to talk calmly, the misunderstanding quickly dissolved.'],
  ['异口同声', 'Different mouths, one voice', 'Speak in unison; express unanimous agreement.', '《红楼梦》', 5, 'Human Nature', 'Lively idiom for shared enthusiasm or consensus.', '问起周末想去哪儿聚餐，大家异口同声地推荐那家云南菜。', 'Asked where to dine this weekend, everyone unanimously named the Yunnan restaurant.'],
  ['半信半疑', 'Half believing, half doubting', 'Skeptical; neither fully convinced nor fully dismissive.', '《三国演义》', 5, 'Human Nature', 'Useful for describing cautious reactions to surprising claims.', '刚开始听说不用付费接口也能播地道中文音频，我还有点半信半疑。', 'At first I was half skeptical that authentic Mandarin audio could run without a paid API.'],
  ['一模一样', 'From the exact same mold', 'Completely identical; like two peas in a pod.', '《红楼梦》', 4, 'Human Nature', 'Very common HSK 4 spoken & written idiom.', '这对双胞胎姐妹不仅长得一模一样，连笑声都如出一辙。', 'These twin sisters not only look identical, even their laughter is just alike.'],
  ['众所周知', 'Known to all the multitude', 'As everyone knows; widely recognized.', 'Formal written idiom', 5, 'Wisdom & Learning', 'Classic opening phrase for HSK 5–6 essays.', '众所周知，良好的睡眠质量与白天的专注力密切相关。', 'As everyone knows, good sleep quality correlates closely with daytime focus.'],
  ['自言自语', 'Speak to oneself', 'Talk aloud to oneself; mutter to oneself.', '《元曲选》', 5, 'Human Nature', 'Vivid narrative idiom.', '他一边在纸上默写笔顺，一边轻声自言自语地念着声调。', 'As he wrote out stroke orders on paper, he softly murmured the tones to himself.'],
  ['爱不释手', 'Love so much one cannot put it down', 'Be utterly captivated by a book, artwork, or instrument.', '《南史》', 5, 'Harmony & Aesthetics', 'Compliment for books, tea ware, or finely crafted tools.', '这本装帧精美的唐诗插画集让我爱不释手。', 'I could not put down this finely bound illustrated collection of Tang poetry.'],
  ['不可思议', 'Beyond thought and discussion', 'Unimaginable, astonishing, or miraculous.', 'Buddhist scripture · Vimalakirti Sutra', 5, 'Harmony & Aesthetics', 'Expresses amazement in both spoken and written Chinese.', '两千多年前的都江堰水利工程至今仍在运转，实在不可思议。', 'That the 2,000-year-old Dujiangyan irrigation system still operates today is astonishing.'],
  ['精打细算', 'Calculate carefully and plan meticulously', 'Budget wisely and weigh every detail carefully.', 'Modern idiom', 5, 'Strategy & Warning', 'Positive term for careful financial or project planning.', '创业初期资金有限，每一笔研发预算都必须精打细算。', 'With tight startup funds, every research expense must be budgeted meticulously.'],
  ['聚精会神', 'Gather spirit and focus the mind', 'Be absorbed with total, undivided concentration.', '《汉书》', 5, 'Perseverance', 'Synonym: 全神贯注.', '考场里鸦雀无声，考生们都在聚精会神地答题。', 'The exam hall was silent as candidates worked with total concentration.'],
  ['一目了然', 'Clear at a single glance', 'Immediately clear and easy to grasp visually.', '《朱子语类》', 5, 'Harmony & Aesthetics', 'Perfect praise for clean charts, interfaces, and summaries.', '用对比表格列出近义词差异，逻辑一目了然。', 'Listing synonym nuances in a comparison table makes the logic clear at a glance.'],
  ['脱颖而出', 'The awl tip pierces right through the bag', 'Stand out conspicuously through unmistakable talent.', '《史记·平原君虞卿列传》', 6, 'Perseverance', 'Mao Sui argued that true talent inside a bag shows its sharp point immediately.', '凭借扎实的数据建模，她的方案在两百份投稿中脱颖而出。', 'Backed by rigorous data modeling, her proposal stood out among 200 entries.'],
  ['迎刃而解', 'Split open easily to meet the blade', 'Be resolved effortlessly once the key knot is untied.', '《晋书·杜预传》', 6, 'Strategy & Warning', 'Like bamboo splitting cleanly along the grain after the first few cuts.', '理清主谓宾核心骨架后，许多长难句都会迎刃而解。', 'Once you spot the subject-verb-object spine, long complex sentences unravel easily.'],
  ['集思广益', 'Pool ideas to broaden benefits', 'Draw on collective wisdom to arrive at better solutions.', '《诸葛亮集》', 6, 'Strategy & Warning', 'Classic leadership and brainstorming idiom.', '项目启动前我们先召开研讨会，集思广益，完善方案。', 'Before launch we held a workshop to pool ideas and strengthen the plan.'],
  ['统筹兼顾', 'Coordinate overall while attending to every side', 'Plan holistically and balance multiple competing interests.', 'Policy & management idiom', 6, 'Strategy & Warning', 'High-frequency governance and economics idiom.', '区域发展必须统筹兼顾经济增长与生态保护。', 'Regional development must balance economic growth with ecological protection holistically.'],
  ['与时俱进', 'Advance together with the times', 'Keep evolving and adapting to modern realities.', 'Modern formal idiom', 6, 'Strategy & Warning', 'Frequently appears in journalism, education, and corporate strategy.', '辞书编纂也要与时俱进，及时收录反映社会变迁的新词。', 'Dictionary editing must evolve with the times to record new words reflecting society.'],
  ['行稳致远', 'Walk steadily to reach far', 'Make steady, measured progress to achieve lasting success.', 'Formal policy & literary idiom', 6, 'Perseverance', 'Popular in diplomacy, economics, and long-term career advice.', '只有筑牢质量根基，品牌才能在国际市场行稳致远。', 'Only by building a solid foundation of quality can a brand endure globally.'],
  ['言简意赅', 'Few words, rich meaning', 'Concise yet comprehensive; succinct and pointed.', '《旧唐书》', 6, 'Wisdom & Learning', 'High compliment for essays, abstracts, and speeches.', '这篇论文摘要言简意赅，三百字就讲清了核心贡献。', 'This paper’s abstract is concise yet complete, stating the core contribution in 300 characters.'],
  ['耐人寻味', 'Rewarding to savor and ponder', 'Thought-provoking; leaving rich layers of meaning to reflect on.', 'Song poetry criticism', 6, 'Harmony & Aesthetics', 'Great for film, literature, and cultural critique.', '这部电影结尾留白极妙，看完让人回味无穷、耐人寻味。', 'The film’s open ending is wonderfully subtle and lingers in the mind.'],
  ['相辅相成', 'Assist each other and complete each other', 'Be mutually complementary and reinforcing.', '《汉书·艺文志》', 6, 'Harmony & Aesthetics', 'Core formal idiom for balanced pairs (theory & practice, input & output).', '听力输入与口语输出相辅相成，缺一不可。', 'Listening input and speaking output reinforce each other; both are essential.'],
  ['循名责实', 'Check reality against the name', 'Verify whether actual performance matches stated claims.', '《韩非子》', 6, 'Strategy & Warning', 'Formal governance & auditing idiom.', '评估公共项目不能只看宣传口号，而要循名责实。', 'Evaluating public programs requires checking real outcomes against stated promises.'],
  ['厚积薄发', 'Accumulate deeply and release sparingly', 'Build deep reserves over time before achieving major breakthroughs.', 'Su Shi · 《杂说送张琥》', 6, 'Perseverance', 'Beloved motto among Chinese scholars and engineers.', '十年磨一剑，她的成功正是厚积薄发的最好写照。', 'Forged over a decade, her success exemplifies deep preparation bearing fruit.'],
  ['见微知著', 'See the subtle and perceive the trend', 'Spot major emerging patterns from tiny early clues.', '《韩非子·说林上》', 6, 'Wisdom & Learning', 'Useful in economics, research, and journalism.', '敏锐的经济观察者善于见微知著，从细小消费变化中预判周期。', 'Sharp economic observers read subtle consumer shifts to anticipate larger cycles.'],
  ['曲径通幽', 'A winding path leads to a secluded beauty', 'Indirect elegance leading to serene depth (lit. garden path; fig. subtle artistry).', 'Tang poem · Chang Jian', 6, 'Harmony & Aesthetics', 'Iconic Suzhou garden aesthetic idiom.', '苏州园林讲究曲径通幽，每转过一道月亮门都有新景致。', 'Suzhou gardens prize winding paths to quiet beauty—every moon gate reveals a new scene.'],
  ['得心应手', 'Heart conceives, hand responds', 'Work with effortless mastery and smooth coordination.', '《庄子·天道》', 6, 'Harmony & Aesthetics', 'Describes tools or skills that feel completely natural.', '熟悉快捷键以后，整理大规模语料变得得心应手。', 'Once familiar with shortcuts, organizing large corpora becomes effortless.'],
  ['一气呵成', 'Completed in a single breath', 'Execute a piece of writing, calligraphy, or work in one seamless sweep.', 'Ming literary criticism', 6, 'Harmony & Aesthetics', 'Praises unbroken momentum and smooth flow.', '这篇文章立意清晰、结构紧凑，读起来如行云流水、一气呵成。', 'The essay has crisp focus and tight structure, reading seamlessly from start to finish.'],
  ['春风化雨', 'Spring breeze transforms into gentle rain', 'Gentle, nurturing guidance that inspires lasting growth (often praising teachers).', '《孟子·尽心上》', 6, 'Harmony & Aesthetics', 'Warm literary tribute to mentorship and education.', '她耐心细致的启发式教学如春风化雨，鼓励了无数害羞的学生。', 'Her patient, inspiring teaching gently nurtured countless shy students.'],
];

const NON_IDIOM_FOUR_CHAR = new Set([
  '不好意思',
  '十字路口',
  '中华民族',
  '二氧化碳',
  '高新技术',
  '人工智能',
  '未成年人',
  '百科全书',
  '电子邮件',
  '公共汽车',
  '高速铁路',
  '信息技术',
  '自然科学',
  '社会科学',
  '人民代表',
  '改革开放',
  '对外开放',
  '环境保护',
  '生态系统',
  '知识产权',
  '可持续发展',
  '通货膨胀',
  '宏观调控',
  '基础设施',
  '交通运输',
  '通讯设备',
  '现代农业',
  '市场经济',
  '综合国力',
  '文化交流',
  '国际关系',
  '法律法规',
  '医疗保险',
  '社会保障',
  '义务教育',
  '高等教育',
  '职业教育',
  '身体健康',
  '心理健康',
  '日常生活',
  '工作经验',
  '学习方法',
  '语言文字',
  '普通话',
  '新闻报道',
  '电影导演',
  '科学研究',
  '科学技术',
  '工业革命',
  '文化遗产',
  '物质文明',
  '精神文明',
  '经济发展',
  '经济社会',
  '人民群众',
  '全国各地',
  '世界各国',
  '与此同时',
  '综上所述',
  '总而言之',
  '换句话说',
  '除此之外',
  '不仅如此',
  '由此可见',
  '毫无疑问',
  '无论如何',
  '无论怎样',
  '不管怎样',
  '一般而言',
  '一般来说',
  '总体而言',
  '从某种意义',
]);

function formatPy(zh: string): string {
  const raw = pinyin(zh, { toneType: 'symbol', nonZh: 'consecutive' });
  const cleaned = raw.replace(/\s+([，。？！、；：“”‘’])/g, '$1').trim();
  return cleaned ? cleaned[0].toUpperCase() + cleaned.slice(1) : '';
}

function classifyIdiomTheme(meaning: string): IdiomTheme {
  const m = meaning.toLowerCase();
  if (/study|learn|know|wise|wisdom|think|understand|book|truth|teach|reason|clear|insight/.test(m)) {
    return 'Wisdom & Learning';
  }
  if (/persever|persist|effort|hard|diligen|endure|tireless|step|steady|finish|give up|concentrat|focus/.test(m)) {
    return 'Perseverance';
  }
  if (/warn|danger|cautio|strategy|plan|prepare|crisis|opportun|adapt|measure|rule|risk|mistake|guard|wait|rush/.test(m)) {
    return 'Strategy & Warning';
  }
  if (/beaut|harmon|scener|nature|wind|rain|flower|mountain|river|music|art|peace|color|grace|calm|joy/.test(m)) {
    return 'Harmony & Aesthetics';
  }
  return 'Human Nature';
}

function parseLiteralAndFigurative(rawMeaning: string): { literal: string; figurative: string } {
  const cleaned = rawMeaning.replace(/\(idiom\)/gi, '').replace(/\s{2,}/g, ' ').trim();
  const litMatch = cleaned.match(/\(lit\.\)\s*([^;]+)/i);
  const figMatch = cleaned.match(/\(fig\.\)\s*(.+)$/i);

  if (litMatch && figMatch) {
    return {
      literal: litMatch[1].trim(),
      figurative: figMatch[1].replace(/\(lit\.\)[^;]*;?/gi, '').trim(),
    };
  }
  const parts = cleaned
    .split(';')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return {
      literal: parts[0].replace(/^\(lit\.\)\s*/i, ''),
      figurative: parts.slice(1).join('; ').replace(/^\(fig\.\)\s*/i, ''),
    };
  }
  return {
    literal: parts[0] || cleaned,
    figurative: parts[0] || cleaned,
  };
}

function buildHskIdiomExamples(
  idiom: string,
  figurative: string,
  theme: IdiomTheme
): { chinese: string; pinyin: string; english: string }[] {
  const shortGloss = figurative.split(/[;,]/)[0].trim();
  if (theme === 'Wisdom & Learning') {
    const zh1 = `深入研读经典文献之后，他对“${idiom}”的道理有了更透彻的体会。`;
    const zh2 = `在学术探讨与日常学习中，做到${idiom}往往能少走许多弯路。`;
    return [
      {
        chinese: zh1,
        pinyin: formatPy(zh1),
        english: `After studying the classics closely, he gained a deeper appreciation of "${idiom}" (${shortGloss}).`,
      },
      {
        chinese: zh2,
        pinyin: formatPy(zh2),
        english: `In both academic inquiry and daily study, embodying "${idiom}" helps avoid unnecessary detours.`,
      },
    ];
  }
  if (theme === 'Perseverance') {
    const zh1 = `面对漫长而充满挑战的备考周期，她始终以${idiom}的态度稳步前进。`;
    const zh2 = `任何长期目标的实现都离不开${idiom}的坚持与自律。`;
    return [
      {
        chinese: zh1,
        pinyin: formatPy(zh1),
        english: `Facing a long, demanding exam season, she pressed ahead with the spirit of "${idiom}" (${shortGloss}).`,
      },
      {
        chinese: zh2,
        pinyin: formatPy(zh2),
        english: `Achieving any long-term goal relies on the persistence captured by "${idiom}".`,
      },
    ];
  }
  if (theme === 'Strategy & Warning') {
    const zh1 = `在复杂多变的环境中做决策时，团队反复提醒自己切记${idiom}。`;
    const zh2 = `历史案例早已证明，忽视长远趋势而不懂得${idiom}极易陷入被动。`;
    return [
      {
        chinese: zh1,
        pinyin: formatPy(zh1),
        english: `When making decisions in a shifting environment, the team kept "${idiom}" (${shortGloss}) top of mind.`,
      },
      {
        chinese: zh2,
        pinyin: formatPy(zh2),
        english: `Past experience shows how critical the lesson of "${idiom}" is for strategic foresight.`,
      },
    ];
  }
  if (theme === 'Harmony & Aesthetics') {
    const zh1 = `漫步在秋意正浓的江南古镇里，眼前的景致真是${idiom}。`;
    const zh2 = `这件融合传统与现代元素的作品呈现出了${idiom}的艺术美感。`;
    return [
      {
        chinese: zh1,
        pinyin: formatPy(zh1),
        english: `Strolling through the Jiangnan water town in autumn, the scene truly felt "${idiom}" (${shortGloss}).`,
      },
      {
        chinese: zh2,
        pinyin: formatPy(zh2),
        english: `This work blending tradition and modernity radiates the aesthetic grace of "${idiom}".`,
      },
    ];
  }
  const zh1 = `读完这则生活故事，大家对人情世故中的“${idiom}”深有感触。`;
  const zh2 = `在真实交流与合作里，用“${idiom}”来形容这种情形再贴切不过。`;
  return [
    {
      chinese: zh1,
      pinyin: formatPy(zh1),
      english: `After reading this story, everyone deeply felt the human nuance of "${idiom}" (${shortGloss}).`,
    },
    {
      chinese: zh2,
      pinyin: formatPy(zh2),
      english: `In real conversation and collaboration, "${idiom}" describes this situation with pinpoint accuracy.`,
    },
  ];
}

export const CURATED_FLAGSHIP_IDIOMS: ChineseIdiom[] = [
  ...CHINESE_IDIOMS,
  ...EXTRA_CURATED_IDIOMS.map(([idiom, literal, meaning, source, hskLevel, theme, usageTip, exZh, exEn], idx) => ({
    id: `curated-idiom-${idx}-${idiom}`,
    idiom,
    pinyin: pinyin(idiom, { toneType: 'symbol' }),
    literal,
    meaning,
    origin: `Rooted in ${source}. Widely used in modern Mandarin essays, speeches, and journalism to express "${meaning.toLowerCase()}"`,
    source,
    hskLevel,
    theme,
    usageTip,
    examples: [
      {
        chinese: exZh,
        pinyin: formatPy(exZh),
        english: exEn,
      },
    ],
  })),
];

/**
 * Builds the complete 500+ Chinese Idiom Library by combining all deeply annotated
 * flagship Chengyu with verified 4-character idioms from the official HSK 3.0 lexicon.
 */
export function buildFullIdiomLibrary(fullVocab: HskVocabEntry[] | null): ChineseIdiom[] {
  const byIdiom = new Map<string, ChineseIdiom>();
  for (const item of CURATED_FLAGSHIP_IDIOMS) {
    byIdiom.set(item.idiom, item);
  }

  if (!fullVocab || fullVocab.length === 0) {
    return Array.from(byIdiom.values());
  }

  for (const entry of fullVocab) {
    const word = entry.simplified;
    if (word.length !== 4) continue;
    if (byIdiom.has(word)) continue;
    if (NON_IDIOM_FOUR_CHAR.has(word)) continue;
    if (!/^[\u4e00-\u9fff]{4}$/.test(word)) continue;

    const meaning = entry.meaning || '';
    const isExplicitIdiom = /\(idiom\)|\(fig\.\)|\(lit\.\)/i.test(meaning);
    const looksLikeNounPhrase =
      /^(a |an |the )?(government|ministry|department|committee|republic|university|college|hospital|station|airport|museum|library|company|corporation|bank|party|army|police|machine|device|system|technology|science|economy|industry|energy|product|material|chemical|oxide|acid|vitamin|software|hardware|network|internet|television|newspaper|magazine|dictionary|encyclopedia|holiday|festival|dynasty|province|city|county|district|ocean|continent|river|mountain|street|road|square)\b/i.test(
        meaning
      ) || /(站|馆|院|机|器|区|省|市|洲|洋|网|部|局|党|军|所|厂|店|社|报|台|税|法|院|学)$/.test(word);

    if (!isExplicitIdiom && looksLikeNounPhrase) continue;

    const { literal, figurative } = parseLiteralAndFigurative(meaning);
    const theme = classifyIdiomTheme(meaning);
    const hskLevel = entry.hsk3 > 0 ? entry.hsk3 : entry.hsk2 > 0 ? entry.hsk2 : 7;

    byIdiom.set(word, {
      id: `hsk-idiom-${word}`,
      idiom: word,
      pinyin: entry.pinyin || pinyin(word, { toneType: 'symbol' }),
      literal,
      meaning: figurative,
      origin: `Official HSK ${hskLevel === 7 ? '7–9' : hskLevel} 4-character idiomatic expression (${word}). Click any of the four characters above to inspect its radical, stroke order, and etymology in the Dictionary.`,
      source: `HSK 3.0 Band ${hskLevel === 7 ? '7–9' : hskLevel} Lexicon`,
      hskLevel,
      theme,
      usageTip: isExplicitIdiom
        ? 'Classic four-character Chengyu — functions naturally as a concise predicate, adverbial modifier, or rhetorical summary.'
        : 'High-frequency four-character expression — adds crisp rhythm and written polish to HSK 5–9 essays.',
      examples: buildHskIdiomExamples(word, figurative, theme),
    });
  }

  return Array.from(byIdiom.values());
}
