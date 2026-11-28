export interface ClassicalParticle {
  char: string;
  pinyin: string;
  modernEquivalent: string;
  coreRole: string;
  classicalExample: string;
  modernTranslation: string;
  english: string;
}

export interface ClassicalLine {
  classical: string;
  pinyin: string;
  modern: string;
  english: string;
}

export interface ClassicalText {
  id: string;
  title: string;
  source: string;
  era: string;
  difficulty: 'Introductory' | 'Intermediate' | 'Advanced';
  theme: string;
  background: string;
  lines: ClassicalLine[];
  keyGlosses: { word: string; pinyin: string; modernMeaning: string }[];
}

export interface AcademicTerm {
  term: string;
  pinyin: string;
  english: string;
  hskBand: string;
  collocations: string[];
  example: string;
  examplePinyin: string;
  exampleEnglish: string;
}

export interface AcademicSentenceFrame {
  frame: string;
  pinyin: string;
  functionLabel: string;
  example: string;
  english: string;
}

export interface AcademicDomainTrack {
  id: 'politics' | 'economics' | 'ir' | 'research';
  label: string;
  chineseLabel: string;
  summary: string;
  terms: AcademicTerm[];
  frames: AcademicSentenceFrame[];
}

export interface RegisterPair {
  id: string;
  category: 'Conjunctions' | 'Verbs & Actions' | 'Quantifiers & Degree' | 'Addressing & Pronouns' | 'Time & Modality';
  informal: string;
  informalPinyin: string;
  neutral: string;
  formal: string;
  formalPinyin: string;
  meaning: string;
  contextNote: string;
}

export interface RegisterSentenceTransform {
  id: string;
  scenario: string;
  english: string;
  casual: string;
  casualPinyin: string;
  polite: string;
  politePinyin: string;
  formal: string;
  formalPinyin: string;
  keyShifts: string[];
}

export const CLASSICAL_PARTICLES: ClassicalParticle[] = [
  {
    char: '之',
    pinyin: 'zhī',
    modernEquivalent: '的 / 它 / 去',
    coreRole: 'Possessive/attributive linker (like 的), third-person object pronoun ("it/him"), or verb ("to go to").',
    classicalExample: '千里之行，始于足下。',
    modernTranslation: '千里的远行，是从脚下第一步开始的。',
    english: 'A journey of a thousand miles begins beneath one’s feet.',
  },
  {
    char: '乎',
    pinyin: 'hū',
    modernEquivalent: '吗 / 呢 / 于',
    coreRole: 'Sentence-final question or rhetorical exclamation particle (like 吗/吧); also acts as a preposition meaning "in/at/than."',
    classicalExample: '有朋自远方来，不亦乐乎？',
    modernTranslation: '有朋友从远方来，难道不是很愉快吗？',
    english: 'Is it not a joy when friends arrive from afar?',
  },
  {
    char: '者',
    pinyin: 'zhě',
    modernEquivalent: '……的人 / ……的事物',
    coreRole: 'Nominalizer attached after a verb or adjective to mean "the one who..." or "that which..." (still alive in 学者, 读者).',
    classicalExample: '知之者不如好之者。',
    modernTranslation: '懂得它的人比不上热爱它的人。',
    english: 'Those who merely know it are no match for those who love it.',
  },
  {
    char: '也',
    pinyin: 'yě',
    modernEquivalent: '（判断句尾：是……）',
    coreRole: 'Sentence-final assertive particle marking a definition, judgment, or firm statement (often paired with 者: A者，B也).',
    classicalExample: '山不在高，有仙则名；水不在深，有龙则灵。斯是陋室，惟吾德馨也。',
    modernTranslation: '山不在于高，有仙人就出名……这是简陋的屋子，只因我的品德而芳馨。',
    english: 'Marks calm, authoritative affirmation at the end of classical statements.',
  },
  {
    char: '以',
    pinyin: 'yǐ',
    modernEquivalent: '用 / 凭借 / 因为 / 为了',
    coreRole: 'Versatile instrumental/purpose preposition: "using / by means of" (以德服人), "in order to," or "because of."',
    classicalExample: '不以物喜，不以己悲。',
    modernTranslation: '不因为外物顺逆而狂喜，不因为个人得失而悲伤。',
    english: 'Neither elated by external gains nor saddened by personal loss.',
  },
  {
    char: '而',
    pinyin: 'ér',
    modernEquivalent: '而且 / 但是 / 并且',
    coreRole: 'Multi-purpose clause connector: either additive ("and / then") or contrastive ("yet / but"), determined by context.',
    classicalExample: '学而不思则罔，思而不学则殆。',
    modernTranslation: '只学习却不思考就会迷茫，只空想却不学习就会陷入困境。',
    english: 'Learning without thinking leads to confusion; thinking without learning is perilous.',
  },
  {
    char: '于',
    pinyin: 'yú',
    modernEquivalent: '在 / 从 / 向 / 比',
    coreRole: 'Preposition introducing location ("in/at"), origin ("from"), direction ("to"), or comparison ("more than": 青出于蓝而胜于蓝).',
    classicalExample: '青，取之于蓝，而青于蓝。',
    modernTranslation: '靛青是从蓝草中提取的，却比蓝草颜色更深。',
    english: 'Indigo is extracted from the indigo plant, yet is bluer than the plant itself.',
  },
  {
    char: '其',
    pinyin: 'qí',
    modernEquivalent: '他/它的 / 那 / 难道',
    coreRole: 'Possessive pronoun ("his / its / their") or demonstrative ("that"); also softens commands or rhetorical questions.',
    classicalExample: '工欲善其事，必先利其器。',
    modernTranslation: '工匠想要做好他的工作，必须先磨锋利他的工具。',
    english: 'A craftsperson wishing to do good work must first sharpen their tools.',
  },
];

export const CLASSICAL_TEXTS: ClassicalText[] = [
  {
    id: 'lunyu-xueer',
    title: '《论语·学而》选段',
    source: 'The Analects of Confucius',
    era: 'Spring & Autumn (c. 5th c. BCE)',
    difficulty: 'Introductory',
    theme: 'Joy of Learning & Friendship',
    background:
      'The famous opening chapter of the Analects models concise classical parallelism and introduces core particles 而, 乎, 之, and 亦.',
    lines: [
      {
        classical: '子曰：“学而时习之，不亦说乎？',
        pinyin: 'Zǐ yuē: "Xué ér shí xí zhī, bú yì yuè hū?',
        modern: '孔子说：“学习知识并且按时温习实践，难道不是很愉快吗？',
        english: 'The Master said: "To learn and in due season put it into practice—is that not a joy?',
      },
      {
        classical: '有朋自远方来，不亦乐乎？',
        pinyin: 'Yǒu péng zì yuǎnfāng lái, bú yì lè hū?',
        modern: '有志同道合的朋友从远方来相聚，难道不令人欣喜吗？',
        english: 'To have like-minded friends come from afar—is that not a delight?',
      },
      {
        classical: '人不知而不愠，不亦君子乎？”',
        pinyin: 'Rén bù zhī ér bú yùn, bú yì jūnzǐ hū?"',
        modern: '别人不了解自己却不恼怒，不正是君子的风度吗？”',
        english: 'Not to resent it when others fail to recognize you—is that not the mark of a noble person?"',
      },
    ],
    keyGlosses: [
      { word: '曰', pinyin: 'yuē', modernMeaning: '说 (to say)' },
      { word: '时', pinyin: 'shí', modernMeaning: '按时 (regularly / in due time)' },
      { word: '说', pinyin: 'yuè', modernMeaning: '通“悦”，愉快 (delighted — archaic loan reading)' },
      { word: '愠', pinyin: 'yùn', modernMeaning: '生气、恼怒 (resentful / annoyed)' },
    ],
  },
  {
    id: 'daodejing-64',
    title: '《道德经》第六十四章选段',
    source: 'Laozi · Dao De Jing',
    era: 'Spring & Autumn (c. 6th c. BCE)',
    difficulty: 'Introductory',
    theme: 'Gradual Accumulation',
    background:
      'Laozi uses three vivid physical metaphors to show how monumental achievements grow from tiny beginnings, demonstrating the particles 之 and 于.',
    lines: [
      {
        classical: '合抱之木，生于毫末；',
        pinyin: 'Hébào zhī mù, shēng yú háomò;',
        modern: '粗大到需要两人合抱的大树，是从细小的嫩芽长成的；',
        english: 'A tree trunk an armspan wide grows from a hair-thin sprout;',
      },
      {
        classical: '九层之台，起于累土；',
        pinyin: 'Jiǔcéng zhī tái, qǐ yú lěitǔ;',
        modern: '九层高的楼台，是从一筐筐泥土筑起的；',
        english: 'A nine-story terrace rises from a single basket of earth;',
      },
      {
        classical: '千里之行，始于足下。',
        pinyin: 'Qiānlǐ zhī xíng, shǐ yú zúxià.',
        modern: '千里的远大行程，是从脚下第一步开始的。',
        english: 'A journey of a thousand miles begins beneath one’s feet.',
      },
    ],
    keyGlosses: [
      { word: '合抱', pinyin: 'hébào', modernMeaning: '双臂合围 (requiring both arms to embrace)' },
      { word: '毫末', pinyin: 'háomò', modernMeaning: '极细微的嫩芽 (a tiny tip / sprout)' },
      { word: '累土', pinyin: 'lěitǔ', modernMeaning: '堆积泥土 (piled-up earth)' },
      { word: '足下', pinyin: 'zúxià', modernMeaning: '脚下 (beneath one’s feet)' },
    ],
  },
  {
    id: 'hanfeizi-shouzhu',
    title: '《韩非子·守株待兔》',
    source: 'Han Feizi · Five Vermin',
    era: 'Warring States (3rd c. BCE)',
    difficulty: 'Intermediate',
    theme: 'Adapting to Changing Times',
    background:
      'One of the shortest complete fables in Classical Chinese—just 39 characters long—showing how classical verbs drop pronouns and compress full narratives.',
    lines: [
      {
        classical: '宋人有耕者，田中有株。',
        pinyin: 'Sòng rén yǒu gēng zhě, tián zhōng yǒu zhū.',
        modern: '宋国有个农夫，他的田地中间有一截树桩。',
        english: 'In the State of Song there was a farmer whose field held a tree stump.',
      },
      {
        classical: '兔走触株，折颈而死。',
        pinyin: 'Tù zǒu chù zhū, zhé jǐng ér sǐ.',
        modern: '一只野兔奔跑时撞在树桩上，折断脖子死了。',
        english: 'A hare ran into the stump, broke its neck, and died.',
      },
      {
        classical: '因释其耒而守株，冀复得兔。',
        pinyin: 'Yīn shì qí lěi ér shǒu zhū, jì fù dé tù.',
        modern: '于是他放下农具守在树桩旁，希望能再捡到兔子。',
        english: 'So he set down his plow to guard the stump, hoping to catch another hare.',
      },
      {
        classical: '兔不可复得，而身为宋国笑。',
        pinyin: 'Tù bù kě fù dé, ér shēn wéi Sòng guó xiào.',
        modern: '兔子没能再得到，他自己反倒成了宋国人的笑柄。',
        english: 'No second hare ever came, and he became the laughingstock of all Song.',
      },
    ],
    keyGlosses: [
      { word: '走', pinyin: 'zǒu', modernMeaning: '奔跑 (to run — note: in classical Chinese 走 means run, not walk!)' },
      { word: '释', pinyin: 'shì', modernMeaning: '放下 (put down / release)' },
      { word: '冀', pinyin: 'jì', modernMeaning: '希望 (hope for)' },
      { word: '为……笑', pinyin: 'wéi ... xiào', modernMeaning: '被……嘲笑 (passive voice: laughed at by)' },
    ],
  },
  {
    id: 'loushiming',
    title: '《陋室铭》选段',
    source: 'Liu Yuxi · Inscription on a Humble Room',
    era: 'Tang Dynasty (9th c. CE)',
    difficulty: 'Advanced',
    theme: 'Inner Virtue Over Material Luxury',
    background:
      'Written after Tang poet Liu Yuxi was demoted to a tiny rustic room, this rhythmic parallel prose celebrates scholarly serenity.',
    lines: [
      {
        classical: '山不在高，有仙则名；水不在深，有龙则灵。',
        pinyin: 'Shān bú zài gāo, yǒu xiān zé míng; shuǐ bú zài shēn, yǒu lóng zé líng.',
        modern: '山不在于高大，有仙人居住就闻名；水不在于深广，有蛟龙栖息就灵验。',
        english: 'A mountain need not be tall—if a sage dwells there, it is famed; water need not be deep—if a dragon resides there, it is sacred.',
      },
      {
        classical: '斯是陋室，惟吾德馨。',
        pinyin: 'Sī shì lòushì, wéi wú dé xīn.',
        modern: '这虽是一间简陋的屋子，但因为我的品德高尚而显得芳馨。',
        english: 'This is a humble dwelling, yet my virtue makes it fragrant.',
      },
      {
        classical: '苔痕上阶绿，草色入帘青。',
        pinyin: 'Táihén shàng jiē lǜ, cǎosè rù lián qīng.',
        modern: '青苔的痕迹蔓延上台阶一片翠绿，窗外草色映入竹帘青葱宜人。',
        english: 'Moss creeps green up the stone steps; grass casts emerald hues through the bamboo curtain.',
      },
      {
        classical: '谈笑有鸿儒，往来无白丁。',
        pinyin: 'Tánxiào yǒu hóngrú, wǎnglái wú báidīng.',
        modern: '在这里谈笑风生的都是博学之士，来往交游的没有粗俗浅薄之人。',
        english: 'Those who converse and laugh here are learned scholars; no unlettered gossips come and go.',
      },
    ],
    keyGlosses: [
      { word: '则', pinyin: 'zé', modernMeaning: '就 (then / thereupon)' },
      { word: '斯', pinyin: 'sī', modernMeaning: '这 (this)' },
      { word: '馨', pinyin: 'xīn', modernMeaning: '散播很远的香气，喻品德高尚 (far-reaching fragrance / noble virtue)' },
      { word: '鸿儒', pinyin: 'hóngrú', modernMeaning: '博学的大儒 (erudite scholars)' },
    ],
  },
];

export const ACADEMIC_DOMAINS: AcademicDomainTrack[] = [
  {
    id: 'politics',
    label: 'Politics & Governance',
    chineseLabel: '政治与治理',
    summary: 'Core HSK 6–9 vocabulary for public policy, institutional governance, legislation, and civic discourse.',
    terms: [
      {
        term: '治理体系',
        pinyin: 'zhìlǐ tǐxì',
        english: 'governance system / institutional framework',
        hskBand: 'HSK 7–9',
        collocations: ['完善治理体系', '现代治理体系'],
        example: '推进数字政务有助于不断完善城市现代治理体系。',
        examplePinyin: 'Tuījìn shùzì zhèngwù yǒuzhùyú búduàn wánshàn chéngshì xiàndài zhìlǐ tǐxì.',
        exampleEnglish: 'Advancing digital public services helps continuously refine modern urban governance systems.',
      },
      {
        term: '公共政策',
        pinyin: 'gōnggòng zhèngcè',
        english: 'public policy',
        hskBand: 'HSK 6',
        collocations: ['制定公共政策', '评估公共政策'],
        example: '制定公共政策时，必须充分听取基层居民与专家的反馈。',
        examplePinyin: 'Zhìdìng gōnggòng zhèngcè shí, bìxū chōngfèn tīngqǔ jīcéng jūmín yǔ zhuānjiā de fǎnkuì.',
        exampleEnglish: 'When formulating public policy, authorities must gather input from both residents and experts.',
      },
      {
        term: '制度保障',
        pinyin: 'zhìdù bǎozhàng',
        english: 'institutional safeguard / legal guarantee',
        hskBand: 'HSK 7–9',
        collocations: ['提供制度保障', '健全制度保障'],
        example: '透明的法规为公平竞争提供了坚实的制度保障。',
        examplePinyin: 'Tòumíng de fǎguī wèi gōngpíng jìngzhēng tígōng le jiānshí de zhìdù bǎozhàng.',
        exampleEnglish: 'Transparent regulations provide a solid institutional safeguard for fair competition.',
      },
      {
        term: '民生福祉',
        pinyin: 'mínshēng fúzhǐ',
        english: 'public livelihood & well-being',
        hskBand: 'HSK 7–9',
        collocations: ['增进民生福祉', '保障民生'],
        example: '医疗与教育资源的均衡分配直接关系到民生福祉。',
        examplePinyin: 'Yīliáo yǔ jiàoyù zīyuán de jūnhéng fēnpèi zhíjiē guānxì dào mínshēng fúzhǐ.',
        exampleEnglish: 'Balanced allocation of healthcare and education directly impacts public well-being.',
      },
      {
        term: '依法行政',
        pinyin: 'yīfǎ xíngzhèng',
        english: 'law-based administration',
        hskBand: 'HSK 7–9',
        collocations: ['坚持依法行政', '规范行政权力'],
        example: '坚持依法行政能够显著提升政府公信力。',
        examplePinyin: 'Jiānchí yīfǎ xíngzhèng nénggòu xiǎnzhù tíshēng zhèngfǔ gōngxìnlì.',
        exampleEnglish: 'Upholding law-based administration significantly strengthens public trust in government.',
      },
      {
        term: '社会共识',
        pinyin: 'shèhuì gòngshí',
        english: 'social consensus',
        hskBand: 'HSK 6',
        collocations: ['凝聚社会共识', '形成广泛共识'],
        example: '低碳出行已经逐渐凝聚为全社会的广泛共识。',
        examplePinyin: 'Dītàn chūxíng yǐjīng zhújiàn níngjù wéi quán shèhuì de guǎngfàn gòngshí.',
        exampleEnglish: 'Low-carbon commuting has gradually coalesced into a broad social consensus.',
      },
    ],
    frames: [
      {
        frame: '围绕……问题，相关部门出台了……',
        pinyin: 'Wéirào ... wèntí, xiāngguān bùmén chūtái le ...',
        functionLabel: 'Introducing policy action',
        example: '围绕城市养老问题，相关部门出台了多项社区扶持措施。',
        english: 'Addressing urban eldercare, relevant departments rolled out several community support measures.',
      },
      {
        frame: '在……与……之间寻求动态平衡',
        pinyin: 'Zài ... yǔ ... zhījiān xúnqiú dòngtài pínghéng',
        functionLabel: 'Balancing competing priorities',
        example: '监管机构需要在鼓励技术创新与防范隐私风险之间寻求动态平衡。',
        english: 'Regulators must seek a dynamic balance between encouraging innovation and curbing privacy risks.',
      },
    ],
  },
  {
    id: 'economics',
    label: 'Economics & Finance',
    chineseLabel: '经济与金融',
    summary: 'High-frequency analytical terminology for macroeconomics, markets, supply chains, and industrial policy.',
    terms: [
      {
        term: '宏观调控',
        pinyin: 'hóngguān tiáokòng',
        english: 'macroeconomic regulation / policy steering',
        hskBand: 'HSK 7–9',
        collocations: ['加强宏观调控', '宏观经济'],
        example: '央行通过灵活的宏观调控工具维持了物价总体稳定。',
        examplePinyin: 'Yāngháng tōngguò línghuó de hóngguān tiáokòng gōngjù wéichí le wùjià zǒngtǐ wěndìng.',
        exampleEnglish: 'The central bank maintained overall price stability via flexible macroeconomic tools.',
      },
      {
        term: '通货膨胀',
        pinyin: 'tōnghuò péngzhàng',
        english: 'inflation (abbrev. 通胀)',
        hskBand: 'HSK 6',
        collocations: ['抑制通货膨胀', '通胀压力'],
        example: '能源价格波动给部分发达经济体带来了持续的通货膨胀压力。',
        examplePinyin: 'Néngyuán jiàgé bōdòng gěi bùfen fādá jīngjìtǐ dàilái le chíxù de tōnghuò péngzhàng yālì.',
        exampleEnglish: 'Energy price swings brought sustained inflationary pressure to several advanced economies.',
      },
      {
        term: '产业链',
        pinyin: 'chǎnyèliàn',
        english: 'industrial chain / supply & value chain',
        hskBand: 'HSK 7–9',
        collocations: ['全球产业链', '产业链升级'],
        example: '新能源汽车的崛起带动了上下游整条产业链的协同升级。',
        examplePinyin: 'Xīn néngyuán qìchē de juéqǐ dàidòng le shàngxiàyóu zhěng tiáo chǎnyèliàn de xiétóng shēngjí.',
        exampleEnglish: 'The rise of electric vehicles drove coordinated upgrading across the entire industrial chain.',
      },
      {
        term: '可持续发展',
        pinyin: 'kěchíxù fāzhǎn',
        english: 'sustainable development',
        hskBand: 'HSK 6',
        collocations: ['推动可持续发展', '绿色可持续'],
        example: '越来越多跨国企业将可持续发展纳入长期财务考核指标。',
        examplePinyin: 'Yuèláiyuè duō kuàguó qǐyè jiāng kěchíxù fāzhǎn nàrù chángqī cáiwù kǎohé zhǐbiāo.',
        exampleEnglish: 'More multinationals are integrating sustainable development into long-term financial metrics.',
      },
      {
        term: '资源配置',
        pinyin: 'zīyuán pèizhì',
        english: 'resource allocation',
        hskBand: 'HSK 7–9',
        collocations: ['优化资源配置', '市场配置效率'],
        example: '公开透明的要素市场有助于优化全社会资源配置效率。',
        examplePinyin: 'Gōngkāi tòumíng de yàosù shìchǎng yǒuzhùyú yōuhuà quán shèhuì zīyuán pèizhì xiàolǜ.',
        exampleEnglish: 'Open, transparent factor markets help optimize resource allocation efficiency.',
      },
      {
        term: '消费升级',
        pinyin: 'xiāofèi shēngjí',
        english: 'consumption upgrading',
        hskBand: 'HSK 7–9',
        collocations: ['顺应消费升级', '服务型消费'],
        example: '居民收入增长推动消费升级，文旅与健康产业迎来新机遇。',
        examplePinyin: 'Jūmín shōurù zēngzhǎng tuīdòng xiāofèi shēngjí, wénlǚ yǔ jiànkāng chǎnyè yínglái xīn jīyù.',
        exampleEnglish: 'Rising household incomes drive consumption upgrading, opening opportunities in tourism and wellness.',
      },
    ],
    frames: [
      {
        frame: '数据显示，……呈稳步上升趋势',
        pinyin: 'Shùjù xiǎnshì, ... chéng wěnbù shàngshēng qūshì',
        functionLabel: 'Reporting quantitative trends',
        example: '最新季度数据显示，清洁能源出口额呈稳步上升趋势。',
        english: 'Latest quarterly data show that clean-energy exports follow a steady upward trend.',
      },
      {
        frame: '从长远来看，……对……具有显著拉动作用',
        pinyin: 'Cóng chángyuǎn lái kàn, ... duì ... jùyǒu xiǎnzhù lādòng zuòyòng',
        functionLabel: 'Evaluating long-term impact',
        example: '从长远来看，基础科研投入对高附加值产业具有显著拉动作用。',
        english: 'In the long run, basic R&D investment significantly propels high-value-added industries.',
      },
    ],
  },
  {
    id: 'ir',
    label: 'International Relations',
    chineseLabel: '国际关系',
    summary: 'Diplomatic, multilateral, and geopolitical vocabulary used in briefings, summits, and global affairs journals.',
    terms: [
      {
        term: '多边主义',
        pinyin: 'duōbiān zhǔyì',
        english: 'multilateralism',
        hskBand: 'HSK 7–9',
        collocations: ['坚持多边主义', '多边合作机制'],
        example: '应对气候变化与公共卫生危机离不开多边主义框架下的协作。',
        examplePinyin: 'Yìngduì qìhòu biànhuà yǔ gōnggòng wèishēng wēijī líbukāi duōbiān zhǔyì kuàngjià xià de xiézuò.',
        exampleEnglish: 'Tackling climate change and public-health crises depends on multilateral cooperation.',
      },
      {
        term: '战略伙伴',
        pinyin: 'zhànlüè huǒbàn',
        english: 'strategic partner / partnership',
        hskBand: 'HSK 6',
        collocations: ['全面战略伙伴关系', '互利共赢'],
        example: '两国在绿色基建和数字贸易领域建立了紧密的战略伙伴关系。',
        examplePinyin: 'Liǎng guó zài lǜsè jījiàn hé shùzì màoyì lǐngyù jiànlì le jǐnmì de zhànlüè huǒbàn guānxi.',
        exampleEnglish: 'The two nations built a close strategic partnership in green infrastructure and digital trade.',
      },
      {
        term: '地缘政治',
        pinyin: 'dìyuán zhèngzhì',
        english: 'geopolitics',
        hskBand: 'HSK 7–9',
        collocations: ['地缘政治格局', '地缘风险'],
        example: '地缘政治格局的变化深刻影响着全球航运路线与贸易成本。',
        examplePinyin: 'Dìyuán zhèngzhì géjú de biànhuà shēnkè yǐngxiǎng zhe quánqiú hángyùn lùxiàn yǔ màoyì chéngběn.',
        exampleEnglish: 'Shifts in the geopolitical landscape profoundly affect global shipping routes and trade costs.',
      },
      {
        term: '主权平等',
        pinyin: 'zhǔquán píngděng',
        english: 'sovereign equality',
        hskBand: 'HSK 7–9',
        collocations: ['尊重主权平等', '联合国宪章'],
        example: '主权平等与不干涉内政是国际法确立的基本准则。',
        examplePinyin: 'Zhǔquán píngděng yǔ bù gānshè nèizhèng shì guójìfǎ quèlì de jīběn zhǔnzé.',
        exampleEnglish: 'Sovereign equality and non-interference are foundational norms of international law.',
      },
      {
        term: '外交斡旋',
        pinyin: 'wàijiāo wòxuán',
        english: 'diplomatic mediation / good offices',
        hskBand: 'HSK 7–9',
        collocations: ['积极外交斡旋', '和平谈判'],
        example: '经过多方持续的外交斡旋，紧张局势终于出现缓和迹象。',
        examplePinyin: 'Jīngguò duōfāng chíxù de wàijiāo wòxuán, jǐnzhāng júshì zhōngyú chūxiàn huǎnhé jìxiàng.',
        exampleEnglish: 'Following sustained multilateral diplomatic mediation, tensions finally showed signs of easing.',
      },
      {
        term: '互利共赢',
        pinyin: 'hùlì gòngyíng',
        english: 'mutual benefit and win-win cooperation',
        hskBand: 'HSK 6',
        collocations: ['秉持互利共赢原则', '经贸合作'],
        example: '只有秉持互利共赢原则，跨境基础设施项目才能行稳致远。',
        examplePinyin: 'Zhǐyào bǐngchí hùlì gòngyíng yuánzé, kuàjìng jīchǔ shèshī xiàngmù cái néng xíngwěnzhìyuǎn.',
        exampleEnglish: 'Only by upholding mutual benefit can cross-border infrastructure projects endure steadily.',
      },
    ],
    frames: [
      {
        frame: '双方就……深入交换了意见，并达成广泛共识',
        pinyin: 'Shuāngfāng jiù ... shēnrù jiāohuàn le yìjiàn, bìng dáchéng guǎngfàn gòngshí',
        functionLabel: 'Summarizing diplomatic talks',
        example: '双方就区域气候治理深入交换了意见，并达成广泛共识。',
        english: 'Both sides had an in-depth exchange of views on regional climate governance and reached broad consensus.',
      },
      {
        frame: '鉴于当前国际形势的复杂性，各方应当……',
        pinyin: 'Jiànyú dāngqián guójì xíngshì de fùzáxìng, gèfāng yīngdāng ...',
        functionLabel: 'Framing policy recommendations',
        example: '鉴于当前国际形势的复杂性，各方应当加强沟通、增进战略互信。',
        english: 'Given the complexity of current global conditions, all parties should strengthen dialogue and build trust.',
      },
    ],
  },
  {
    id: 'research',
    label: 'Research & Methodology',
    chineseLabel: '学术研究',
    summary: 'Essential terminology for writing thesis abstracts, literature reviews, empirical analyses, and conference papers.',
    terms: [
      {
        term: '文献综述',
        pinyin: 'wénxiàn zōngshù',
        english: 'literature review',
        hskBand: 'HSK 7–9',
        collocations: ['系统梳理文献综述', '前人研究'],
        example: '本文首先通过文献综述梳理了近十年二语习得领域的核心成果。',
        examplePinyin: 'Běnwén shǒuxiān tōngguò wénxiàn zōngshù shūlǐ le jìn shí nián èryǔ xídé lǐngyù de héxīn chéngguǒ.',
        exampleEnglish: 'This paper first reviews core findings in second-language acquisition over the past decade.',
      },
      {
        term: '实证分析',
        pinyin: 'shízhèng fēnxī',
        english: 'empirical analysis',
        hskBand: 'HSK 7–9',
        collocations: ['开展实证分析', '实证数据'],
        example: '基于两千份有效问卷的实证分析验证了我们的初始假设。',
        examplePinyin: 'Jīyú liǎngqiān fèn yǒuxiào wènjuàn de shízhèng fēnxī yànzhèng le wǒmen de chūshǐ jiǎshè.',
        exampleEnglish: 'Empirical analysis of 2,000 valid surveys confirmed our initial hypothesis.',
      },
      {
        term: '研究假设',
        pinyin: 'yánjiū jiǎshè',
        english: 'research hypothesis',
        hskBand: 'HSK 6',
        collocations: ['提出研究假设', '检验假设'],
        example: '实验结果在很大程度上支持了作者在第二章提出的研究假设。',
        examplePinyin: 'Shíyàn jiéguǒ zài hěn dà chéngdù shàng zhīchí le zuòzhě zài dì èr zhāng tíchū de yánjiū jiǎshè.',
        exampleEnglish: 'The experimental results largely support the hypothesis proposed in Chapter Two.',
      },
      {
        term: '相关性',
        pinyin: 'xiāngguānxìng',
        english: 'correlation (vs 因果关系 = causality)',
        hskBand: 'HSK 7–9',
        collocations: ['显著正相关性', '区分相关与因果'],
        example: '统计分析发现，每日阅读时长与词汇保留率呈显著正相关性。',
        examplePinyin: 'Tǒngjì fēnxī fāxiàn, měirì yuèdú shícháng yǔ cíhuì bǎoliúlǜ chéng xiǎnzhù zhèng xiāngguānxìng.',
        exampleEnglish: 'Statistical analysis revealed a significant positive correlation between daily reading time and retention.',
      },
      {
        term: '局限性',
        pinyin: 'júxiànxìng',
        english: 'limitations (of a study / model)',
        hskBand: 'HSK 6',
        collocations: ['样本局限性', '指出研究局限性'],
        example: '受限于样本规模，本研究在跨地域推广方面仍存在一定局限性。',
        examplePinyin: 'Shòuxiànyú yàngběn guīmó, běn yánjiū zài kuà dìyù tuīguǎng fāngmiàn réng cúnzài yídìng júxiànxìng.',
        exampleEnglish: 'Constrained by sample size, this study still carries limitations in cross-regional generalizability.',
      },
      {
        term: '定性与定量',
        pinyin: 'dìngxìng yǔ dìngliàng',
        english: 'qualitative and quantitative',
        hskBand: 'HSK 7–9',
        collocations: ['定性访谈', '定量建模'],
        example: '课题组采用定性访谈与定量统计相结合的混合研究方法。',
        examplePinyin: 'Kètízǔ cǎiyòng dìngxìng fǎngtán yǔ dìngliàng tǒngjì xiāng jiéhé de hùnhé yánjiū fāngfǎ.',
        exampleEnglish: 'The research team adopted a mixed-methods approach combining qualitative interviews and quantitative stats.',
      },
    ],
    frames: [
      {
        frame: '本文以……为研究对象，探讨了……的内在机制',
        pinyin: 'Běnwén yǐ ... wéi yánjiū duìxiàng, tàntǎo le ... de nèizài jīzhì',
        functionLabel: 'Thesis abstract opener',
        example: '本文以东亚都市交通网络为研究对象，探讨了绿色出行的内在机制。',
        english: 'Taking East Asian urban transit networks as its subject, this paper examines the mechanisms behind green mobility.',
      },
      {
        frame: '综上所述，……不仅有助于……，更为……提供了理论依据',
        pinyin: 'Zōngshàngsuǒshù, ... bùjǐn yǒuzhùyú ..., gèng wèi ... tígōng le lǐlùn yījù',
        functionLabel: 'Academic conclusion',
        example: '综上所述，分级语料训练不仅有助于提升语感，更为课程设计提供了理论依据。',
        english: 'In summary, graded corpus training not only improves intuition, but also provides a theoretical basis for curriculum design.',
      },
    ],
  },
];

export const REGISTER_PAIRS: RegisterPair[] = [
  {
    id: 'yinwei-youyu',
    category: 'Conjunctions',
    informal: '因为',
    informalPinyin: 'yīn wèi',
    neutral: '因为……所以',
    formal: '由于 / 鉴于',
    formalPinyin: 'yóu yú / jiàn yú',
    meaning: 'because / given that',
    contextNote: '由于 pairs with 因此 (not 所以); 鉴于 means "in view of" in legal/academic writing.',
  },
  {
    id: 'danshi-raner',
    category: 'Conjunctions',
    informal: '可是 / 但是',
    informalPinyin: 'kě shì / dàn shì',
    neutral: '但是',
    formal: '然而 / 却',
    formalPinyin: 'rán ér / què',
    meaning: 'but / however',
    contextNote: '然而 opens a formal contrasting clause in essays and journalism.',
  },
  {
    id: 'ruguo-tangruo',
    category: 'Conjunctions',
    informal: '要是 / 如果',
    informalPinyin: 'yào shi / rú guǒ',
    neutral: '如果',
    formal: '倘若 / 若',
    formalPinyin: 'tǎng ruò / ruò',
    meaning: 'if / in the event that',
    contextNote: '要是 is strictly spoken; 若 and 倘若 elevate essays and formal notices.',
  },
  {
    id: 'suoyi-yinci',
    category: 'Conjunctions',
    informal: '所以',
    informalPinyin: 'suǒ yǐ',
    neutral: '所以',
    formal: '因此 / 因而 / 故',
    formalPinyin: 'yīn cǐ / yīn ér / gù',
    meaning: 'therefore / consequently',
    contextNote: 'Prefer 因此 or 因而 in reports and HSK 5–6 essays.',
  },
  {
    id: 'haiyou-ciwai',
    category: 'Conjunctions',
    informal: '还有 / 而且',
    informalPinyin: 'hái yǒu / ér qiě',
    neutral: '而且 / 另外',
    formal: '此外 / 进而',
    formalPinyin: 'cǐ wài / jìn ér',
    meaning: 'also / furthermore',
    contextNote: 'Replace repeated 还有 with 此外 (in addition) for crisp paragraph transitions.',
  },
  {
    id: 'juede-renwei',
    category: 'Verbs & Actions',
    informal: '觉得',
    informalPinyin: 'jué de',
    neutral: '认为',
    formal: '认为 / 依我之见',
    formalPinyin: 'rèn wéi / yī wǒ zhī jiàn',
    meaning: 'think / hold the view',
    contextNote: 'Academic papers avoid 我觉得; use 本研究认为 or 笔者认为.',
  },
  {
    id: 'gaosu-gaozhi',
    category: 'Verbs & Actions',
    informal: '告诉',
    informalPinyin: 'gào su',
    neutral: '通知',
    formal: '告知 / 敬告',
    formalPinyin: 'gào zhī / jìng gào',
    meaning: 'tell / inform / notify',
    contextNote: 'Use 告知 in business emails (特此告知 — hereby inform you).',
  },
  {
    id: 'bang-xiezhu',
    category: 'Verbs & Actions',
    informal: '帮 / 帮忙',
    informalPinyin: 'bāng / bāng máng',
    neutral: '帮助',
    formal: '协助 / 予以支持',
    formalPinyin: 'xié zhù / yǔyǐ zhīchí',
    meaning: 'help / assist',
    contextNote: '感谢您的协助 sounds polished and professional in workplace emails.',
  },
  {
    id: 'mai-goumai',
    category: 'Verbs & Actions',
    informal: '买',
    informalPinyin: 'mǎi',
    neutral: '购买',
    formal: '购置 / 采购',
    formalPinyin: 'gòu zhì / cǎi gòu',
    meaning: 'buy / purchase / procure',
    contextNote: '采购 is used for institutional/business procurement; 购买 for consumer notices.',
  },
  {
    id: 'kan-shenyue',
    category: 'Verbs & Actions',
    informal: '看看',
    informalPinyin: 'kàn kan',
    neutral: '查看',
    formal: '审阅 / 查阅 / 审视',
    formalPinyin: 'shěn yuè / chá yuè / shěn shì',
    meaning: 'look at / review / examine',
    contextNote: '请您审阅附件 ("Please review the attachment") is standard business Chinese.',
  },
  {
    id: 'wen-zixun',
    category: 'Verbs & Actions',
    informal: '问一下',
    informalPinyin: 'wèn yí xià',
    neutral: '询问',
    formal: '咨询 / 垂询',
    formalPinyin: 'zī xún / chuí xún',
    meaning: 'ask / inquire / consult',
    contextNote: '如仍有疑问，欢迎随时咨询 (Should questions remain, please feel free to inquire).',
  },
  {
    id: 'henduo-zhuduo',
    category: 'Quantifiers & Degree',
    informal: '很多 / 好多',
    informalPinyin: 'hěn duō / hǎo duō',
    neutral: '许多',
    formal: '诸多 / 众多 / 大量',
    formalPinyin: 'zhū duō / zhòng duō / dà liàng',
    meaning: 'many / numerous',
    contextNote: '诸多 pairs with abstract nouns (诸多挑战); 众多 pairs with people/entities (众多学者).',
  },
  {
    id: 'hen-jiwei',
    category: 'Quantifiers & Degree',
    informal: '特别 / 挺',
    informalPinyin: 'tè bié / tǐng',
    neutral: '非常',
    formal: '极为 / 颇为 / 尤为',
    formalPinyin: 'jí wéi / pō wéi / yóu wéi',
    meaning: 'very / especially',
    contextNote: '尤为重要 ("especially important") instantly elevates formal prose.',
  },
  {
    id: 'zenme-ruhe',
    category: 'Quantifiers & Degree',
    informal: '怎么',
    informalPinyin: 'zěn me',
    neutral: '怎样',
    formal: '如何',
    formalPinyin: 'rú hé',
    meaning: 'how',
    contextNote: 'Essay titles and research questions use 如何 (e.g. 如何提升城市韧性).',
  },
  {
    id: 'dajia-gewei',
    category: 'Addressing & Pronouns',
    informal: '大家 / 咱们',
    informalPinyin: 'dà jiā / zán men',
    neutral: '大家',
    formal: '各位 / 诸位',
    formalPinyin: 'gè wèi / zhū wèi',
    meaning: 'everyone / ladies and gentlemen',
    contextNote: '各位来宾、各位同事 opens formal speeches and meetings.',
  },
  {
    id: 'ni-nin',
    category: 'Addressing & Pronouns',
    informal: '你',
    informalPinyin: 'nǐ',
    neutral: '你 / 您',
    formal: '您 / 贵方',
    formalPinyin: 'nín / guì fāng',
    meaning: 'you / your esteemed side',
    contextNote: 'Use 您 for elders, teachers, and clients; 贵公司 / 贵校 for institutions.',
  },
  {
    id: 'mashang-liji',
    category: 'Time & Modality',
    informal: '马上 / 赶紧',
    informalPinyin: 'mǎ shàng / gǎn jǐn',
    neutral: '立刻',
    formal: '立即 / 当即 / 尽快',
    formalPinyin: 'lì jí / dāng jí / jǐn kuài',
    meaning: 'immediately / promptly',
    contextNote: '我们将尽快核实并回复 is the gold-standard professional response.',
  },
  {
    id: 'xianzai-dangqian',
    category: 'Time & Modality',
    informal: '现在',
    informalPinyin: 'xiàn zài',
    neutral: '目前',
    formal: '当前 / 现阶段',
    formalPinyin: 'dāng qián / xiàn jiē duàn',
    meaning: 'now / currently / at present',
    contextNote: '当前 works smoothly in news, economics, and policy analysis.',
  },
];

export const REGISTER_TRANSFORMATIONS: RegisterSentenceTransform[] = [
  {
    id: 'tf-meeting-delay',
    scenario: 'Rescheduling a meeting',
    english: 'Because something urgent came up, I cannot make tomorrow’s meeting—can we move it?',
    casual: '明天我有急事来不了了，咱们改天再聊行吗？',
    casualPinyin: 'Míngtiān wǒ yǒu jíshì lái bu liǎo le, zánmen gǎitiān zài liáo xíng ma?',
    polite: '不好意思，明天临时有急事，方便把会议改到周四吗？',
    politePinyin: 'Bùhǎoyìsi, míngtiān línshí yǒu jíshì, fāngbiàn bǎ huìyì gǎidào Zhōusì ma?',
    formal: '因突发公务，明日会议恐难以出席，恳请协调改期至周四。',
    formalPinyin: 'Yīn tūfā gōngwù, míngrì huìyì kǒng nányǐ chūxí, kěnqǐng xiétiáo gǎiqī zhì Zhōusì.',
    keyShifts: ['有急事 → 因突发公务', '来不了 → 恐难以出席', '改天聊行吗 → 恳请协调改期'],
  },
  {
    id: 'tf-ask-review',
    scenario: 'Asking someone to review a document',
    english: 'Could you take a look at this draft and tell me if anything needs fixing?',
    casual: '你帮我看看这份草稿，有啥问题直接告诉我。',
    casualPinyin: 'Nǐ bāng wǒ kànkan zhè fèn cǎogǎo, yǒu shá wèntí zhíjiē gàosu wǒ.',
    polite: '麻烦您帮忙看一下这份初稿，如有修改建议请随时告诉我。',
    politePinyin: 'Máfan nín bāngmáng kàn yíxià zhè fèn chūgǎo, rú yǒu xiūgǎi jiànyì qǐng suíshí gàosu wǒ.',
    formal: '随函附上报告初稿，敬请审阅并赐教，不胜感激。',
    formalPinyin: 'Suíhán fùshàng bàogào chūgǎo, jìngqǐng shěnyuè bìng cìjiào, búshèng gǎnjī.',
    keyShifts: ['帮我看看 → 敬请审阅', '有啥问题告诉我 → 并赐教', '草稿 → 初稿'],
  },
  {
    id: 'tf-disagree',
    scenario: 'Expressing a different opinion',
    english: 'I think your idea is good, but it might be a bit hard to carry out in practice.',
    casual: '我觉得你这个主意挺好，就是干起来可能有点难。',
    casualPinyin: 'Wǒ juéde nǐ zhège zhǔyi tǐng hǎo, jiùshì gàn qǐlái kěnéng yǒudiǎn nán.',
    polite: '我认为这个想法很有创意，不过实际执行起来可能会遇到一些困难。',
    politePinyin: 'Wǒ rènwéi zhège xiǎngfǎ hěn yǒu chuàngyì, búguò shíjì zhíxíng qǐlái kěnéng huì yùdào yìxiē kùnnan.',
    formal: '该方案立意颇佳，然就落地可行性而言，尚存在诸多挑战。',
    formalPinyin: 'Gāi fāngàn lìyì pō jiā, rán jiù luòdì kěxíngxìng éryán, shàng cúnzài zhūduō tiǎozhàn.',
    keyShifts: ['我觉得 → 该方案…', '就是 → 然就…而言', '有点难 → 尚存在诸多挑战'],
  },
  {
    id: 'tf-thank-help',
    scenario: 'Thanking a colleague or partner',
    english: 'Thanks a lot for helping me out this time—it saved me so much trouble!',
    casual: '这次太谢谢你帮大忙了，省了我好多事！',
    casualPinyin: 'Zhè cì tài xièxie nǐ bāng dàmáng le, shěng le wǒ hǎoduō shì!',
    polite: '非常感谢您这次的大力帮助，让项目顺利推进了很多。',
    politePinyin: 'Fēicháng gǎnxiè nín zhè cì de dàlì bāngzhù, ràng xiàngmù shùnlì tuījìn le hěn duō.',
    formal: '承蒙贵方鼎力协助，本项目方得以顺利推进，谨致谢忱。',
    formalPinyin: 'Chéngméng guìfāng dǐnglì xiézhù, běn xiàngmù fāng déyǐ shùnlì tuījìn, jǐn zhì xièchén.',
    keyShifts: ['谢谢你 → 谨致谢忱', '帮大忙 → 鼎力协助', '你 → 贵方'],
  },
  {
    id: 'tf-many-reasons',
    scenario: 'Explaining complex causes in an essay',
    english: 'Because of many reasons, city traffic is still really crowded right now.',
    casual: '因为好多原因，现在城里路上还是特别堵。',
    casualPinyin: 'Yīnwèi hǎoduō yuányīn, xiànzài chénglǐ lùshang háishi tèbié dǔ.',
    polite: '因为有很多因素，目前城市的交通依然比较拥堵。',
    politePinyin: 'Yīnwèi yǒu hěn duō yīnsù, mùqián chéngshì de jiāotōng yīrán bǐjiào yōngdǔ.',
    formal: '鉴于诸多结构性因素，当前城市交通拥堵问题依然颇为突出。',
    formalPinyin: 'Jiànyú zhūduō jiégòuxìng yīnsù, dāngqián chéngshì jiāotōng yōngdǔ wèntí yīrán pōwéi tūchū.',
    keyShifts: ['因为好多原因 → 鉴于诸多结构性因素', '现在 → 当前', '特别堵 → 颇为突出'],
  },
  {
    id: 'tf-welcome',
    scenario: 'Welcoming guests to an event',
    english: 'Welcome everyone to our event today—please make yourselves comfortable!',
    casual: '欢迎大家今天来玩，别客气，随便坐啊！',
    casualPinyin: 'Huānyíng dàjiā jīntiān lái wán, bié kèqi, suíbiàn zuò a!',
    polite: '热烈欢迎各位朋友光临今天的活动，请大家入座。',
    politePinyin: 'Rèliè huānyíng gèwèi péngyou guānglín jīntiān de huódòng, qǐng dàjiā rùzuò.',
    formal: '谨向莅临本次论坛的各位嘉宾致以诚挚欢迎，敬请就座。',
    formalPinyin: 'Jǐn xiàng lìlín běn cì lùntán de gèwèi jiābīn zhìyǐ chéngzhì huānyíng, jìngqǐng jiùzuò.',
    keyShifts: ['大家 → 各位嘉宾', '来玩 → 莅临本次论坛', '随便坐 → 敬请就座'],
  },
];
