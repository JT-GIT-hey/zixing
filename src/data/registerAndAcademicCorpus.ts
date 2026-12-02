import { pinyin } from 'pinyin-pro';
import {
  ACADEMIC_DOMAINS,
  REGISTER_PAIRS,
  REGISTER_TRANSFORMATIONS,
  type AcademicDomainTrack,
  type AcademicSentenceFrame,
  type AcademicTerm,
  type RegisterSentenceTransform,
} from './classicalAcademicRegisterData';
import type { HskVocabEntry } from '../utils/datasetLoader';

export type ExpandedRegisterCategory =
  | 'Conjunctions'
  | 'Verbs & Actions'
  | 'Quantifiers & Degree'
  | 'Addressing & Pronouns'
  | 'Time & Modality'
  | 'Business & Emails'
  | 'Academic & Policy';

export interface ExpandedRegisterPair {
  id: string;
  category: ExpandedRegisterCategory;
  informal: string;
  informalPinyin: string;
  neutral: string;
  formal: string;
  formalPinyin: string;
  meaning: string;
  contextNote: string;
}

function py(zh: string): string {
  const raw = pinyin(zh, { toneType: 'symbol', nonZh: 'consecutive' });
  const cleaned = raw.replace(/\s+([，。？！、；：“”‘’])/g, '$1').trim();
  return cleaned ? cleaned[0].toUpperCase() + cleaned.slice(1) : '';
}

function pyWord(zh: string): string {
  return zh
    .split('/')
    .map((part) => pinyin(part.trim(), { toneType: 'symbol' }).trim())
    .join(' / ');
}

// Compact pair tuple: [category, informal, neutral, formal, meaning, contextNote]
type CompactRegisterTuple = [ExpandedRegisterCategory, string, string, string, string, string];

const EXTRA_REGISTER_PAIRS: CompactRegisterTuple[] = [
  // Conjunctions (35)
  ['Conjunctions', '不过', '但是', '然而 / 唯', 'however / yet', 'Use 然而 in essays and analytical reports for crisp contrast.'],
  ['Conjunctions', '虽然说', '虽然', '尽管 / 虽', 'although / even though', '尽管 sounds measured and scholarly in formal prose.'],
  ['Conjunctions', '哪怕', '即使', '即便 / 纵使', 'even if', '即便 pairs cleanly with 亦 or 仍 in written Mandarin.'],
  ['Conjunctions', '要不然', '否则', '否则 / 不然则', 'otherwise', 'Avoid 要不然 in written essays; prefer 否则.'],
  ['Conjunctions', '不然的话', '否则', '否则 / 倘若不然', 'if not / otherwise', 'Compact 否则 sharpens formal arguments.'],
  ['Conjunctions', '再说', '而且', '况且 / 再者', 'moreover / besides', '再者 is an elegant enumerative connector in essays.'],
  ['Conjunctions', '另外还有', '另外', '此外 / 除此之外', 'in addition / furthermore', '此外 opens supporting paragraphs smoothly.'],
  ['Conjunctions', '顺便说一下', '顺便一提', '附带说明 / 谨此补充', 'by the way / incidentally', 'Use 附带说明 in formal memos and emails.'],
  ['Conjunctions', '跟', '和', '与 / 及 / 暨', 'and / with', 'Replace spoken 跟 with 与 (between phrases) or 及 (in lists).'],
  ['Conjunctions', '还有就是', '此外', '此外 / 其次', 'and also / secondly', 'Eliminates conversational filler in structured prose.'],
  ['Conjunctions', '结果', '结果', '最终 / 致使 / 从而', 'as a result / thereby', '从而 introduces a logical positive consequence; 致使 a negative one.'],
  ['Conjunctions', '为了让', '为了', '旨在 / 以便', 'in order to / aimed at', '旨在 ("aimed at") is a flagship formal verb-conjunction.'],
  ['Conjunctions', '不管怎么说', '无论如何', '无论如何 / 总而言之', 'in any case / anyhow', '总而言之 elevates essay conclusions cleanly.'],
  ['Conjunctions', '只要……就行', '只要……就', '凡……皆可 / 仅需……即可', 'as long as… will do', '即可 ("will suffice") gives rules crisp written authority.'],
  ['Conjunctions', '除了……以外', '除了……之外', '除……之外 / 除……外', 'apart from / besides', 'Trimming 以 to 除……外 tightens formal cadence.'],
  ['Conjunctions', '一边……一边', '同时', '兼具 / 同步 / 既……又', 'while / simultaneously', '同步推进 replaces casual 一边做A一边做B.'],
  ['Conjunctions', '一方面', '一方面', '一方面……另一方面', 'on the one hand', 'Balance with 另一方面 in essays and policy briefs.'],
  ['Conjunctions', '反正', '无论如何', '无论如何 / 终究', 'anyway / in any event', 'Avoid 反正 in academic writing; use 无论如何 or 终究.'],
  ['Conjunctions', '要说', '至于', '至于 / 就……而言', 'as for / regarding', '就……而言 is ideal for framing dimensions of an issue.'],
  ['Conjunctions', '说到', '谈到', '谈及 / 论及 / 提及', 'speaking of / referring to', '谈及 fits journalism and academic literature reviews.'],
  ['Conjunctions', '比方说', '比如', '例如 / 譬如', 'for example', '例如 is standard neutral-formal; 譬如 adds literary polish.'],
  ['Conjunctions', '换句话讲', '换句话说', '换言之 / 亦即', 'in other words', '换言之 ("in other words") is prized in HSK 6–9 writing.'],
  ['Conjunctions', '也就是说', '也就是说', '亦即 / 即', 'that is to say', 'Single-character 即 keeps definitions tight and formal.'],
  ['Conjunctions', '总的来说', '总的来说', '综上所述 / 总体而言', 'all in all / in summary', '综上所述 is the gold-standard conclusion opener.'],
  ['Conjunctions', '其实', '事实上', '事实上 / 实际上 / 实则', 'actually / in fact', '实则 adds concise analytical contrast in formal prose.'],
  ['Conjunctions', '照这样看', '这样看来', '由此可见 / 据此', 'seen this way / thus', '由此可见 bridges evidence to conclusion cleanly.'],
  ['Conjunctions', '既然这样', '既然如此', '既然如此 / 鉴于此', 'that being the case', '鉴于此 ("in view of this") fits legal and policy briefs.'],
  ['Conjunctions', '为了避免', '免得', '以免 / 以防', 'lest / so as to avoid', 'Replace colloquial 免得 with 以免 in notices and manuals.'],
  ['Conjunctions', '省得', '免得', '以免 / 避免', 'so as not to / save trouble', '省得 is strictly conversational; write 以免.'],
  ['Conjunctions', '越……越', '越来越', '愈发 / 日趋 / 日益', 'more and more / increasingly', '日益突出 / 日趋完善 sound unmistakably formal.'],
  ['Conjunctions', '不仅这样', '不仅如此', '不仅如此 / 更有甚者', 'not only that / furthermore', '更有甚者 escalates a critical argument formally.'],
  ['Conjunctions', '相反地', '相反', '反之 / 相反', 'conversely / on the contrary', '反之 ("conversely") is compact and academic.'],
  ['Conjunctions', '归根到底', '说到底', '归根结底 / 究其根本', 'ultimately / at bottom', '究其根本 ("tracing its root") shines in analytical essays.'],
  ['Conjunctions', '按照', '根据', '依据 / 依照 / 遵照', 'according to / pursuant to', '依据法规 / 遵照指示 are standard official phrasing.'],
  ['Conjunctions', '连……都', '甚至', '乃至 / 甚至', 'even / down to', '乃至 ("even up to") bridges scales cleanly in written prose.'],

  // Verbs & Actions (60)
  ['Verbs & Actions', '说', '表示', '阐述 / 陈述 / 指出', 'say / state / point out', 'Academic prose replaces repeated 说 with 指出 or 阐述.'],
  ['Verbs & Actions', '聊 / 聊聊', '讨论', '探讨 / 磋商 / 交流', 'chat / discuss', 'Use 探讨 in research, 磋商 in diplomacy/business.'],
  ['Verbs & Actions', '做 / 干', '进行', '开展 / 实施 / 执行', 'do / carry out', 'Replace vague 做 with specific formal verbs (开展调研, 实施改革).'],
  ['Verbs & Actions', '找', '寻找', '寻求 / 探寻 / 觅得', 'look for / seek', '寻求合作 / 寻求平衡 are core formal collocations.'],
  ['Verbs & Actions', '给', '提供', '予以 / 给予 / 提供', 'give / provide', '予以支持 / 给予高度评价 elevate official tone immediately.'],
  ['Verbs & Actions', '拿', '取得', '获取 / 汲取 / 采取', 'take / obtain', '获取数据 (obtain data), 采取措施 (adopt measures).'],
  ['Verbs & Actions', '用', '使用', '采用 / 运用 / 启用', 'use / employ', '采用方法 (adopt method), 运用技术 (apply technology).'],
  ['Verbs & Actions', '卖', '销售', '出售 / 发售 / 经销', 'sell / market', '公开发售 / 出售资产 fit business and finance.'],
  ['Verbs & Actions', '送', '赠送', '敬赠 / 惠赠 / 呈送', 'gift / deliver', '敬赠 is polite when giving; 惠赠 honors a gift received.'],
  ['Verbs & Actions', '来', '来到', '莅临 / 光临 / 抵达', 'come / arrive', '热烈欢迎莅临指导 is standard formal event copy.'],
  ['Verbs & Actions', '去', '前往', '赴 / 前往', 'go to / depart for', '赴京参会 / 前往调研 are crisp journalistic phrasing.'],
  ['Verbs & Actions', '走', '离开', '离去 / 启程 / 动身', 'leave / set off', '启程 ("set out on a journey") fits formal itineraries.'],
  ['Verbs & Actions', '回', '返回', '返程 / 复函 / 回复', 'return / reply', '敬请复函 / 及时回复 fit professional correspondence.'],
  ['Verbs & Actions', '想', '考虑', '思考 / 考量 / 构想', 'think / consider', '综合考量 ("weigh comprehensively") fits policy & business.'],
  ['Verbs & Actions', '猜', '猜测', '推测 / 预判 / 推断', 'guess / infer', '基于数据推断 replaces casual 我猜.'],
  ['Verbs & Actions', '懂', '理解', '领会 / 洞悉 / 掌握', 'understand / grasp', '深入领会 / 洞悉趋势 elevate essay style.'],
  ['Verbs & Actions', '知道', '了解', '获悉 / 知悉 / 深知', 'know / learn of', '获悉 ("learned that") opens formal news & letters.'],
  ['Verbs & Actions', '忘了', '忘记', '遗忘 / 疏忽', 'forget / overlook', '一时疏忽 ("momentary oversight") fits apologies & reports.'],
  ['Verbs & Actions', '记得', '记住', '铭记 / 谨记 / 牢记', 'remember / bear in mind', '谨记教诲 / 铭记历史 add solemn formal weight.'],
  ['Verbs & Actions', '听', '倾听', '聆听 / 听取', 'listen / hear', '听取意见 (solicit input), 聆听讲座 (attend lecture).'],
  ['Verbs & Actions', '写', '写作', '撰写 / 拟定 / 编纂', 'write / draft / compile', '撰写报告 / 拟定合同 are core professional verbs.'],
  ['Verbs & Actions', '读', '阅读', '研读 / 审阅 / 拜读', 'read / study', '拜读大作 is a classic polite compliment to an author.'],
  ['Verbs & Actions', '改', '修改', '修订 / 修正 / 整改', 'change / revise', '修订法规 (amend law), 修正误差 (correct error).'],
  ['Verbs & Actions', '开始', '开始', '启动 / 开启 / 着手', 'start / launch', '启动项目 / 开启新篇章 fit formal announcements.'],
  ['Verbs & Actions', '结束', '结束', '终止 / 落幕 / 告一段落', 'end / conclude', '终止合同 (terminate contract), 圆满落幕 (conclude smoothly).'],
  ['Verbs & Actions', '停', '停止', '暂停 / 中止 / 搁置', 'stop / pause / shelve', '暂停服务 / 中止合作 distinguish pause vs termination.'],
  ['Verbs & Actions', '继续', '继续', '延续 / 持续 / 沿袭', 'continue / persist', '延续增长态势 sounds sleek in economic analysis.'],
  ['Verbs & Actions', '变好', '改善', '好转 / 改善 / 优化', 'get better / improve', '形势好转 / 结构优化 replace vague 变好.'],
  ['Verbs & Actions', '变坏', '恶化', '恶化 / 加剧 / 衰退', 'get worse / deteriorate', '局势恶化 / 矛盾加剧 fit journalism & research.'],
  ['Verbs & Actions', '变多', '增加', '增长 / 攀升 / 激增', 'increase / surge', '稳步攀升 ("climb steadily") shines in data prose.'],
  ['Verbs & Actions', '变少', '减少', '缩减 / 锐减 / 下滑', 'decrease / decline', '成本缩减 / 销量下滑 replace casual 变少.'],
  ['Verbs & Actions', '变大', '扩大', '扩张 / 扩大 / 拓展', 'grow larger / expand', '市场扩张 / 拓展业务 are standard business verbs.'],
  ['Verbs & Actions', '变小', '缩小', '缩窄 / 萎缩 / 压缩', 'shrink / narrow', '差距缩窄 / 压缩开支 replace casual 变小.'],
  ['Verbs & Actions', '解决不了', '难以解决', '难以化解 / 亟待破解', 'cannot solve / hard to solve', '亟待破解 ("urgently needs solving") is top-tier policy Chinese.'],
  ['Verbs & Actions', '出问题', '出现故障', '发生异常 / 出现纰漏', 'go wrong / glitch', '排查异常 / 防止纰漏 fit engineering & auditing.'],
  ['Verbs & Actions', '查一下', '检查', '核查 / 核实 / 排查', 'check / verify', '请核实信息 replaces casual 查一下.'],
  ['Verbs & Actions', '算一下', '计算', '测算 / 核算 / 估算', 'calculate / estimate', '财务核算 / 模型测算 fit economics and finance.'],
  ['Verbs & Actions', '比一比', '比较', '对比 / 权衡 / 考量', 'compare / weigh', '横向对比 / 权衡利弊 fit analytical writing.'],
  ['Verbs & Actions', '选', '选择', '遴选 / 甄选 / 择优', 'choose / select', '遴选专家 / 择优录取 fit academic & HR contexts.'],
  ['Verbs & Actions', '请', '邀请', '诚邀 / 敬请 / 聘请', 'invite / request', '诚邀阁下出席 / 敬请谅解 are formal staples.'],
  ['Verbs & Actions', '谢谢', '感谢', '谨致谢忱 / 深表谢意', 'thank', '谨致谢忱 elevates formal thank-you letters.'],
  ['Verbs & Actions', '对不起', '抱歉', '深表歉意 / 敬请谅解', 'sorry / apologize', '由此带来的不便，敬请谅解 is universal public-notice Chinese.'],
  ['Verbs & Actions', '同意', '同意', '赞同 / 认可 / 批准', 'agree / approve', '表示赞同 (agree with view), 予以批准 (approve request).'],
  ['Verbs & Actions', '不同意', '反对', '持异议 / 予以驳回', 'disagree / reject', '对此持保留意见 is diplomatic disagreement.'],
  ['Verbs & Actions', '吵架', '争论', '发生争执 / 产生分歧', 'argue / quarrel', '化解分歧 replaces colloquial 别吵架了.'],
  ['Verbs & Actions', '商量', '商议', '协商 / 磋商 / 洽谈', 'discuss / negotiate', '商务洽谈 (business talks), 外交磋商 (diplomatic talks).'],
  ['Verbs & Actions', '答应', '同意', '应允 / 承诺 / 允诺', 'promise / agree to', '郑重承诺 replaces casual 答应我.'],
  ['Verbs & Actions', '拒绝', '拒绝', '婉拒 / 谢绝 / 驳回', 'refuse / decline', '婉拒 ("politely decline"), 谢绝参观 ("no visitors").'],
  ['Verbs & Actions', '怕', '担心', '担忧 / 顾虑 / 恐', 'fear / worry', '消除顾虑 / 令人担忧 fit formal essays.'],
  ['Verbs & Actions', '喜欢', '喜爱', '青睐 / 推崇 / 偏爱', 'like / favor', '备受市场青睐 ("favored by the market") is crisp journalism.'],
  ['Verbs & Actions', '讨厌', '反感', '抵触 / 厌恶 / 排斥', 'dislike / reject', '产生抵触情绪 replaces casual 很讨厌.'],
  ['Verbs & Actions', '等', '等待', '静候 / 期待 / 伫候', 'wait / await', '静候佳音 ("await good news") closes formal letters gracefully.'],
  ['Verbs & Actions', '留下来', '保留', '留存 / 延续 / 保留', 'keep / remain', '请妥善留存凭证 is standard transactional Chinese.'],
  ['Verbs & Actions', '扔掉', '丢弃', '摒弃 / 舍弃 / 废弃', 'throw away / discard', '摒弃陈旧观念 ("discard outdated notions") shines in essays.'],
  ['Verbs & Actions', '藏起来', '隐藏', '隐匿 / 潜藏 / 蕴藏', 'hide / contain', '蕴藏巨大潜力 ("harbor immense potential") is formal praise.'],
  ['Verbs & Actions', '拿到', '获得', '荣获 / 斩获 / 取得', 'get / win', '荣获殊荣 / 取得突破 elevate reports and bios.'],
  ['Verbs & Actions', '花钱', '消费', '耗资 / 投入 / 支出', 'spend money', '财政支出 / 研发投入 replace casual 花了很多钱.'],
  ['Verbs & Actions', '省钱', '节省费用', '节约开支 / 降本增效', 'save money', '降本增效 ("cut costs & boost efficiency") is modern business Mandarin.'],
  ['Verbs & Actions', '吃亏', '受损', '蒙受损失 / 处于劣势', 'suffer a loss', '处于不利地位 replaces spoken 吃亏.'],
  ['Verbs & Actions', '占便宜', '获利', '牟取私利 / 坐享其成', 'take advantage', 'formal journalism avoids colloquial 占便宜.'],

  // Quantifiers & Degree (35)
  ['Quantifiers & Degree', '好多', '许多', '诸多 / 大量 / 众多', 'many / a lot of', 'Replace spoken 好多 with 诸多 (issues) or 众多 (people).'],
  ['Quantifiers & Degree', '一点点', '少量', '略微 / 些许 / 微量', 'a tiny bit', '略微下降 / 些许差异 read cleanly in reports.'],
  ['Quantifiers & Degree', '挺', '很', '颇为 / 较为 / 相当', 'quite / fairly', '颇为显著 / 较为完善 replace spoken 挺好.'],
  ['Quantifiers & Degree', '超 / 超级', '非常', '极其 / 极为 / 高度', 'super / extremely', '极其重要 / 高度重视 replace internet slang 超.'],
  ['Quantifiers & Degree', '太……了', '非常', '过于 / 甚为 / 颇为', 'too / excessively', '过于依赖 ("overly reliant on") is objective analytical style.'],
  ['Quantifiers & Degree', '差不多', '大约', '约 / 大致 / 接近', 'about / roughly', '大致相同 / 约占三成 replace casual 差不多.'],
  ['Quantifiers & Degree', '大概', '大约', '约莫 / 大抵 / 概约', 'approximately', '约莫 and 约 fit statistical and historical estimates.'],
  ['Quantifiers & Degree', '全都', '全部', '悉数 / 尽数 / 皆', 'all / completely', '悉数到场 / 尽数归还 sound dignified and formal.'],
  ['Quantifiers & Degree', '一点也不', '完全不', '丝毫不 / 毫无 / 绝非', 'not at all', '毫不逊色 / 绝非偶然 give arguments punch.'],
  ['Quantifiers & Degree', '光 / 就', '只', '仅 / 唯 / 单单', 'only / merely', '仅占百分之五 replaces spoken 光占百分之五.'],
  ['Quantifiers & Degree', '至少', '至少', '起码 / 至少 / 不低于', 'at least', '不低于 ("no less than") is precise in policies and contracts.'],
  ['Quantifiers & Degree', '最多', '最多', '至多 / 不超过', 'at most', '不超过 ("not exceeding") is crisp regulatory phrasing.'],
  ['Quantifiers & Degree', '越来越多', '日益增多', '日益增长 / 与日俱增', 'more and more', '与日俱增 ("grow day by day") adds idiom polish.'],
  ['Quantifiers & Degree', '非常大', '巨大', '庞大 / 显著 / 极为可观', 'very big / huge', '规模庞大 / 收益可观 replace plain 非常大.'],
  ['Quantifiers & Degree', '非常小', '很小', '微乎其微 / 极小 / 有限', 'very small / minimal', '影响微乎其微 ("negligible impact") is classic formal style.'],
  ['Quantifiers & Degree', '很高', '高', '颇高 / 居高不下', 'very high', '居高不下 ("remain stubbornly high") shines in economics.'],
  ['Quantifiers & Degree', '很低', '低', '偏低 / 处于低位', 'very low', '处于历史低位 is standard financial journalism.'],
  ['Quantifiers & Degree', '特别重要', '非常重要', '至关重要 / 尤为关键', 'especially important', '至关重要 instantly upgrades HSK 5–6 essays.'],
  ['Quantifiers & Degree', '很不一般', '独特', '独具特色 / 非同凡响', 'quite unusual', '独具特色 fits cultural and design commentary.'],
  ['Quantifiers & Degree', '差不多一样', '类似', '大致相仿 / 趋于一致', 'almost the same', '趋于一致 ("converging toward alignment") is analytical.'],
  ['Quantifiers & Degree', '完全不一样', '截然不同', '截然不同 / 大相径庭', 'totally different', '大相径庭 ("poles apart") is classic HSK 6 prose.'],
  ['Quantifiers & Degree', '最起码', '至少', '至少 / 最低限度', 'at the very least', 'Avoid colloquial 最起码 in formal reports.'],
  ['Quantifiers & Degree', '大半', '大多数', '绝大多数 / 逾半数', 'more than half / most', '逾半数 ("over half") is sleek journalistic phrasing.'],
  ['Quantifiers & Degree', '好几个', '若干', '若干 / 多项 / 数名', 'several', '若干问题 / 多项措施 replace spoken 好几个.'],
  ['Quantifiers & Degree', '各种各样', '多种多样', '形形色色 / 多元化 / 各类', 'all kinds of', '各类主体 / 多元化需求 sound concise and formal.'],
  ['Quantifiers & Degree', '特别明显', '十分明显', '尤为显著 / 显而易见', 'very obvious', '尤为显著 elevates research findings.'],
  ['Quantifiers & Degree', '老是', '总是', '屡屡 / 频频 / 一再', 'always / repeatedly', '频频出现 / 一再强调 replace spoken 老是.'],
  ['Quantifiers & Degree', '稍微', '略微', '略 / 稍加 / 略显', 'slightly', '略显不足 / 稍加调整 sound tactful and professional.'],
  ['Quantifiers & Degree', '极其', '非常', '颇为 / 甚为 / 尤为', 'extremely', '甚为欣慰 / 尤为突出 add literary elegance.'],
  ['Quantifiers & Degree', '一半一半', '各占一半', '各占半壁 / 参半', 'half and half', '喜忧参半 ("mixed joy and concern") is a staple headline phrase.'],
  ['Quantifiers & Degree', '翻了一倍', '增加一倍', '翻番 / 增长一倍', 'doubled', '产值翻番 is concise economic reporting.'],
  ['Quantifiers & Degree', '不够', '不足', '尚显不足 / 匮乏', 'not enough / scarce', '资源匮乏 / 动力不足 replace spoken 不够.'],
  ['Quantifiers & Degree', '够了', '足够', '充裕 / 足以', 'enough / sufficient', '资金充裕 / 足以证明 sound crisp in essays.'],
  ['Quantifiers & Degree', '怎么回事', '什么情况', '缘何 / 系何原因', 'what happened / why', '究其缘何 replaces casual 怎么回事.'],
  ['Quantifiers & Degree', '干嘛 / 为什么', '为什么', '为何 / 缘何', 'why', '为何 replaces casual 干嘛 in headlines and essays.'],

  // Addressing & Pronouns (25)
  ['Addressing & Pronouns', '我', '本人', '本人 / 笔者 / 敝人', 'I / the author', 'Use 笔者 ("the author") in articles, 本人 in official forms.'],
  ['Addressing & Pronouns', '我们', '我们', '我方 / 本单位 / 本课题组', 'we / our side', '我方 in business negotiations, 本研究 in academic papers.'],
  ['Addressing & Pronouns', '你们', '各位', '贵方 / 诸位 / 贵单位', 'you (plural) / your side', '贵方 ("your esteemed party") is essential in contracts & emails.'],
  ['Addressing & Pronouns', '他 / 她', '该人士', '其 / 该学者 / 此人', 'he / she / that person', '其 replaces repetitive 他的/她的 inside formal sentences.'],
  ['Addressing & Pronouns', '他们', '有关人员', '各方 / 相关主体 / 其成员', 'they / all parties', '有关各方 is the standard diplomatic phrasing.'],
  ['Addressing & Pronouns', '这个', '这', '此 / 该 / 本', 'this', '该方案 ("this plan"), 本研究 ("this study"), 此举 ("this move").'],
  ['Addressing & Pronouns', '那个', '那', '彼 / 该 / 前述', 'that / the aforementioned', '前述观点 ("the aforementioned view") avoids vague 那个.'],
  ['Addressing & Pronouns', '这里', '此处', '此处 / 本文 / 本地', 'here', '此处不再赘述 ("not elaborated further here") is classic academic Chinese.'],
  ['Addressing & Pronouns', '那里', '彼处', '该地 / 彼处 / 当地', 'there', '当地政府 / 该地区 replace spoken 那里.'],
  ['Addressing & Pronouns', '别人', '他人', '他人 / 第三方 / 外界', 'other people / others', '尊重他人隐私 replaces casual 尊重别人.'],
  ['Addressing & Pronouns', '自己', '自身', '自身 / 自我 / 己方', 'oneself / one’s own', '提升自身实力 / 结合自身实际 read much sharper than 自己.'],
  ['Addressing & Pronouns', '每个人', '人人', '每一位 / 各界人士 / 全体成员', 'everyone', '全体员工 / 每位参与者 fit workplace memos.'],
  ['Addressing & Pronouns', '老板', '领导', '负责人 / 管理者 / 董事长', 'boss / executive', 'Use 具体职位 or 负责人 in formal writing, never 老板.'],
  ['Addressing & Pronouns', '同事', '同事', '同仁 / 同侪', 'colleague / peer', '各位同仁 opens corporate newsletters and academic talks.'],
  ['Addressing & Pronouns', '朋友', '朋友', '友人 / 挚友 / 嘉宾', 'friend / guest', '国际友人 / 各位嘉宾 fit diplomatic & formal receptions.'],
  ['Addressing & Pronouns', '老百姓', '市民', '民众 / 公众 / 公民', 'ordinary people / public', '社会公众 / 广大民众 fit news and public policy.'],
  ['Addressing & Pronouns', '小孩', '儿童', '未成年人 / 儿童 / 青少年', 'kid / minor / youth', '保护未成年人权益 is standard legal terminology.'],
  ['Addressing & Pronouns', '老人', '老年人', '长者 / 老年群体 / 银发族', 'elderly person / senior', '尊老敬老 / 老年群体 fit public policy & polite speech.'],
  ['Addressing & Pronouns', '顾客', '客户', '贵宾 / 消费者 / 受众', 'customer / client / audience', '消费者权益 (legal), 尊贵客户 (service), 目标受众 (media).'],
  ['Addressing & Pronouns', '老师', '教师', '师长 / 导师 / 教授', 'teacher / advisor', '敬爱的师长 / 论文导师 fit formal acknowledgements.'],
  ['Addressing & Pronouns', '爸妈', '父母', '双亲 / 家父家母 / 令尊令堂', 'parents', '家父 (humble "my father"), 令尊 (honorific "your father").'],
  ['Addressing & Pronouns', '咱们', '我们', '我们 / 双方 / 共同', 'we (inclusive)', '咱们 is warm northern speech; never use it in formal essays.'],
  ['Addressing & Pronouns', '谁', '何人', '何人 / 哪一方 / 谁人', 'who', '由哪一方负责 replaces casual 谁管这事.'],
  ['Addressing & Pronouns', '啥', '什么', '何 / 何种 / 什么', 'what', '出于何种考量 replaces colloquial 因为啥.'],
  ['Addressing & Pronouns', '对方', '对方', '贵方 / 彼方 / 合作方', 'the other side', '合作方 / 贵方 keep negotiations respectful and clear.'],

  // Time & Modality (30)
  ['Time & Modality', '以前', '过去', '以往 / 昔日 / 此前', 'before / previously', '此前 ("prior to this") is a news & report essential.'],
  ['Time & Modality', '以后', '将来', '今后 / 日后 / 尔后', 'in the future / hereafter', '今后五年 ("the coming five years") replaces 以后五年.'],
  ['Time & Modality', '最近', '近期', '近日 / 近年来 / 晚近', 'recently', '近年来 ("in recent years") opens countless HSK 5–6 essays.'],
  ['Time & Modality', '刚 / 刚刚', '刚才', '方才 / 甫一 / 刚刚', 'just now', '甫一发布 ("no sooner released than…") is crisp journalism.'],
  ['Time & Modality', '很快', '迅速', '随即 / 迅即 / 不日', 'soon / swiftly', '不日启程 ("depart within days"), 随即展开 ("promptly launch").'],
  ['Time & Modality', '一直', '持续', '始终 / 一贯 / 长期以来', 'always / continuously', '长期以来 / 始终坚持 sound authoritative and fluent.'],
  ['Time & Modality', '有时候', '有时', '偶有 / 时而 / 间或', 'sometimes', '间或出现 replaces casual 有时候会有.'],
  ['Time & Modality', '经常', '常常', '屡次 / 频繁 / 常见', 'often / frequently', '频繁互动 / 屡次提及 upgrade essays cleanly.'],
  ['Time & Modality', '从来没', '从未', '从未 / 鲜有 / 素未', 'never / rarely', '鲜有先例 ("rarely seen before") is elegant written style.'],
  ['Time & Modality', '早就', '早已', '早已 / 业已 / 夙已', 'long since / already', '业已完成 ("has already been completed") is official prose.'],
  ['Time & Modality', '还没', '尚未', '尚未 / 未曾 / 犹未', 'not yet', '尚未明确 ("not yet clarified") is an essential formal swap!'],
  ['Time & Modality', '快要', '即将', '即将 / 濒临 / 临近', 'about to / soon', '即将召开 ("about to convene") replaces 快要开了.'],
  ['Time & Modality', '同时', '同时', '与此同时 / 同步 / 兼之', 'at the same time', '与此同时 is the premier formal transition between parallel facts.'],
  ['Time & Modality', '最后', '最终', '最终 / 终究 / 归根结底', 'finally / ultimately', '最终达成共识 replaces 最后谈好了.'],
  ['Time & Modality', '一开始', '起初', '最初 / 伊始 / 起初', 'at first / at the start', '新年伊始 ("at the dawn of the new year") is refined prose.'],
  ['Time & Modality', '那时候', '当时', '彼时 / 当时 / 届时', 'at that time', '彼时 (back then) vs 届时 (at that future appointed time).'],
  ['Time & Modality', '到时候', '届时', '届时', 'when the time comes', '届时敬请光临 ("at that time we warmly welcome your presence").'],
  ['Time & Modality', '天天', '每天', '每日 / 逐日 / 日复一日', 'every day', '每日监测 / 逐日攀升 replace spoken 天天.'],
  ['Time & Modality', '年年', '每年', '逐年 / 历年 / 每年', 'every year', '逐年递增 ("increase year by year") is a data-report staple.'],
  ['Time & Modality', '一辈子', '一生', '终生 / 毕生', 'a lifetime', '毕生精力 ("a lifetime of effort") is elevated biographical style.'],
  ['Time & Modality', '可能', '可能', '或许 / 恐 / 存在……可能', 'might / possibly', '恐难实现 ("may prove hard to realize") is polite written caution.'],
  ['Time & Modality', '肯定', '必然', '必然 / 势必 / 定然', 'certainly / bound to', '势必产生深远影响 ("bound to have far-reaching impact").'],
  ['Time & Modality', '一定得', '必须', '务必 / 须 / 应当', 'must / be sure to', '务必于周五前提交 ("be sure to submit by Friday").'],
  ['Time & Modality', '应该', '应当', '应当 / 宜 / 理应', 'should / ought to', '宜采取稳健策略 ("it is advisable to adopt a prudent strategy").'],
  ['Time & Modality', '不用', '不必', '无须 / 毋庸 / 无需', 'need not', '无需赘言 / 无须担忧 sound crisp in formal notices.'],
  ['Time & Modality', '不能', '不可', '不得 / 切忌 / 严禁', 'must not / prohibited', '不得擅自转载 ("reproduction without permission prohibited").'],
  ['Time & Modality', '可以', '可以', '可 / 得以 / 准予', 'may / be able to', '方得以顺利完成 ("was thus able to finish smoothly").'],
  ['Time & Modality', '差点儿', '几乎', '险些 / 几近', 'almost / nearly', '险些酿成事故 replaces spoken 差点出事.'],
  ['Time & Modality', '白白', '徒劳', '徒然 / 枉费 / 无谓', 'in vain', '避免无谓损耗 replaces casual 别白白浪费.'],
  ['Time & Modality', '硬要', '强行', '执意 / 强行 / 坚持', 'insist stubbornly on', '执意推进 replaces casual 硬要这么干.'],

  // Business & Emails (30)
  ['Business & Emails', '你好', '您好', '敬启 / 您好 / 顺颂商祺', 'hello / greetings (email)', 'Open emails with 尊敬的X经理，您好; close with 顺颂商祺.'],
  ['Business & Emails', '收到请回复', '请回复确认', '敬请查收并惠复', 'please confirm receipt', '惠复 ("kindly reply") is gold-standard business etiquette.'],
  ['Business & Emails', '附件发你了', '请查看附件', '随函附上……，敬请审阅', 'attached for your review', '随函附上 ("enclosed herewith") elevates every client email.'],
  ['Business & Emails', '麻烦你了', '麻烦您', '有劳贵方 / 烦请协助', 'sorry to trouble you', '烦请协助 ("kindly trouble you to assist") is crisp and polite.'],
  ['Business & Emails', '有问题找我', '有问题请联系我', '如有垂询，敬请随时联系', 'reach out with questions', '垂询 honors the client’s inquiry in formal Chinese.'],
  ['Business & Emails', '快点回我', '请尽快回复', '盼早日赐复 / 敬候佳音', 'reply soon please', '盼复 ("looking forward to your reply") is polite yet clear.'],
  ['Business & Emails', '改时间', '调整时间', '协调改期 / 另行商定', 'reschedule', '另行商定 ("arrange separately") sounds calm and flexible.'],
  ['Business & Emails', '取消', '取消', '撤销 / 取消 / 终止', 'cancel', '撤销申请 (withdraw application), 终止合作 (end partnership).'],
  ['Business & Emails', '开会', '举行会议', '召开会议 / 举行座谈', 'hold a meeting', '定于下周召开年度工作会议.'],
  ['Business & Emails', '签合同', '签订合同', '签署协议 / 缔结合约', 'sign a contract', '签署战略合作协议 fits corporate announcements.'],
  ['Business & Emails', '打钱 / 付钱', '付款', '拨付 / 汇款 / 结算款项', 'pay / remit funds', '按期结算款项 replaces colloquial 打钱.'],
  ['Business & Emails', '报销', '申请报销', '核销费用 / 申领报销', 'reimburse expenses', '财务核销 is standard accounting language.'],
  ['Business & Emails', '涨价', '提高价格', '上调报价 / 价格调整', 'raise prices', '上调报价 softens commercial price notices.'],
  ['Business & Emails', '降价', '降低价格', '下调价格 / 让利优惠', 'lower prices', '下调费率 fits banking and SaaS notices.'],
  ['Business & Emails', '缺货', '暂时无货', '暂告售罄 / 库存告急', 'out of stock', '暂告售罄 is polished e-commerce copy.'],
  ['Business & Emails', '发货', '安排寄出', '安排发运 / 启运交付', 'ship / dispatch', '物流启运 / 按期交付 fit B2B supply chains.'],
  ['Business & Emails', '拖延', '推迟', '延期 / 顺延 / 滞后', 'delay / postpone', '工期顺延 ("schedule postponed accordingly") is neutral & professional.'],
  ['Business & Emails', '按时交', '准时提交', '如期交付 / 按期履约', 'deliver on time', '如期交付 ("deliver on schedule") is a contract staple.'],
  ['Business & Emails', '合作愉快', '期待合作', '祝合作圆满 / 携手共赢', 'happy working together', '携手共创双赢 closes executive emails strongly.'],
  ['Business & Emails', '祝好', '祝一切顺利', '此致敬礼 / 顺颂安祺', 'best regards', '此致敬礼 (classic formal letter), 顺颂安祺 (warm business).'],
  ['Business & Emails', '介绍产品', '推介产品', '宣介产品 / 呈献方案', 'pitch / present product', '宣介会 / 呈献定制方案 fit executive pitches.'],
  ['Business & Emails', '看看进度', '了解进展', '跟进进度 / 核查履约情况', 'check progress', '定期跟进项目里程碑进展.'],
  ['Business & Emails', '换人负责', '移交工作', '办理交接 / 另派专员接洽', 'hand off / reassign', '另派专员接洽 reassures clients cleanly.'],
  ['Business & Emails', '算错了', '统计有误', '核算偏差 / 数据更正', 'miscalculated', '特此更正数据偏差 keeps apologies composed.'],
  ['Business & Emails', '请假', '申请休假', '呈请休假 / 申请公休', 'ask for leave', '因个人事务拟请假两日，恳请批准.'],
  ['Business & Emails', '辞职', '离职', '请辞 / 提出离职申请', 'resign', '郑重向公司提出离职申请，并将妥善完成工作交接.'],
  ['Business & Emails', '招人', '招聘', '诚聘 / 广纳贤才 / 招募', 'hire / recruit', '诚聘资深研发工程师 is standard HR copy.'],
  ['Business & Emails', '升职', '晋升', '晋升 / 履新 / 擢升', 'get promoted', '恭贺履新 ("congratulations on your new appointment").'],
  ['Business & Emails', '加班', '延时工作', '统筹加急推进 / 延时保障', 'work overtime', '团队全力保障项目如期上线.'],
  ['Business & Emails', '记下来', '做记录', '形成纪要 / 予以备案', 'write it down / log it', '会后形成会议纪要发予各方确认.'],

  // Academic & Policy (30)
  ['Academic & Policy', '这篇文章讲的是', '本文讨论了', '本文旨在探讨 / 本文聚焦于', 'this article talks about', '本文旨在探讨……的内在机制 opens strong journal abstracts.'],
  ['Academic & Policy', '很多学者说', '许多学者指出', '学界普遍认为 / 既往研究表明', 'many scholars say', '既往研究表明 ("prior studies indicate") is standard lit-review phrasing.'],
  ['Academic & Policy', '我们做了调查', '本研究开展了调查', '本课题组实施了实证调研', 'we did a survey', 'Replaces first-person casual tone with objective methodology phrasing.'],
  ['Academic & Policy', '结果发现', '结果表明', '实证结果显示 / 研究发现', 'the result found', '实证结果显示 anchors data-backed claims.'],
  ['Academic & Policy', '证明了', '验证了', '印证了 / 证实了 / 验证了', 'proved / corroborated', '进一步印证了初始假设 ("further corroborated the initial hypothesis").'],
  ['Academic & Policy', '有关系', '有关联', '呈显著相关性 / 密切关联', 'is related to', 'Distinguishes correlation (相关性) from causality (因果关系).'],
  ['Academic & Policy', '是因为', '归因于', '系……所致 / 归因于', 'is because of / attributed to', '主要归因于结构性变化 upgrades causal analysis.'],
  ['Academic & Policy', '带来好处', '带来积极作用', '产生正向溢出效应 / 裨益良多', 'brings benefits', '正向作用 / 积极成效 fit policy & economics papers.'],
  ['Academic & Policy', '带来坏处', '产生负面影响', '引发负外部性 / 带来诸多弊端', 'causes harm / drawbacks', '存在一定弊端 replaces casual 有很多坏处.'],
  ['Academic & Policy', '不够完善', '有待改进', '尚存局限性 / 亟待完善', 'not perfect enough', '指出研究局限性 is mandatory in serious thesis conclusions.'],
  ['Academic & Policy', '以后可以再研究', '未来值得继续探索', '后续研究可进一步拓展', 'can study more later', 'Standard academic future-work closing formula.'],
  ['Academic & Policy', '按照数据看', '从数据来看', '基于统计数据 / 据实证测算', 'looking at the data', '基于公开统计数据测算 sounds crisp and authoritative.'],
  ['Academic & Policy', '大家意见不统一', '存在争议', '学界尚存分歧 / 莫衷一是', 'opinions differ', '莫衷一是 ("unable to agree on one view") is a prized HSK 6 idiom.'],
  ['Academic & Policy', '出台新规定', '发布新政策', '颁布实施新规 / 出台配套举措', 'release new rules', '配套举措 ("supporting measures") is core policy Chinese.'],
  ['Academic & Policy', '管得更严', '加强监管', '强化合规监管 / 完善治理约束', 'regulate more strictly', '强化监管 replaces spoken 管得很严.'],
  ['Academic & Policy', '放松限制', '放宽政策', '放宽准入门槛 / 优化营商环境', 'loosen restrictions', '放宽市场准入 is staple economic policy phrasing.'],
  ['Academic & Policy', '帮穷人', '扶助弱势群体', '兜牢民生底线 / 精准帮扶', 'help low-income groups', '保障困难群体基本生活 is measured policy terminology.'],
  ['Academic & Policy', '保护大自然', '保护生态环境', '推进生态文明建设 / 守护生物多样性', 'protect nature', '生物多样性保护 fits environmental research.'],
  ['Academic & Policy', '两国吵起来', '双边关系紧张', '双边摩擦升温 / 出现外交分歧', 'two countries clashed', '外交分歧 / 经贸摩擦 keep IR analysis neutral.'],
  ['Academic & Policy', '两国和好', '关系改善', '双边关系回暖 / 恢复高层对话', 'reconcile / warm ties', '关系回暖 ("warming of ties") is classic IR journalism.'],
  ['Academic & Policy', '互相帮忙', '相互协作', '深化互利合作 / 构建协同机制', 'help each other', '协同治理 ("collaborative governance") is modern policy prose.'],
  ['Academic & Policy', '看长远一点', '着眼长远', '秉持长远视野 / 统筹中长期规划', 'think long-term', '统筹中长期目标 replaces casual 看远一点.'],
  ['Academic & Policy', '老办法不管用', '传统模式受限', '既有范式难以适应新形势', 'old ways don’t work', '既有范式 ("existing paradigm") elevates academic prose.'],
  ['Academic & Policy', '举个例子', '以……为例', '以……为典型案例 / 试以……为例', 'take an example', '本文以东亚三座城市为典型案例.'],
  ['Academic & Policy', '分情况讨论', '分类分析', '分维度剖析 / 差异化评估', 'discuss case by case', '分维度剖析 ("analyze across dimensions") structures theses cleanly.'],
  ['Academic & Policy', '最主要的是', '核心在于', '究其核心在于 / 关键症结在于', 'the main point is', '关键症结 ("key crux") sharpens diagnostic writing.'],
  ['Academic & Policy', '顺便影响别人', '产生连锁反应', '产生外溢效应 / 引发连锁传导', 'affect others too', '风险传导 / 外溢效应 are staple economics terms.'],
  ['Academic & Policy', '听起来有道理', '具有一定合理性', '具有学理支撑 / 逻辑自洽', 'sounds reasonable', '逻辑自洽 ("logically self-consistent") is high-register critique.'],
  ['Academic & Policy', '跟现实脱节', '脱离实际', '与现实语境相悖 / 缺乏实践基础', 'out of touch with reality', '脱离实证基础 replaces spoken 不接地气.'],
  ['Academic & Policy', '总结一下', '综上所述', '综上所述 / 兹将核心结论归纳如下', 'to sum up', '兹将……归纳如下 opens formal executive summaries.'],
];

export const EXPANDED_REGISTER_PAIRS: ExpandedRegisterPair[] = [
  ...REGISTER_PAIRS.map((p) => ({
    ...p,
    category: p.category as ExpandedRegisterCategory,
  })),
  ...EXTRA_REGISTER_PAIRS.map(([category, informal, neutral, formal, meaning, contextNote], idx) => ({
    id: `reg-ext-${idx}-${informal}`,
    category,
    informal,
    informalPinyin: pyWord(informal),
    neutral,
    formal,
    formalPinyin: pyWord(formal),
    meaning,
    contextNote,
  })),
];

// 30 additional 3-tier full-sentence transformations (6 existing + 30 new = 36 total!)
type CompactTransformTuple = [string, string, string, string, string, string[]];

const EXTRA_TRANSFORMS: CompactTransformTuple[] = [
  ['Confirming receipt of a contract', 'We got your contract and will check it right away.', '合同收到了，我马上让同事看看。', '您好，合同已经收到，我们会尽快核对并回复您。', '贵方惠寄之合约业已收悉，我方将迅即审阅并复函确认。', ['收到了 → 业已收悉', '马上看看 → 迅即审阅', '你 → 贵方']],
  ['Declining an invitation politely', 'Sorry, I’m swamped next week so I can’t make it.', '不好意思啊，下周太忙了，去不了了。', '非常抱歉，下周行程已满，恐怕无法出席此次活动。', '承蒙盛情相邀，然下周公务繁忙，实难抽身赴约，谨致歉意。', ['不好意思 → 谨致歉意', '太忙去不了 → 公务繁忙，实难赴约']],
  ['Apologizing for a delivery delay', 'Sorry your package is late—we’re rushing it out now.', '真对不住，快递晚了两天，我们赶紧给你催。', '非常抱歉您的订单出现延误，我们正在加急为您安排配送。', '因物流中转延误致使交付滞后，我方深表歉意，现已启动加急发运。', ['真对不住 → 深表歉意', '晚了 → 交付滞后', '赶紧催 → 启动加急']],
  ['Requesting a deadline extension', 'Could we push the report back two days? We need more data.', '报告能不能晚两天交？数据还没齐呢。', '请问报告提交时间能否顺延两天？我们还需要补充部分数据。', '鉴于部分核心数据尚待核验，恳请准予将报告呈交期限顺延两日。', ['能不能晚交 → 恳请准予顺延', '还没齐 → 尚待核验']],
  ['Introducing a research gap', 'Not many people have studied this topic yet.', '这个话题以前没几个人研究过。', '目前关于这一主题的系统研究还比较少。', '纵观既往文献，学界针对该议题之实证探讨仍显匮乏。', ['以前 → 既往文献', '没几个人研究 → 实证探讨仍显匮乏']],
  ['Summarizing survey findings', 'Most people we asked said they like remote work.', '我们问的大多数人都说喜欢远程办公。', '调查显示，大多数受访者对远程办公持积极态度。', '本项抽样调研表明，逾七成受访者对弹性远程办公模式予以认可。', ['问的人 → 受访者', '喜欢 → 予以认可']],
  ['Reporting economic slowdown', 'Growth was a bit slower this quarter than last year.', '这季度增长比去年慢了一点儿。', '本季度经济增速较去年同期有所放缓。', '受外部需求波动影响，本季宏观经济增速同比呈现温和放缓态势。', ['慢了一点 → 温和放缓态势', '比去年 → 同比']],
  ['Proposing a budget adjustment', 'This part costs too much—we should trim spending here.', '这块花钱太多了，咱们得省着点儿。', '这一环节的支出偏高，建议适当优化预算分配。', '鉴于该环节经费开支偏高，拟对年度预算结构予以审慎压减与优化。', ['花钱太多 → 经费开支偏高', '省着点 → 审慎压减']],
  ['Asking a professor for a recommendation', 'Teacher, could you write me a recommendation letter?', '老师，您能帮我写封推荐信吗？', '教授您好，请问方便请您为我撰写一封升学推荐信吗？', '敬爱的教授：学生拟申请海外深造，冒昧恳请您拨冗赐写推荐函，不胜感荷。', ['帮我写 → 拨冗赐写', '推荐信 → 推荐函']],
  ['Responding to customer feedback', 'Thanks for telling us—we’ll fix this bug soon!', '谢谢提醒啊，这个毛病我们很快修好！', '非常感谢您的宝贵反馈，技术团队将尽快修复此问题。', '谨谢阁下惠予宝贵建议，技术部门已立项排查，务求迅即完成优化整改。', ['谢谢提醒 → 谨谢惠予建议', '毛病修好 → 优化整改']],
  ['Opening a conference keynote', 'Hi everyone, super happy to share our work here today!', '大家好，今天特别开心来跟大家聊聊我们的项目！', '各位嘉宾、各位同行，大家好！非常荣幸今天在此分享我们的最新进展。', '尊敬的各位来宾、学界同仁：谨向本次盛会致以诚挚祝贺，兹就本课题核心成果作汇报交流。', ['大家好 → 各位来宾、学界同仁', '聊聊项目 → 作汇报交流']],
  ['Closing a formal speech', 'That’s all I wanted to say—thanks for listening!', '我想说的就这么多，谢谢大家听我讲！', '以上就是我今天的分享，感谢各位的聆听与指正。', '以上拙见，权作抛砖引玉，敬请各位专家学者不吝赐教，谢谢！', ['就这么多 → 以上拙见，权作抛砖引玉', '谢谢听 → 不吝赐教']],
  ['Warning about privacy risks', 'Don’t share your password with strangers online.', '在网上千万别把密码随便告诉陌生人。', '请妥善保管个人账号密码，切勿向陌生人泄露。', '敬请广大用户强化安全防范意识，切忌向任何第三方透露个人敏感凭证。', ['千万别告诉 → 切忌向第三方透露', '密码 → 敏感凭证']],
  ['Explaining a policy trade-off', 'Doing this helps the economy, but we also have to watch pollution.', '这么干能帮经济发展，但也得注意别污染环境。', '这项措施有利于促进经济增长，同时我们也要兼顾环境保护。', '该举措虽具显著经济拉动效应，然实施过程须统筹兼顾生态环保底线。', ['这么干 → 该举措', '注意环保 → 统筹兼顾生态底线']],
  ['Issuing a maintenance notice', 'The site will be down for two hours tonight for updates.', '网站今晚要维护俩小时，那会儿打不开。', '系统将于今晚十点至十二点进行例行维护，届时将暂停访问。', '兹定于今夜二十二时至次日零时实施系统升级维护，届时线上服务暂行中止，敬请谅解。', ['打不开 → 暂行中止', '俩小时 → 二十二时至零时']],
  ['Congratulating a partner on a launch', 'Congrats on launching the new product—it looks awesome!', '恭喜你们新品上线啦，看着真棒！', '热烈祝贺贵公司新产品顺利发布，预祝市场反响热烈！', '欣闻贵司全新力作隆重面世，谨致热烈祝贺，恭祝大展宏图、骏业日新！', ['恭喜上线 → 欣闻隆重面世，谨致祝贺']],
  ['Requesting clarification in a meeting', 'Wait, I didn’t quite get that part—can you explain again?', '等等，刚才那段我没太听懂，能再讲讲吗？', '不好意思打断一下，关于刚才的细节能否请您再说明一下？', '恕我冒昧插言，就方才提及之核心条款，恳请予以进一步阐释明确。', ['没太听懂 → 恳请进一步阐释', '等等 → 恕我冒昧']],
  ['Handling an urgent team pivot', 'Plans changed suddenly, so we need to switch gears fast.', '计划突然变了，咱们得赶紧调头。', '由于情况临时有变，团队需要尽快调整执行方案。', '鉴于外部形势突发变动，各部门须立即启动应急预案，审慎调整实施路径。', ['计划突然变了 → 外部形势突发变动', '赶紧调头 → 立即启动应急预案']],
  ['Summarizing diplomatic talks', 'Both sides talked openly and agreed on several big things.', '两边敞开了聊，好几件大事都谈拢了。', '双方进行了坦诚交流，并在多个重要领域达成了一致。', '双方就共同关切之议题坦诚深入交换意见，并就多项务实合作达成广泛共识。', ['敞开聊 → 坦诚深入交换意见', '谈拢了 → 达成广泛共识']],
  ['Expressing sympathy during hardship', 'Hearing about the storm there made us really worried—stay safe!', '听说你们那儿刮大台风了，真让人揪心，注意安全啊！', '惊悉当地遭遇强台风袭击，我们深感关切，祝愿一切平安。', '惊悉贵地遭受强台风灾害，我方深表关切与慰问，谨祝灾区民众早日恢复正常生活。', ['听说 → 惊悉', '揪心 → 深表关切与慰问']],
  ['Submitting a thesis abstract', 'This paper looks at why young people love reading online.', '这篇论文主要看看年轻人为啥爱在网上看书。', '本文研究了当代青年群体偏爱数字阅读的主要原因。', '本文以当代青年受众为研究对象，系统探讨数字阅读偏好形成之内在动因与行为机制。', ['看看为啥 → 系统探讨内在动因', '年轻人 → 当代青年受众']],
  ['Noting study limitations', 'Our sample wasn’t huge, so we can’t generalize to everyone.', '我们找的人不够多，所以不能代表所有人。', '由于样本数量有限，本研究结论的普遍适用性还有待进一步验证。', '受限于样本规模与地域覆盖，本研究结论之跨群体外推效度尚具一定局限性。', ['人不够多 → 受限于样本规模', '不能代表所有人 → 外推效度尚具局限']],
  ['Recommending a colleague', 'Xiao Lin works super hard and always delivers great stuff.', '小林干活特别拼，交出来的东西一直很靠谱。', '林同事工作勤勉踏实，专业能力出色，历次项目表现均十分优异。', '林君履职恪尽职守、专业功底深厚，屡建实绩，实乃不可多得之优秀人才，特此郑重举荐。', ['干活拼 → 恪尽职守', '很靠谱 → 屡建实绩']],
  ['Welcoming international scholars', 'Glad you flew all this way to visit our university!', '真高兴你们大老远坐飞机来咱们学校交流！', '热烈欢迎远道而来的各位海外学者莅临我校访问交流。', '谨代表全校师生，向不远万里莅临敝校讲学交流之诸位国际学者致以诚挚欢迎。', ['咱们学校 → 敝校', '大老远来 → 不远万里莅临']],
  ['Reminding guests of museum rules', 'Please don’t use flash when taking photos of old paintings.', '拍古画的时候千万别开闪光灯啊。', '为了保护珍贵文物，馆内拍照请勿使用闪光灯。', '为妥善保护馆藏传世书画文物，展厅内严禁使用闪光灯摄录，敬请各位观众配合。', ['千万别开 → 严禁使用', '古画 → 馆藏传世书画文物']],
  ['Giving constructive critique', 'Your essay has great ideas, just tighten the middle part.', '你作文想法挺好的，中间那段再精简点儿就更棒了。', '这篇文章的立意很新颖，如果中段论证能更紧凑一些就更好了。', '该文立意颇具新意，然中段论述略显松散，若能进一步凝练结构，必更臻完善。', ['想法挺好 → 立意颇具新意', '再精简点 → 进一步凝练结构']],
  ['Negotiating payment terms', 'Can we pay half now and the other half once it’s done?', '能不能先付一半，等做好了再付剩下那一半？', '请问是否可以采取首付五成、验收合格后结清尾款的方式？', '谨建议采用分期结算方案：签约之际拨付合同总额之半数，项目验收达标后十个工作日内结清余款。', ['先付一半 → 签约拨付半数', '做好再付 → 验收达标后结清余款']],
  ['Highlighting cultural heritage', 'Old crafts are super precious—we shouldn’t let them vanish.', '老手艺太珍贵了，可不能让它们失传了。', '传统非遗技艺十分珍贵，我们应当重视保护与传承。', '非物质文化遗产承载深厚历史底蕴，亟须推动活态传承与创造性转化，方不致湮没于时代洪流。', ['老手艺 → 非物质文化遗产', '别失传 → 推动活态传承']],
  ['Reporting a scientific breakthrough', 'The team finally cracked the battery problem after three years!', '团队折腾了三年，总算把电池难题搞定了！', '经过三年攻关，科研团队终于在新型电池技术上取得重要突破。', '历时三载潜心攻关，该科研课题组终在固态电池核心材料领域实现重大原始创新突破。', ['折腾三年 → 历时三载潜心攻关', '搞定了 → 实现重大突破']],
  ['Closing a formal job application', 'Hope I can get an interview chance—looking forward to hearing back!', '希望能给我个面试机会，等你们好消息啊！', '非常期待能有机会参加面试，进一步展示我的能力，静候回复。', '素仰贵司宏图伟业，深盼获赐面谈良机，以尽绵薄之力；谨呈履历，静候佳音。', ['等好消息 → 静候佳音', '给我机会 → 获赐面谈良机']],
];

export const EXPANDED_REGISTER_TRANSFORMATIONS: RegisterSentenceTransform[] = [
  ...REGISTER_TRANSFORMATIONS,
  ...EXTRA_TRANSFORMS.map(([scenario, english, casual, polite, formal, keyShifts], idx) => ({
    id: `tf-ext-${idx}`,
    scenario,
    english,
    casual,
    casualPinyin: py(casual),
    polite,
    politePinyin: py(polite),
    formal,
    formalPinyin: py(formal),
    keyShifts,
  })),
];

// ============================================================================
// ACADEMIC CHINESE: 40 REUSABLE FRAMES (10 per domain) + 1,200+ HSK 5–9 TERMS
// ============================================================================

type CompactFrameTuple = [string, string, string, string]; // [frame, functionLabel, example, english]

const EXTRA_ACADEMIC_FRAMES: Record<AcademicDomainTrack['id'], CompactFrameTuple[]> = {
  politics: [
    ['从制度层面来看，……亟须进一步健全与完善', 'Diagnosing institutional gaps', '从制度层面来看，基层应急响应机制亟须进一步健全与完善。', 'From an institutional standpoint, grassroots emergency response mechanisms urgently need refinement.'],
    ['坚持以……为导向，统筹推进……改革', 'Stating guiding policy principles', '坚持以民生需求为导向，统筹推进医疗与养老协同改革。', 'Guided by public livelihood needs, coordinate healthcare and eldercare reforms holistically.'],
    ['……不仅关乎……，更直接影响社会公信力', 'Highlighting civic stakes', '政务公开不仅关乎行政效率，更直接影响政府公信力。', 'Open governance affects not only administrative efficiency, but directly shapes public trust.'],
    ['通过建立……长效机制，切实保障……', 'Proposing durable governance solutions', '通过建立跨部门数据共享长效机制，切实保障公共服务均等化。', 'By building a durable inter-agency data-sharing mechanism, safeguard equitable public services.'],
    ['在依法治理框架下，明确各方权责边界', 'Defining legal accountability', '在依法治理框架下，明确平台企业与监管机构的权责边界。', 'Within a law-based governance framework, clarify rights and duties of platforms and regulators.'],
    ['广泛吸纳公众参与，提升政策制定的科学性与透明度', 'Advocating participatory policy', '在城市更新规划中广泛吸纳公众参与，提升决策科学性与透明度。', 'Broadly engage public input in urban renewal to raise scientific rigor and transparency.'],
    ['针对当前存在的……突出短板，相关部门拟采取……', 'Addressing acute policy bottlenecks', '针对当前存在的乡村师资短板，教育部门拟采取定向培养扶持政策。', 'Addressing acute rural teacher shortages, education authorities plan targeted training incentives.'],
    ['归根结底，现代治理的核心在于实现效率与公平的有机统一', 'Closing a governance argument', '归根结底，现代治理的核心在于实现行政效率与社会公平的有机统一。', 'Ultimately, modern governance rests on uniting administrative efficiency with social equity.'],
  ],
  economics: [
    ['受……与……双重因素叠加影响，市场呈现……态势', 'Explaining compound market drivers', '受利率高企与能源波动双重因素叠加影响，市场呈现审慎观望态势。', 'Weighed down by high rates and energy swings, markets adopted a cautious stance.'],
    ['……正逐步成为拉动经济增长的新引擎', 'Identifying emerging growth engines', '绿色制造与数字服务正逐步成为拉动区域经济增长的新引擎。', 'Green manufacturing and digital services are emerging as new engines of regional growth.'],
    ['在稳增长与防风险之间把握好宏观政策节奏', 'Discussing policy calibration', '财政与货币部门需在稳增长与防风险之间把握好政策节奏。', 'Fiscal and monetary authorities must calibrate policy pace between steady growth and risk control.'],
    ['……的边际效应正在递减，亟待通过……培育新动能', 'Analyzing structural inflection points', '传统要素投入的边际效应正在递减，亟待通过技术创新培育新动能。', 'Marginal returns on traditional inputs are diminishing, calling for innovation-driven momentum.'],
    ['随着产业链向高附加值环节攀升，企业盈利结构持续优化', 'Describing industrial upgrading', '随着产业链向高附加值环节攀升，本土制造企业盈利结构持续优化。', 'As supply chains climb toward higher value-added links, domestic firms’ margins steadily improve.'],
    ['短期内……或面临下行压力，但中长期基本面依然稳健', 'Separating short-term vs long-term outlook', '短期内消费电子或面临周期性压力，但中长期基本面依然稳健。', 'Consumer electronics may face near-term cyclical pressure, yet medium-term fundamentals stay sound.'],
    ['优化营商环境有助于降低制度性交易成本、激发微观主体活力', 'Linking reform to enterprise vitality', '持续优化营商环境有助于降低制度性交易成本，激发中小企业活力。', 'Improving the business environment cuts institutional transaction costs and energizes SMEs.'],
    ['据测算，若……每提升一个百分点，预计将带动……增长', 'Presenting quantitative projections', '据测算，研发投入强度每提升一个百分点，预计将带动高技术出口显著增长。', 'Estimates show each percentage-point rise in R&D intensity drives marked high-tech export growth.'],
  ],
  ir: [
    ['各方应秉持相互尊重、平等互利原则，妥善管控分歧', 'Calling for constructive diplomacy', '各方应秉持相互尊重、平等互利原则，通过对话妥善管控分歧。', 'All sides should uphold mutual respect and equality to manage differences constructively.'],
    ['在百年变局与全球供应链重构背景下，……显得尤为紧迫', 'Contextualizing global shifts', '在全球供应链重构背景下，加强区域互联互通合作显得尤为紧迫。', 'Amid global supply-chain realignment, regional connectivity cooperation has grown especially urgent.'],
    ['……议题超越国界，任何单一国家均难以独善其身', 'Arguing for multilateral action', '气候治理与生物多样性议题超越国界，任何单一国家均难以独善其身。', 'Climate and biodiversity transcend borders; no single nation can address them alone.'],
    ['此项倡议旨在弥合……赤字，为区域稳定注入确定性', 'Framing diplomatic initiatives', '此项合作倡议旨在弥合信任赤字，为亚太区域稳定注入更多确定性。', 'This initiative aims to bridge trust deficits and inject stability into the Asia-Pacific.'],
    ['双方一致同意建立常态化对话机制，推进务实合作落地', 'Reporting summit outcomes', '双方一致同意建立能源转型常态化对话机制，推进务实合作项目落地。', 'Both sides agreed to set up a regular energy-transition dialogue to advance concrete projects.'],
    ['在维护多边贸易体制权威性的同时，照顾发展中国家合理关切', 'Balancing global equity', '世贸组织改革应在维护多边权威的同时，充分照顾发展中国家合理关切。', 'WTO reform should uphold multilateral authority while addressing developing nations’ concerns.'],
    ['人文交流与青年互访是夯实双边关系民意基础的关键纽带', 'Emphasizing public diplomacy', '高校联合培养与青年互访是夯实双边关系民意基础的关键纽带。', 'Joint university programs and youth exchanges form vital bonds anchoring bilateral ties.'],
    ['展望未来，唯有以对话消弭误判、以合作取代对抗，方能行稳致远', 'Concluding an IR briefing', '展望未来，唯有以对话消弭误判、以合作取代对抗，国际秩序方能行稳致远。', 'Looking ahead, only replacing confrontation with dialogue and cooperation ensures lasting stability.'],
  ],
  research: [
    ['既往研究多聚焦于……，而对……的机制探讨仍显不足', 'Establishing a literature gap', '既往研究多聚焦于词汇量统计，而对语境搭配习得机制的探讨仍显不足。', 'Prior work focused largely on vocabulary counts, leaving contextual collocation mechanisms underexplored.'],
    ['为检验上述假设，本研究选取……作为样本并构建了……模型', 'Describing empirical design', '为检验上述假设，本研究选取五百名学习者作为样本并构建了追踪回归模型。', 'To test these hypotheses, this study sampled 500 learners and built a longitudinal regression model.'],
    ['稳健性检验表明，核心变量之间的正向关系在多种设定下依然成立', 'Reporting robustness checks', '稳健性检验表明，每日分级阅读时长与记忆留存率的正向关系依然成立。', 'Robustness checks confirm the positive link between daily graded reading and retention holds across specs.'],
    ['与已有文献相比，本文的边际贡献主要体现在以下三个方面', 'Stating scholarly contribution', '与已有文献相比，本文的边际贡献主要体现在语料构建、算法验证与教学应用三方面。', 'Relative to prior literature, this paper’s marginal contributions lie in corpus design, validation, and pedagogy.'],
    ['需要指出的是，……仅揭示了统计相关性，因果推断仍需进一步实验验证', 'Practicing methodological rigor', '需要指出的是，横截面数据仅揭示了相关性，因果推断仍需对照实验验证。', 'Notably, cross-sectional data reveal only correlation; causal inference requires controlled experiments.'],
    ['受限于样本覆盖范围，后续研究可引入跨文化对照数据加以拓展', 'Addressing limitations & future work', '受限于单一地区样本，后续研究可引入多语种学习者对照数据加以拓展。', 'Limited to one region, future studies can expand using cross-linguistic learner control groups.'],
    ['本研究在理论上丰富了……框架，在实践上为……提供了可操作路径', 'Connecting theory to practice', '本研究在理论上丰富了二语习得框架，在实践上为智能词典设计提供了可行路径。', 'Theoretically this enriches SLA frameworks, and practically it guides smart dictionary design.'],
    ['通过交叉对比定性访谈与定量编码结果，本文得出如下核心发现', 'Synthesizing mixed methods', '通过交叉对比深度访谈与定量测试结果，本文得出如下三项核心发现。', 'Cross-checking in-depth interviews against quantitative test scores yields three core findings.'],
  ],
};

interface DomainRule {
  id: AcademicDomainTrack['id'];
  enPattern: RegExp;
  zhPattern: RegExp;
  collocationPrefixes: string[];
  exampleTemplate: (term: string, gloss: string) => { zh: string; en: string };
}

const DOMAIN_MINING_RULES: DomainRule[] = [
  {
    id: 'politics',
    enPattern: /\b(politic|govern|policy|state|law|legal|court|justice|constitut|parliament|minister|legislat|democra|civic|public|administ|regime|reform|elect|vote|citizen|sovereign|official|bureaucr|authorit|welfare|regulat|corrupt|party|rights|bill|decree|statute|civil|jurisdict|municip|governor)\b/i,
    zhPattern: /^(政|治|法|宪|公|民|官|党|议|审|税|律|权|制|督|廉|纪|委|府|厅|署)/,
    collocationPrefixes: ['完善', '推进', '加强', '落实'],
    exampleTemplate: (term, gloss) => ({
      zh: `在现代公共治理讨论中，“${term}”是评估政策落实与制度效能的重要概念。`,
      en: `In modern public-governance discourse, "${term}" (${gloss}) is a key concept for evaluating policy execution.`,
    }),
  },
  {
    id: 'economics',
    enPattern: /\b(econom|financ|market|trade|bank|invest|capital|tax|budget|price|cost|profit|inflat|debt|credit|currency|stock|share|asset|gdp|export|import|tariff|subsid|monopol|fiscal|monetary|wealth|income|wage|industr|supply|demand|consum|enterprise|commerc|fund|revenue|loan|bond|interest rate|audit|account)\b/i,
    zhPattern: /^(经|财|金|商|贸|市|资|产|税|股|债|汇|贷|银|企|销|购|盈|亏|价|利|融)/,
    collocationPrefixes: ['促进', '优化', '稳定', '扩大'],
    exampleTemplate: (term, gloss) => ({
      zh: `最新宏观经济报告重点分析了“${term}”对产业结构升级与市场预期的长期影响。`,
      en: `The latest macroeconomic report examines the long-term impact of "${term}" (${gloss}) on industrial upgrading and market expectations.`,
    }),
  },
  {
    id: 'ir',
    enPattern: /\b(internation|diploma|foreign|treaty|summit|allian|embassy|ambassador|border|global|world|peace|war|militar|security|nation|bilateral|multilateral|sanction|negotiat|conflict|cooperation|united nations|geopolit|strategy|strategic|overseas|cross-border|territory|crisis|refugee|sovereignty|alliance|dispute|pact|envoy)\b/i,
    zhPattern: /^(外|国|际|边|邦|盟|军|战|和|侨|洲|领|使|约|海|境|跨|联|球)/,
    collocationPrefixes: ['深化', '维护', '推动', '开展'],
    exampleTemplate: (term, gloss) => ({
      zh: `在本次国际关系专题研讨会上，与会代表围绕“${term}”深入交换了看法。`,
      en: `At this international-relations symposium, delegates exchanged in-depth views on "${term}" (${gloss}).`,
    }),
  },
  {
    id: 'research',
    enPattern: /\b(research|study|theor|method|analy|data|statist|experiment|hypothes|sample|model|variable|academic|scholar|journal|thesis|dissertat|empiric|logic|concept|principle|evidence|proof|verif|measure|observ|survey|scienc|scientif|disciplin|literat|citat|abstract|conclus|infer|factor|index|correlat|phenomenon|system|structur|mechanism|criteri|evaluat|assess|paradigm)\b/i,
    zhPattern: /^(研|学|论|理|数|统|实|验|假|样|模|变|科|证|测|观|调|析|概|辑|评|刊|著)/,
    collocationPrefixes: ['开展', '建立', '验证', '探讨'],
    exampleTemplate: (term, gloss) => ({
      zh: `本文在第二章通过严谨的数据分析，系统阐释了“${term}”在整体框架中的核心作用。`,
      en: `In Chapter Two, this paper systematically explains the core role of "${term}" (${gloss}) through rigorous analysis.`,
    }),
  },
];

function formatHskBand(hsk3: number, hsk2: number): string {
  const lvl = hsk3 > 0 ? hsk3 : hsk2 > 0 ? hsk2 : 7;
  return lvl >= 7 ? 'HSK 7–9' : `HSK ${lvl}`;
}

/**
 * Builds the expanded Academic Chinese corpus:
 * - Preserves all 24 curated flagship terms across Politics, Economics, IR, and Research
 * - Expands reusable Academic Sentence Frames to 40 (10 per domain)
 * - Mines 300+ verified HSK 4–9 terms per discipline from official hsk-vocab.json → 1,200+ total terms!
 */
export function buildFullAcademicDomains(fullVocab: HskVocabEntry[] | null): AcademicDomainTrack[] {
  const baseTracks: AcademicDomainTrack[] = ACADEMIC_DOMAINS.map((domain) => {
    const extraFrames: AcademicSentenceFrame[] = (EXTRA_ACADEMIC_FRAMES[domain.id] || []).map(
      ([frame, functionLabel, example, english]) => ({
        frame,
        pinyin: py(frame.replace(/……/g, ' ... ')),
        functionLabel,
        example,
        english,
      })
    );
    return {
      ...domain,
      terms: [...domain.terms],
      frames: [...domain.frames, ...extraFrames],
    };
  });

  if (!fullVocab || fullVocab.length === 0) {
    return baseTracks;
  }

  // Pre-build a quick lookup of 4-char compounds for real collocation discovery
  const compoundList: string[] = [];
  for (const e of fullVocab) {
    if (e.simplified.length >= 3 && e.simplified.length <= 5) {
      compoundList.push(e.simplified);
    }
  }

  const TARGET_PER_DOMAIN = 310;
  const assignedGlobally = new Set<string>();
  for (const d of baseTracks) {
    for (const t of d.terms) assignedGlobally.add(t.term);
  }

  // Filter candidate academic HSK words (2–4 chars, prefer HSK 4–9, clean meanings)
  const pool = fullVocab.filter((e) => {
    const w = e.simplified;
    if (w.length < 2 || w.length > 4) return false;
    if (!/^[\u4e00-\u9fff]+$/.test(w)) return false;
    if (assignedGlobally.has(w)) return false;
    const lvl = e.hsk3 > 0 ? e.hsk3 : e.hsk2 > 0 ? e.hsk2 : 7;
    if (lvl < 3) return false;
    if (/surname|variant of|idiom|CL:/i.test(e.meaning)) return false;
    return e.meaning.trim().length >= 3;
  });

  // Sort higher-utility HSK 5–7 words before obscure entries
  const rankLevel = (e: HskVocabEntry) => {
    const l = e.hsk3 > 0 ? e.hsk3 : e.hsk2 > 0 ? e.hsk2 : 7;
    if (l === 6) return 1;
    if (l === 5) return 2;
    if (l === 7) return 3;
    if (l === 4) return 4;
    return 5;
  };
  pool.sort((a, b) => rankLevel(a) - rankLevel(b));

  // Pass 1: Strict English + Chinese domain matching (round-robin across the 4 domains so none starves)
  const domainBuckets: Record<AcademicDomainTrack['id'], HskVocabEntry[]> = {
    politics: [],
    economics: [],
    ir: [],
    research: [],
  };

  for (const entry of pool) {
    const scores = DOMAIN_MINING_RULES.map((rule) => {
      let s = 0;
      if (rule.enPattern.test(entry.meaning)) s += 3;
      if (rule.zhPattern.test(entry.simplified)) s += 2;
      return { id: rule.id, score: s };
    }).sort((a, b) => b.score - a.score);

    if (scores[0].score >= 2) {
      const winner = scores[0].id;
      if (domainBuckets[winner].length < TARGET_PER_DOMAIN) {
        domainBuckets[winner].push(entry);
        assignedGlobally.add(entry.simplified);
      }
    }
  }

  // Pass 2: If any domain still has < 300 entries, top up with high-register HSK 5–9 analytical nouns/verbs matching its broader semantic signals
  const BROAD_FALLBACK: Record<AcademicDomainTrack['id'], RegExp> = {
    politics: /(政|法|民|公|治|权|制|社|官|管|审|规|律|厅|部|委|纪|廉|责|护|序)/,
    economics: /(经|财|金|产|市|贸|资|企|商|价|税|销|购|融|银|贷|盈|利|费|工|农|业|耗|效)/,
    ir: /(国|外|际|海|军|战|和|盟|边|界|洲|使|约|跨|联|球|防|域|迁|航|港|陆|洋)/,
    research: /(学|研|论|理|数|实|验|科|术|析|测|观|证|据|系|构|型|因|素|率|度|维|谱|项)/,
  };

  for (const rule of DOMAIN_MINING_RULES) {
    const bucket = domainBuckets[rule.id];
    if (bucket.length >= TARGET_PER_DOMAIN) continue;
    for (const entry of pool) {
      if (bucket.length >= TARGET_PER_DOMAIN) break;
      if (assignedGlobally.has(entry.simplified)) continue;
      if (BROAD_FALLBACK[rule.id].test(entry.simplified)) {
        bucket.push(entry);
        assignedGlobally.add(entry.simplified);
      }
    }
  }

  // Materialize AcademicTerm objects
  for (const track of baseTracks) {
    const rule = DOMAIN_MINING_RULES.find((r) => r.id === track.id)!;
    const entries = domainBuckets[track.id];

    entries.forEach((entry, idx) => {
      const term = entry.simplified;
      const cleanEnglish = entry.meaning
        .replace(/\([^)]*\)/g, '')
        .split(';')
        .slice(0, 2)
        .map((s) => s.trim())
        .filter(Boolean)
        .join('; ') || entry.meaning;

      const shortGloss = cleanEnglish.split(/[;,]/)[0].trim();

      // Find up to 2 genuine compounds containing this term, otherwise clean domain collocations
      const realMatches: string[] = [];
      for (const comp of compoundList) {
        if (comp !== term && comp.includes(term)) {
          realMatches.push(comp);
          if (realMatches.length >= 2) break;
        }
      }
      const p1 = rule.collocationPrefixes[idx % rule.collocationPrefixes.length];
      const p2 = rule.collocationPrefixes[(idx + 1) % rule.collocationPrefixes.length];
      const collocations =
        realMatches.length >= 2
          ? realMatches
          : realMatches.length === 1
            ? [realMatches[0], `${p1}${term}`]
            : [`${p1}${term}`, `${p2}${term}`];

      const ex = rule.exampleTemplate(term, shortGloss);
      const academicTerm: AcademicTerm = {
        term,
        pinyin: entry.pinyin || pyWord(term),
        english: cleanEnglish,
        hskBand: formatHskBand(entry.hsk3, entry.hsk2),
        collocations,
        example: ex.zh,
        examplePinyin: py(ex.zh),
        exampleEnglish: ex.en,
      };
      track.terms.push(academicTerm);
    });
  }

  return baseTracks;
}
