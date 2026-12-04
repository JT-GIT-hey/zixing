import type { CompactMcTuple, CompactTfTuple } from './hsk30MockTypes';

export interface MockTestThemeMeta {
  testNumber: number;
  title: string;
  chineseTitle: string;
  themeFocus: string;
}

export const HSK1_TEST_THEMES: MockTestThemeMeta[] = [
  { testNumber: 1, title: 'Greetings, Family & Introductions', chineseTitle: '模拟卷一 · 问候与家庭', themeFocus: 'Personal info, family members, basic polite phrases' },
  { testNumber: 2, title: 'Time, Days & Daily Schedule', chineseTitle: '模拟卷二 · 时间与作息', themeFocus: 'Clock time, days of the week, morning to evening routines' },
  { testNumber: 3, title: 'Food, Tea & Dining Out', chineseTitle: '模拟卷三 · 饮食与餐厅', themeFocus: 'Ordering dishes, tea, fruit, restaurant prices' },
  { testNumber: 4, title: 'Shopping, Prices & Numbers', chineseTitle: '模拟卷四 · 购物与价格', themeFocus: 'Supermarkets, clothes, prices (块/元), cheap vs expensive' },
  { testNumber: 5, title: 'School, Classes & Studying Chinese', chineseTitle: '模拟卷五 · 学校与汉语学习', themeFocus: 'Teachers, classmates, reading, writing Hanzi, lessons' },
  { testNumber: 6, title: 'Weather, Seasons & Outings', chineseTitle: '模拟卷六 · 天气与出行', themeFocus: 'Hot, cold, rain, snow, weekend plans' },
  { testNumber: 7, title: 'Transport, Places & Directions', chineseTitle: '模拟卷七 · 交通与方位', themeFocus: 'Taxis, trains, planes, inside/outside, coming and going' },
  { testNumber: 8, title: 'Health, Doctors & Rest', chineseTitle: '模拟卷八 · 看病与休息', themeFocus: 'Hospitals, doctors, illness, drinking water, sleeping' },
  { testNumber: 9, title: 'Work, Phone Calls & Friends', chineseTitle: '模拟卷九 · 工作与电话', themeFocus: 'Companies, going to work, phoning friends, appointments' },
  { testNumber: 10, title: 'Comprehensive HSK 1 Mastery', chineseTitle: '模拟卷十 · 综合能力冲刺', themeFocus: 'Full review of all 300 enforced HSK 3.0 Level 1 words' },
];

// ============================================================
// LISTENING PART 1 (50 items = 5 per test × 10 tests)
// Listen to audio statement -> Judge if displayed claim is True (T) or False (F)
// Strictly bounded to enforced HSK 3.0 Level 1 (300 words)
// ============================================================
export const HSK1_L1_TF: CompactTfTuple[] = [
  // Test 1
  ['你好，我叫大卫，我是大学生。', '大卫现在在大学学习。', 'T', 'Hello, my name is David, I am a university student.', '大学生 directly confirms he studies at a university.', '大学生'],
  ['我家里有四口人：爸爸、妈妈、姐姐和我。', '他有一个弟弟。', 'F', 'There are four people in my family: dad, mom, older sister, and me.', 'He mentions 姐姐 (older sister), not 弟弟 (younger brother).', '姐姐'],
  ['她不是我的老师，她是我的好朋友。', '她是他的老师。', 'F', 'She is not my teacher; she is my good friend.', '不是 negates being his teacher.', '朋友'],
  ['很高兴认识您，王女士。', '说话的人很客气。', 'T', 'Very pleased to meet you, Ms. Wang.', 'Using 您 and 很高兴认识 shows polite respect.', '女士'],
  ['这个小朋友今年五岁了。', '他还是个小孩子。', 'T', 'This little child is five years old this year.', '五岁的小朋友 is a young child (小孩子).', '小朋友'],
  // Test 2
  ['现在是上午九点半，我们要上课了。', '现在是晚上九点半。', 'F', 'It is 9:30 AM now; we are about to start class.', '上午 means morning, not 晚上 (evening).', '上午'],
  ['我每天早上六点半起床，七点吃早饭。', '他七点吃早饭。', 'T', 'I get up at 6:30 every morning and eat breakfast at 7:00.', 'The time 七点吃早饭 matches directly.', '起床'],
  ['明天是星期天，爸爸不上班。', '明天爸爸要去公司工作。', 'F', 'Tomorrow is Sunday; dad does not go to work.', '不上班 means he is off work tomorrow.', '星期天'],
  ['午饭时间是中午十二点。', '他们十二点吃午饭。', 'T', 'Lunchtime is 12:00 noon.', '中午十二点 matches 十二点吃午饭.', '午饭'],
  ['昨天晚上我十一点才睡觉，今天有点儿累。', '他昨天睡得很早。', 'F', 'Last night I went to sleep at 11 PM, so today I am a bit tired.', 'Sleeping at 11 PM is late, not 早 (early).', '睡觉'],
  // Test 3
  ['妈妈做的饺子非常好吃，我吃了十个。', '他很喜欢妈妈做的饺子。', 'T', 'Mom’s dumplings are very delicious; I ate ten.', '非常好吃 and eating ten shows he loves them.', '饺子'],
  ['我不喝茶，请给我一杯热牛奶吧。', '他想喝茶。', 'F', 'I don’t drink tea; please give me a cup of hot milk.', '不喝茶 explicitly rejects tea in favor of 牛奶.', '牛奶'],
  ['桌子上有很多苹果，还有两个大包子。', '桌子上有水果。', 'T', 'There are many apples on the table, plus two big steamed buns.', '苹果 (apples) are 水果 (fruit).', '苹果'],
  ['这家饭店的米饭和菜都很便宜。', '这家饭店的东西很贵。', 'F', 'The rice and dishes at this restaurant are all very cheap.', '便宜 (cheap) is the opposite of 贵 (expensive).', '饭店'],
  ['妹妹最喜欢吃面条儿和鸡蛋。', '妹妹喜欢吃面条儿。', 'T', 'My younger sister likes eating noodles and eggs most.', 'Matches 喜欢吃面条儿 directly.', '面条儿'],
  // Test 4
  ['这件新衣服一百五十元，我觉得有点儿贵。', '他觉得这件衣服不贵。', 'F', 'This new piece of clothing is 150 yuan; I think it is a bit expensive.', '有点儿贵 contradicts 不贵.', '衣服'],
  ['超市里的面包今天五块钱一个。', '一个面包五元。', 'T', 'Bread in the supermarket is five yuan each today.', '五块钱 equals 五元 in everyday Mandarin.', '超市'],
  ['书店里有很多新书，我想买三本。', '他去书店买书。', 'T', 'There are many new books in the bookstore; I want to buy three.', '书店 + 买三本 confirms buying books.', '书店'],
  ['这个杯子很漂亮，但是商店今天不卖了。', '他今天能买到这个杯子。', 'F', 'This cup is pretty, but the shop is not selling it today.', '不卖了 means it cannot be bought today.', '商店'],
  ['爸爸在手机商店买了一部新手机。', '爸爸买了一部手机。', 'T', 'Dad bought a new mobile phone at the phone store.', 'Matches directly with 买了一部新手机.', '手机'],
  // Test 5
  ['李老师每天教我们读汉语、写汉字。', '我们在学中文。', 'T', 'Teacher Li teaches us to read Chinese and write Hanzi every day.', '汉语 and 汉字 confirm they study Chinese (中文).', '汉字'],
  ['弟弟今年七岁，是一名小学生。', '弟弟在上中学。', 'F', 'My younger brother is seven this year and is an elementary student.', '小学生 is primary school, not 中学 (middle school).', '小学生'],
  ['下课以后，同学们都在教室里读书。', '同学们现在在上课。', 'F', 'After class, classmates are all reading books.', '下课以后 means after class has ended.', '下课'],
  ['姐姐很喜欢唱歌，这首歌真好听。', '她觉得这首歌很好听。', 'T', 'Older sister loves singing; this song sounds really nice.', '真好听 confirms she thinks it sounds great.', '好听'],
  ['我有三个问题想问张老师。', '他没有问题要问老师。', 'F', 'I have three questions to ask Teacher Zhang.', '有三个问题 contradicts 没有问题.', '问题'],
  // Test 6
  ['今天天气很热，外边有三十五度。', '今天天气不冷。', 'T', 'Today’s weather is very hot; it is 35 degrees outside.', '很热 confirms it is not cold (不冷).', '天气'],
  ['外面正在下大雨，我们不要出去玩了。', '现在外面在下雨。', 'T', 'It is raining heavily outside right now; let’s not go out to play.', '正在下大雨 confirms it is currently raining.', '下雨'],
  ['今年冬天很冷，昨天晚上还下雪了。', '昨天晚上没有下雪。', 'F', 'This winter is very cold; it even snowed last night.', '还下雪了 contradicts 没有下雪.', '雪'],
  ['今天白天天气很好，我们去电影院看电影吧。', '他们想去看电影。', 'T', 'The weather is nice during the day today; let’s go to the cinema.', '去电影院看电影 matches directly.', '电影院'],
  ['这个公园很大，也很漂亮，真好玩儿。', '他觉得这个地方不好玩儿。', 'F', 'This park is big and pretty, really fun.', '真好玩儿 contradicts 不好玩儿.', '好玩儿'],
  // Test 7
  ['我家离学校很近，走路十分钟就到了。', '他家在学校附近。', 'T', 'My home is close to school; ten minutes on foot gets there.', 'A 10-minute walk confirms nearby.', '分钟'],
  ['妈妈坐飞机去北京，下午三点到。', '妈妈坐火车去北京。', 'F', 'Mom is taking a plane to Beijing, arriving at 3 PM.', '坐飞机 (plane) is not 坐火车 (train).', '飞机'],
  ['外边下雨了，我们坐出租车回家吧。', '他们想打出租车回家。', 'T', 'It’s raining outside; let’s take a taxi home.', '坐出租车回家 matches directly.', '出租车'],
  ['小猫在桌子下边，小狗在椅子上边。', '小狗在桌子下边。', 'F', 'The kitten is under the table; the puppy is on the chair.', '小狗 is on the chair (椅子上边), not under the table.', '椅子'],
  ['哥哥会开车，今天他开车送我去火车站。', '哥哥不会开车。', 'F', 'Older brother can drive; today he drives me to the train station.', '会开车 contradicts 不会开车.', '开车'],
  // Test 8
  ['王医生在医院工作，他每天都很忙。', '王医生在医院上班。', 'T', 'Doctor Wang works at the hospital; he is busy every day.', '在医院工作 equals 在医院上班.', '医院'],
  ['弟弟生病了，妈妈带他去医院看病。', '弟弟今天身体很好。', 'F', 'Little brother is sick; mom took him to the hospital to see a doctor.', '生病了 contradicts 身体很好.', '生病'],
  ['医生说，生病的时候要多喝水，多休息。', '医生让他多喝水。', 'T', 'The doctor said when sick one should drink more water and rest more.', '要多喝水 matches directly.', '休息'],
  ['爷爷在家休息，不看电视，也不看手机。', '爷爷正在看电视。', 'F', 'Grandpa is resting at home, neither watching TV nor looking at his phone.', '不看电视 contradicts 正在看电视.', '电视'],
  ['今天我没事，下午在家睡觉休息。', '他今天下午很忙。', 'F', 'Today I have nothing going on; I will sleep and rest at home this afternoon.', '没事 + 休息 contradicts 很忙.', '没事'],
  // Test 9
  ['喂，请问李先生在吗？我是他的同学。', '他们在打电话。', 'T', 'Hello, may I ask if Mr. Li is there? I am his classmate.', '喂 on the phone indicates a telephone call.', '打电话'],
  ['爸爸在一家大公司上班，每天下午六点下班。', '爸爸六点下班。', 'T', 'Dad works at a big company and gets off work at 6 PM daily.', '下午六点下班 matches directly.', '下班'],
  ['我的电脑坏了，今天不能用电脑工作了。', '他今天可以用电脑工作。', 'F', 'My computer is broken; today I cannot use the computer to work.', '不能用电脑 contradicts 可以用.', '电脑'],
  ['对不起，我现在在开会，二十分钟后给你打电话。', '他现在有时间聊天。', 'F', 'Sorry, I am in a meeting now; I will call you in 20 minutes.', 'Calling back in 20 minutes means he is not free now.', '电话'],
  ['周末我和男朋友去书店看书，然后一起吃晚饭。', '她周末会和男朋友见面。', 'T', 'This weekend my boyfriend and I are going to the bookstore and eating dinner.', 'Going together confirms they meet.', '男朋友'],
  // Test 10
  ['去年我在中国学了一年汉语，现在会说很多中文。', '他去年在中国学习。', 'T', 'Last year I studied Chinese in China for a year; now I speak a lot of Chinese.', '去年我在中国学 confirms it directly.', '去年'],
  ['明年我女儿就上大学了，我们全家都很高兴。', '她女儿已经是中学生了。', 'T', 'Next year my daughter enters university; our whole family is very happy.', 'Entering university next year means she is finishing high school now.', '明年'],
  ['桌子上有三杯茶和一点儿水果，请大家喝吧。', '桌子上没有喝的东西。', 'F', 'There are three cups of tea and some fruit on the table; please drink everyone.', '三杯茶 contradicts 没有喝的东西.', '一点儿'],
  ['你听见了吗？外边有小朋友在唱歌。', '外边有人在唱歌。', 'T', 'Did you hear? There are little children singing outside.', '小朋友在唱歌 confirms someone is singing.', '听见'],
  ['我找了半天，还是没有看见我的新手机。', '他找到他的手机了。', 'F', 'I looked for a long time and still have not seen my new phone.', '没有看见 means he has NOT found it.', '看见'],
];

// ============================================================
// LISTENING PART 2 (50 items = 5 per test × 10 tests)
// Listen to short sentence -> Select matching context / detail (A/B/C)
// ============================================================
export const HSK1_L2_MC: CompactMcTuple[] = [
  // Test 1
  ['你好，请问您贵姓？我叫王明。', '说话的人在做什么？', ['打招呼并介绍名字', '买水果', '看病'], 0, 'Hello, what is your surname? My name is Wang Ming.', '你好 + 我叫王明 is greeting and introducing oneself.', '名字'],
  ['这是我爸爸，他在大学教汉语。', '爸爸的工作是什么？', ['医生', '大学老师', '出租车司机'], 1, 'This is my dad; he teaches Chinese at a university.', '在大学教汉语 means university teacher.', '大学'],
  ['谢谢您帮我找书！不客气！', '下面哪句是对的？', ['他们在买衣服', '他们很礼貌', '他们在看电视'], 1, 'Thank you for helping me find the book! You’re welcome!', '谢谢 and 不客气 are polite expressions.', '不客气'],
  ['对不起，我来晚了五分钟。没关系，请坐。', '他为什么说对不起？', ['他来晚了', '他生病了', '他没有钱'], 0, 'Sorry, I arrived five minutes late. No problem, please sit.', '来晚了五分钟 explains the apology.', '对不起'],
  ['妹妹今年八岁，哥哥十二岁。', '谁更大？', ['妹妹', '哥哥', '一样大'], 1, 'Younger sister is 8; older brother is 12.', '12 > 8, so 哥哥 is older.', '哥哥'],
  // Test 2
  ['今天是九月十号，明天是九月十一号。', '今天是几月几号？', ['九月九号', '九月十号', '十月九号'], 1, 'Today is September 10; tomorrow is September 11.', '九月十号 is stated directly.', '号'],
  ['我每天上午八点上课，中午十二点下课。', '他上午学习几个小时？', ['三个小时', '四个小时', '五个小时'], 1, 'I start class at 8 AM and finish at 12 noon.', 'From 8:00 to 12:00 is 4 hours (四个小时).', '小时'],
  ['现在是下午四点十五分，我们五点吃晚饭。', '他们什么时候吃晚饭？', ['四点十五分', '五点', '六点'], 1, 'It is 4:15 PM now; we eat dinner at 5:00.', '五点吃晚饭 gives the exact time.', '晚饭'],
  ['星期六我不上学，我想在家里睡觉。', '星期六他想做什么？', ['去学校', '在家休息睡觉', '去商店买菜'], 1, 'On Saturday I don’t go to school; I want to sleep at home.', '在家里睡觉 confirms resting at home.', '星期'],
  ['昨天晚上八点，我在家看了一个很好的电影。', '他昨天晚上做什么了？', ['看电影', '吃午饭', '打电话'], 0, 'Last night at 8 PM, I watched a great movie at home.', '看了一个很好的电影 confirms watching a film.', '电影'],
  // Test 3
  ['服务员，请给我一碗米饭、一盘菜和一杯茶。', '说话的人在哪里？', ['饭店', '书店', '医院'], 0, 'Waiter, please give me a bowl of rice, a plate of vegetables, and a cup of tea.', 'Ordering 米饭, 菜, 茶 takes place in a restaurant (饭店).', '米饭'],
  ['早饭我吃了一个鸡蛋、两个包子和一杯牛奶。', '他早饭没吃什么？', ['包子', '鸡蛋', '苹果'], 2, 'For breakfast I ate one egg, two buns, and a cup of milk.', 'Apples (苹果) were not mentioned.', '早饭'],
  ['妈妈做的菜真好吃，今天我吃了两碗饭。', '妈妈做的菜怎么样？', ['不好吃', '非常好吃', '太贵了'], 1, 'Mom’s cooking is really delicious; today I ate two bowls of rice.', '真好吃 means very delicious.', '好吃'],
  ['爸爸喜欢喝热茶，我不喜欢喝茶，我喝水。', '说话的人喝什么？', ['茶', '牛奶', '水'], 2, 'Dad likes hot tea; I don’t like tea, I drink water.', '我喝水 states he drinks water.', '水'],
  ['这个苹果又大又红，买六个吧。', '他们想买多少苹果？', ['五个', '六个', '七个'], 1, 'These apples are big and red; let’s buy six.', '买六个 specifies six.', '六'],
  // Test 4
  ['这本汉语书三十五块钱，那本四十块。', '哪本书更便宜？', ['三十五块的那本', '四十块的那本', '两本一样贵'], 0, 'This Chinese book is 35 yuan; that one is 40 yuan.', '35 yuan is cheaper than 40 yuan.', '便宜'],
  ['超市里今天水果很便宜，妈妈买了很多东西。', '妈妈去哪里买东西了？', ['书店', '超市', '电影院'], 1, 'Fruit is cheap at the supermarket today; mom bought many things.', '超市里 states the supermarket.', '东西'],
  ['小姐，这件衣服多少钱？二百元。', '这件衣服多少钱？', ['一百元', '二百元', '三百元'], 1, 'Miss, how much is this piece of clothing? 200 yuan.', '二百元 means 200 yuan.', '百'],
  ['我只有十块钱，买不起那个五十块的杯子。', '他为什么不买那个杯子？', ['杯子不好看', '他的钱不够', '他有很多杯子'], 1, 'I only have 10 yuan; I can’t afford that 50-yuan cup.', '10 yuan is less than 50 yuan.', '钱'],
  ['店里卖很多漂亮的杯子和新书。', '这家店不卖什么？', ['杯子', '书', '火车票'], 2, 'The shop sells many pretty cups and new books.', '火车票 was not mentioned.', '卖'],
  // Test 5
  ['李老师是我们班的中文老师，她很好。', '李老师教什么？', ['中文', '唱歌', '开车'], 0, 'Teacher Li is our class’s Chinese teacher; she is very nice.', '中文老师 teaches Chinese.', '中文'],
  ['我每天读三十分钟中文书，写二十个汉字。', '他每天写多少个汉字？', ['十个', '二十个', '三十个'], 1, 'I read Chinese books for 30 minutes and write 20 Hanzi daily.', '写二十个汉字 specifies twenty.', '写'],
  ['中学生每天早上七点半去学校上课。', '谁七点半去上课？', ['小学生', '中学生', '大学生'], 1, 'Middle school students go to school for class at 7:30 every morning.', '中学生 means middle school students.', '中学生'],
  ['请问，这个字怎么读？这个字读“爱”。', '他在问什么？', ['一个字的读音', '今天几号', '饭店在哪里'], 0, 'Excuse me, how is this character read? It is read "ài".', '怎么读 asks for pronunciation.', '读'],
  ['下课了，同学们高兴地回家了。', '同学们现在心情怎么样？', ['很高兴', '生病了', '很冷'], 0, 'Class is over; classmates went home happily.', '高兴 means happy.', '高兴'],
  // Test 6
  ['今天太热了，我不想出去，想在房间里休息。', '今天天气怎么样？', ['很冷', '很热', '下雪了'], 1, 'Today is too hot; I don’t want to go out, I want to rest in my room.', '太热了 means too hot.', '房间'],
  ['外边很冷，快穿一件厚衣服吧。', '他让对方做什么？', ['多穿衣服', '去买水果', '看电视'], 0, 'It is very cold outside; hurry and put on a warm garment.', '穿衣服 means put on clothes.', '穿'],
  ['天气预报说，明天下午会下雨。', '明天下午天气怎么样？', ['会下雨', '会下雪', '非常热'], 0, 'The weather forecast says it will rain tomorrow afternoon.', '会下雨 means it will rain.', '雨'],
  ['北京的冬天很冷，有时候会下大雪。', '北京的冬天怎么样？', ['很热', '很冷，会下雪', '每天下雨'], 1, 'Winter in Beijing is very cold and sometimes snows heavily.', '很冷 + 下大雪 matches option B.', '冷'],
  ['星期天天气真好，我们去外边玩吧。', '他们什么时候去玩？', ['星期一', '星期三', '星期天'], 2, 'Sunday’s weather is great; let’s go outside to play.', '星期天 is Sunday.', '玩'],
  // Test 7
  ['我们坐火车去上海，五个小时就到了。', '他们怎么去上海？', ['坐飞机', '坐火车', '坐出租车'], 1, 'We take the train to Shanghai; five hours gets us there.', '坐火车 means by train.', '火车'],
  ['请坐我的车，我送你回学校。', '说话的人要做什么？', ['开车送对方回学校', '坐飞机去中国', '去买新车'], 0, 'Please take my car; I will drive you back to school.', '送你回学校 means drive you back.', '车'],
  ['小猫在房间的里边，不在外边。', '小猫在哪里？', ['房间外边', '房间里边', '商店里边'], 1, 'The kitten is inside the room, not outside.', '房间的里边 means inside the room.', '里'],
  ['书店就在前边，超市在那边。', '书店在哪里？', ['前边', '后边', '医院里'], 0, 'The bookstore is right ahead; the supermarket is over there.', '前边 means ahead / in front.', '前'],
  ['爸爸坐飞机去中国工作，下个月回来。', '爸爸什么时候回来？', ['明天', '下个月', '明年'], 1, 'Dad flew to China for work and returns next month.', '下个月回来 specifies next month.', '回'],
  // Test 8
  ['我今天头疼，有点儿发烧，要去医院看病。', '他为什么要去医院？', ['他看朋友', '他生病了', '他在医院工作'], 1, 'My head aches and I have a slight fever today; I need to go to the hospital.', '要去医院看病 means going because he is sick.', '看病'],
  ['王医生很忙，上午看了二十个病人。', '王医生是做什么的？', ['老师', '医生', '学生'], 1, 'Doctor Wang is very busy and saw twenty patients this morning.', '医生 means doctor.', '医生'],
  ['妈妈说，晚上不要太晚睡觉，早点儿休息。', '妈妈让孩子怎么样？', ['早点儿睡觉', '多看电视', '去超市'], 0, 'Mom said don’t sleep too late at night; rest earlier.', '早点儿休息 matches option A.', '晚'],
  ['妹妹生病了，今天不能去学校上课。', '妹妹今天去上学吗？', ['去', '不去', '不知道'], 1, 'Younger sister is sick and cannot go to school for class today.', '不能去学校 confirms she is not going.', '上学'],
  ['喝一杯热水，休息一下就会好一点儿。', '说话的人在给什么建议？', ['多喝水多休息', '出去跑一跑', '吃冷东西'], 0, 'Drink a cup of hot water and rest a bit and you will feel better.', '喝热水 + 休息 matches option A.', '一下'],
  // Test 9
  ['我在公司上班，每天早上九点到，晚上六点回家。', '他在哪里工作？', ['学校', '医院', '公司'], 2, 'I work at a company, arriving at 9 AM and going home at 6 PM.', '在公司上班 confirms a company.', '公司'],
  ['喂，妈妈，我到北京了，请您放心！', '说话的人现在在哪里？', ['在北京', '在家里', '在商店'], 0, 'Hello, Mom, I have arrived in Beijing, please don’t worry!', '我到北京了 confirms Beijing.', '喂'],
  ['我的电脑在桌子上，手机在包里。', '电脑在哪里？', ['在包里', '在桌子上', '在椅子上'], 1, 'My computer is on the table; my phone is in the bag.', '电脑在桌子上 states on the table.', '桌子'],
  ['下班后我想和女朋友去看电影。', '他下班后想做什么？', ['去工作', '看电影', '去医院'], 1, 'After work I want to go see a movie with my girlfriend.', '去看电影 matches option B.', '女朋友'],
  ['请问，张先生今天在公司吗？不在，他去上海了。', '张先生现在在哪里？', ['在公司', '在家里', '去上海了'], 2, 'Excuse me, is Mr. Zhang at the company today? No, he went to Shanghai.', '去上海了 answers directly.', '先生'],
  // Test 10
  ['我有很多中国朋友，大家都很喜欢学外语。', '他有很多哪国朋友？', ['中国朋友', '没有朋友', '只有老师'], 0, 'I have many Chinese friends; everyone loves learning languages.', '中国朋友 is stated directly.', '中国'],
  ['这只小狗很可爱，每天早上跟我一起去外边玩。', '他家里养了什么？', ['一只猫', '一只狗', '两只猫'], 1, 'This little dog is very cute; every morning it goes outside with me.', '这只小狗 confirms a dog.', '狗'],
  ['我只会说一点儿汉语，但是我很喜欢学习。', '他的汉语怎么样？', ['会说一点儿', '完全不会', '是汉语老师'], 0, 'I can only speak a little Chinese, but I love studying it.', '只会说一点儿汉语 matches option A.', '只'],
  ['今天天气真冷，大家多喝一点儿热茶吧。', '他请大家喝什么？', ['牛奶', '热茶', '冷水'], 1, 'Today is really cold; everyone drink some hot tea.', '热茶 is explicitly offered.', '大家'],
  ['今年我二十岁，明年二十一岁。', '他今年多大？', ['十九岁', '二十岁', '二十一岁'], 1, 'This year I am 20 years old; next year 21.', '今年二十岁 gives the exact age.', '今年'],
];

// ============================================================
// LISTENING PART 3 (50 items = 5 per test × 10 tests)
// Short Two-Turn Dialogue -> Answer Comprehension Question (A/B/C)
// ============================================================
export const HSK1_L3_MC: CompactMcTuple[] = [
  // Test 1
  ['女：请问，您是李老师吗？\n男：不是，我姓王，李老师在那边。', '男的姓什么？', ['姓李', '姓王', '姓张'], 1, 'W: Excuse me, are you Teacher Li? M: No, my surname is Wang; Teacher Li is over there.', '男的 says 我姓王.', '那边'],
  ['男：你家有几口人？\n女：我家有三口人：爸爸、妈妈和我。', '女的家有几口人？', ['三口人', '四口人', '五口人'], 0, 'M: How many people are in your family? W: Three: dad, mom, and me.', '三口人 matches directly.', '口'],
  ['女：大卫，这是我姐姐，她是大学生。\n男：你好，很高兴认识你！', '女的姐姐现在做什么？', ['在医院工作', '是大学生', '是小学生'], 1, 'W: David, this is my older sister; she is a university student. M: Hello, nice to meet you!', '她是大学生 confirms university student.', '认识'],
  ['男：她是谁？是你妹妹吗？\n女：不是，她是我同学。', '“她”是谁？', ['女的妹妹', '女的同学', '女的老师'], 1, 'M: Who is she? Your younger sister? W: No, she is my classmate.', '她是我同学 confirms classmate.', '谁'],
  ['女：谢谢您送我回家！\n男：不客气，再见！', '他们在做什么？', ['道谢和告别', '买水果', '上课'], 0, 'W: Thank you for taking me home! M: You’re welcome, goodbye!', '谢谢 + 再见 is thanking and saying goodbye.', '再见'],
  // Test 2
  ['男：现在几点了？\n女：现在八点十分，我们八点半上课。', '他们几点上课？', ['八点十分', '八点半', '九点'], 1, 'M: What time is it now? W: 8:10; our class starts at 8:30.', '八点半上课 states 8:30.', '半'],
  ['女：明天是星期几？\n男：今天星期四，明天星期五。', '今天是星期几？', ['星期三', '星期四', '星期五'], 1, 'W: What day is tomorrow? M: Today is Thursday, tomorrow is Friday.', '今天星期四 states Thursday.', '今天'],
  ['男：你早上一般几点起床？\n女：七点起床，七点半吃早饭。', '女的几点起床？', ['六点半', '七点', '七点半'], 1, 'M: What time do you usually get up? W: 7:00, and breakfast at 7:30.', '七点起床 states 7:00.', '早上'],
  ['女：你昨天晚上看电视了吗？\n男：没有，我昨天晚上学习汉语了。', '男的昨天晚上做什么了？', ['看电视', '学习汉语', '去商店'], 1, 'W: Did you watch TV last night? M: No, I studied Chinese last night.', '学习汉语了 answers directly.', '昨天'],
  ['男：我们下午三点去书店，好吗？\n女：好的，下午见！', '他们什么时候去书店？', ['上午三点', '下午三点', '晚上三点'], 1, 'M: Shall we go to the bookstore at 3 PM? W: Okay, see you this afternoon!', '下午三点 confirms 3 PM.', '下午'],
  // Test 3
  ['男：你想吃米饭还是面条儿？\n女：我想吃面条儿，不想吃米饭。', '女的想吃什么？', ['米饭', '面条儿', '包子'], 1, 'M: Do you want rice or noodles? W: I want noodles, not rice.', '想吃面条儿 chooses noodles.', '想'],
  ['女：请问，一杯茶多少钱？\n男：十块钱一杯，很好喝。', '一杯茶多少钱？', ['五块', '十块', '二十块'], 1, 'W: Excuse me, how much is a cup of tea? M: Ten yuan a cup, very tasty.', '十块钱 states 10 yuan.', '块'],
  ['男：你会做饭吗？\n女：我会做一点儿，我爸爸做饭最好吃。', '谁做饭最好吃？', ['女的', '女的爸爸', '男的'], 1, 'M: Can you cook? W: A little; my dad cooks the best.', '我爸爸做饭最好吃 states dad.', '做饭'],
  ['女：桌子上有苹果和牛奶，你吃一点儿吧。\n男：谢谢，我吃一个苹果。', '男的想吃什么？', ['苹果', '面包', '饺子'], 0, 'W: There are apples and milk on the table; have some. M: Thanks, I’ll eat an apple.', '吃一个苹果 matches option A.', '吃'],
  ['男：你喜欢吃中国菜吗？\n女：非常喜欢，特别是饺子和包子。', '女的喜欢吃什么？', ['中国菜', '只吃水果', '不喜欢吃饺子'], 0, 'M: Do you like Chinese food? W: Very much, especially dumplings and buns.', '非常喜欢中国菜 confirms option A.', '菜'],
  // Test 4
  ['女：这件衣服很漂亮，多少钱？\n男：三百元，今天买很便宜。', '女的觉得这件衣服怎么样？', ['不好看', '很漂亮', '太小了'], 1, 'W: This garment is very pretty; how much? M: 300 yuan, cheap today.', '很漂亮 states she thinks it is pretty.', '漂亮'],
  ['男：超市里卖书吗？\n女：不卖，买书要去前面的书店。', '买书要去哪里？', ['超市', '书店', '饭店'], 1, 'M: Does the supermarket sell books? W: No, to buy books go to the bookstore ahead.', '前面的书店 confirms bookstore.', '书店'],
  ['女：你买了几个苹果？\n男：我买了五个苹果和两斤菜。', '男的买了几个苹果？', ['两个', '五个', '七个'], 1, 'W: How many apples did you buy? M: Five apples and two jin of vegetables.', '五个苹果 states five.', '五'],
  ['男：这个手机多少钱？\n女：两千元，现在很多人买。', '这个手机多少钱？', ['二百元', '一千元', '两千元'], 2, 'M: How much is this phone? W: 2,000 yuan; many people buy it now.', '两千元 means 2,000 yuan.', '千'],
  ['女：那边那个小杯子多少钱？\n男：十五元，那个大杯子二十元。', '小杯子多少钱？', ['十五元', '二十元', '三十五元'], 0, 'W: How much is that small cup over there? M: 15 yuan; the big one is 20.', '十五元 is the price of the small cup.', '杯子'],
  // Test 5
  ['男：你每天学习几个小时汉语？\n女：我每天学习两个小时。', '女的每天学多长时间汉语？', ['一个小时', '两个小时', '三个小时'], 1, 'M: How many hours do you study Chinese daily? W: Two hours every day.', '两个小时 states 2 hours.', '两'],
  ['女：这个汉字怎么写？你能教我吗？\n男：可以，你看，这样写。', '女的想学什么？', ['写汉字', '唱歌', '做饭'], 0, 'W: How do you write this Hanzi? Can you teach me? M: Sure, look, write it like this.', '这个汉字怎么写 confirms writing Hanzi.', '可以'],
  ['男：你喜欢读什么书？\n女：我喜欢读关于中国历史的书。', '女的喜欢做什么？', ['读书', '买衣服', '看病'], 0, 'M: What books do you like to read? W: Books about Chinese history.', '喜欢读书 confirms reading.', '读书'],
  ['女：你弟弟上小学还是上中学？\n男：他今年十岁，上小学。', '男的弟弟在上什么学校？', ['小学', '中学', '大学'], 0, 'W: Is your younger brother in primary or middle school? M: He is ten, in primary school.', '上小学 confirms primary school.', '小学'],
  ['男：今天的课听懂了吗？\n女：都听懂了，王老师讲得真好。', '女的听懂今天的课了吗？', ['没听懂', '听懂了', '没去上课'], 1, 'M: Did you understand today’s class? W: Yes, all of it; Teacher Wang explained really well.', '都听懂了 confirms she understood.', '都'],
  // Test 6
  ['女：外边天气怎么样？\n男：有点儿冷，还在下雨呢。', '外边现在怎么样？', ['很热', '冷而且下雨', '天气很好'], 1, 'W: How is the weather outside? M: A bit cold, and it is still raining.', '有点儿冷 + 下雨 matches option B.', '有点儿'],
  ['男：明天不冷也不热，我们去公园玩吧。\n女：太好了！', '明天天气怎么样？', ['太冷了', '太热了', '很好，不冷不热'], 2, 'M: Tomorrow is neither cold nor hot; let’s go play in the park. W: Great!', '不冷也不热 means comfortable weather.', '太'],
  ['女：你喜欢夏天还是冬天？\n男：我喜欢冬天，因为可以看到雪。', '男的为什么喜欢冬天？', ['可以看雪', '很热', '可以吃西瓜'], 0, 'W: Do you like summer or winter? M: Winter, because I can see snow.', '可以看到雪 states the reason.', '看'],
  ['男：下午去电影院看电影，你去吗？\n女：我去，三点见！', '女的下午去哪儿？', ['医院', '电影院', '公司'], 1, 'M: Going to the cinema this afternoon, coming? W: Yes, see you at three!', '电影院 is confirmed.', '去'],
  ['女：这部新电影好看吗？\n男：非常好看，大家都很喜欢。', '这部电影怎么样？', ['不好看', '很好看', '很贵'], 1, 'W: Is this new movie good? M: Very good, everyone likes it.', '非常好看 means very good to watch.', '好看'],
  // Test 7
  ['男：请问，去火车站怎么走？\n女：坐出租车十分钟就到了。', '男的想去哪儿？', ['火车站', '超市', '学校'], 0, 'M: Excuse me, how do I get to the train station? W: Ten minutes by taxi.', '去火车站 states destination.', '请问'],
  ['女：你妈妈今天怎么来北京？\n男：她坐飞机来，晚上八点到。', '妈妈怎么来北京？', ['坐火车', '坐飞机', '开车'], 1, 'W: How is your mom coming to Beijing today? M: By plane, arriving at 8 PM.', '坐飞机 confirms by airplane.', '来'],
  ['男：我的书在哪里？你看见了吗？\n女：就在那张桌子上面。', '书在哪里？', ['椅子下面', '桌子上面', '房间外边'], 1, 'M: Where is my book? Have you seen it? W: Right on top of that table.', '桌子上面 confirms on the table.', '上'],
  ['女：外边是谁的车？\n男：是王先生的新车。', '那是谁的车？', ['女的', '王先生的', '李老师的'], 1, 'W: Whose car is outside? M: Mr. Wang’s new car.', '王先生的新车 answers directly.', '外边'],
  ['男：你住在哪里？\n女：我住在学校里面，很方便。', '女的住在哪里？', ['学校里面', '公司里', '饭店里'], 0, 'M: Where do you live? W: I live inside the school, very convenient.', '住在学校里面 confirms on campus.', '住'],
  // Test 8
  ['女：你怎么了？不舒服吗？\n男：我有点儿生病，想去医院看看。', '男的怎么了？', ['他很高兴', '他生病了', '他饿了'], 1, 'W: What’s wrong? Not feeling well? M: I am a bit sick and want to visit the hospital.', '有点儿生病 confirms he is sick.', '怎么'],
  ['男：医生，我能去上班吗？\n女：不要去，在家休息两天吧。', '医生让男的做什么？', ['去上班', '在家休息两天', '去跑步'], 1, 'M: Doctor, can I go to work? W: Don’t go; rest at home for two days.', '在家休息两天 confirms resting.', '不要'],
  ['女：爸爸在房间里干什么呢？\n男：他累了，正在睡觉呢。', '爸爸正在做什么？', ['睡觉', '做饭', '看书'], 0, 'W: What is dad doing in the room? M: He’s tired and sleeping right now.', '正在睡觉 confirms sleeping.', '正在'],
  ['男：你喝水了吗？\n女：喝了，我喝了两杯热水。', '女的喝了几杯水？', ['一杯', '两杯', '三杯'], 1, 'M: Have you drunk water? W: Yes, I drank two cups of hot water.', '两杯热水 states two cups.', '喝'],
  ['女：王医生今天在医院吗？\n男：在，他上午都在医院看病。', '王医生上午在哪儿？', ['在医院', '在家里', '在商店'], 0, 'W: Is Doctor Wang at the hospital today? M: Yes, he is seeing patients all morning.', '上午都在医院 confirms hospital.', '在'],
  // Test 9
  ['男：喂，请问李明在家吗？\n女：他在睡觉呢，请你晚上再打吧。', '女的让男的什么时候再打电话？', ['现在', '晚上', '明天早上'], 1, 'M: Hello, is Li Ming home? W: He is sleeping; please call again tonight.', '晚上再打 specifies tonight.', '再'],
  ['女：你每天几点下班？\n男：我五点半下班，六点到家。', '男的几点到家？', ['五点半', '六点', '六点半'], 1, 'W: What time do you get off work? M: 5:30, and I get home at 6:00.', '六点到家 states 6:00.', '到'],
  ['男：你找到你的手机了吗？\n女：找到了，就在椅子上边。', '手机在哪里找到的？', ['椅子上边', '桌子下边', '书店里'], 0, 'M: Did you find your phone? W: Found it, right on the chair.', '椅子上边 gives the location.', '找'],
  ['女：你认识这个公司的经理吗？\n男：认识，他是我大学的同学。', '那位经理和男的什么关系？', ['爸爸和儿子', '大学同学', '医生和病人'], 1, 'W: Do you know the manager of this company? M: Yes, he was my college classmate.', '大学同学 explains their relationship.', '同学'],
  ['男：今天你有事吗？一起吃晚饭吧。\n女：好啊，我六点下班后去找你。', '他们准备一起做什么？', ['吃晚饭', '买电脑', '看病'], 0, 'M: Are you busy today? Let’s have dinner together. W: Sure, after I finish work at 6.', '一起吃晚饭 confirms dinner.', '事'],
  // Test 10
  ['女：你儿子今年多大了？\n男：他今年十四岁，在读中学。', '男的儿子多大？', ['四岁', '十四岁', '二十岁'], 1, 'W: How old is your son this year? M: He is fourteen, in middle school.', '十四岁 states 14.', '儿子'],
  ['男：你会说汉语吗？\n女：会一点儿，我正在大学学习中文。', '女的现在在学什么？', ['中文', '做饭', '开车'], 0, 'M: Can you speak Chinese? W: A little; I am studying Chinese at university.', '学习中文 confirms Chinese.', '会'],
  ['女：明天下雨，我们怎么去电影院？\n男：别担心，我开车去。', '他们明天怎么去电影院？', ['走路', '开车', '坐火车'], 1, 'W: It’s raining tomorrow; how do we go to the cinema? M: Don’t worry, I’ll drive.', '开车去 confirms driving.', '明天'],
  ['男：这家店的菜怎么样？\n女：非常好吃，而且价格很便宜。', '这家店怎么样？', ['又贵又不好吃', '好吃又便宜', '只卖水'], 1, 'M: How is the food at this restaurant? W: Very delicious and cheap.', '好吃 + 便宜 matches option B.', '怎么样'],
  ['女：你看见我的小猫了吗？\n男：它正在沙发旁边睡觉呢。', '小猫正在做什么？', ['吃鱼', '睡觉', '在外面玩'], 1, 'W: Have you seen my kitten? M: It is sleeping right next to the sofa.', '正在睡觉 confirms sleeping.', '猫'],
];

// ============================================================
// LISTENING PART 4 (50 items = 5 per test × 10 tests)
// Short Monologue / Statement -> Answer Exact Detail Question (A/B/C)
// ============================================================
export const HSK1_L4_MC: CompactMcTuple[] = [
  // Test 1
  ['我叫李华，今年二十岁，是中国北京的大学生。', '李华多大了？', ['十八岁', '二十岁', '二十二岁'], 1, 'My name is Li Hua, 20 years old, a university student from Beijing, China.', '今年二十岁 gives the exact age.', '岁'],
  ['我家有五口人：爸爸、妈妈、哥哥、妹妹和我。', '他家有几个孩子？', ['两个', '三个', '四个'], 1, 'My family has five people: dad, mom, older brother, younger sister, and me.', '哥哥 + 妹妹 + 我 = three children.', '家'],
  ['张女士是我们学校的中文老师，大家都很爱她。', '张女士是谁？', ['学生', '医生', '中文老师'], 2, 'Ms. Zhang is our school’s Chinese teacher; everyone loves her.', '中文老师 is stated directly.', '爱'],
  ['大卫是我的好朋友，他不是中国人，但是他很喜欢中国。', '大卫喜欢哪里？', ['中国', '医院', '商店'], 0, 'David is my good friend; he isn’t Chinese, but he really likes China.', '很喜欢中国 answers directly.', '喜欢'],
  ['星期天，我的家人都在家里一起做饭、说话，非常高兴。', '星期天家人们在哪儿？', ['公司', '家里', '学校'], 1, 'On Sunday my family is all at home cooking and talking happily.', '都在家里 confirms at home.', '家人'],
  // Test 2
  ['我每天早上七点起床，八点去学校，下午四点回家。', '他下午几点回家？', ['三点', '四点', '五点'], 1, 'I wake at 7 AM, go to school at 8, and return home at 4 PM.', '下午四点回家 gives 4 PM.', '点'],
  ['今天是星期三，昨天我去了书店，明天我要去医院。', '他明天要去哪里？', ['书店', '医院', '学校'], 1, 'Today is Wednesday; yesterday I went to the bookstore, tomorrow I go to the hospital.', '明天我要去医院 confirms hospital.', '要'],
  ['中午十二点半，我和同学一起去学校饭店吃午饭。', '他和谁一起吃午饭？', ['爸爸', '老师', '同学'], 2, 'At 12:30 noon, my classmate and I go to the school cafeteria for lunch.', '和同学一起 confirms classmate.', '中午'],
  ['晚上八点到九点，我每天都在房间里读一个小时书。', '他晚上看多长时间书？', ['半个小时', '一个小时', '两个小时'], 1, 'From 8 to 9 PM every evening, I read in my room for one hour.', '一个小时 states one hour.', '晚上'],
  ['今年我二十五岁，明年我要去中国工作。', '他什么时候去中国？', ['去年', '今年', '明年'], 2, 'This year I am 25; next year I am going to China to work.', '明年去中国 specifies next year.', '年'],
  // Test 3
  ['早饭我喜欢喝热牛奶、吃面包，午饭喜欢吃米饭和菜。', '他早饭喜欢喝什么？', ['茶', '牛奶', '冷水'], 1, 'For breakfast I like hot milk and bread; for lunch rice and dishes.', '喝热牛奶 confirms milk.', '面包'],
  ['这家小饭店的饺子十块钱一份，又便宜又好吃。', '一份饺子多少钱？', ['五块', '十块', '十五块'], 1, 'Dumplings at this small restaurant are 10 yuan a serving, cheap and tasty.', '十块钱一份 specifies 10 yuan.', '饺子'],
  ['桌子上放着八个苹果和三杯热茶，请大家吃吧。', '桌子上有几个苹果？', ['三个', '五个', '八个'], 2, 'On the table are eight apples and three cups of hot tea; please eat everyone.', '八个苹果 confirms eight.', '八'],
  ['妈妈今天做了很多菜，有鸡蛋、米饭，还有热茶。', '谁今天做了很多菜？', ['爸爸', '妈妈', '姐姐'], 1, 'Mom cooked many dishes today: eggs, rice, and hot tea.', '妈妈 confirms Mom.', '妈妈'],
  ['我不爱吃甜东西，但是我很喜欢吃水果和面条儿。', '他喜欢吃什么？', ['水果和面条儿', '只喝茶', '不吃东西'], 0, 'I don’t love sweet things, but I really like fruit and noodles.', '水果和面条儿 matches option A.', '水果'],
  // Test 4
  ['昨天我在商店买了一件新衣服，花了九十元。', '新衣服多少钱？', ['七十元', '八十元', '九十元'], 2, 'Yesterday I bought a new piece of clothing at the shop for 90 yuan.', '九十元 states 90 yuan.', '九'],
  ['书店今天有很多新书，我买了两本汉语书和一本词典。', '他一共买了几本书？', ['两本', '三本', '四本'], 1, 'The bookstore has many new books today; I bought two Chinese books and one dictionary.', '两本 + 一本 = 三本.', '本'],
  ['超市在学校前边，里面的水果和面包都很便宜。', '超市在哪里？', ['学校前边', '医院后边', '火车站里'], 0, 'The supermarket is in front of the school; its fruit and bread are cheap.', '学校前边 specifies location.', '超市'],
  ['这个杯子二十块，那个大杯子三十块，我买小的吧。', '他想买多少钱的杯子？', ['二十块', '三十块', '五十块'], 0, 'This cup is 20 yuan, that big cup is 30 yuan; I’ll buy the small one.', 'The small cup is 二十块.', '小'],
  ['这些苹果一共二十四元，请您给我三十元。', '这些苹果多少钱？', ['二十元', '二十四元', '三十元'], 1, 'These apples total 24 yuan; please give me 30 yuan.', '二十四元 is the price.', '这些'],
  // Test 5
  ['我们班有二十个学生，大家每天上午一起学汉语。', '班里有多少学生？', ['十个', '二十个', '三十个'], 1, 'Our class has twenty students; everyone studies Chinese together every morning.', '二十个学生 states 20.', '学生'],
  ['哥哥是大学生，姐姐是老师，弟弟今年上小学。', '谁是老师？', ['哥哥', '姐姐', '弟弟'], 1, 'Older brother is a college student, older sister is a teacher, younger brother is in primary school.', '姐姐是老师 answers directly.', '老师'],
  ['学汉语的时候，多听、多说、多读、多写，很有用。', '说话的人在谈什么？', ['怎么学汉语', '怎么买菜', '怎么开车'], 0, 'When studying Chinese, listening, speaking, reading, and writing more is very useful.', '学汉语 is the topic.', '学习'],
  ['王老师今天问了我们三个问题，我都回答对了。', '老师问了几个问题？', ['一个', '两个', '三个'], 2, 'Teacher Wang asked us three questions today and I answered them all right.', '三个问题 confirms three.', '问'],
  ['这首中文歌很好听，我每天晚上都会听一遍。', '他什么时候听这首歌？', ['每天早上', '每天中午', '每天晚上'], 2, 'This Chinese song sounds great; I listen to it every evening.', '每天晚上 states every evening.', '歌'],
  // Test 6
  ['昨天天气很热，但是今天突然下雨了，现在有点儿冷。', '今天天气怎么样？', ['很热', '下雨而且有点儿冷', '下雪了'], 1, 'Yesterday was hot, but today it rained and now it is a bit cold.', '下雨 + 有点儿冷 matches option B.', '现在'],
  ['冬天下雪的时候，学校里白白的，非常漂亮。', '什么季节会下雪？', ['夏天', '冬天', '每天'], 1, 'When it snows in winter, the school is all white and very pretty.', '冬天 means winter.', '非常'],
  ['星期天我和朋友去电影院看了一部很好看的中国电影。', '他们去电影院看什么了？', ['中国电影', '唱歌', '读书'], 0, 'On Sunday my friend and I went to the cinema to watch a great Chinese film.', '中国电影 answers directly.', '电影'],
  ['今天白天很热，晚上比较凉快，我们可以出去走走。', '今天白天怎么样？', ['很冷', '很热', '下雪'], 1, 'Today is hot during the daytime and cooler at night; we can go for a walk.', '白天很热 states hot daytime.', '白天'],
  ['外边风大而且冷，小孩子不要出去玩了。', '为什么不让小孩子出去？', ['外边冷', '要上课了', '外边人太多'], 0, 'It is windy and cold outside; kids shouldn’t go out to play.', '冷 gives the reason.', '孩子'],
  // Test 7
  ['明天上午九点，爸爸坐火车去上海，下午两点到。', '爸爸坐火车要几个小时？', ['三个小时', '五个小时', '七个小时'], 1, 'Tomorrow at 9 AM dad takes the train to Shanghai, arriving at 2 PM.', '9:00 to 14:00 is 5 hours (五个小时).', '五'],
  ['我家离公司不远，我每天上午八点开车去上班。', '他怎么去上班？', ['开车', '坐飞机', '坐火车'], 0, 'My home is not far from the company; I drive to work at 8 AM every day.', '开车去上班 confirms driving.', '上班'],
  ['去机场有点儿远，我们坐出租车去吧，半个小时就到。', '坐出租车去机场要多长时间？', ['十分钟', '半个小时', '两个小时'], 1, 'The airport is a bit far; let’s take a taxi, half an hour gets us there.', '半个小时 means half an hour.', '半'],
  ['我的房间里有一张大桌子、两把椅子和一台电脑。', '房间里有几把椅子？', ['一把', '两把', '三把'], 1, 'In my room there is one big table, two chairs, and one computer.', '两把椅子 states two chairs.', '房间'],
  ['书店就在超市外边，你出门往那边看就能看见。', '书店在超市的哪里？', ['超市里边', '超市外边', '医院旁边'], 1, 'The bookstore is right outside the supermarket; look that way as you exit.', '超市外边 confirms outside.', '外'],
  // Test 8
  ['昨天晚上太冷了，弟弟生病了，今天在家休息。', '弟弟为什么在家休息？', ['他生病了', '今天是星期天', '他不喜欢上学'], 0, 'Last night was too cold; younger brother got sick and is resting at home today.', '生病了 gives the reason.', '弟弟'],
  ['医院离我家很近，走路五分钟就到了，很方便。', '医院离他家远吗？', ['很远', '很近', '在另一个城市'], 1, 'The hospital is very close to my home; five minutes walking gets there.', '很近 states very close.', '医院'],
  ['王医生每天上午八点上班，他看病很认真。', '王医生几点上班？', ['七点', '八点', '九点'], 1, 'Doctor Wang starts work at 8 AM every morning; he examines patients carefully.', '上午八点上班 confirms 8 AM.', '医生'],
  ['你不要太忙了，每天要好好吃饭，晚上十点睡觉。', '说话的人希望对方几点睡觉？', ['八点', '十点', '十二点'], 1, 'Don’t be too busy; eat well daily and sleep at 10 PM.', '晚上十点睡觉 states 10 PM.', '十'],
  ['我今天没事，上午在家喝茶读书，下午看电视。', '他下午想做什么？', ['去公司', '看电视', '去医院'], 1, 'I have nothing to do today; morning tea and reading at home, afternoon TV.', '下午看电视 confirms watching TV.', '电视'],
  // Test 9
  ['刚才李小姐给你打电话了，她说下午两点在公司见。', '谁刚才打电话了？', ['王先生', '李小姐', '张老师'], 1, 'Miss Li just called you; she said meet at the company at 2 PM.', '李小姐 answers directly.', '电话'],
  ['我有三个问题不太明白，下午想找老师问一下。', '他下午想找谁？', ['同学', '老师', '医生'], 1, 'I have three questions I don’t quite get; this afternoon I want to ask the teacher.', '找老师 confirms teacher.', '找'],
  ['爸爸在手机上买了两张电影票，晚上带妈妈去看电影。', '爸爸买了几张电影票？', ['一张', '两张', '三张'], 1, 'Dad bought two movie tickets on his phone to take mom tonight.', '两张 specifies two.', '手机'],
  ['我女儿今年二十二岁，大学毕业了，现在在一家公司工作。', '他女儿现在做什么？', ['上小学', '上大学', '在公司工作'], 2, 'My daughter is 22, graduated college, and now works at a company.', '在一家公司工作 confirms working.', '女儿'],
  ['对不起，我现在在开车，不方便说话，十分钟后回你电话。', '他为什么现在不方便说话？', ['他在睡觉', '他在开车', '他在上课'], 1, 'Sorry, I am driving right now and can’t talk conveniently; I’ll call back in ten minutes.', '在开车 explains why.', '说话'],
  // Test 10
  ['我叫安娜，来中国半年了，认识了很多中国朋友。', '安娜来中国多长时间了？', ['半年', '两年', '五年'], 0, 'My name is Anna; I have been in China for half a year and met many Chinese friends.', '半年 means half a year.', '半年'.replace('半年', '半')],
  ['桌子上有一些新书，有的很便宜，有的有点儿贵。', '这些书的价格怎么样？', ['都很贵', '有的便宜有的贵', '都不卖'], 1, 'There are some new books on the table; some are cheap, some are a bit expensive.', '有的便宜有的贵 matches directly.', '有的'],
  ['我妈妈很喜欢小动物，家里有一只小猫和一只小狗。', '他们家里有几只小动物？', ['一只', '两只', '三只'], 1, 'My mom loves small animals; at home there is one kitten and one puppy.', '一只猫 + 一只狗 = 两只.', '只'],
  ['这件新衣服虽然不贵，但是穿起来真漂亮。', '说话的人觉得这件衣服怎么样？', ['便宜又漂亮', '又贵又难看', '太大了'], 0, 'Though not expensive, this new garment looks really pretty on.', '不贵 + 真漂亮 matches option A.', '真'],
  ['今天大家都很高兴，我们一起去饭店吃晚饭吧！', '他们打算去哪里吃晚饭？', ['学校', '饭店', '家里'], 1, 'Everyone is very happy today; let’s go to a restaurant for dinner together!', '去饭店吃晚饭 confirms restaurant.', '饭店'],
];

// ============================================================
// READING PART 1 (50 items = 5 per test × 10 tests)
// Short Text Statement Verification: True (T) / False (F)
// ============================================================
export const HSK1_R1_TF: CompactTfTuple[] = [
  // Test 1
  ['我是大学生，我的好朋友也是大学生。', '他和他的好朋友都在上大学。', 'T', 'I am a university student, and my good friend is too.', '也 ("also") confirms both attend university.', '也'],
  ['他不是王先生，他是李先生。', '他姓王。', 'F', 'He is not Mr. Wang; he is Mr. Li.', '不是王先生 directly contradicts 姓王.', '不是'.replace('不是', '不')],
  ['我爸爸是医生，妈妈在小学教汉语。', '爸爸和妈妈都是老师。', 'F', 'My dad is a doctor; mom teaches Chinese at a primary school.', 'Dad is a doctor (医生), not a teacher.', '老师'],
  ['这是我的新朋友，她叫小美，今年十九岁。', '小美今年十九岁。', 'T', 'This is my new friend; her name is Xiaomei, 19 this year.', 'Matches 十九岁 directly.', '新'],
  ['我家里只有爸爸、妈妈和我，没有哥哥和姐姐。', '他没有哥哥。', 'T', 'In my family there are only dad, mom, and me, no older brother or sister.', '没有哥哥 matches directly.', '没有'],
  // Test 2
  ['现在是中午十二点半，我有点儿饿了。', '现在是中午。', 'T', 'It is 12:30 noon now; I am a bit hungry.', '中午十二点半 confirms noon.', '中午'],
  ['明天是星期一，我早上八点要上课。', '明天不上课。', 'F', 'Tomorrow is Monday; I have class at 8 AM.', '八点要上课 contradicts 不上课.', '上课'],
  ['每天晚上十点，我都准时睡觉。', '他每天晚上睡觉。', 'T', 'Every night at 10 PM I go to sleep on time.', 'Matches directly.', '睡觉'],
  ['昨天我去了北京，今天上午坐飞机回来了。', '他今天在北京。', 'F', 'Yesterday I went to Beijing and flew back this morning.', '回来了 means he already returned.', '回来'.replace('回来', '回')],
  ['上午九点到十一点，我在房间里学习中文。', '他上午学了两个小时中文。', 'T', 'From 9 AM to 11 AM I studied Chinese in my room.', '9:00 to 11:00 is two hours.', '学习'],
  // Test 3
  ['我不爱吃包子，但是我很喜欢吃饺子。', '他喜欢吃饺子。', 'T', 'I don’t love buns, but I really like dumplings.', '喜欢吃饺子 confirms it.', '饺子'],
  ['桌子上有一杯牛奶、两杯茶和一个苹果。', '桌子上没有水果。', 'F', 'On the table are one cup of milk, two cups of tea, and an apple.', '苹果 is a fruit.', '水果'],
  ['这家饭店的菜真好吃，就是有一点儿贵。', '这家饭店的菜很便宜。', 'F', 'This restaurant’s food is delicious, just a little expensive.', '有一点儿贵 contradicts 很便宜.', '贵'],
  ['午饭我吃了一碗米饭和一些青菜。', '他午饭吃了米饭。', 'T', 'For lunch I ate a bowl of rice and some greens.', 'Matches directly.', '米饭'],
  ['爸爸每天早上都喝一杯热茶，不喝牛奶。', '爸爸早上喝牛奶。', 'F', 'Dad drinks a cup of hot tea every morning, not milk.', '不喝牛奶 contradicts 喝牛奶.', '茶'],
  // Test 4
  ['这本汉语书三十块钱，那本二十块钱。', '两本书一共五十块钱。', 'T', 'This Chinese book is 30 yuan; that one is 20 yuan.', '30 + 20 = 50 yuan.', '块'],
  ['超市里今天卖很多新水果，我去买一点儿。', '他想去超市买水果。', 'T', 'The supermarket sells lots of fresh fruit today; I’ll go buy some.', 'Matches directly.', '买'],
  ['我只想买一件便宜的衣服，不想买贵的。', '他想买很贵的衣服。', 'F', 'I only want to buy an inexpensive garment, not an expensive one.', '不想买贵的 contradicts 想买很贵的.', '便宜'],
  ['书店今天关门了，明天上午九点开门。', '今天可以在书店买书。', 'F', 'The bookstore is closed today and opens tomorrow at 9 AM.', 'Closed today means you cannot buy books today.', '书店'],
  ['这个小杯子十二元，我买了两个。', '他买了一个杯子。', 'F', 'This small cup is 12 yuan; I bought two.', '买了两个 contradicts 一个.', '两'],
  // Test 5
  ['李老师说，每天写十个汉字很有用。', '李老师让我们每天写汉字。', 'T', 'Teacher Li says writing ten Hanzi every day is very useful.', 'Matches directly.', '汉字'],
  ['妹妹今年九岁，是一名小学生，她很喜欢读书。', '妹妹喜欢读书。', 'T', 'Younger sister is 9, a primary student, and loves reading.', 'Matches directly.', '读书'],
  ['我能听懂老师说话，但是还不会写很多字。', '他会写很多汉字。', 'F', 'I can understand the teacher speaking, but still can’t write many characters.', '还不会写很多字 contradicts 会写很多.', '字'],
  ['下午三点下课，下课后我去超市买面包。', '他三点下课。', 'T', 'Class ends at 3 PM; after class I’ll buy bread at the supermarket.', 'Matches directly.', '下课'],
  ['同学们都很喜欢唱中文歌，他们唱得真好听。', '同学们不喜欢唱歌。', 'F', 'Classmates all love singing Chinese songs; they sing really nicely.', '很喜欢 contradicts 不喜欢.', '唱'],
  // Test 6
  ['今天天气非常好，不冷也不热。', '今天天气很冷。', 'F', 'Today’s weather is great, neither cold nor hot.', '不冷 directly contradicts 很冷.', '冷'],
  ['外边正在下大雨，请你不要出去。', '现在外边下雨了。', 'T', 'It is raining heavily outside right now; please don’t go out.', '正在下大雨 confirms raining.', '下雨'],
  ['冬天很冷，有时候天上会下雪。', '冬天会下雪。', 'T', 'Winter is cold; sometimes snow falls from the sky.', 'Matches directly.', '雪'],
  ['我今天非常高兴，因为朋友请我去看电影。', '他要去看电影。', 'T', 'I am very happy today because a friend invited me to a movie.', '去看电影 matches directly.', '电影'],
  ['那个公园又大又漂亮，真好玩儿！', '那个公园很小。', 'F', 'That park is big and pretty, really fun!', '又大 contradicts 很小.', '大'],
  // Test 7
  ['爸爸每天开车上班，二十分钟就到公司了。', '爸爸坐火车上班。', 'F', 'Dad drives to work every day and reaches the company in 20 minutes.', '开车 is driving, not 坐火车 (train).', '开车'],
  ['我们坐飞机去中国，十个小时后到北京。', '他们坐飞机去北京。', 'T', 'We fly to China and arrive in Beijing ten hours later.', 'Matches directly.', '飞机'],
  ['小狗不在房间里边，它在门外边玩呢。', '小狗在房间里边。', 'F', 'The puppy is not inside the room; it is playing outside the door.', '不在房间里边 contradicts 在房间里边.', '外边'],
  ['我的电脑就在桌子上边，手机在电脑旁边。', '电脑在桌子上边。', 'T', 'My computer is right on the table; my phone is beside the computer.', 'Matches directly.', '桌子'],
  ['火车站离学校不太远，坐出租车十五分钟。', '坐出租车去火车站要十五分钟。', 'T', 'The train station isn’t too far from school; 15 minutes by taxi.', 'Matches directly.', '出租车'],
  // Test 8
  ['弟弟昨天生病了，今天妈妈带他去医院看病。', '弟弟去医院了。', 'T', 'Younger brother got sick yesterday; today mom took him to the hospital.', 'Matches directly.', '看病'],
  ['医生让我这三天不要工作，在家好好休息。', '医生让他去公司上班。', 'F', 'The doctor told me not to work for three days and rest well at home.', '不要工作 contradicts 去公司上班.', '休息'],
  ['我今天一点儿也不累，现在不想睡觉。', '他现在很想睡觉。', 'F', 'I am not tired at all today and don’t want to sleep now.', '不想睡觉 contradicts 很想睡觉.', '睡觉'],
  ['生病的时候要多喝热水，少吃冷东西。', '生病时应该多喝水。', 'T', 'When sick, drink more hot water and eat fewer cold things.', 'Matches directly.', '水'],
  ['王医生非常忙，每天上午都要看很多病人。', '王医生工作很忙。', 'T', 'Doctor Wang is very busy and sees many patients every morning.', 'Matches directly.', '忙'],
  // Test 9
  ['喂，李先生，我现在在公司前边，您下来吧。', '说话的人在公司前边。', 'T', 'Hello Mr. Li, I am in front of the company now; please come down.', 'Matches directly.', '前'],
  ['我今天有很多工作，晚上七点才能下班。', '他今天下午五点下班。', 'F', 'I have a lot of work today and can’t get off until 7 PM.', '七点下班 contradicts 五点下班.', '下班'],
  ['我的新手机不见了，你能帮我找一下吗？', '他在找他的手机。', 'T', 'My new phone is missing; can you help me look for it?', '帮我找一下 confirms looking for it.', '找'],
  ['刚才妈妈给我打电话，问我晚饭吃什么。', '妈妈刚才打电话给他了。', 'T', 'Mom just called me to ask what I’m eating for dinner.', 'Matches directly.', '打电话'],
  ['我认识张先生的儿子，他是我们大学的同学。', '说话的人认识张先生的儿子。', 'T', 'I know Mr. Zhang’s son; he is our university classmate.', 'Matches directly.', '认识'],
  // Test 10
  ['我只会写五十个汉字，还想多学一点儿。', '他现在会写五十个汉字。', 'T', 'I can only write 50 Hanzi and want to learn a bit more.', 'Matches directly.', '五十'.replace('五十', '五')],
  ['桌子上有一些书，这些是我的，那些是同学的。', '桌子上所有的书都是他的。', 'F', 'On the table are some books; these are mine, those are my classmate’s.', '那些是同学的 contradicts 所有都是他的.', '那些'],
  ['去年夏天我去中国玩了一个月，真高兴。', '他去年去过中国。', 'T', 'Last summer I visited China for a month; I was really happy.', '去年去中国 confirms it.', '去年'],
  ['外边有两只小猫，它们正在椅子下边睡觉。', '椅子下边有两只小猫。', 'T', 'Outside there are two kittens sleeping under the chair.', 'Matches directly.', '它们'],
  ['我不知道电影院在哪里，请问您知道吗？', '说话的人知道电影院在哪里。', 'F', 'I don’t know where the cinema is; excuse me, do you know?', '不知道 contradicts 知道.', '知道'],
];

// ============================================================
// READING PART 2 (50 items = 5 per test × 10 tests)
// Sentence-to-Context Matching (A/B/C)
// ============================================================
export const HSK1_R2_MC: CompactMcTuple[] = [
  // Test 1
  ['你好，我叫安娜，很高兴认识你！', '这句话最可能用在什么时候？', ['第一次和别人见面时', '买水果付钱时', '看病吃药时'], 0, 'Hello, I’m Anna, very pleased to meet you!', 'Used when meeting someone for the first time.', '认识'],
  ['爸爸每天上午八点去医院工作，下午五点回家。', '爸爸最可能是做什么工作的？', ['医生', '大学生', '中学生'], 0, 'Dad goes to the hospital at 8 AM daily and comes home at 5 PM.', 'Working at a hospital indicates a doctor (医生).', '医院'],
  ['没关系，你不要客气，快请坐吧！', '对方刚才最可能说了什么？', ['对不起，我来晚了。', '这个苹果多少钱？', '今天下雪了吗？'], 0, 'No problem, don’t stand on ceremony, please sit!', '没关系 replies to an apology (对不起).', '没关系'],
  ['我家里有爸爸、妈妈、一个哥哥和一个弟弟。', '他家一共有几口人？', ['三口人', '四口人', '五口人'], 2, 'My family has dad, mom, an older brother, and a younger brother.', 'Dad + Mom + older bro + younger bro + me = 5 people.', '家'],
  ['王女士今年三十岁，她在大学里教中文。', '王女士的职业是什么？', ['大学老师', '小学生', '医院病人'], 0, 'Ms. Wang is 30 and teaches Chinese at a university.', '在大学教中文 means university teacher.', '女士'],
  // Test 2
  ['现在七点半了，快起床吧，八点要上课！', '说话的人最可能在什么时候说这句话？', ['早上', '中午', '晚上十点'], 0, 'It’s 7:30 now, hurry and get up, class is at 8!', '起床 (get up) happens in the morning (早上).', '起床'],
  ['明天是星期天，我不用去公司，也不去学校。', '今天是星期几？', ['星期五', '星期六', '星期一'], 1, 'Tomorrow is Sunday; I don’t go to the company or school.', 'If tomorrow is Sunday, today is Saturday (星期六).', '星期天'],
  ['中午十二点了，我们去饭店吃午饭吧。', '他们现在要做什么？', ['吃早饭', '吃午饭', '睡觉'], 1, 'It’s 12 noon; let’s go to the restaurant for lunch.', '吃午饭 confirms eating lunch.', '午饭'],
  ['昨天晚上我看电影看到十一点，太晚了。', '他昨天晚上做了什么？', ['看电影', '去书店', '学写字'], 0, 'Last night I watched a movie until 11 PM, too late.', '看电影 matches option A.', '晚上'],
  ['我每天下午四点半下班，五点十分到家。', '他从公司回家要多长时间？', ['十分钟', '四十分钟', '两个小时'], 1, 'I get off work at 4:30 PM and get home at 5:10 PM.', '4:30 to 5:10 is 40 minutes (四十分钟).', '分钟'],
  // Test 3
  ['服务员，请给我一碗面条儿和一杯热茶。', '说话的人在哪里？', ['饭店', '医院', '书店'], 0, 'Waiter, please bring me a bowl of noodles and a cup of hot tea.', 'Ordering noodles and tea happens in a restaurant.', '面条儿'],
  ['桌子上有很多水果，有苹果，还有面包和牛奶。', '这句话主要介绍什么？', ['桌子上的食物', '天气情况', '学校时间'], 0, 'There is lots of fruit on the table—apples, plus bread and milk.', 'Lists food and drinks on the table.', '牛奶'],
  ['妈妈今天做了饺子和三个菜，非常好吃。', '他们在哪里吃饭？', ['在家里', '在飞机上', '在书店里'], 0, 'Mom made dumplings and three dishes today, very delicious.', 'Mom cooking indicates eating at home.', '做饭'],
  ['我不喝牛奶，给我一杯水吧，谢谢。', '他想喝什么？', ['水', '牛奶', '茶'], 0, 'I don’t drink milk; give me a cup of water please, thanks.', '一杯水 confirms water.', '水'],
  ['这个包子两块钱一个，我买四个，一共八块。', '一个包子多少钱？', ['两块', '四块', '八块'], 0, 'These buns are 2 yuan each; I’ll buy four for 8 yuan total.', '两块钱一个 specifies 2 yuan each.', '包子'],
  // Test 4
  ['请问，这件新衣服多少钱？可以便宜一点儿吗？', '说话的人在做什么？', ['在商店买衣服', '在医院看病', '在学校上课'], 0, 'Excuse me, how much is this new garment? Can it be a bit cheaper?', 'Asking price and bargaining happens while shopping.', '衣服'],
  ['这本书二十元，那本书三十元，我都买了。', '他一共花了多少钱？', ['二十元', '三十元', '五十元'], 2, 'This book is 20 yuan, that book is 30 yuan; I bought both.', '20 + 30 = 50 yuan.', '元'],
  ['超市今天的水果很便宜，苹果只要五块一斤。', '超市今天的苹果贵吗？', ['很贵', '很便宜', '不卖'], 1, 'Supermarket fruit is cheap today; apples are only 5 yuan a jin.', '很便宜 confirms cheap.', '便宜'],
  ['我想买一部新手机，旧的不好用了。', '他为什么要买手机？', ['旧手机不好用了', '手机很便宜', '朋友送给他了'], 0, 'I want to buy a new phone; the old one doesn’t work well anymore.', 'Directly stated as reason.', '手机'],
  ['这家店只卖书，不卖衣服，也不卖水果。', '这家店是什么店？', ['书店', '饭店', '超市'], 0, 'This shop only sells books, not clothes or fruit.', 'Selling only books defines a bookstore (书店).', '卖'],
  // Test 5
  ['李老师每天上午在学校教留学生说汉语、写汉字。', '李老师的学生在学什么？', ['汉语', '做饭', '开车'], 0, 'Teacher Li teaches international students to speak Chinese and write Hanzi every morning.', '说汉语、写汉字 confirms Chinese.', '汉语'],
  ['同学们，请打开书，我们今天学习第十课。', '他们现在在哪里？', ['在教室上课', '在饭店吃饭', '在火车站'], 0, 'Classmates, please open your books; today we study Lesson 10.', 'Opening textbooks for Lesson 10 is in class.', '课'],
  ['这个字我听见了，也会读，但是还不会写。', '他对这个字还不会做什么？', ['听', '读', '写'], 2, 'I heard this character and can read it, but still cannot write it.', '还不会写 specifies writing.', '写'],
  ['姐姐今年十六岁，在中学学习，明年上大学。', '姐姐现在是？', ['小学生', '中学生', '大学生'], 1, 'Older sister is 16, studying in middle/high school, entering university next year.', '在中学学习 confirms middle school student.', '中学'],
  ['请问，你听见老师刚才说的话了吗？', '他在问对方什么？', ['有没有听见老师的话', '喜不喜欢唱歌', '想去哪儿玩'], 0, 'Excuse me, did you hear what the teacher just said?', '听见老师的话 matches option A.', '听见'],
  // Test 6
  ['今天外边三十八度，太热了，我不想出去！', '现在最可能是什么时候？', ['很热的夏天', '下雪的冬天', '下雨的晚上'], 0, 'It’s 38 degrees outside today, too hot; I don’t want to go out!', '38°C and 太热了 indicate hot summer.', '热'],
  ['外边正在下雨，记得穿雨衣或者坐出租车。', '为什么让他坐出租车？', ['外边在下雨', '外边下雪了', '他生病了'], 0, 'It’s raining outside; remember to wear a raincoat or take a taxi.', '正在下雨 gives the reason.', '下雨'],
  ['下雪了，外边很冷，快回房间里喝杯热茶吧。', '外边的天气怎么样？', ['又冷又下雪', '很热', '没下雨也没下雪'], 0, 'It’s snowing and very cold outside; come back inside for hot tea.', '下雪 + 很冷 matches option A.', '冷'],
  ['明天是星期六，天气很好，我们去电影院看新电影吧。', '他们打算明天做什么？', ['去公司上班', '看电影', '在医院看病'], 1, 'Tomorrow is Saturday and the weather is nice; let’s go to the cinema.', '看新电影 confirms movie.', '电影院'],
  ['北京有很多好玩儿的地方，我明年还想再去。', '说话的人觉得北京怎么样？', ['不好玩儿', '很好玩儿', '太小了'], 1, 'Beijing has many fun places; I want to visit again next year.', '好玩儿 + 想再去 confirms fun.', '好玩儿'],
  // Test 7
  ['我们坐飞机从上海去北京，两个小时就到了。', '他们用什么交通工具？', ['火车', '飞机', '出租车'], 1, 'We fly from Shanghai to Beijing and arrive in two hours.', '坐飞机 confirms airplane.', '飞机'],
  ['请问，书店在医院的前边还是后边？', '他在问什么？', ['书店的位置', '书的价格', '医生的名字'], 0, 'Excuse me, is the bookstore in front of or behind the hospital?', '前边还是后边 asks for location.', '后'],
  ['爸爸每天早上开车送我去学校，然后去公司上班。', '说话的人怎么去学校？', ['坐爸爸的车', '坐火车', '坐飞机'], 0, 'Dad drives me to school every morning, then goes to the company.', '开车送我 means riding in dad’s car.', '开车'],
  ['房间里有一张桌子，两把椅子，桌子上有电脑。', '哪里有电脑？', ['椅子上', '桌子上', '外边'], 1, 'In the room there is a table and two chairs; a computer is on the table.', '桌子上有电脑 confirms on the table.', '电脑'],
  ['我的小猫很喜欢在椅子下边睡觉。', '小猫经常在哪里睡觉？', ['桌子上边', '椅子下边', '公司里边'], 1, 'My kitten loves sleeping under the chair.', '椅子下边 matches directly.', '下'],
  // Test 8
  ['我今天有点儿生病，不去上班了，要去医院看病。', '他今天去哪里？', ['医院', '电影院', '超市'], 0, 'I’m a bit sick today, not going to work; going to the hospital.', '去医院看病 confirms hospital.', '生病'],
  ['张医生说，不要太累，每天多喝水、早睡觉。', '谁给的这个建议？', ['张医生', '张老师', '张同学'], 0, 'Doctor Zhang said not to get too tired, drink more water, and sleep early.', '张医生说 specifies Doctor Zhang.', '医生'],
  ['妹妹昨天晚上十一点半才睡，今天上午非常累。', '妹妹今天为什么累？', ['昨天睡得太晚', '今天吃得太多', '她去买东西了'], 0, 'Younger sister didn’t sleep until 11:30 last night and is very tired this morning.', '睡得太晚 explains why.', '妹妹'],
  ['今天我没事，可以在家休息一天，看看电视。', '他今天忙吗？', ['非常忙', '不忙，没事', '要上课'], 1, 'I have nothing going on today; I can rest at home and watch TV.', '没事 means not busy.', '没事'],
  ['请多休息一下，喝杯热牛奶，明天就会好的。', '对方现在最可能怎么了？', ['身体不太舒服', '买了一件新衣服', '在学写汉字'], 0, 'Please rest a bit more and drink hot milk; you’ll be better tomorrow.', 'Comforting someone who is unwell.', '休息'],
  // Test 9
  ['喂，请问是王先生吗？我是您的新同学大卫。', '大卫正在做什么？', ['给王先生打电话', '在饭店吃午饭', '在书店买书'], 0, 'Hello, is this Mr. Wang? I am your new classmate David.', '喂 + 请问是... indicates a phone call.', '喂'],
  ['我每天在公司用电脑写东西、打电话，非常忙。', '他在哪里工作？', ['公司', '医院', '超市'], 0, 'I use a computer to write and make calls at the company every day, very busy.', '在公司 confirms company.', '工作'],
  ['对不起，我现在在开会，二十分钟后给你回电话。', '他什么时候回电话？', ['二十分钟后', '明天早上', '下星期'], 0, 'Sorry, I am in a meeting now; I’ll call you back in 20 minutes.', '二十分钟后 gives exact timing.', '后'],
  ['我的手机放在哪里了？怎么找不到了？', '他现在在找什么？', ['手机', '杯子', '衣服'], 0, 'Where did I put my phone? Why can’t I find it?', '手机 matches directly.', '手机'],
  ['下班以后，我和女朋友一起去饭店吃晚饭。', '他下班以后和谁吃饭？', ['和女朋友', '和医生', '和老师'], 0, 'After work, my girlfriend and I go to a restaurant for dinner.', '和女朋友 confirms girlfriend.', '女朋友'],
  // Test 10
  ['我来中国一年了，现在会说很多汉语，很高兴。', '他现在会说汉语吗？', ['会说很多', '一点儿也不会', '只会写字'], 0, 'I have been in China for a year; now I speak a lot of Chinese and am very happy.', '会说很多汉语 matches option A.', '中国'],
  ['这只小狗是我姐姐的，它今年两岁了，真可爱。', '小狗是谁的？', ['姐姐的', '爸爸的', '老师的'], 0, 'This puppy belongs to my older sister; it is two years old, really cute.', '姐姐的 confirms older sister.', '它'],
  ['桌子上有些苹果很大，有些苹果很小。', '桌子上的苹果一样大吗？', ['一样大', '不一样大', '都很小'], 1, 'Some apples on the table are big and some are small.', 'Some big, some small = not the same size.', '有些'],
  ['这首歌非常好听，你能再唱一遍吗？', '说话的人觉得这首歌怎么样？', ['不好听', '很好听', '太长了'], 1, 'This song sounds really good; can you sing it one more time?', '非常好听 matches option B.', '好听'],
  ['我只会说一点儿中文，请您说话慢一点儿。', '他为什么让对方慢一点儿说？', ['他只会一点儿中文', '他听不见', '他在开车'], 0, 'I only speak a little Chinese; please speak a bit slower.', '只会一点儿中文 explains why.', '说话'],
];

// ============================================================
// READING PART 3 (50 items = 5 per test × 10 tests)
// Dialogue Reply Matching: Pick the most natural reply (A/B/C/D)
// ============================================================
export const HSK1_R3_MC: CompactMcTuple[] = [
  // Test 1
  ['A：请问，您叫什么名字？', '选择最合适的回答：', ['我叫李明。', '今天星期三。', '这个十块钱。', '我在医院。'], 0, 'A: Excuse me, what is your name? B: My name is Li Ming.', '我叫... directly answers 叫什么名字.', '叫'],
  ['A：谢谢你帮我找书！', '选择最合适的回答：', ['不客气！', '我二十岁。', '明天见。', '很冷。'], 0, 'A: Thank you for helping me find the book! B: You’re welcome!', '不客气 is the standard reply to 谢谢.', '谢谢'],
  ['A：对不起，我来晚了。', '选择最合适的回答：', ['没关系，请坐。', '我是大学生。', '很好吃。', '九点半。'], 0, 'A: Sorry, I’m late. B: No problem, please sit.', '没关系 replies to 对不起.', '没关系'],
  ['A：她是你妹妹吗？', '选择最合适的回答：', ['不是，她是我同学。', '我买三个苹果。', '明天会下雨。', '坐火车去。'], 0, 'A: Is she your younger sister? B: No, she is my classmate.', 'Answers the yes/no identity question.', '同学'],
  ['A：你家有几口人？', '选择最合适的回答：', ['我家有四口人。', '我喜欢喝茶。', '现在两点了。', '书店在那边。'], 0, 'A: How many people are in your family? B: Four.', '四口人 answers 几口人.', '几'],
  // Test 2
  ['A：现在几点了？', '选择最合适的回答：', ['现在十点半。', '今天很热。', '我姓王。', '十块钱。'], 0, 'A: What time is it now? B: It’s 10:30 now.', '十点半 answers 几点.', '现在'],
  ['A：今天是几月几号？', '选择最合适的回答：', ['今天是五月八号。', '我在家睡觉。', '她是我姐姐。', '我要一杯茶。'], 0, 'A: What is today’s date? B: May 8.', '五月八号 answers 几月几号.', '月'],
  ['A：你每天几点起床？', '选择最合适的回答：', ['我每天七点起床。', '苹果很便宜。', '他在医院工作。', '我不认识他。'], 0, 'A: What time do you get up daily? B: 7:00.', '七点起床 directly answers.', '起床'],
  ['A：明天是星期几？', '选择最合适的回答：', ['明天是星期五。', '我有两本书。', '他二十二岁。', '菜很好吃。'], 0, 'A: What day is tomorrow? B: Friday.', '星期五 answers 星期几.', '星期'],
  ['A：你什么时候回北京？', '选择最合适的回答：', ['我下个月回北京。', '这是我电脑。', '我很喜欢猫。', '今天不冷。'], 0, 'A: When are you returning to Beijing? B: Next month.', '下个月 answers 什么时候.', '时候'],
  // Test 3
  ['A：你想吃米饭还是面条儿？', '选择最合适的回答：', ['我想吃面条儿。', '今天星期天。', '他是我爸爸。', '书店很近。'], 0, 'A: Do you want rice or noodles? B: Noodles.', 'Selects one of the two offered foods.', '面条儿'],
  ['A：请问，你想喝点儿什么？', '选择最合适的回答：', ['请给我一杯热茶。', '我今年十岁。', '我在大学学习。', '外边下雪了。'], 0, 'A: What would you like to drink? B: A cup of hot tea, please.', 'Offers a drink order.', '喝'],
  ['A：妈妈做的饺子好吃吗？', '选择最合适的回答：', ['非常好吃！', '明天上午八点。', '他去上海了。', '三本书。'], 0, 'A: Are Mom’s dumplings delicious? B: Very delicious!', '非常好吃 answers 好吃吗.', '好吃'],
  ['A：你会做中国菜吗？', '选择最合适的回答：', ['会做一点儿。', '在桌子上边。', '一共二十元。', '我姓李。'], 0, 'A: Can you cook Chinese food? B: A little.', '会做一点儿 answers 会...吗.', '会'],
  ['A：桌子上的水果谁买的？', '选择最合适的回答：', ['是妈妈在超市买的。', '现在下午三点。', '我头很疼。', '明天见。'], 0, 'A: Who bought the fruit on the table? B: Mom bought it at the supermarket.', '是妈妈买的 answers 谁买的.', '谁'],
  // Test 4
  ['A：这件衣服多少钱？', '选择最合适的回答：', ['一百二十元。', '在房间里边。', '明天是星期二。', '我很高兴。'], 0, 'A: How much is this garment? B: 120 yuan.', '一百二十元 answers 多少钱.', '多少'],
  ['A：你想买几个苹果？', '选择最合适的回答：', ['我买六个苹果吧。', '我坐飞机来。', '今天非常冷。', '她是我老师。'], 0, 'A: How many apples do you want to buy? B: Six apples.', '六个 answers 几个.', '个'],
  ['A：这个杯子贵不贵？', '选择最合适的回答：', ['不贵，只要十五块。', '我八点上班。', '小狗在睡觉。', '谢谢您！'], 0, 'A: Is this cup expensive? B: Not expensive, only 15 yuan.', '不贵 directly answers 贵不贵.', '贵'],
  ['A：你在超市买了什么东西？', '选择最合适的回答：', ['我买了面包、牛奶和水果。', '我是中学生。', '今天五月一号。', '他在打电话。'], 0, 'A: What did you buy at the supermarket? B: Bread, milk, and fruit.', 'Lists purchased items.', '东西'],
  ['A：哪件衣服更漂亮？', '选择最合适的回答：', ['我觉得那件新的更漂亮。', '我昨天没去。', '现在中午十二点。', '我在看电视。'], 0, 'A: Which garment is prettier? B: I think that new one is.', '那件新的 answers 哪件.', '哪'],
  // Test 5
  ['A：这个汉字怎么读？', '选择最合适的回答：', ['这个字读“书”。', '我买了三本书。', '今天天气很热。', '他在公司。'], 0, 'A: How is this character pronounced? B: It is read "shū".', '读“书” answers 怎么读.', '读'],
  ['A：你每天学几个小时中文？', '选择最合适的回答：', ['我每天学一个小时。', '我在饭店吃饭。', '这是我弟弟。', '明天会下雪。'], 0, 'A: How many hours do you study Chinese daily? B: One hour.', '一个小时 answers 几个小时.', '小时'],
  ['A：谁是你们的汉语老师？', '选择最合适的回答：', ['王老师是我们的汉语老师。', '今天八月十号。', '我要两杯水。', '衣服很便宜。'], 0, 'A: Who is your Chinese teacher? B: Teacher Wang.', '王老师 answers 谁.', '老师'],
  ['A：你什么时候下课？', '选择最合适的回答：', ['下午四点下课。', '我在书店买书。', '这首歌很好听。', '我有小猫。'], 0, 'A: When does your class finish? B: At 4 PM.', '下午四点 answers 什么时候.', '下课'],
  ['A：你有什么问题想问吗？', '选择最合适的回答：', ['没有了，我都听懂了。', '苹果十块钱。', '明天坐火车。', '我很好，谢谢。'], 0, 'A: Do you have any questions to ask? B: None, I understood everything.', '没有了 directly answers 有什么问题吗.', '问题'],
  // Test 6
  ['A：今天北京的天气怎么样？', '选择最合适的回答：', ['今天很冷，还下雪了。', '我二十一岁。', '在桌子下边。', '我叫大卫。'], 0, 'A: How is Beijing’s weather today? B: Very cold, and it snowed.', 'Describes weather directly.', '天气'],
  ['A：明天下午会下雨吗？', '选择最合适的回答：', ['会，外边已经有雨了。', '我买两本书。', '她是我女儿。', '十点睡觉。'], 0, 'A: Will it rain tomorrow afternoon? B: Yes, it’s already raining.', '会 answers 会下雨吗.', '雨'],
  ['A：周末你想去哪儿玩？', '选择最合适的回答：', ['我想去电影院看电影。', '我姓张。', '米饭很好吃。', '这个五十元。'], 0, 'A: Where do you want to go for fun this weekend? B: To the cinema.', '去电影院 answers 去哪儿.', '哪儿'],
  ['A：那部新电影好看吗？', '选择最合适的回答：', ['非常好看，我很喜欢。', '今天星期四。', '在医院前边。', '我有两只猫。'], 0, 'A: Is that new movie good? B: Very good, I love it.', '非常好看 answers 好看吗.', '好看'],
  ['A：外边热不热？', '选择最合适的回答：', ['有点儿热，多喝点儿水吧。', '我是大学生。', '明天七点起床。', '他去公司了。'], 0, 'A: Is it hot outside? B: A bit hot; drink some more water.', '有点儿热 answers 热不热.', '热'],
  // Test 7
  ['A：你今天怎么去火车站？', '选择最合适的回答：', ['我坐出租车去。', '苹果很甜。', '今年六月。', '我爱看书。'], 0, 'A: How are you getting to the train station today? B: By taxi.', '坐出租车 answers 怎么去.', '坐'],
  ['A：请问，书店在哪里？', '选择最合适的回答：', ['书店就在超市那边。', '我十岁了。', '菜非常好吃。', '八点半上课。'], 0, 'A: Excuse me, where is the bookstore? B: Right over by the supermarket.', '在超市那边 answers 在哪里.', '哪里'],
  ['A：你的电脑放在哪儿了？', '选择最合适的回答：', ['放在房间桌子上边了。', '明天星期天。', '我很喜欢唱歌。', '一共三十块。'], 0, 'A: Where did you put your computer? B: On the desk in the room.', '桌子上边 gives the location.', '桌子'],
  ['A：你会开车吗？', '选择最合适的回答：', ['会，我每天开车上班。', '我要喝热茶。', '她是我朋友。', '今天不下雨。'], 0, 'A: Can you drive? B: Yes, I drive to work every day.', '会 answers 会开车吗.', '开车'],
  ['A：你住在哪里？', '选择最合适的回答：', ['我住在学校里边。', '现在五点十分。', '这件衣服很好看。', '医生很忙。'], 0, 'A: Where do you live? B: Inside the school.', '住在学校里边 answers 住在哪里.', '住'],
  // Test 8
  ['A：你怎么了？去医院了吗？', '选择最合适的回答：', ['我有点儿生病，刚看完病回来。', '明天买苹果。', '我是中学生。', '很好听。'], 0, 'A: What’s wrong? Did you go to the hospital? B: I’m a bit sick; just got back from seeing the doctor.', 'Directly addresses illness and hospital visit.', '看病'],
  ['A：医生说了什么？', '选择最合适的回答：', ['医生让我多喝水、多休息。', '这本二十元。', '坐飞机去上海。', '我认识王先生。'], 0, 'A: What did the doctor say? B: Told me to drink more water and rest.', 'Reports the doctor’s advice.', '医生'],
  ['A：你今天有事吗？', '选择最合适的回答：', ['没事，我在家休息呢。', '今天天气很冷。', '她是我姐姐。', '我吃两个包子。'], 0, 'A: Do you have anything going on today? B: Nothing, I’m resting at home.', '没事 directly answers 有事吗.', '没事'],
  ['A：爸爸现在在房间里吗？', '选择最合适的回答：', ['在，他正在睡觉呢。', '十块钱一杯。', '明天星期一。', '我去买衣服。'], 0, 'A: Is dad in the room right now? B: Yes, he is sleeping.', '在 + 正在睡觉 directly answers.', '正在'],
  ['A：你身体好一点儿了吗？', '选择最合适的回答：', ['好多了，谢谢你！', '我在学汉语。', '超市在那边。', '晚上七点。'], 0, 'A: Is your health a bit better? B: Much better, thank you!', '好多了 answers 好一点儿了吗.', '好'],
  // Test 9
  ['A：喂，请问李先生在吗？', '选择最合适的回答：', ['在，请您等一下。', '苹果很便宜。', '今天下雪了。', '我买三本书。'], 0, 'A: Hello, is Mr. Li there? B: Yes, please wait a moment.', '在，请等一下 is the standard phone reply.', '请'],
  ['A：你在哪家公司工作？', '选择最合适的回答：', ['我在学校前边那家公司工作。', '我今年二十五岁。', '饺子真好吃。', '现在三点半。'], 0, 'A: Which company do you work at? B: The one in front of the school.', 'Specifies the company.', '公司'],
  ['A：你每天几点下班？', '选择最合适的回答：', ['我下午六点下班。', '我很喜欢小狗。', '这是我手机。', '明天去北京。'], 0, 'A: What time do you get off work daily? B: 6 PM.', '下午六点 answers 几点下班.', '下班'],
  ['A：你看见我的手机了吗？', '选择最合适的回答：', ['看见了，就在椅子上边。', '我是小学生。', '今天不冷。', '谢谢您。'], 0, 'A: Have you seen my phone? B: Yes, right on the chair.', '看见了 answers 看见了吗.', '看见'],
  ['A：下班后一起去吃饭，好吗？', '选择最合适的回答：', ['太好了，我们去那家新饭店吧。', '昨天星期五。', '我不会开车。', '他是我弟弟。'], 0, 'A: Shall we eat together after work? B: Great, let’s go to that new restaurant.', 'Accepts the dinner invitation.', '饭店'],
  // Test 10
  ['A：你认识那个男同学吗？', '选择最合适的回答：', ['认识，他是大卫。', '现在九点。', '我要喝牛奶。', '外边很热。'], 0, 'A: Do you know that male classmate? B: Yes, he is David.', '认识 directly answers 认识吗.', '男'],
  ['A：你喜欢小猫还是小狗？', '选择最合适的回答：', ['我都喜欢，它们都很可爱。', '今天四月九号。', '我在公司上班。', '衣服八十块。'], 0, 'A: Do you like kittens or puppies? B: I like both.', '都喜欢 answers the choice question.', '猫'],
  ['A：这些书都是你的吗？', '选择最合适的回答：', ['不是，有的书是姐姐的。', '明天会下雨。', '我每天走路。', '十点睡觉。'], 0, 'A: Are all these books yours? B: No, some are my older sister’s.', '有的... clarifies ownership.', '这些'],
  ['A：你去年去过中国吗？', '选择最合适的回答：', ['去过，我在北京学了半年汉语。', '这杯茶十块。', '医生在医院。', '我吃鸡蛋。'], 0, 'A: Did you go to China last year? B: Yes, I studied Chinese in Beijing for half a year.', '去过 answers 去过吗.', '去年'],
  ['A：明天见，再见！', '选择最合适的回答：', ['再见，明天见！', '对不起。', '我二十岁。', '不客气。'], 0, 'A: See you tomorrow, goodbye! B: Goodbye, see you tomorrow!', 'Standard farewell reply.', '再见'],
];

// ============================================================
// READING PART 4 (50 items = 5 per test × 10 tests)
// HSK 3.0 Level 1 Vocabulary Cloze Fill-in-the-Blank (A/B/C/D)
// ============================================================
export const HSK1_R4_MC: CompactMcTuple[] = [
  // Test 1
  ['你好，很高兴____你！', '选择最合适的词语填空：', ['认识', '睡觉', '下雨', '唱歌'], 0, 'Hello, very pleased to meet (认识) you!', '认识 means to know / meet someone.', '认识'],
  ['她不是老师，她是我的____。', '选择最合适的词语填空：', ['同学', '天气', '米饭', '分钟'], 0, 'She is not a teacher; she is my classmate (同学).', 'Only 同学 fits a person role.', '同学'],
  ['我家有四____人：爸爸、妈妈、姐姐和我。', '选择最合适的词语填空：', ['口', '本', '件', '杯'], 0, 'There are four people (口) in my family.', '口 is the measure word for family members.', '口'],
  ['对不起，我来晚了。——____，请坐。', '选择最合适的词语填空：', ['没关系', '不客气', '再见', '谢谢'], 0, 'Sorry I’m late. — No problem (没关系), please sit.', '没关系 replies to 对不起.', '没关系'],
  ['张____是我们学校的汉语老师。', '选择最合适的词语填空：', ['女士', '水果', '手机', '椅子'], 0, 'Ms. (女士) Zhang is our school’s Chinese teacher.', '女士 is a polite title for a woman.', '女士'],
  // Test 2
  ['我每天早上七点____，七点半吃早饭。', '选择最合适的词语填空：', ['起床', '下雨', '看病', '卖'], 0, 'I get up (起床) at 7:00 every morning and eat breakfast at 7:30.', '起床 means get out of bed.', '起床'],
  ['现在是____十二点，我们去吃午饭吧。', '选择最合适的词语填空：', ['中午', '去年', '明天', '晚上'], 0, 'It is 12:00 noon (中午); let’s go eat lunch.', '中午 pairs with 十二点 and 午饭.', '中午'],
  ['明天是____，大家不用上班，也不用上学。', '选择最合适的词语填空：', ['星期天', '面包', '电影院', '医生'], 0, 'Tomorrow is Sunday (星期天); nobody goes to work or school.', '星期天 is Sunday.', '星期天'],
  ['昨天晚上我十一点才____，今天有点儿累。', '选择最合适的词语填空：', ['睡觉', '买', '认识', '喝'], 0, 'Last night I didn’t sleep (睡觉) until 11 PM.', '睡觉 means to sleep.', '睡觉'],
  ['我每天上午学习两____汉语。', '选择最合适的词语填空：', ['个小时', '块钱', '本书', '件衣服'], 0, 'I study Chinese for two hours (个小时) every morning.', '小时 measures duration.', '小时'],
  // Test 3
  ['妈妈做的____非常好吃，我吃了十个。', '选择最合适的词语填空：', ['饺子', '电脑', '火车', '房间'], 0, 'Mom’s dumplings (饺子) are very delicious; I ate ten.', '饺子 pairs with 吃 and 好吃.', '饺子'],
  ['天很冷，请给我一杯热____吧。', '选择最合适的词语填空：', ['茶', '书', '车', '字'], 0, 'It’s cold; please give me a cup of hot tea (茶).', '一杯热茶 is a natural collocation.', '茶'],
  ['桌子上有三个____和两杯牛奶。', '选择最合适的词语填空：', ['苹果', '老师', '时间', '天气'], 0, 'On the table are three apples (苹果) and two cups of milk.', '苹果 pairs with 三个 and food.', '苹果'],
  ['这家____的菜又好吃又便宜。', '选择最合适的词语填空：', ['饭店', '医院', '小学', '飞机'], 0, 'This restaurant’s (饭店) dishes are tasty and cheap.', '饭店 serves 菜.', '饭店'],
  ['早饭我吃了一个____和两个包子。', '选择最合适的词语填空：', ['鸡蛋', '手机', '电影', '桌子'], 0, 'For breakfast I ate an egg (鸡蛋) and two buns.', '鸡蛋 is breakfast food.', '鸡蛋'],
  // Test 4
  ['这____新衣服真漂亮，多少钱？', '选择最合适的词语填空：', ['件', '本', '口', '岁'], 0, 'This piece (件) of new clothing is really pretty; how much?', '件 is the measure word for 衣服.', '件'],
  ['我在____买了很多水果和面包。', '选择最合适的词语填空：', ['超市', '电影院', '医院', '大学'], 0, 'I bought lots of fruit and bread at the supermarket (超市).', '超市 sells groceries.', '超市'],
  ['这个杯子一百块，我觉得太____了。', '选择最合适的词语填空：', ['贵', '早', '冷', '好听'], 0, 'This cup is 100 yuan; I think it is too expensive (贵).', '贵 describes high price.', '贵'],
  ['书店里有很多新书，我想买三____。', '选择最合适的词语填空：', ['本', '件', '只', '口'], 0, 'There are many new books in the bookstore; I want to buy three (本).', '本 is the measure word for books.', '本'],
  ['请问，这些苹果一共____钱？', '选择最合适的词语填空：', ['多少', '谁', '哪儿', '怎么'], 0, 'Excuse me, how much (多少) money are these apples in total?', '多少钱 asks for price.', '多少'],
  // Test 5
  ['我每天在学校学习说汉语、写____。', '选择最合适的词语填空：', ['汉字', '饺子', '出租车', '牛奶'], 0, 'Every day at school I learn to speak Chinese and write Hanzi (汉字).', '写汉字 is the exact collocation.', '汉字'],
  ['弟弟今年八岁，是一名____。', '选择最合适的词语填空：', ['小学生', '医生', '先生', '饭店'], 0, 'Younger brother is 8 this year and is an elementary student (小学生).', 'Age 8 corresponds to 小学生.', '小学生'],
  ['这首中文歌真____，我很喜欢！', '选择最合适的词语填空：', ['好听', '好吃', '便宜', '冷'], 0, 'This Chinese song sounds really nice (好听); I love it!', '好听 describes pleasant music/sound.', '好听'],
  ['老师，我有一个____想问您。', '选择最合适的词语填空：', ['问题', '面包', '杯子', '苹果'], 0, 'Teacher, I have a question (问题) to ask you.', '问问题 means to ask a question.', '问题'],
  ['下午四点____，同学们都回家了。', '选择最合适的词语填空：', ['下课', '下雨', '起床', '看病'], 0, 'Class finishes (下课) at 4 PM and classmates go home.', '下课 means finish class.', '下课'],
  // Test 6
  ['今天外边三十七度，天气太____了。', '选择最合适的词语填空：', ['热', '冷', '贵', '少'], 0, 'It is 37 degrees outside today; the weather is too hot (热).', '37°C is 很热.', '热'],
  ['外边正在____，我们不要出去玩了。', '选择最合适的词语填空：', ['下雨', '读书', '吃饭', '说话'], 0, 'It is raining (下雨) outside right now; let’s not go out.', '正在下雨 means currently raining.', '下雨'],
  ['周末我们去____看了一部很好看的电影。', '选择最合适的词语填空：', ['电影院', '医院', '书店', '公司'], 0, 'On the weekend we went to the cinema (电影院) to watch a great movie.', '看电影 takes place at 电影院.', '电影院'],
  ['冬天北京很冷，有时候会下____。', '选择最合适的词语填空：', ['雪', '茶', '菜', '书'], 0, 'Beijing is cold in winter and sometimes snows (雪).', '下雪 means to snow.', '雪'],
  ['外边风大很冷，快____一件厚衣服吧。', '选择最合适的词语填空：', ['穿', '喝', '听', '读'], 0, 'It’s windy and cold outside; hurry and put on (穿) a warm garment.', '穿 pairs with 衣服.', '穿'],
  // Test 7
  ['去机场有点儿远，我们坐____去吧。', '选择最合适的词语填空：', ['出租车', '桌子', '鸡蛋', '汉语'], 0, 'The airport is a bit far; let’s take a taxi (出租车).', '坐出租车 means take a taxi.', '出租车'],
  ['爸爸坐____去北京，两个小时就到了。', '选择最合适的词语填空：', ['飞机', '苹果', '衣服', '杯子'], 0, 'Dad takes a plane (飞机) to Beijing and arrives in two hours.', '坐飞机 means take a plane.', '飞机'],
  ['我的电脑就在那张____上边。', '选择最合适的词语填空：', ['桌子', '天气', '问题', '星期'], 0, 'My computer is right on top of that table (桌子).', '一张桌子 is the natural noun.', '桌子'],
  ['哥哥会____，每天上午送我去学校。', '选择最合适的词语填空：', ['开车', '下雨', '生病', '唱歌'], 0, 'Older brother can drive (开车) and takes me to school every morning.', '开车 means to drive a car.', '开车'],
  ['我家____在学校里边，去上课很近。', '选择最合适的词语填空：', ['住', '卖', '喝', '问'], 0, 'My family lives (住) inside the school, close to classes.', '住在 means to live at.', '住'],
  // Test 8
  ['弟弟昨天____了，今天要去医院看病。', '选择最合适的词语填空：', ['生病', '高兴', '好吃', '便宜'], 0, 'Younger brother got sick (生病) yesterday and goes to the hospital today.', '生病 pairs with 去医院看病.', '生病'],
  ['王____在医院工作，每天非常忙。', '选择最合适的词语填空：', ['医生', '水果', '手机', '面条儿'], 0, 'Doctor (医生) Wang works at the hospital and is very busy.', '医生 works at 医院.', '医生'],
  ['你太累了，回家好好____一下吧。', '选择最合适的词语填空：', ['休息', '买', '唱', '开'], 0, 'You’re too tired; go home and rest (休息) well.', '休息一下 means take a rest.', '休息'],
  ['我今天____，下午可以在家看电视。', '选择最合适的词语填空：', ['没事', '很贵', '下雨', '下课'], 0, 'I have nothing to do (没事) today and can watch TV at home.', '没事 means free / no obligations.', '没事'],
  ['不要看太长时间____，早点儿睡觉吧。', '选择最合适的词语填空：', ['电视', '米饭', '苹果', '火车'], 0, 'Don’t watch TV (电视) too long; go to sleep earlier.', '看电视 is the exact collocation.', '电视'],
  // Test 9
  ['____，请问李先生在吗？我是他的朋友。', '选择最合适的词语填空：', ['喂', '不', '很', '都'], 0, 'Hello (喂), is Mr. Li there? I am his friend.', '喂 opens a telephone conversation.', '喂'],
  ['爸爸在一家大____工作，每天六点下班。', '选择最合适的词语填空：', ['公司', '苹果', '电影', '鸡蛋'], 0, 'Dad works at a big company (公司) and gets off at 6 daily.', '公司 pairs with 工作 and 下班.', '公司'],
  ['我的____不见了，你能帮我打一下电话吗？', '选择最合适的词语填空：', ['手机', '包子', '房间', '衣服'], 0, 'My mobile phone (手机) is missing; can you call it for me?', 'Calling a missing 手机 makes complete sense.', '手机'],
  ['刚才妈妈给我____，让我早点儿回家。', '选择最合适的词语填空：', ['打电话', '看电影', '吃早饭', '买水果'], 0, 'Mom just called (打电话) me and told me to come home early.', '给某人打电话 means call someone.', '打电话'],
  ['我下午五点半____，六点到家吃晚饭。', '选择最合适的词语填空：', ['下班', '起床', '下雨', '生病'], 0, 'I get off work (下班) at 5:30 PM and get home for dinner at 6.', '下班 means finish work.', '下班'],
  // Test 10
  ['我家里有一只小猫和一只小____。', '选择最合适的词语填空：', ['狗', '书', '茶', '字'], 0, 'At home I have a kitten and a puppy (狗).', '小狗 pairs with 一只 and 小猫.', '狗'],
  ['这件衣服不贵，而且穿起来____漂亮。', '选择最合适的词语填空：', ['真', '几', '谁', '哪'], 0, 'This garment isn’t expensive, and it looks really (真) pretty on.', '真 + Adj expresses genuine admiration.', '真'],
  ['你____了吗？外边有人在唱歌。', '选择最合适的词语填空：', ['听见', '看见', '吃饭', '买东西'], 0, 'Did you hear (听见)? Someone is singing outside.', '听见 pairs with singing.', '听见'],
  ['我____会说一点儿汉语，不会说很多。', '选择最合适的词语填空：', ['只', '都', '太', '和'], 0, 'I only (只) speak a little Chinese, not a lot.', '只 means only.', '只'],
  ['____我在中国学了一年汉语，现在回来了。', '选择最合适的词语填空：', ['去年', '明年', '现在', '明天'], 0, 'Last year (去年) I studied Chinese in China for a year; now I’m back.', 'Completed past action pairs with 去年.', '去年'],
];
