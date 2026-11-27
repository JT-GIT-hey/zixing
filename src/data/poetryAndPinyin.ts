/**
 * Complete Classic Tang & Song Poetry Library (16 iconic poems),
 * Full Interactive Mandarin Pinyin Syllable Table (Initials x Finals),
 * and Ready-Made Themed Worksheet Packs.
 */

export interface ClassicPoem {
  id: string;
  titleCn: string;
  titleEn: string;
  poet: string;
  poetCn: string;
  dynasty: string;
  form: string;
  lines: { cn: string; en: string }[];
  fullText: string;
  note: string;
}

export const CLASSIC_POEMS: ClassicPoem[] = [
  {
    id: 'jing-ye-si',
    titleCn: '静夜思',
    titleEn: 'Quiet Night Thought',
    poet: 'Li Bai',
    poetCn: '李白',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '床前明月光，', en: 'Before my bed shines bright moonlight,' },
      { cn: '疑是地上霜。', en: 'I wonder if it is frost upon the ground.' },
      { cn: '举头望明月，', en: 'Raising my head, I gaze at the bright moon;' },
      { cn: '低头思故乡。', en: 'Lowering my head, I think of my hometown.' },
    ],
    fullText: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
    note: 'The most universally memorized Tang quatrain — crisp everyday characters ideal for early stroke-order mastery.',
  },
  {
    id: 'chun-xiao',
    titleCn: '春晓',
    titleEn: 'Spring Dawn',
    poet: 'Meng Haoran',
    poetCn: '孟浩然',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '春眠不觉晓，', en: 'In spring slumber I do not notice the dawn,' },
      { cn: '处处闻啼鸟。', en: 'Everywhere I hear birds singing.' },
      { cn: '夜来风雨声，', en: 'Through the night came sounds of wind and rain,' },
      { cn: '花落知多少。', en: 'Who knows how many blossoms have fallen?' },
    ],
    fullText: '春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
    note: 'Combines seasonal imagery (春, 花, 风, 雨) with balanced left-right and top-bottom character structures.',
  },
  {
    id: 'deng-guan-que-lou',
    titleCn: '登鹳雀楼',
    titleEn: 'Ascending Stork Tower',
    poet: 'Wang Zhihuan',
    poetCn: '王之涣',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '白日依山尽，', en: 'The white sun sinks behind the mountain ridge,' },
      { cn: '黄河入海流。', en: 'The Yellow River rushes into the sea.' },
      { cn: '欲穷千里目，', en: 'To see a thousand miles farther across the plain,' },
      { cn: '更上一层楼。', en: 'Climb yet one story higher up the tower.' },
    ],
    fullText: '白日依山尽，黄河入海流。欲穷千里目，更上一层楼。',
    note: 'Source of the famous idiom 更上一层楼 (“climb one level higher”). Packed with core HSK 1–3 pictographs.',
  },
  {
    id: 'yong-e',
    titleCn: '咏鹅',
    titleEn: 'Ode to the Goose',
    poet: 'Luo Binwang',
    poetCn: '骆宾王',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Verse',
    lines: [
      { cn: '鹅，鹅，鹅，', en: 'Goose, goose, goose,' },
      { cn: '曲项向天歌。', en: 'Neck curved toward the sky in song.' },
      { cn: '白毛浮绿水，', en: 'White feathers float on emerald water,' },
      { cn: '红掌拨清波。', en: 'Red webbed feet paddle clear ripples.' },
    ],
    fullText: '鹅鹅鹅，曲项向天歌。白毛浮绿水，红掌拨清波。',
    note: 'Composed by Luo Binwang at age seven; famous for vivid color contrasts (白, 绿, 红, 清) and water radicals.',
  },
  {
    id: 'min-nong',
    titleCn: '悯农',
    titleEn: 'Sympathy for the Farmers',
    poet: 'Li Shen',
    poetCn: '李绅',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '锄禾日当午，', en: 'Hoeing the grain under the midday sun,' },
      { cn: '汗滴禾下土。', en: 'Sweat drips onto the soil beneath the shoots.' },
      { cn: '谁知盘中餐，', en: 'Who knows that in our bowl of rice,' },
      { cn: '粒粒皆辛苦。', en: 'Every single grain comes from hard toil?' },
    ],
    fullText: '锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。',
    note: 'Teaches agricultural radicals (禾, 米, 土, 氵) and cultural gratitude for food.',
  },
  {
    id: 'jiang-xue',
    titleCn: '江雪',
    titleEn: 'River Snow',
    poet: 'Liu Zongyuan',
    poetCn: '柳宗元',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '千山鸟飞绝，', en: 'Across a thousand hills all birds have vanished,' },
      { cn: '万径人踪灭。', en: 'On ten thousand paths all footprints are gone.' },
      { cn: '孤舟蓑笠翁，', en: 'In a lone boat, an old man in straw cloak and hat,' },
      { cn: '独钓寒江雪。', en: 'Fishes alone amid the cold river snow.' },
    ],
    fullText: '千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',
    note: 'Masterpiece of minimalist Tang ink painting in twenty characters; contrasts simple strokes (千, 山, 万) with rich bamboo/rain radicals.',
  },
  {
    id: 'wang-lu-shan-pu-bu',
    titleCn: '望庐山瀑布',
    titleEn: 'Viewing the Waterfall at Mount Lu',
    poet: 'Li Bai',
    poetCn: '李白',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '日照香炉生紫烟，', en: 'Sunlight warms Incense Burner Peak into violet mist,' },
      { cn: '遥看瀑布挂前川。', en: 'From afar the waterfall hangs like a white river.' },
      { cn: '飞流直下三千尺，', en: 'Plunging straight down three thousand feet,' },
      { cn: '疑是银河落九天。', en: 'As if the Silver River fell from the highest heaven.' },
    ],
    fullText: '日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。',
    note: 'Li Bai at his most exuberant — great for practicing numbers (三, 千, 九) and nature compounds.',
  },
  {
    id: 'qing-ming',
    titleCn: '清明',
    titleEn: 'Qingming Festival',
    poet: 'Du Mu',
    poetCn: '杜牧',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '清明时节雨纷纷，', en: 'During Qingming, fine rain falls unceasingly,' },
      { cn: '路上行人欲断魂。', en: 'Travelers on the road feel heavy with sorrow.' },
      { cn: '借问酒家何处有，', en: 'May I ask where a wine tavern can be found?' },
      { cn: '牧童遥指杏花村。', en: 'The shepherd boy points afar to Apricot Blossom Village.' },
    ],
    fullText: '清明时节雨纷纷，路上行人欲断魂。借问酒家何处有，牧童遥指杏花村。',
    note: 'Features 清, 明, 雨, 路, 问, 花, 村 — essential everyday vocabulary woven into classic narrative verse.',
  },
  {
    id: 'shan-xing',
    titleCn: '山行',
    titleEn: 'Mountain Journey',
    poet: 'Du Mu',
    poetCn: '杜牧',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '远上寒山石径斜，', en: 'Far up the cold mountain winds a slanting stone path,' },
      { cn: '白云生处有人家。', en: 'Where white clouds rise, a few households dwell.' },
      { cn: '停车坐爱枫林晚，', en: 'I halt my carriage to admire the maple woods at dusk,' },
      { cn: '霜叶红于二月花。', en: 'Frost-touched leaves redder than February blossoms.' },
    ],
    fullText: '远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。',
    note: 'Autumn classic highlighting 远, 山, 石, 云, 车, 爱, 林, 红, 花.',
  },
  {
    id: 'xiang-si',
    titleCn: '相思',
    titleEn: 'Longing (Red Beans)',
    poet: 'Wang Wei',
    poetCn: '王维',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '红豆生南国，', en: 'Red beans grow in the southern land,' },
      { cn: '春来发几枝。', en: 'In spring, how many branches sprout?' },
      { cn: '愿君多采撷，', en: 'Gather them generously, my friend,' },
      { cn: '此物最相思。', en: 'For nothing speaks so deeply of longing.' },
    ],
    fullText: '红豆生南国，春来发几枝。愿君多采撷，此物最相思。',
    note: 'Wang Wei’s gentle meditation on friendship and memory, rich in heart (心) and wood (木) radicals.',
  },
  {
    id: 'zao-fa-bai-di-cheng',
    titleCn: '早发白帝城',
    titleEn: 'Departing Baidi City at Dawn',
    poet: 'Li Bai',
    poetCn: '李白',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '朝辞白帝彩云间，', en: 'At dawn I leave White Emperor City amid bright clouds,' },
      { cn: '千里江陵一日还。', en: 'A thousand miles to Jiangling returned in a single day.' },
      { cn: '两岸猿声啼不住，', en: 'Gibbons cry ceaselessly along both steep banks,' },
      { cn: '轻舟已过万重山。', en: 'My light skiff has already passed ten thousand ranges.' },
    ],
    fullText: '朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。',
    note: 'Celebrated for its swift kinetic rhythm — ideal for practicing compound stroke momentum.',
  },
  {
    id: 'jue-ju',
    titleCn: '绝句',
    titleEn: 'Quatrain (Two Golden Orioles)',
    poet: 'Du Fu',
    poetCn: '杜甫',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '两个黄鹂鸣翠柳，', en: 'Two golden orioles sing in the emerald willows,' },
      { cn: '一行白鹭上青天。', en: 'A line of white egrets ascends into the blue sky.' },
      { cn: '窗含西岭千秋雪，', en: 'My window frames the western peak’s millennial snow,' },
      { cn: '门泊东吴万里船。', en: 'My gate moors boats from Eastern Wu ten thousand miles away.' },
    ],
    fullText: '两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。',
    note: 'Du Fu’s jewel-like landscape symmetry: compass directions (东, 西), numbers (两, 一, 千, 万), and colors (黄, 翠, 白, 青).',
  },
  {
    id: 'lu-zhai',
    titleCn: '鹿柴',
    titleEn: 'Deer Enclosure',
    poet: 'Wang Wei',
    poetCn: '王维',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '空山不见人，', en: 'On the empty mountain no one is seen,' },
      { cn: '但闻人语响。', en: 'Yet echoes of human voices are heard.' },
      { cn: '返景入深林，', en: 'Returning sunlight enters the deep woods,' },
      { cn: '复照青苔上。', en: 'And shines once more upon the green moss.' },
    ],
    fullText: '空山不见人，但闻人语响。返景入深林，复照青苔上。',
    note: 'Quiet Zen stillness rendered in crisp, high-frequency characters (空, 山, 见, 人, 语, 入, 深, 林).',
  },
  {
    id: 'you-zi-yin',
    titleCn: '游子吟',
    titleEn: 'Song of the Wandering Son',
    poet: 'Meng Jiao',
    poetCn: '孟郊',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Yuefu',
    lines: [
      { cn: '慈母手中线，', en: 'Thread in the hands of a loving mother,' },
      { cn: '游子身上衣。', en: 'Clothes upon the body of a departing son.' },
      { cn: '临行密密缝，', en: 'Before he leaves, she stitches stitch upon stitch,' },
      { cn: '意恐迟迟归。', en: 'Fearing he may be long delayed returning.' },
      { cn: '谁言寸草心，', en: 'Who could say a tiny blade of grass’s heart,' },
      { cn: '报得三春晖。', en: 'Could ever repay the warmth of three spring months?' },
    ],
    fullText: '慈母手中线，游子身上衣。临行密密缝，意恐迟迟归。谁言寸草心，报得三春晖。',
    note: 'Classic tribute to maternal love featuring silk (纟), cloth (衣), and heart (心) radicals.',
  },
  {
    id: 'liang-zhou-ci',
    titleCn: '凉州词',
    titleEn: 'Song of Liangzhou',
    poet: 'Wang Han',
    poetCn: '王翰',
    dynasty: 'Tang Dynasty',
    form: 'Seven-character Quatrain',
    lines: [
      { cn: '葡萄美酒夜光杯，', en: 'Fine grape wine glows in luminous jade cups,' },
      { cn: '欲饮琵琶马上催。', en: 'About to drink, the pipa urges us from horseback.' },
      { cn: '醉卧沙场君莫笑，', en: 'Do not laugh if we lie drunken on the sandy field,' },
      { cn: '古来征战几人回。', en: 'From ancient wars, how many ever returned?' },
    ],
    fullText: '葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回。',
    note: 'Iconic frontier poem celebrating Silk Road imagery and bold calligraphy forms.',
  },
  {
    id: 'xun-yin-zhe-bu-yu',
    titleCn: '寻隐者不遇',
    titleEn: 'Seeking the Hermit in Vain',
    poet: 'Jia Dao',
    poetCn: '贾岛',
    dynasty: 'Tang Dynasty',
    form: 'Five-character Quatrain',
    lines: [
      { cn: '松下问童子，', en: 'Beneath the pine I ask the young attendant,' },
      { cn: '言师采药去。', en: 'He says his master went to gather herbs.' },
      { cn: '只在此山中，', en: '“He is right here somewhere on this mountain,' },
      { cn: '云深不知处。', en: 'The clouds are deep; I know not where.”' },
    ],
    fullText: '松下问童子，言师采药去。只在此山中，云深不知处。',
    note: 'A concise dialogue poem ideal for practicing conversational structures (问, 言, 只, 在, 此, 不, 知).',
  },
];

// ============================================================
// THEMED READY-MADE WORKSHEET PACKS (matches hanzistroke.com/worksheets)
// ============================================================
export interface WorksheetPack {
  id: string;
  label: string;
  description: string;
  chars: string;
}

export const WORKSHEET_PACKS: WorksheetPack[] = [
  {
    id: 'first-20',
    label: 'First 20 Easy Characters',
    description: 'Clean 1–5 stroke foundational forms for absolute beginners.',
    chars: '一二三十人大口日月山水火木土中小上下左右',
  },
  {
    id: 'numbers',
    label: 'Chinese Numbers',
    description: 'Essential digits, zero, hundred, thousand, ten thousand.',
    chars: '零一二三四五六七八九十百千万两',
  },
  {
    id: 'family',
    label: 'Family Members',
    description: 'Immediate & extended family characters.',
    chars: '家爸妈父母哥哥弟弟姐姐妹妹儿女子男爷奶',
  },
  {
    id: 'greetings',
    label: 'Everyday Greetings',
    description: 'Polite phrases for introductions and daily conversation.',
    chars: '你好请谢谢不客气对不起没关系再见早晚安',
  },
  {
    id: 'days-dates',
    label: 'Days, Months & Time',
    description: 'Calendar, seasons, and time expressions.',
    chars: '年月日星期天今明昨早午晚春夏秋冬时分点',
  },
  {
    id: 'top-100',
    label: 'Top 100 Essential Hanzi',
    description: 'The 100 highest-frequency characters in modern Mandarin.',
    chars:
      '的一是不了人我在有他这为之大来以个中上们到说国和地也子时道出而要于就下得可你年生自会那后能对着事其里所去行过家十用发天如然作方成者多日都三小军二无同么经法当起与好看学进种将还分此心前面又定见只主没公从',
  },
];

// ============================================================
// FULL MANDARIN PINYIN CHART (21 Initials + Zero Initial x 35 Finals)
// ============================================================
export const PINYIN_INITIALS = [
  '',
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'zh',
  'ch',
  'sh',
  'r',
  'z',
  'c',
  's',
] as const;

export const PINYIN_FINALS = [
  'a',
  'o',
  'e',
  'i',
  'u',
  'ü',
  'ai',
  'ei',
  'ao',
  'ou',
  'an',
  'en',
  'ang',
  'eng',
  'ong',
  'ia',
  'ie',
  'iao',
  'iu',
  'ian',
  'in',
  'iang',
  'ing',
  'iong',
  'ua',
  'uo',
  'uai',
  'ui',
  'uan',
  'un',
  'uang',
  'üe',
  'üan',
  'ün',
  'er',
] as const;

/**
 * Complete table of standard Mandarin Putonghua syllables mapped by `${initial}|${final}` -> written syllable.
 * Covers all ~405 valid syllables in standard Modern Mandarin phonology.
 */
export const VALID_PINYIN_CELLS: Record<string, string> = {
  // Zero initial
  '|a': 'a', '|o': 'o', '|e': 'e', '|i': 'yi', '|u': 'wu', '|ü': 'yu',
  '|ai': 'ai', '|ei': 'ei', '|ao': 'ao', '|ou': 'ou', '|an': 'an', '|en': 'en', '|ang': 'ang', '|eng': 'eng',
  '|ia': 'ya', '|ie': 'ye', '|iao': 'yao', '|iu': 'you', '|ian': 'yan', '|in': 'yin', '|iang': 'yang', '|ing': 'ying', '|iong': 'yong',
  '|ua': 'wa', '|uo': 'wo', '|uai': 'wai', '|ui': 'wei', '|uan': 'wan', '|un': 'wen', '|uang': 'wang',
  '|üe': 'yue', '|üan': 'yuan', '|ün': 'yun', '|er': 'er',
  // b
  'b|a': 'ba', 'b|o': 'bo', 'b|i': 'bi', 'b|u': 'bu', 'b|ai': 'bai', 'b|ei': 'bei', 'b|ao': 'bao', 'b|an': 'ban', 'b|en': 'ben', 'b|ang': 'bang', 'b|eng': 'beng', 'b|ie': 'bie', 'b|iao': 'biao', 'b|ian': 'bian', 'b|in': 'bin', 'b|ing': 'bing',
  // p
  'p|a': 'pa', 'p|o': 'po', 'p|i': 'pi', 'p|u': 'pu', 'p|ai': 'pai', 'p|ei': 'pei', 'p|ao': 'pao', 'p|ou': 'pou', 'p|an': 'pan', 'p|en': 'pen', 'p|ang': 'pang', 'p|eng': 'peng', 'p|ie': 'pie', 'p|iao': 'piao', 'p|ian': 'pian', 'p|in': 'pin', 'p|ing': 'ping',
  // m
  'm|a': 'ma', 'm|o': 'mo', 'm|e': 'me', 'm|i': 'mi', 'm|u': 'mu', 'm|ai': 'mai', 'm|ei': 'mei', 'm|ao': 'mao', 'm|ou': 'mou', 'm|an': 'man', 'm|en': 'men', 'm|ang': 'mang', 'm|eng': 'meng', 'm|ie': 'mie', 'm|iao': 'miao', 'm|iu': 'miu', 'm|ian': 'mian', 'm|in': 'min', 'm|ing': 'ming',
  // f
  'f|a': 'fa', 'f|o': 'fo', 'f|u': 'fu', 'f|ei': 'fei', 'f|ou': 'fou', 'f|an': 'fan', 'f|en': 'fen', 'f|ang': 'fang', 'f|eng': 'feng',
  // d
  'd|a': 'da', 'd|e': 'de', 'd|i': 'di', 'd|u': 'du', 'd|ai': 'dai', 'd|ei': 'dei', 'd|ao': 'dao', 'd|ou': 'dou', 'd|an': 'dan', 'd|en': 'den', 'd|ang': 'dang', 'd|eng': 'deng', 'd|ong': 'dong', 'd|ie': 'die', 'd|iao': 'diao', 'd|iu': 'diu', 'd|ian': 'dian', 'd|ing': 'ding', 'd|uo': 'duo', 'd|ui': 'dui', 'd|uan': 'duan', 'd|un': 'dun',
  // t
  't|a': 'ta', 't|e': 'te', 't|i': 'ti', 't|u': 'tu', 't|ai': 'tai', 't|ao': 'tao', 't|ou': 'tou', 't|an': 'tan', 't|ang': 'tang', 't|eng': 'teng', 't|ong': 'tong', 't|ie': 'tie', 't|iao': 'tiao', 't|ian': 'tian', 't|ing': 'ting', 't|uo': 'tuo', 't|ui': 'tui', 't|uan': 'tuan', 't|un': 'tun',
  // n
  'n|a': 'na', 'n|e': 'ne', 'n|i': 'ni', 'n|u': 'nu', 'n|ü': 'nü', 'n|ai': 'nai', 'n|ei': 'nei', 'n|ao': 'nao', 'n|ou': 'nou', 'n|an': 'nan', 'n|en': 'nen', 'n|ang': 'nang', 'n|eng': 'neng', 'n|ong': 'nong', 'n|ie': 'nie', 'n|iao': 'niao', 'n|iu': 'niu', 'n|ian': 'nian', 'n|in': 'nin', 'n|iang': 'niang', 'n|ing': 'ning', 'n|uo': 'nuo', 'n|uan': 'nuan', 'n|üe': 'nüe',
  // l
  'l|a': 'la', 'l|o': 'lo', 'l|e': 'le', 'l|i': 'li', 'l|u': 'lu', 'l|ü': 'lü', 'l|ai': 'lai', 'l|ei': 'lei', 'l|ao': 'lao', 'l|ou': 'lou', 'l|an': 'lan', 'l|ang': 'lang', 'l|eng': 'leng', 'l|ong': 'long', 'l|ia': 'lia', 'l|ie': 'lie', 'l|iao': 'liao', 'l|iu': 'liu', 'l|ian': 'lian', 'l|in': 'lin', 'l|iang': 'liang', 'l|ing': 'ling', 'l|uo': 'luo', 'l|uan': 'luan', 'l|un': 'lun', 'l|üe': 'lüe',
  // g
  'g|a': 'ga', 'g|e': 'ge', 'g|u': 'gu', 'g|ai': 'gai', 'g|ei': 'gei', 'g|ao': 'gao', 'g|ou': 'gou', 'g|an': 'gan', 'g|en': 'gen', 'g|ang': 'gang', 'g|eng': 'geng', 'g|ong': 'gong', 'g|ua': 'gua', 'g|uo': 'guo', 'g|uai': 'guai', 'g|ui': 'gui', 'g|uan': 'guan', 'g|un': 'gun', 'g|uang': 'guang',
  // k
  'k|a': 'ka', 'k|e': 'ke', 'k|u': 'ku', 'k|ai': 'kai', 'k|ei': 'kei', 'k|ao': 'kao', 'k|ou': 'kou', 'k|an': 'kan', 'k|en': 'ken', 'k|ang': 'kang', 'k|eng': 'keng', 'k|ong': 'kong', 'k|ua': 'kua', 'k|uo': 'kuo', 'k|uai': 'kuai', 'k|ui': 'kui', 'k|uan': 'kuan', 'k|un': 'kun', 'k|uang': 'kuang',
  // h
  'h|a': 'ha', 'h|e': 'he', 'h|u': 'hu', 'h|ai': 'hai', 'h|ei': 'hei', 'h|ao': 'hao', 'h|ou': 'hou', 'h|an': 'han', 'h|en': 'hen', 'h|ang': 'hang', 'h|eng': 'heng', 'h|ong': 'hong', 'h|ua': 'hua', 'h|uo': 'huo', 'h|uai': 'huai', 'h|ui': 'hui', 'h|uan': 'huan', 'h|un': 'hun', 'h|uang': 'huang',
  // j
  'j|i': 'ji', 'j|ü': 'ju', 'j|ia': 'jia', 'j|ie': 'jie', 'j|iao': 'jiao', 'j|iu': 'jiu', 'j|ian': 'jian', 'j|in': 'jin', 'j|iang': 'jiang', 'j|ing': 'jing', 'j|iong': 'jiong', 'j|üe': 'jue', 'j|üan': 'juan', 'j|ün': 'jun',
  // q
  'q|i': 'qi', 'q|ü': 'qu', 'q|ia': 'qia', 'q|ie': 'qie', 'q|iao': 'qiao', 'q|iu': 'qiu', 'q|ian': 'qian', 'q|in': 'qin', 'q|iang': 'qiang', 'q|ing': 'qing', 'q|iong': 'qiong', 'q|üe': 'que', 'q|üan': 'quan', 'q|ün': 'qun',
  // x
  'x|i': 'xi', 'x|ü': 'xu', 'x|ia': 'xia', 'x|ie': 'xie', 'x|iao': 'xiao', 'x|iu': 'xiu', 'x|ian': 'xian', 'x|in': 'xin', 'x|iang': 'xiang', 'x|ing': 'xing', 'x|iong': 'xiong', 'x|üe': 'xue', 'x|üan': 'xuan', 'x|ün': 'xun',
  // zh
  'zh|a': 'zha', 'zh|e': 'zhe', 'zh|i': 'zhi', 'zh|u': 'zhu', 'zh|ai': 'zhai', 'zh|ei': 'zhei', 'zh|ao': 'zhao', 'zh|ou': 'zhou', 'zh|an': 'zhan', 'zh|en': 'zhen', 'zh|ang': 'zhang', 'zh|eng': 'zheng', 'zh|ong': 'zhong', 'zh|ua': 'zhua', 'zh|uo': 'zhuo', 'zh|uai': 'zhuai', 'zh|ui': 'zhui', 'zh|uan': 'zhuan', 'zh|un': 'zhun', 'zh|uang': 'zhuang',
  // ch
  'ch|a': 'cha', 'ch|e': 'che', 'ch|i': 'chi', 'ch|u': 'chu', 'ch|ai': 'chai', 'ch|ao': 'chao', 'ch|ou': 'chou', 'ch|an': 'chan', 'ch|en': 'chen', 'ch|ang': 'chang', 'ch|eng': 'cheng', 'ch|ong': 'chong', 'ch|ua': 'chua', 'ch|uo': 'chuo', 'ch|uai': 'chuai', 'ch|ui': 'chui', 'ch|uan': 'chuan', 'ch|un': 'chun', 'ch|uang': 'chuang',
  // sh
  'sh|a': 'sha', 'sh|e': 'she', 'sh|i': 'shi', 'sh|u': 'shu', 'sh|ai': 'shai', 'sh|ei': 'shei', 'sh|ao': 'shao', 'sh|ou': 'shou', 'sh|an': 'shan', 'sh|en': 'shen', 'sh|ang': 'shang', 'sh|eng': 'sheng', 'sh|ua': 'shua', 'sh|uo': 'shuo', 'sh|uai': 'shuai', 'sh|ui': 'shui', 'sh|uan': 'shuan', 'sh|un': 'shun', 'sh|uang': 'shuang',
  // r
  'r|e': 're', 'r|i': 'ri', 'r|u': 'ru', 'r|ao': 'rao', 'r|ou': 'rou', 'r|an': 'ran', 'r|en': 'ren', 'r|ang': 'rang', 'r|eng': 'reng', 'r|ong': 'rong', 'r|ua': 'rua', 'r|uo': 'ruo', 'r|ui': 'rui', 'r|uan': 'ruan', 'r|un': 'run',
  // z
  'z|a': 'za', 'z|e': 'ze', 'z|i': 'zi', 'z|u': 'zu', 'z|ai': 'zai', 'z|ei': 'zei', 'z|ao': 'zao', 'z|ou': 'zou', 'z|an': 'zan', 'z|en': 'zen', 'z|ang': 'zang', 'z|eng': 'zeng', 'z|ong': 'zong', 'z|uo': 'zuo', 'z|ui': 'zui', 'z|uan': 'zuan', 'z|un': 'zun',
  // c
  'c|a': 'ca', 'c|e': 'ce', 'c|i': 'ci', 'c|u': 'cu', 'c|ai': 'cai', 'c|ao': 'cao', 'c|ou': 'cou', 'c|an': 'can', 'c|en': 'cen', 'c|ang': 'cang', 'c|eng': 'ceng', 'c|ong': 'cong', 'c|uo': 'cuo', 'c|ui': 'cui', 'c|uan': 'cuan', 'c|un': 'cun',
  // s
  's|a': 'sa', 's|e': 'se', 's|i': 'si', 's|u': 'su', 's|ai': 'sai', 's|ao': 'sao', 's|ou': 'sou', 's|an': 'san', 's|en': 'sen', 's|ang': 'sang', 's|eng': 'seng', 's|ong': 'song', 's|uo': 'suo', 's|ui': 'sui', 's|uan': 'suan', 's|un': 'sun',
};
