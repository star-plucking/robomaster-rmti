export const traitLabels = {
  assault: "改局欲",
  mobility: "机动欲",
  precision: "窗口感",
  automation: "系统脑",
  resource: "经营感",
  support: "辅助欲",
  stability: "稳定性",
  spectacle: "节目效果",
  meta: "场外感",
  chaos: "混沌值",
};

export const questions = [
  { id: 1, trait: "assault", prompt: "看比赛时，我最容易共鸣的不是运营拉扯，而是有人突然站出来把局面硬改了。" },
  { id: 2, trait: "mobility", prompt: "一张图如果有飞坡、台阶、隧道、起伏路，我第一反应通常是“这里能不能整点骚的路子”。" },
  { id: 3, trait: "precision", prompt: "比起持续磨血，我更迷恋那种抓住一个窗口、一个角度、一下直接打穿的感觉。" },
  { id: 4, trait: "automation", reverse: true, prompt: "就算有算法方案，我很多时候还是更信训练量、手感和人当场打出来的东西。" },
  { id: 5, trait: "resource", prompt: "我看一场 RM 时，会不自觉盯着资源链、机制点、兑换效率，而不只是看谁在对枪。" },
  { id: 6, trait: "support", prompt: "如果我做的东西能让全队都舒服很多，就算镜头不在我这，我也会觉得很值。" },
  { id: 7, trait: "stability", prompt: "面对两个方案时，我往往更愿意选那个实战里大概率不会突然抽风的。" },
  { id: 8, trait: "spectacle", reverse: true, prompt: "一个构型就算再帅，只要维护地狱、调试地狱，我通常都会立刻冷静下来。" },
  { id: 9, trait: "meta", prompt: "在我眼里，规则组、裁判系统、论坛、镖群这些东西，本来就是比赛的一部分。" },
  { id: 10, trait: "chaos", reverse: true, prompt: "如果一个设计最大的优点只是能制造名场面和高血压，我通常不会把它当成真正成功。" },
  { id: 11, trait: "assault", prompt: "真让我选一个位置，我更想做那个在关键时刻站出来背锅也改局的人。" },
  { id: 12, trait: "mobility", reverse: true, prompt: "比起奇怪地形和骚路线，我更喜欢一台车在常规路线里稳定、直接、持续地干活。" },
  { id: 13, trait: "precision", prompt: "我会对吊射、偷角度、远程打点、关键命中这种低频高收益操作特别上头。" },
  { id: 14, trait: "automation", prompt: "比起让人反复练到肌肉记忆，我更想先想办法让系统自己会走、会看、会打。" },
  { id: 15, trait: "resource", prompt: "看到队伍只顾正面火拼、不管工程、不管机制时，我会有一种替他们难受的感觉。" },
  { id: 16, trait: "support", prompt: "我并不排斥当‘全队离不开但平时不显眼’的那个角色，甚至会觉得这很 RM。" },
  { id: 17, trait: "stability", prompt: "我对“先稳定跑完，再谈上限”这句话的认可度通常比队里大多数人都高。" },
  { id: 18, trait: "spectacle", prompt: "夸张机构、轮腿、大饼、离谱飞镖、神秘哨兵，这些东西对我来说有种天然吸引力。" },
  { id: 19, trait: "meta", reverse: true, prompt: "我更愿意聊一台车怎么打、怎么修、怎么练，而不是先聊规则生态和社区风向。" },
  { id: 20, trait: "chaos", prompt: "只要一个东西能制造名场面、信息差或者经典高血压，我通常不会觉得它完全失败。" },
  { id: 21, trait: "meta", reverse: true, prompt: "对我来说，一个赛季真正开始还是得看车和实战，规则讨论本身通常没那么让我兴奋。" },
  { id: 22, trait: "support", prompt: "如果我做的是那种没人会专门夸、但少了就全队都难受的东西，我也能接受，甚至会有点享受。" },
  { id: 23, trait: "stability", prompt: "我会对“这玩意去年也这么炸过一次”这类历史问题特别警惕，不太信玄学复活。" },
  { id: 24, trait: "chaos", reverse: true, prompt: "有些方案就算偶尔能整出奇效，只要太像事故源，我通常还是会想尽快砍掉。" },
  { id: 25, trait: "meta", prompt: "我会认真看传承文档、论坛帖子、群聊口口相传的老梗，因为我知道里面往往藏着真东西。" },
  { id: 26, trait: "resource", prompt: "比起把一台车做到极致，我有时更关心整支队伍的资源和时间到底能不能支撑这个版本。" },
  { id: 27, trait: "automation", reverse: true, prompt: "哨兵、雷达、自主决策这些方向就算很帅，我也不一定会天然觉得它们比传统有人系统更高级。" },
  { id: 28, trait: "meta", reverse: true, prompt: "一个人就算主要聊车、聊结构、聊实战，不太聊规则和社区，我也不会觉得他不懂 RM。" },
  { id: 29, trait: "resource", prompt: "我会觉得一个队伍真正的强度，不只在正面火力，也在工程、补给、兑换和整套流程有没有闭环。" },
  { id: 30, trait: "precision", prompt: "我很能接受平时存在感不高，但只要给我几次关键出手机会，就必须把价值打满。" },
  { id: 31, trait: "assault", prompt: "如果必须有人顶着压力在正面把事情做完，我通常不太想把这个活完全交给别人。" },
  { id: 32, trait: "stability", prompt: "我会欣赏那种不花哨但能稳定训练、稳定维护、稳定上场的标准主力。" },
];

const baseTraits = {
  hero: { assault: 96, mobility: 44, precision: 74, automation: 12, resource: 10, support: 10, stability: 50, spectacle: 72, meta: 4, chaos: 36 },
  infantry: { assault: 84, mobility: 70, precision: 52, automation: 14, resource: 18, support: 24, stability: 68, spectacle: 42, meta: 4, chaos: 34 },
  sentry: { assault: 48, mobility: 30, precision: 66, automation: 86, resource: 10, support: 42, stability: 54, spectacle: 44, meta: 8, chaos: 34 },
  engineer: { assault: 10, mobility: 48, precision: 30, automation: 34, resource: 100, support: 82, stability: 84, spectacle: 30, meta: 10, chaos: 12 },
  aerial: { assault: 62, mobility: 90, precision: 70, automation: 20, resource: 10, support: 46, stability: 26, spectacle: 84, meta: 8, chaos: 60 },
  dart: { assault: 82, mobility: 4, precision: 100, automation: 32, resource: 8, support: 14, stability: 52, spectacle: 58, meta: 8, chaos: 34 },
  radar: { assault: 10, mobility: 2, precision: 68, automation: 70, resource: 16, support: 96, stability: 82, spectacle: 14, meta: 42, chaos: 12 },
  hidden: { assault: 8, mobility: 0, precision: 44, automation: 32, resource: 34, support: 50, stability: 60, spectacle: 40, meta: 84, chaos: 40 },
};

function mix(baseKey, overrides) {
  return { ...baseTraits[baseKey], ...overrides };
}

export const types = [
  {
    code: "CORE-H",
    family: "Hero",
    familyLabel: "英雄系",
    name: "经典英雄",
    subtitle: "我要站在最亮的位置，把最硬的东西亲手拆掉。",
    description:
      "你像那种标准意义上的主核位。你相信关键任务必须有人顶上去做，也愿意承担那种高压、显眼、失误代价极大的位置。你的风格不一定最花，但一定很正面，也很有压迫感。你很容易成为队里默认会被寄予厚望的人，哪怕嘴上说着别压力我，真到关键回合你还是会下意识往前站。",
    strengths: ["存在感极强，能扛住正面压力", "擅长关键时刻完成建筑破点", "天然具备主核气质"],
    risks: ["容错低，状态不好时反噬明显", "容易背负过高期待", "一旦受限会显得整队都卡手"],
    motto: "关键点不给我，难道给空气吗？",
    traits: mix("hero", { stability: 52, spectacle: 76, chaos: 44 }),
  },
  {
    code: "LEAP-H",
    family: "Hero",
    familyLabel: "英雄系",
    name: "轮腿英雄",
    subtitle: "重炮也可以像刺客一样进场。",
    description:
      "你不是传统意义上老老实实压阵地的人。你会天然追求越障、突入、奇角度和动态压制，喜欢把大体量火力和出其不意的路径揉到一起。你很迷人，也很吓人。别人看你方案的时候，经常会在‘这玩意太帅了’和‘这东西真能活到检录吗’之间反复横跳。",
    strengths: ["地形利用能力强", "擅长非常规进场和突袭", "高上限，容易制造名场面"],
    risks: ["稳定性和维护压力更大", "对驾驶与整机协同要求极高", "容易从高光滑向高血压"],
    motto: "谁说英雄只能慢慢开过去？",
    traits: mix("hero", { mobility: 88, spectacle: 90, stability: 30, chaos: 68 }),
  },
  {
    code: "LOFT-H",
    family: "Hero",
    familyLabel: "英雄系",
    name: "吊射英雄",
    subtitle: "你看见的是遮挡，我看见的是角度。",
    description:
      "你有很强的窗口意识和地图理解。你不一定迷恋最直接的对撞，更擅长寻找别人没注意到的射线、落点和偷伤害空间。你给人的感觉通常是冷静、刁钻，而且很会算。你不是那种一直高声宣布自己要改局的人，但常常会在别人没反应过来时，安安静静把伤害记到账上。",
    strengths: ["角度理解强", "节奏耐心足", "能在低频出手中打出高收益"],
    risks: ["过于依赖空间和视野条件", "存在感容易被误判为不够主动", "窗口没抓住会显得很亏"],
    motto: "别急，你的基地已经在掉血了。",
    traits: mix("hero", { assault: 76, precision: 94, stability: 58, spectacle: 64, chaos: 38 }),
  },
  {
    code: "OMNI-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "全向步兵",
    subtitle: "我可能不是最离谱的那台，但我永远能上场。",
    description:
      "你是那种很传统、很耐看的执行型人格。你讲究平衡、可靠和泛用，不迷信花招，也不排斥升级。别人会觉得你不够炸裂，但真的打起来时，大家最容易放心把任务交给你。你很像那种平时讨论度不一定最高、但每次复盘都很难挑出大毛病的标准答案。",
    strengths: ["泛用性高", "适应大多数队伍体系", "稳定度好，学习成本可控"],
    risks: ["节目效果不足", "在极端版本里压迫感不够", "容易被更激进的构型抢走风头"],
    motto: "先别整活，先把这局打赢。",
    traits: mix("infantry", { stability: 74, spectacle: 34, chaos: 28 }),
  },
  {
    code: "MECA-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "麦轮步兵",
    subtitle: "成熟、老练、能打，属于队伍里的常规答案。",
    description:
      "你是那种看起来不夸张，但一旦进入实战就很顺手的人。你重视成熟方案、维护成本和整体适配，偏爱那种‘练得出来、修得回来、打得出去’的东西，是标准的主力选手气质。你不太会被一句‘这个上限更高’轻易带跑，因为你知道 RM 里能稳定练出来的上限，往往比纸面神话更值钱。",
    strengths: ["成熟方案多，维护和训练路径清晰", "机动与控制较均衡", "常常是体系里的稳定主力"],
    risks: ["个性不够张扬", "容易被误以为缺乏创造力", "极限上限未必最顶"],
    motto: "成熟不是保守，是知道怎么赢。",
    traits: mix("infantry", { mobility: 68, stability: 70, spectacle: 40, precision: 62 }),
  },
  {
    code: "SPIN-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "舵轮步兵",
    subtitle: "能动起来的地方，我就不想站着挨打。",
    description:
      "你是典型的对抗派。你很在意底盘运动表现、规避能力和正面缠斗中的姿态优势。你对‘能不能更快一点、更绕一点、更不讲理一点’这件事有执念，天生就适合成为火线上的麻烦制造者。你眼里的爽点不是静态参数多漂亮，而是对面瞄了半天还是觉得你这东西怎么这么烦。",
    strengths: ["对抗感强，正面拉扯能力好", "更适合高动态规避", "容易打出强烈的压迫感"],
    risks: ["维护和调校复杂", "对队员适配要求更高", "很容易从帅变成翻车"],
    motto: "你以为我在转，其实我在活。",
    traits: mix("infantry", { mobility: 84, assault: 84, spectacle: 70, stability: 42, chaos: 72 }),
  },
  {
    code: "HYBR-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "半舵混合步兵",
    subtitle: "我不想在一个答案里过一辈子。",
    description:
      "你不太相信纯粹路线，天然喜欢折中、拼接和兼顾。你会想尽办法把多个优点揉进同一台车里，是标准的‘都想要一点’人格。你有很强的工程野心，也有很强的取舍痛苦。你的人生很像在做 trade-off 表，但往往做到最后还是会忍不住说一句，不能再多塞一点吗。",
    strengths: ["兼顾多种能力", "适合针对特殊队伍需求定制", "创新空间很大"],
    risks: ["容易顾此失彼", "调参和维护成本高", "很吃团队整体理解"],
    motto: "不是摇摆，是我全都要。",
    traits: mix("infantry", { mobility: 78, spectacle: 66, stability: 44, chaos: 60 }),
  },
  {
    code: "WALK-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "轮腿步兵",
    subtitle: "地图不是限制，是我发挥想象力的素材。",
    description:
      "你很难忍受平平无奇的进场方式。你会天然被高通过、飞坡、突袭、回防和立体机动吸引，喜欢把整张图的路径都重写一遍。你是‘高光片段制造机’，也是队伍稳定性的终极试炼。只要地图上有一条别人觉得不该走的路，你就会天然觉得那条路多半就是给你准备的。",
    strengths: ["地形通过能力极强", "能打出极高机动压迫", "非常适合奇袭和回防"],
    risks: ["稳定性和维护压力都大", "高度依赖整机协同", "从精彩到摔车只差一点点"],
    motto: "规则写了路，不代表我必须按路走。",
    traits: mix("infantry", { mobility: 96, spectacle: 90, stability: 24, chaos: 86 }),
  },
  {
    code: "TUNL-I",
    family: "Infantry",
    familyLabel: "步兵系",
    name: "大饼步兵",
    subtitle: "别人看见障碍，我看见入口。",
    description:
      "你是奇袭派、整活派、空间缝隙派。你非常相信尺寸、姿态和地图小门道能够带来战略价值，也很乐意为了那一点点特殊通路把整台车做成别人看不懂的样子。你有点疯，但疯得有逻辑。你最像那种会把一条本来只存在于规则边角和场地图纸里的缝，硬生生玩成战术路线的人。",
    strengths: ["善于利用特殊地图结构", "奇袭和路径设计能力强", "辨识度极高"],
    risks: ["适配范围受地图和赛季影响大", "容易被当成节目效果工程", "一旦路线被看穿收益会骤降"],
    motto: "你堵的是正门，我走的是系统缝隙。",
    traits: mix("infantry", { mobility: 88, precision: 76, spectacle: 92, stability: 30, chaos: 80 }),
  },
  {
    code: "HOLD-S",
    family: "Sentry",
    familyLabel: "哨兵系",
    name: "固定炮台哨兵",
    subtitle: "我不一定会走，但你最好别进我的区。",
    description:
      "你是典型的据点人格。你对区域控制、压制火力和固定防线有天然偏好，宁愿把一个点做成绞肉机，也不愿意四处乱跑。你给人的感觉通常是冷硬、可靠，而且带一点老派防守美学。你可能不追求全场最酷的机动，但你会很在意‘这块地方从现在开始到底归谁说了算’。",
    strengths: ["守点压制能力强", "逻辑清晰，目标明确", "适合承担防守威慑"],
    risks: ["灵活度差", "对地图和路线变化适应慢", "容易被说成‘只会守家’"],
    motto: "进来试试，看是谁先难受。",
    traits: mix("sentry", { assault: 50, mobility: 14, stability: 76, spectacle: 38 }),
  },
  {
    code: "ROAM-S",
    family: "Sentry",
    familyLabel: "哨兵系",
    name: "巡游哨兵",
    subtitle: "最恐怖的不是炮台，是会自己找你的炮台。",
    description:
      "你是自动化浪漫的信徒。你不仅希望系统能打，还希望系统会自己走、自己找、自己判断。你偏爱那种一上线就像恐怖机器人一样到处给压力的存在，本质上非常迷恋自主性。你对这类系统的爱，通常伴随着一种复杂情感：明知道它最可能半夜闹鬼，但还是忍不住觉得它真帅。",
    strengths: ["自主导航与巡航压制强", "能主动制造地图压力", "观赏性和科技感都很高"],
    risks: ["系统复杂度高", "调试周期长", "出了问题就是全自动出事"],
    motto: "我不是被派过来的，我是自己来抓你的。",
    traits: mix("sentry", { mobility: 56, automation: 100, assault: 70, spectacle: 72, chaos: 54 }),
  },
  {
    code: "LEAP-S",
    family: "Sentry",
    familyLabel: "哨兵系",
    name: "轮腿哨兵",
    subtitle: "自动化已经够可怕了，结果它还能上台阶。",
    description:
      "你是那种会把哨兵做出威慑感的人。你不满足于它只是会巡航，你还想让它有更强通过、更高压迫和更离谱的机动性。你崇拜的是‘又聪明又能跑’的完全体，但也知道代价非常可观。你很像那种明知道风险列表已经写满一页，却还是会说一句，不试一下我真的不甘心。",
    strengths: ["机动和火力压制兼具", "科技感和威慑感都强", "容易成为全场关注焦点"],
    risks: ["稳定性更难保证", "摔一次就很有节目效果", "对软硬件协同要求极高"],
    motto: "当哨兵开始跨坎，你就知道事情不对了。",
    traits: mix("sentry", { mobility: 82, automation: 96, spectacle: 86, stability: 28, chaos: 76 }),
  },
  {
    code: "TUNL-S",
    family: "Sentry",
    familyLabel: "哨兵系",
    name: "大饼哨兵",
    subtitle: "我不一定跑得最快，但我能从你没想到的地方出现。",
    description:
      "你是哨兵系里的阴间路线派。你不满足于哨兵只是巡游、守点或者上台阶，而是会认真思考尺寸、低矮形态、特殊通道和场地图纸里的缝隙能不能变成自动化优势。你身上有一种很典型的 RM 气质：明知道这个东西看起来不像正常答案，但只要它能从奇怪地方冒出来制造压力，你就会觉得它值得认真讨论。相比轮腿哨兵的正面机动压迫，你更像是把哨兵做成了一个自动化地形漏洞。",
    strengths: ["能利用特殊通道和低矮形态", "自动化奇袭感强", "辨识度和心理压力都很高"],
    risks: ["非常吃规则、尺寸和场地条件", "路线一旦被针对收益会明显下降", "稳定性和维护难度都不低"],
    motto: "你以为这是障碍，我以为这是入口。",
    traits: mix("sentry", { mobility: 78, precision: 72, automation: 90, stability: 24, spectacle: 92, chaos: 86 }),
  },
  {
    code: "REBL-S",
    family: "Sentry",
    familyLabel: "哨兵系",
    name: "反贼哨兵",
    subtitle: "最可怕的敌人，是你自己配出来的敌人。",
    description:
      "你是那种极具黑色幽默的类型。你象征着一切自动化系统的反噬时刻，也提醒所有人‘智能’和‘稳定’从来不是一回事。你一出场，不管哪边的人都会瞬间清醒。你不是大家想测出来的结果，但很多队伍心里都知道，自己项目里多少藏着一点这个幽灵。",
    strengths: ["拥有史诗级的梗图潜力", "能让全队立刻重视安全设计", "永远不会被忘记"],
    risks: ["除了节目效果几乎没有别的好处", "高血压指数拉满", "一旦触发就是全队噩梦"],
    motto: "它确实会自动瞄准，只是没说瞄谁。",
    traits: mix("sentry", { automation: 84, stability: 8, spectacle: 96, chaos: 100, meta: 28 }),
  },
  {
    code: "CLAW-E",
    family: "Engineer",
    familyLabel: "工程系",
    name: "经典夹取工程",
    subtitle: "队伍富不富，很多时候就看我稳不稳。",
    description:
      "你是资源派、后勤派、流程派。你未必最爱站到火线上，但你对整套体系的经济命脉非常敏感，知道什么时候该夹、该运、该兑、该修。你是那种不一定最响，但离开之后大家立刻会慌的人。你很清楚 RM 不是只有对枪和高光，很多比赛其实早在资源链断没断、任务流顺不顺的时候就已经开始倾斜了。",
    strengths: ["资源链清晰，团队收益高", "任务导向明确", "典型的不可替代型角色"],
    risks: ["容易被低估存在感", "压力来自持续稳定执行", "一旦断链会连带整队节奏受损"],
    motto: "别急着打架，先把经济做起来。",
    traits: mix("engineer", { stability: 82, support: 80, spectacle: 30, chaos: 16 }),
  },
  {
    code: "GANT-E",
    family: "Engineer",
    familyLabel: "工程系",
    name: "龙门工程",
    subtitle: "工程的浪漫，有时候就是把一整套机构立起来。",
    description:
      "你有很强的结构审美。你会天然被大型机构、展开动作和那种‘一看就很工程’的设计打动，哪怕它不总是最适合当赛季。你身上有一种老派 RM 工程师的固执和浪漫。你不是不知道版本答案可能另有其人，你只是很难放下那种‘这套机构立起来真的很帅’的执念。",
    strengths: ["机构感强，辨识度高", "非常适合承载传承和故事性", "容易做出视觉冲击"],
    risks: ["未必最适配当前规则", "开发和维护成本高", "容易被评价为情怀先行"],
    motto: "你可以说它笨重，但你不能说它不工程。",
    traits: mix("engineer", { spectacle: 82, stability: 48, meta: 34, chaos: 40 }),
  },
  {
    code: "TRAK-E",
    family: "Engineer",
    familyLabel: "工程系",
    name: "越障工程",
    subtitle: "资源能不能做出来，很多时候先看路过不过得去。",
    description:
      "你非常务实，知道流程设计最终都要落到‘这台车到底能不能到现场’。你对通过性、跨坎、复杂地形和整车协调特别敏感，是标准的场景派工程人格。你不太爱空谈，爱跑全图。对你来说，很多宏大设想都得先过一道最朴素的问题：这玩意能不能真的开过去。",
    strengths: ["地形适应能力强", "能打通很多被忽略的流程问题", "非常看重实战可达性"],
    risks: ["开发重点容易分散", "为了通过性可能要牺牲别的指标", "经常在细节处吃掉大量时间"],
    motto: "先让我过去，后面的逻辑再说。",
    traits: mix("engineer", { mobility: 74, stability: 70, spectacle: 44, chaos: 24 }),
  },
  {
    code: "STRK-A",
    family: "Aerial",
    familyLabel: "无人机系",
    name: "火力无人机",
    subtitle: "我来一次，就要让全场知道我来过。",
    description:
      "你是标准的空中打击人格。你不满足于只是看，而是很在意进场后能不能瞬间打出压迫、收割和存在感。你对时间很敏感，也很相信强行改变战场视角这件事本身就有力量。你会天然觉得，很多地面上僵住的局，只差一个从天上下来的人把气氛彻底掀翻。",
    strengths: ["进场压迫感强", "空中视角天然稀缺", "容易带来短时间的战局反转"],
    risks: ["容错极低", "持续时间和资源限制明显", "一旦失误会留下极深印象"],
    motto: "上天不是为了看风景，是为了给地面添压力。",
    traits: mix("aerial", { assault: 84, support: 42, stability: 26, spectacle: 90 }),
  },
  {
    code: "SCOU-A",
    family: "Aerial",
    familyLabel: "无人机系",
    name: "视野无人机",
    subtitle: "高空不只是位置优势，还是信息优势。",
    description:
      "你比起自己打出多少伤害，更在意自己能不能让全队先看到、先知道、先反应。你是偏理性、偏辅助、偏战术价值的人，属于那种不抢镜头却很能改变镜头的人。你对自己的价值判断，往往不写在击杀数里，而写在队友有没有因为你而提早半秒做出正确决策。",
    strengths: ["视野和侦察价值极高", "擅长为队友创造先手", "配合属性强"],
    risks: ["个人高光不明显", "容易被误解成输出不够", "非常依赖团队联动兑现价值"],
    motto: "我看到的，比你以为的多得多。",
    traits: mix("aerial", { assault: 46, support: 90, precision: 78, stability: 34, spectacle: 62 }),
  },
  {
    code: "TIME-A",
    family: "Aerial",
    familyLabel: "无人机系",
    name: "时机型无人机",
    subtitle: "不在场的时候我在等，在场的时候我在改局。",
    description:
      "你是窗口主义者。你不追求全程在场，而是特别在意哪一秒出现最有价值。你有耐心，也有狠劲，知道好时机比长时长更重要，属于很会把有限资源打出最大收益的人。你不是拖延，你只是对“什么时候来才值”这件事特别苛刻。",
    strengths: ["时机判断优秀", "擅长卡关键节点介入", "有限出场也能打出高收益"],
    risks: ["非常吃整体战术配合", "进场错一拍收益就会大降", "需要很强的局势阅读能力"],
    motto: "早点来没意义，来对了才有意义。",
    traits: mix("aerial", { precision: 86, support: 60, stability: 40, spectacle: 76, chaos: 54 }),
  },
  {
    code: "PRES-A",
    family: "Aerial",
    familyLabel: "无人机系",
    name: "心理压力无人机",
    subtitle: "我未必要打中你，但我要让你一直惦记我。",
    description:
      "你最懂战场心理学。你知道有些威慑并不体现在伤害数字上，而体现在对方必须分神、必须抬头、必须重新站位。你不一定总是输出核心，却是情绪控制大师。你最喜欢的不是结算页，而是对面因为你开始乱看、乱躲、乱改节奏的那一刻。",
    strengths: ["心理震慑效果强", "能扰乱敌方节奏与注意力", "特别适合制造全场压迫感"],
    risks: ["收益不总是直观可见", "很依赖对手是否被你牵动", "容易被低估为‘只是吓人’"],
    motto: "你只要开始看天，我就已经赚到了。",
    traits: mix("aerial", { assault: 58, support: 70, spectacle: 94, chaos: 82 }),
  },
  {
    code: "CRSH-A",
    family: "Aerial",
    familyLabel: "无人机系",
    name: "坠落无人机",
    subtitle: "短短几秒钟，足以成为整场比赛的心理阴影。",
    description:
      "你是所有高机动高风险设计的反面教材，也是最经典的黑色幽默之一。你提醒所有人，浪漫、速度和现场环境之间从来不是童话关系。你一落地，全场气氛都会变。你是那种会在队史里被反复提起、并且每次提起都会自动附带现场画面的存在。",
    strengths: ["名场面制造能力无敌", "能让所有人瞬间重视安全性", "永远具备故事传播力"],
    risks: ["除了教育意义几乎没有收益", "对队伍士气打击极大", "可能直接改变比赛流程"],
    motto: "它飞过，只是没按原计划落下。",
    traits: mix("aerial", { stability: 4, spectacle: 100, meta: 32, chaos: 100 }),
  },
  {
    code: "STAB-D",
    family: "Dart",
    familyLabel: "飞镖系",
    name: "稳定飞镖",
    subtitle: "我的浪漫，就是把该中的镖稳定打中。",
    description:
      "你是精度至上主义者。你不迷信最夸张的制导方式，也不沉迷过度叙事，只相信命中率、重复性和结果可控。你的魅力在于安静、克制、但很可靠。你是那种会让人觉得没那么多戏，但关键时刻特别想把命运交给你的人。",
    strengths: ["命中率和复现性高", "开发目标明确", "关键时刻很让人安心"],
    risks: ["存在感可能不如更激进的路线", "不容易制造炫技感", "容易被误解成‘不够大胆’"],
    motto: "先打中，再谈梦想。",
    traits: mix("dart", { stability: 74, spectacle: 42, chaos: 24 }),
  },
  {
    code: "RACK-D",
    family: "Dart",
    familyLabel: "飞镖系",
    name: "镖架制导飞镖",
    subtitle: "飞镖飞得好，先看它是怎么被送出去的。",
    description:
      "你对发射过程本身有很强控制欲。你相信机构、镖架、发射链路和离手状态决定了成败的大半，是典型的过程派。你很少浮躁，偏爱把每一步都理顺。你不是最喜欢讲奇迹的人，你更喜欢把奇迹拆成一堆可以调、可以测、可以复现的工艺细节。",
    strengths: ["机构链路清晰", "便于系统性优化", "强调可控与工程完整性"],
    risks: ["有时会为了流程优雅牺牲激进上限", "对机构精度要求很高", "容易在机械细节里耗时过多"],
    motto: "不是镖自己会飞，是我把它送对了。",
    traits: mix("dart", { automation: 52, precision: 88, stability: 62, spectacle: 58 }),
  },
  {
    code: "GUID-D",
    family: "Dart",
    familyLabel: "飞镖系",
    name: "镖体制导飞镖",
    subtitle: "既然都已经飞出去了，那就让它继续受控。",
    description:
      "你天生不满足于保守方案。你喜欢更主动、更困难、更带未来感的路线，也愿意为那种‘如果真成了会非常帅’的方向付出巨大代价。你是飞镖系里最典型的野心家。你很像那种明知开发周期会把人逼疯，还是觉得不往前多走一步就对不起这个方向的人。",
    strengths: ["技术上限极高", "一旦成功极具辨识度", "拥有强烈的未来感与炫技感"],
    risks: ["难度极高，坑点极多", "开发周期长且不确定性大", "极易引发全员高血压"],
    motto: "只飞出去不够，我还想继续掌控它。",
    traits: mix("dart", { automation: 70, spectacle: 94, stability: 18, chaos: 84 }),
  },
  {
    code: "DUDD-D",
    family: "Dart",
    familyLabel: "飞镖系",
    name: "打不出来飞镖",
    subtitle: "最远的距离，是发射架到发射本身。",
    description:
      "你是经典的未竟之志。你代表所有‘理论上可以、现场上不去、实际上发不出’的遗憾时刻。你有一种非常 RM 的悲喜剧色彩，让人又想笑又笑不出来。你最狠的地方在于，大家往往都知道你不是不努力，而是努力最后停在了离成功只差一点、却永远过不去的地方。",
    strengths: ["教育意义巨大", "梗图和队史传播价值极高", "能逼大家正视工程闭环"],
    risks: ["实战价值接近于零", "情绪打击和赛场尴尬很重", "前期投入可能完全无法兑现"],
    motto: "别问，问就是还差最后一个小问题。",
    traits: mix("dart", { stability: 0, spectacle: 92, meta: 36, chaos: 96 }),
  },
  {
    code: "SENS-R",
    family: "Radar",
    familyLabel: "雷达系",
    name: "视觉/激光雷达",
    subtitle: "你看到的不是画面，是全场坐标。",
    description:
      "你是信息感知派的核心代表。你相信定位、识别、建模和环境理解本身就是战斗力，甚至是更上游的战斗力。你看起来不热血，但你看得比谁都远，也比谁都早。你不一定冲在最前面，但你很可能是全队里最早知道危险从哪来、机会又会在哪出现的人。",
    strengths: ["感知能力强，信息价值高", "适合构建稳定的战场认知", "是多种协同能力的基础"],
    risks: ["成果不总是直观可见", "非常吃数据质量和场景适配", "容易被低估为‘只是看’"],
    motto: "先看清，才有资格说怎么打。",
    traits: mix("radar", { automation: 80, precision: 78, support: 96, stability: 82 }),
  },
  {
    code: "LOCK-R",
    family: "Radar",
    familyLabel: "雷达系",
    name: "反无人机雷达",
    subtitle: "高空压制并不是无解，只是得有人抬头解决它。",
    description:
      "你是那种天生带着针对性的人。你很擅长盯住一个特定威胁，然后把它变成规则允许范围内最不舒服的存在。你不一定最全面，但在克制关系里非常有存在感。你对自己的定位很清楚，不求什么都能干，只求在该恶心人的地方恶心得足够彻底。",
    strengths: ["针对空域单位价值极高", "具备明确的战术定位", "对局部博弈影响大"],
    risks: ["适配面相对单一", "如果对面空域弱势会显得用不上", "价值非常依赖赛场局势"],
    motto: "飞可以，但别想飞得太舒服。",
    traits: mix("radar", { support: 84, precision: 84, stability: 74, spectacle: 34 }),
  },
  {
    code: "INFO-R",
    family: "Radar",
    familyLabel: "雷达系",
    name: "信息战雷达",
    subtitle: "真正的优势，往往来自别人不知道你知道。",
    description:
      "你是全局脑、情报脑、信息差脑。你相信比赛不只是火力与机动的对撞，更是信息获取、状态解读和决策先手的博弈。你不爱大喊大叫，但很会从上层维度赢。你对很多局的理解，往往不是‘谁枪更猛’，而是‘谁比谁先知道了关键那件事’。",
    strengths: ["擅长制造信息差", "全局感强，容易形成战术价值", "适合成为队伍的大脑外设"],
    risks: ["成果常常间接体现", "价值需要队友理解并兑现", "不容易被外部直观看到"],
    motto: "你以为你在打车，我在打信息结构。",
    traits: mix("radar", { support: 98, meta: 76, stability: 72, spectacle: 22 }),
  },
  {
    code: "COMM-R",
    family: "Radar",
    familyLabel: "雷达系",
    name: "指挥型雷达",
    subtitle: "信息如果不能落到执行上，那就只是噪声。",
    description:
      "你不满足于看见，你更想把看见变成队伍马上能用的东西。你具备明显的协同意识和指挥倾向，擅长把零散信息组织成可执行判断，是标准的战术调度人格。你对信息的终极要求从来不是正确，而是可落地，是下一秒就能变成队友动作的那种正确。",
    strengths: ["信息到决策的转化能力强", "适合承担协同中枢角色", "能显著抬高整队的执行效率"],
    risks: ["很依赖沟通链路是否顺畅", "如果队伍不跟，价值会打折", "容易背负额外责任感"],
    motto: "报点不是终点，打成才是。",
    traits: mix("radar", { support: 100, stability: 78, meta: 66, spectacle: 18 }),
  },
  {
    code: "RULE-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "☁️🎺 型",
    subtitle: "不上场，不开火，但一句话能让全场重练。",
    description:
      "你象征规则层面的支配力。你并不直接参与场上交火，却有能力通过规则变化、细节修订和赛季导向重写所有人的生存方式。你是典型的‘看不见的手，但手劲很大’。如果你测出这个类型，说明你对 RM 的理解很可能已经不只停留在车怎么做，而是会天然站到‘这个生态接下来要往哪走’的层面看问题。",
    strengths: ["影响范围极广", "能从根本上改变生态", "天然站在更上游的位置"],
    risks: ["极易成为情绪投射目标", "一句改动就可能引发大面积高血压", "很难让所有人都满意"],
    motto: "别急，下一版规则还会再说。",
    traits: mix("hidden", { support: 30, stability: 50, spectacle: 34, meta: 100, chaos: 68 }),
  },
  {
    code: "JUDG-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "裁判系统型",
    subtitle: "你觉得自己打中了，和我认不认，是两件事。",
    description:
      "你是比赛底层逻辑的人格化身。你不负责抒情，也不负责解释情绪，只负责让一切结果最终落在判定上。你非常绝对，也非常冷酷，属于 RM 世界观里的真正秩序之神。你很像那种平时不说话，但所有人一旦和你打交道就必须立刻闭嘴看规则、看判定、看系统日志的人。",
    strengths: ["拥有最终解释权般的气场", "定义了比赛何为有效", "存在感来自底层规则本身"],
    risks: ["一旦出问题全场都会炸", "容易承受超额情绪", "大家只有出事时才会深刻想起你"],
    motto: "你的体感不算，判定才算。",
    traits: mix("hidden", { support: 16, stability: 100, spectacle: 8, meta: 94, chaos: 18 }),
  },
  {
    code: "BASE-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "基地型",
    subtitle: "我不动，但整场比赛都在围着我动。",
    description:
      "你像那种平时话不多、存在感却极其终局的人。你不会主动争抢镜头，但所有人做的事情最终都要落回你身上。你是目的本身，也是整场意义的收束点。你很适合那种看起来很安静、实际上全场都绕着你做选择的角色定位。",
    strengths: ["战略意义绝对明确", "天然具备中心地位", "自带终局感"],
    risks: ["日常存在感不如过程角色", "只有被打时才会被高频讨论", "很容易被当成背景板"],
    motto: "别打情绪价值，打我才算数。",
    traits: mix("hidden", { precision: 30, support: 18, stability: 98, spectacle: 0, meta: 72, chaos: 0 }),
  },
  {
    code: "POST-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "前哨站型",
    subtitle: "我不是结局，但我常常决定结局怎么开始。",
    description:
      "你是典型的中期转折人格。你不像基地那样终极，也不像前线单位那样热闹，但你经常决定比赛会不会进入新的阶段。你属于那种低调却影响深远的关键节点。很多人第一眼不会把注意力放在你身上，但真正懂局的人会知道，很多后续连锁反应其实都从你这里开始。",
    strengths: ["阶段意义强", "战略价值高于表面存在感", "很适合承载地图机制叙事"],
    risks: ["容易被非 RM 圈外人低估", "价值往往体现在更长的时间尺度", "高光不总是属于自己"],
    motto: "我不显眼，不代表我不关键。",
    traits: mix("hidden", { resource: 48, support: 52, stability: 84, spectacle: 10, meta: 86, chaos: 12 }),
  },
  {
    code: "FORM-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "论坛型",
    subtitle: "很多队伍的今天，都是别人昨天开源出来的。",
    description:
      "你是知识基础设施人格。你很相信经验沉淀、方案共享和技术传播能推动整个圈子往前走，也知道很多看似平常的帖子会在别人的项目里变成关键转折。你安静，但影响很长尾。你属于那种今天不一定有人特意感谢你，但明年会有人因为你留下的东西少走很多弯路的类型。",
    strengths: ["传承和扩散价值高", "能推动整个生态进步", "非常适合积累长期影响力"],
    risks: ["反馈周期长", "贡献容易被稀释", "很难立刻看到‘我改变了什么’"],
    motto: "你现在觉得普通的帖子，明年可能就是别人救命的文档。",
    traits: mix("hidden", { resource: 40, support: 88, stability: 92, spectacle: 6, meta: 92, chaos: 8 }),
  },
  {
    code: "CHAT-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "镖群型",
    subtitle: "半个圈子的梗、消息和血压，都在这里流动。",
    description:
      "你是典型的民间枢纽人格。你比论坛更即时、比正式渠道更野，也更容易在梗图、吐槽、情报和争论之间来回横跳。你有点吵，但你真的很活。你很像那种会在半夜两点突然把一个技术问题、一个大瓜和一张梗图同时发进群里，然后让所有人都睡不着的存在。",
    strengths: ["信息流动快", "梗和经验传播效率高", "活跃度和烟火气都很强"],
    risks: ["噪声多，情绪也多", "信息质量参差不齐", "很容易把人带进深夜高强度讨论"],
    motto: "这不是八卦，这是民间情报系统。",
    traits: mix("hidden", { support: 72, stability: 30, spectacle: 88, meta: 90, chaos: 96 }),
  },
  {
    code: "GLIT-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "规则漏洞型",
    subtitle: "边界一旦被找到，生态就会立刻开始扭曲。",
    description:
      "你是灰度创新的化身。你很懂‘规则允许’和‘规则本意’之间常常并不重合，也知道一条小缝隙足以让整个赛季的设计方向发生偏转。你让人佩服，也让人头痛。你非常适合那种一边说“我只是认真读规则”，一边把所有人都逼去重新读规则的人。",
    strengths: ["极强的边界探索能力", "往往能快速形成版本影响", "天然带有解题快感"],
    risks: ["极易引发争议", "稳定性和可持续性都不确定", "经常活在补丁的射程里"],
    motto: "既然没写不能，那我先试试。",
    traits: mix("hidden", { precision: 82, support: 22, stability: 20, spectacle: 82, meta: 100, chaos: 100 }),
  },
  {
    code: "DECK-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "PPT 战神型",
    subtitle: "纸面上它已经夺冠三次了。",
    description:
      "你是叙事能力拉满的存在。你很会构建宏大方案、讲清逻辑、展示愿景，也很容易在项目最初阶段令人热血沸腾。你代表着所有还没落地时最美好的工程想象。你不是没有实力，你只是经常在现实开始追账的时候，才发现 PPT 里那些箭头和流程图并不会自己变成实体。",
    strengths: ["表达与叙事能力强", "擅长在早期统一想象力", "能迅速点燃团队热情"],
    risks: ["落地兑现压力极大", "很容易被现实教做人", "如果收不了尾会显得格外扎眼"],
    motto: "方案是完整的，现实是另外收费的。",
    traits: mix("hidden", { support: 38, stability: 14, spectacle: 100, meta: 82, chaos: 74 }),
  },
  {
    code: "DOCU-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "传承文档型",
    subtitle: "平时没人看，出事时全队都在找。",
    description:
      "你是延迟满足型人格。你知道很多真正重要的价值并不发生在当下，而发生在下一届、下一次排障、下一次交接。你不喧哗，但很负责，也很能托底。你很像那种平时最容易被拖延、最不容易被夸奖，但一旦没有就会把整个组织记忆撕开一个大洞的存在。",
    strengths: ["交接和复盘价值极高", "长期托底能力强", "能显著降低组织性失忆"],
    risks: ["容易被拖到最后才补", "短期回报感不强", "常常在没人维护时失效"],
    motto: "今天嫌麻烦的记录，明天可能就是救命索引。",
    traits: mix("hidden", { resource: 44, support: 96, stability: 96, spectacle: 0, meta: 88, chaos: 0 }),
  },
  {
    code: "GODS-X",
    family: "Hidden",
    familyLabel: "隐藏系",
    name: "神秘驱动型",
    subtitle: "它能跑的原因至今不明，但谁也不敢动它。",
    description:
      "你是 RM 圈里最具宗教感的类型之一。你代表那些没人能完全解释、但又真实支撑系统活着的神秘底层。你让人敬畏，也让人恐惧，像某种不可触碰的赛博图腾。你测出这个类型，基本说明你已经充分理解了一件事：在 RM 里，总有一些东西不是科学解释不了，而是没人敢在赛前这个节点去碰它。",
    strengths: ["一旦可用就有超强托底意义", "极具圈内共鸣感", "梗和敬畏感并存"],
    risks: ["知识断层极其危险", "任何改动都像在拆雷", "靠玄学维持的系统总有代价"],
    motto: "别问原理，先给它上香。",
    traits: mix("hidden", { automation: 76, support: 20, stability: 18, spectacle: 70, meta: 86, chaos: 94 }),
  },
];

export const tendencyTags = [
  {
    code: "REBL-S",
    name: "反贼哨兵倾向",
    summary: "你身上有一点“自动化一旦闹鬼，先打自己人”的经典 RM 恐怖气质。",
    description:
      "这不是说你真的是事故源，而是说你对高自动化、高风险、高节目效果的系统天然有吸引力，也容易对那种‘明知道会闹鬼但还是想做’的方向上头。你很适合当项目里的黑色幽默提供者，也很适合提醒大家什么叫安全边界。",
    traits: { automation: 92, stability: 6, spectacle: 96, chaos: 100, meta: 24 },
  },
  {
    code: "CRSH-A",
    name: "坠落无人机倾向",
    summary: "你不是保守派，你更像那种会把浪漫和风险一起开满的人。",
    description:
      "你对高机动、高压迫、高存在感方案的偏爱会明显高于平均值。好消息是你很容易做出名场面，坏消息是名场面并不保证总是正面的。这个标签说明你身上有很浓的‘要飞就飞个大的’气质。",
    traits: { mobility: 86, stability: 2, spectacle: 100, chaos: 96, assault: 58 },
  },
  {
    code: "DUDD-D",
    name: "打不出来飞镖倾向",
    summary: "你很可能会爱上那种差一点点就能封神，但也特别容易差最后一点的路线。",
    description:
      "这个标签对应的是典型的 RM 式未竟之志。你会对高难、高梦幻、高技术叙事的方案天然上头，也比较容易容忍漫长开发周期和不确定性。它不代表你做不出来，只代表你特别容易走到‘理论上已经成了，现场还差一点’那条路上。",
    traits: { precision: 82, stability: 4, spectacle: 90, chaos: 90, meta: 34 },
  },
  {
    code: "RULE-X",
    name: "规则脑倾向",
    summary: "你看 RM 时，脑子里不只有车，还有规则、生态和版本走向。",
    description:
      "你很容易从规则文本、判定边界、赛季导向和生态变化的角度看问题。很多人是在做车，你则经常在想‘这个赛季到底想让大家做什么’。这个标签意味着你已经很习惯站到更上游的位置看比赛。",
    traits: { meta: 100, stability: 56, support: 26, chaos: 62, spectacle: 24 },
  },
  {
    code: "DOCU-X",
    name: "传承脑倾向",
    summary: "你天然会关心文档、经验沉淀和“这事明年怎么办”。",
    description:
      "你很懂组织记忆的价值，也更能体会一份好文档、一次好交接、一个清晰记录能救多少人。这个标签说明你不只是在玩当前赛季，你会本能地去想队伍下一届还能不能少踩几个坑。",
    traits: { meta: 84, support: 96, stability: 96, resource: 42, chaos: 0 },
  },
  {
    code: "CHAT-X",
    name: "群聊幽灵倾向",
    summary: "你对 RM 的理解里天然带着群聊、梗图、口口相传和半夜情报流。",
    description:
      "你不一定是最爱发言的人，但你八成会被那种民间流动的信息、梗和空气深深影响。你很适合活在一个有大量口耳相传、半夜高强度讨论和梗图二创的生态里。这个标签本质上说明你很懂 RM 圈是怎么活着的。",
    traits: { meta: 94, support: 70, spectacle: 78, chaos: 84, stability: 28 },
  },
];

export function scoreProfile(answers) {
  const bucket = Object.fromEntries(
    Object.keys(traitLabels).map((key) => [key, []]),
  );

  questions.forEach((question, index) => {
    const answer = answers[index];
    if (typeof answer === "number") {
      const normalized = question.reverse ? 6 - answer : answer;
      bucket[question.trait].push(normalized);
    }
  });

  return Object.fromEntries(
    Object.keys(bucket).map((key) => {
      const values = bucket[key];
      if (!values.length) {
        return [key, 50];
      }
      const average = values.reduce((sum, value) => sum + value, 0) / values.length;
      return [key, Math.round(((average - 1) / 4) * 100)];
    }),
  );
}

export function rankTypes(profile) {
  return types
    .map((type) => {
      const distance = Object.keys(traitLabels).reduce((sum, trait) => {
        return sum + Math.abs(profile[trait] - type.traits[trait]);
      }, 0);

      return {
        ...type,
        score: Math.max(
          0,
          Math.round(
            100 -
              distance / Object.keys(traitLabels).length,
          ),
        ),
      };
    })
    .sort((left, right) => right.score - left.score);
}

export function rankTendencyTags(profile) {
  return tendencyTags
    .map((tag) => {
      const keys = Object.keys(tag.traits);
      const distance = keys.reduce((sum, trait) => {
        return sum + Math.abs(profile[trait] - tag.traits[trait]);
      }, 0);

      return {
        ...tag,
        score: Math.max(0, Math.round(100 - distance / keys.length)),
      };
    })
    .sort((left, right) => right.score - left.score);
}
