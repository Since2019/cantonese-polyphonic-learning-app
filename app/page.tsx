"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const words = [
  {
    char: "行",
    note: "一个字，换个场景就换把声。", noteEn: "One character, a different sound in a different scene.",
    readings: [
      { jyutping: "haang4", label: "行走", example: "行街 · 行路", gloss: "走、步行", glossEn: "to walk", audio: "/audio/haang4.mp3" },
      { jyutping: "hong4", label: "行业", example: "銀行 · 行家", gloss: "行业、行列", glossEn: "trade, profession, ranks", audio: "/audio/hong4.mp3" },
    ],
  },
  {
    char: "重",
    note: "声调一转，动作和重量就分开了。", noteEn: "A tone change separates repeating from weight.",
    readings: [
      { jyutping: "cung4", label: "重复", example: "重新 · 重逢", gloss: "再次、重复", glossEn: "again, to repeat", audio: "/audio/cung4.mp3" },
      { jyutping: "zung6", label: "重量", example: "重要 · 重量", gloss: "分量大、要紧", glossEn: "heavy; important", audio: "/audio/zung6.mp3" },
    ],
  },
  {
    char: "長",
    note: "是长度，还是成长？语境会告诉你。", noteEn: "Length or growing up? The context tells you.",
    readings: [
      { jyutping: "coeng4", label: "长度", example: "長短 · 長城", gloss: "距离或时间长", glossEn: "long in distance or time", audio: "/audio/coeng4.mp3" },
      { jyutping: "zoeng2", label: "成长", example: "長大 · 校長", gloss: "成长、年长者", glossEn: "to grow up; an elder", audio: "/audio/zoeng2.mp3" },
    ],
  },
  {
    char: "樂",
    note: "快乐和音乐，只差一个读音。", noteEn: "Happiness and music differ by one reading.",
    readings: [
      { jyutping: "lok6", label: "快乐", example: "快樂 · 樂趣", gloss: "开心、欢喜", glossEn: "happy, joyful", audio: "/audio/lok6.mp3" },
      { jyutping: "ngok6", label: "音乐", example: "音樂 · 樂器", gloss: "乐音、乐器", glossEn: "music, musical instruments", audio: "/audio/ngok6.mp3" },
    ],
  },
  {
    char: "折",
    note: "简体同一个「折」，在繁体和粤音里要分清两种意思。", noteEn: "One simplified character, two meanings to separate in traditional form and Cantonese sound.",
    readings: [
      { jyutping: "zit3", label: "折扣", example: "打折 · 折扣", gloss: "减价、扣减；繁体仍写「折」", glossEn: "discount, deduction; still written 折 in traditional", audio: "/audio/zit3.mp3" },
      { jyutping: "zip3", label: "折叠", example: "摺疊 · 摺紙", gloss: "屈叠、收起；繁体通常写「摺」", glossEn: "to fold up; usually written 摺 in traditional", audio: "/audio/zip3.mp3" },
    ],
  },
];

const mistakes = [
  { wrong: "我係屋企", right: "我喺屋企", title: "喺 ≠ 係", tip: "「喺」讲位置；「係」表示是。", tipEn: "喺 marks location; 係 means 'to be'." },
  { wrong: "我既朋友", right: "我嘅朋友", title: "嘅 ≠ 既", tip: "粤语所属关系用「嘅」，不要用同音字代替。", tipEn: "Use 嘅 for possession in Cantonese, not a homophone." },
  { wrong: "宜家出发", right: "而家出發", title: "而家 ≠ 宜家", tip: "表示“现在”的常用粤语正字是「而家」。", tipEn: "The usual Cantonese word for 'now' is written 而家." },
];

const pronunciationTraps = [
  {
    char: "弥",
    traditional: "彌",
    jyutping: "nei4",
    example: "彌補 · 彌漫",
    audio: "/audio/nei4.mp3",
    reminder: "「彌補、彌漫」的「彌」读 nei4，认住 n 声母就不易读错。", reminderEn: "彌 in 彌補 / 彌漫 is nei4; remember the n initial.",
  },
  {
    char: "憧",
    traditional: "憧",
    jyutping: "cung1",
    example: "憧憬 cung1 ging2",
    audio: "/audio/cung1.mp3",
    reminder: "不要见到「童」就直接猜 tung4；在「憧憬」里读 cung1。", reminderEn: "Do not guess tung4 from the 童 component; in 憧憬 it is cung1.",
  },
  {
    char: "烁",
    traditional: "爍",
    jyutping: "soek3",
    example: "閃爍 sim2 soek3",
    audio: "/audio/soek3.mp3",
    reminder: "这是入声字，结尾短促；不要按普通话或声旁随意猜音。", reminderEn: "A checked (entering-tone) syllable with a short ending; do not guess from Mandarin or the phonetic component.",
  },
  {
    char: "角",
    traditional: "角",
    jyutping: "gok3 sik1",
    example: "角色",
    audio: "/audio/gok3-sik1.mp3",
    reminder: "讲人物身份时，「角色」读 gok3 sik1，不跟普通话读法走。", reminderEn: "For a person's role, 角色 is gok3 sik1, not the Mandarin reading.",
  },
  {
    char: "框",
    traditional: "框",
    jyutping: "hong1 gaa3",
    example: "框架",
    audio: "/audio/hong1-gaa3.mp3",
    reminder: "「框架」读 hong1 gaa3；「框」不是见到匡字边就随意猜音。", reminderEn: "框架 is hong1 gaa3; do not guess 框 from its component.",
  },
  {
    char: "氛",
    traditional: "氛",
    jyutping: "fan1 wai4",
    example: "氛圍",
    audio: "/audio/fan1-wai4.mp3",
    reminder: "「氛」在「氛圍」里读第一声 fan1，不读 fan6。", reminderEn: "氛 in 氛圍 is tone 1, fan1, not fan6.",
  },
  {
    char: "嗜",
    traditional: "嗜",
    jyutping: "si3 hou3",
    example: "嗜好",
    audio: "/audio/si3-hou3.mp3",
    reminder: "「嗜好」读 si3 hou3，前字与「试」同音。", reminderEn: "嗜好 is si3 hou3; the first syllable sounds like 試.",
  },
  {
    char: "皈",
    traditional: "皈",
    jyutping: "gwai1 ji1",
    example: "皈依",
    audio: "/audio/gwai1-ji1.mp3",
    reminder: "「皈」与「归」同音，皈依读 gwai1 ji1，不要见到「反」旁就猜错音。", reminderEn: "皈 sounds like 歸; 皈依 is gwai1 ji1.",
  },
  {
    char: "骼",
    traditional: "骼",
    jyutping: "gwat1 gaak3",
    example: "骨骼",
    audio: "/audio/gwat1-gaak3.mp3",
    reminder: "骨骼读 gwat1 gaak3，两个字都是短促入声，结尾要收得干净。", reminderEn: "骨骼 is gwat1 gaak3; both syllables are short checked tones, close them cleanly.",
  },
  {
    char: "翌",
    traditional: "翌",
    jyutping: "jik6 jat6",
    example: "翌日",
    audio: "/audio/jik6-jat6.mp3",
    reminder: "翌日即第二日，读 jik6 jat6；「翌」与「亦」同音。", reminderEn: "翌日 means the next day, jik6 jat6; 翌 sounds like 亦.",
  },
  {
    char: "刹",
    traditional: "剎",
    jyutping: "saat3 naa5",
    example: "剎那",
    audio: "/audio/saat3-naa5.mp3",
    reminder: "「剎那」读 saat3 naa5，前字是入声，不读成 caat3。", reminderEn: "剎那 is saat3 naa5; the first syllable is checked, not caat3.",
  },
  {
    char: "酗",
    traditional: "酗",
    jyutping: "jyu3 zau2",
    example: "酗酒",
    audio: "/audio/jyu3-zau2.mp3",
    reminder: "酗酒读 jyu3 zau2；「酗」的韵母是 yu，不要照普通话声母猜。", reminderEn: "酗酒 is jyu3 zau2; the final of 酗 is yu.",
  },
];

const lazySounds = [
  { pattern: "N → L", word: "你哋", standard: "nei5 dei6", casual: "lei5 dei6", tip: "发 n 时舌尖贴近上齿龈，气流由鼻腔通过。", tipEn: "For n, touch the tongue tip to the gum ridge and let air pass through the nose." },
  { pattern: "NG → Ø", word: "我哋", standard: "ngo5 dei6", casual: "o5 dei6", tip: "开口前先保留 ng 鼻音，不要直接由元音起声。", tipEn: "Keep the ng nasal before opening the mouth; do not start straight from the vowel." },
  { pattern: "NG + N", word: "牛奶", standard: "ngau4 naai5", casual: "au4 laai5", tip: "两个声母都要读清：牛有 ng，奶有 n。", tipEn: "Say both initials clearly: 牛 has ng, 奶 has n." },
  { pattern: "GW → G", word: "廣告", standard: "gwong2 gou3", casual: "gong2 gou3", tip: "读 gw 时先收舌根，再保留短促圆唇动作。", tipEn: "For gw, raise the back of the tongue and keep a short lip-rounding." },
  { pattern: "-NG → -N", word: "香港", standard: "hoeng1 gong2", casual: "hoen1 gon2", tip: "-ng 在舌根收音；不要用舌尖的 -n 代替。", tipEn: "-ng closes at the back of the tongue; do not replace it with tongue-tip -n." },
];

// 地道表达：新一批表达直接往这个数组加，卡片会自动渲染。
// phrase 用粤语正字，written 是聊天里常见的同音/简体写法，方便对照认字。
const expressions = [
  {
    phrase: "冇谓",
    written: "聊天常写：无位",
    jyutping: "mou5 wai6",
    meaning: "没必要、不值得、别白折腾", meaningEn: "No need, not worth it, don't bother",
    example: "冇谓啦，唔使咁认真。",
    exampleGloss: "没必要啦，不用这么认真。", exampleGlossEn: "No need, don't take it so seriously.",
    register: "日常口语",
    note: "正字是「冇谓」，不是「无位」；「谓」在这里是“值得、犯得着”的意思。", noteEn: "Written 冇謂, not 無位; 謂 here means 'worth it'.",
  },
  {
    phrase: "冇事搞屎",
    written: "聊天常写：无事搞屎",
    jyutping: "mou5 si6 gaau2 si2",
    meaning: "没事找事、自找麻烦", meaningEn: "Making trouble for yourself for no reason",
    example: "你冇事搞屎啊？明明已经搞掂咗。",
    exampleGloss: "你没事找事啊？明明已经搞定了。", exampleGlossEn: "Why make trouble for yourself? It was already sorted.",
    register: "熟人玩笑 · 带粗俗",
    note: "有「屎」字，只适合熟人之间调侃；正式场合改说「冇事揾事嚟搞」。", noteEn: "Contains a crude word; only for teasing among close friends. Use 冇事揾事嚟搞 in formal settings.",
  },
  {
    phrase: "阴功",
    written: "常说：阴功咯",
    jyutping: "jam1 gung1",
    meaning: "真惨、可怜、造孽啊", meaningEn: "Poor thing, how miserable, what a pity",
    example: "阴功，佢等咗成日都冇人嚟。",
    exampleGloss: "真可怜，他等了一整天都没人来。", exampleGlossEn: "Poor him, he waited all day and nobody came.",
    register: "叹气 · 同情/调侃",
    note: "听到惨事时叹一句「阴功」，语气可真同情，也可带点好笑的调侃。", noteEn: "Sighed on hearing something sad; can be genuine sympathy or amused teasing.",
  },
  {
    phrase: "唔该",
    written: "唔该晒 = 非常感谢",
    jyutping: "m4 goi1",
    meaning: "麻烦你了；也用来谢人帮忙", meaningEn: "Please / excuse me; also thanks for a service",
    example: "唔该，俾杯水我。",
    exampleGloss: "麻烦你，给我一杯水。", exampleGlossEn: "Excuse me, a glass of water please.",
    register: "礼貌日常",
    note: "普通话要分“请”和“谢谢”，粤语一句「唔该」两边都包：求人时讲，谢人服务时都讲。", noteEn: "Mandarin splits 'please' and 'thank you'; Cantonese 唔該 covers both asking and thanking for service.",
  },
  {
    phrase: "唔抵",
    written: "唔抵得 = 不服气、眼红",
    jyutping: "m4 dai2",
    meaning: "不划算、不值得", meaningEn: "Not worth it, a bad deal",
    example: "排两个钟买一杯嘢饮，唔抵啦。",
    exampleGloss: "排两个小时买一杯喝的，不划算啦。", exampleGlossEn: "Queuing two hours for a drink is not worth it.",
    register: "日常口语",
    note: "「抵」一个字就讲清值不值；加个「得」变成「唔抵得」，意思转成不服气、见不得人好。", noteEn: "抵 alone says whether something is worth it; 唔抵得 means resentful, unable to stand others doing well.",
  },
  {
    phrase: "顶唔顺",
    written: "顶唔顺啦 = 受不了啦",
    jyutping: "ding2 m4 seon6",
    meaning: "吃不消、受不了、撑不住", meaningEn: "Can't stand it, can't take any more",
    example: "呢度热到顶唔顺，开冷气啦。",
    exampleGloss: "这里热得受不了，开空调吧。", exampleGlossEn: "It is unbearably hot here, turn on the air-con.",
    register: "日常口语",
    note: "字面是“顶不住、顺不过来”，热、累、吵、烦到极限都可以用。", noteEn: "Literally 'cannot hold up'; usable for heat, tiredness, noise or annoyance at the limit.",
  },
  {
    phrase: "心思思",
    written: "心思思咁 = 一直惦记着",
    jyutping: "sam1 si1 si1",
    meaning: "心里惦记着、蠢蠢欲动想去做", meaningEn: "Constantly thinking about it, itching to do it",
    example: "佢成日心思思想去旅行。",
    exampleGloss: "他整天惦记着想去旅行。", exampleGlossEn: "He keeps thinking about going travelling all day.",
    register: "日常口语",
    note: "普通话没有这个叠字说法；心里面有个念头一直转，就是心思思。", noteEn: "Mandarin has no such reduplicated form; a thought going round in your heart is 心思思.",
  },
  {
    phrase: "眼甘甘",
    written: "眼甘甘望住 = 眼巴巴看着",
    jyutping: "ngaan5 gam1 gam1",
    meaning: "眼巴巴地看着、干看着没办法", meaningEn: "Watching helplessly, looking on with longing",
    example: "最后一件蛋糕俾人买咗，佢眼甘甘望住。",
    exampleGloss: "最后一块蛋糕被人买走了，他眼巴巴地看着。", exampleGlossEn: "The last cake was bought by someone else; he could only watch.",
    register: "日常口语",
    note: "想吃、想拿、想帮手但轮不到自己，只能望住，就是眼甘甘。", noteEn: "Wanting to eat, take or help but not getting a turn, only able to watch.",
  },
  {
    phrase: "牙烟",
    written: "好牙烟 = 好危险",
    jyutping: "ngaa4 jin1",
    meaning: "危险、惊险、差一点出事", meaningEn: "Dangerous, a close shave",
    example: "头先架车咁近，好牙烟。",
    exampleGloss: "刚才那辆车那么近，好险。", exampleGlossEn: "That car was so close just now, that was scary.",
    register: "日常口语",
    note: "同牙齿和烟都没关系；险象环生、捏一把汗的场面，粤语讲牙烟。", noteEn: "Nothing to do with teeth or smoke; a nail-biting close call is 牙煙.",
  },
  {
    phrase: "坐定粒六",
    written: "坐定粒六等 = 笃定地等",
    jyutping: "co5 ding6 nap1 luk6",
    meaning: "稳稳坐着等、胸有成竹不慌", meaningEn: "Sitting tight and waiting, calm and confident",
    example: "你坐定粒六等我消息就得。",
    exampleGloss: "你安安稳稳等我消息就行。", exampleGlossEn: "Just sit tight and wait for my news.",
    register: "日常口语",
    note: "来自骰子：粒六即骰子的六点，坐定了就不动；普通话没有这个画面感说法。", noteEn: "From dice: 粒六 is the six face; once seated, you do not move. Mandarin has no such image.",
  },
  {
    phrase: "话唔埋",
    written: "话唔埋㗎 = 说不准的",
    jyutping: "waa6 m4 maai4",
    meaning: "说不准、难说、未必", meaningEn: "Hard to say, not necessarily, who knows",
    example: "听日会唔会落雨？话唔埋㗎。",
    exampleGloss: "明天会不会下雨？说不准的。", exampleGlossEn: "Will it rain tomorrow? Hard to say.",
    register: "日常口语",
    note: "字面是“话说不齐、说不埋口”，事情还没定，留一线就讲话唔埋。", noteEn: "Literally 'the words do not close up'; when things are undecided, leave room with 話唔埋.",
  },
  {
    phrase: "大把世界",
    written: "大把世界等你 = 机会多的是",
    jyutping: "daai6 baa2 sai3 gaai3",
    meaning: "机会多的是、前途广阔，不用吊死一处", meaningEn: "Plenty of opportunities out there; don't fixate on one place",
    example: "呢份工唔啱就辞啦，大把世界。",
    exampleGloss: "这份工作不合适就辞吧，机会多的是。", exampleGlossEn: "If this job does not suit you, quit; there are plenty of opportunities.",
    register: "鼓励/劝人",
    note: "字面是“一大把世界”，劝人别钻牛角尖时最常用。", noteEn: "Literally 'a big handful of world'; most used to talk someone out of fixating.",
  },
  {
    phrase: "食死猫",
    written: "食咗只死猫 = 背了黑锅",
    jyutping: "sik6 sei2 maau1",
    meaning: "替人背黑锅、无辜受过", meaningEn: "Taking the blame for someone else",
    example: "明明唔系我做，点解要我食死猫？",
    exampleGloss: "明明不是我做的，为什么要我背黑锅？", exampleGlossEn: "I clearly did not do it, why should I take the blame?",
    register: "日常口语",
    note: "字面是“吃死猫”，冤枉气要硬吞下去，就是食死猫。", noteEn: "Literally 'eating a dead cat'; swallowing an injustice is 食死貓.",
  },
  {
    phrase: "扮嘢",
    written: "唔好扮嘢 = 别装了",
    jyutping: "baan6 je5",
    meaning: "装模作样、摆架子、装腔作势", meaningEn: "Putting on airs, pretending, showing off",
    example: "识就识，唔识就唔好扮嘢。",
    exampleGloss: "懂就懂，不懂就别装了。", exampleGlossEn: "If you know, you know; if not, stop pretending.",
    register: "熟人调侃",
    note: "「嘢」是东西；扮嘢就是扮出个样子来。语气可轻可重，看场合。", noteEn: "嘢 means 'thing'; 扮嘢 is putting on a show. Tone ranges from light to sharp.",
  },
  {
    phrase: "湿湿碎",
    written: "湿湿碎啦 = 小意思啦",
    jyutping: "sap1 sap1 seoi3",
    meaning: "小事一桩、小意思，不用放在心上", meaningEn: "A trifle, no big deal, think nothing of it",
    example: "帮你搬两箱嘢啫，湿湿碎啦。",
    exampleGloss: "帮你搬两箱东西而已，小意思啦。", exampleGlossEn: "Just helping you move two boxes, no big deal.",
    register: "日常口语",
    note: "字面是“湿湿碎碎的小东西”，小到不值一提，所以讲湿湿碎。", noteEn: "Literally 'damp little bits'; so small it is not worth mentioning.",
  },
];

const quiz = [
  { prompt: "「銀行」里面的「行」点读？", promptEn: "How is 行 read in 銀行 (bank)?", options: ["haang4", "hong4", "hang6"], answer: 1, explain: "「銀行」属于行业义，读 hong4。", explainEn: "銀行 uses the trade sense, read hong4." },
  { prompt: "边句写法更准确？", promptEn: "Which sentence is written more correctly?", options: ["我係学校", "我喺學校", "我系學校"], answer: 1, explain: "讲所在位置要用「喺」；「係」表示“是”。", explainEn: "Use 喺 for location; 係 means 'to be'." },
  { prompt: "「音樂」里面的「樂」点读？", promptEn: "How is 樂 read in 音樂 (music)?", options: ["lok6", "ngok6", "zoek6"], answer: 1, explain: "表示音乐、乐器时，「樂」读 ngok6。", explainEn: "For music and instruments, 樂 is ngok6." },
  { prompt: "「閃爍」里面的「爍」点读？", promptEn: "How is 爍 read in 閃爍 (to twinkle)?", options: ["lok6", "soek3", "zoek6"], answer: 1, explain: "「閃爍」读 sim2 soek3，「爍」是短促的入声字。", explainEn: "閃爍 is sim2 soek3; 爍 is a short checked syllable." },
  { prompt: "「打折」同「摺疊」的字音顺序系？", promptEn: "What is the order of readings in 打折 and 摺疊?", options: ["zit3、zip3", "zip3、zit3", "zit6、zip6"], answer: 0, explain: "打折读 daa2 zit3；摺疊读 zip3 dip6。简体都可见「折」，繁体字形会分开。", explainEn: "打折 is daa2 zit3; 摺疊 is zip3 dip6. Simplified merges them, traditional separates the forms." },
  { prompt: "边个先系「香港」较完整的读音？", promptEn: "Which is the fuller reading of 香港 (Hong Kong)?", options: ["hoen1 gon2", "hoeng1 gong2", "hong1 gong2"], answer: 1, explain: "较完整读法是 hoeng1 gong2，要保留两个 -ng 韵尾。", explainEn: "The fuller reading is hoeng1 gong2, keeping both -ng endings." },
  { prompt: "「氛圍」点读？", promptEn: "How is 氛圍 (atmosphere) read?", options: ["fan6 wai4", "fan1 wai4", "fun1 wai4"], answer: 1, explain: "「氛圍」读 fan1 wai4，「氛」是第一声。", explainEn: "氛圍 is fan1 wai4; 氛 is tone 1." },
  { prompt: "「翌日」点读？", promptEn: "How is 翌日 (the next day) read?", options: ["jap6 jat6", "jik6 jat6", "joek6 jat6"], answer: 1, explain: "「翌」与「亦」同音，翌日读 jik6 jat6。", explainEn: "翌 sounds like 亦; 翌日 is jik6 jat6." },
  { prompt: "「骨骼」边个读法正确？", promptEn: "Which reading of 骨骼 (skeleton) is correct?", options: ["gwat1 lok3", "gwat1 gaak3", "gwat6 gok3"], answer: 1, explain: "较适合学习和朗读的读法是 gwat1 gaak3，两个音节都是入声。", explainEn: "The reading for learning and reading aloud is gwat1 gaak3; both syllables are checked." },
  { prompt: "朋友话「冇谓啦」，佢系咩意思？", promptEn: "A friend says 冇謂啦. What do they mean?", options: ["没有座位", "没必要、别折腾", "没味道"], answer: 1, explain: "「冇谓」读 mou5 wai6，意思是没必要、不值得，不是「无位」。", explainEn: "冇謂 is mou5 wai6, meaning no need / not worth it, not 'no seat'." },
  { prompt: "边句用「阴功」用得啱？", promptEn: "Which sentence uses 陰功 correctly?", options: ["阴功，佢等咗成日都冇人嚟。", "阴功，我食咗饭。", "阴功，听日见。"], answer: 0, explain: "「阴功」是听到惨事时叹真惨、可怜。", explainEn: "陰功 is sighed on hearing something sad: poor thing." },
  { prompt: "「要我食死猫」系咩意思？", promptEn: "What does 要我食死貓 mean?", options: ["请我吃东西", "要我背黑锅", "要我养猫"], answer: 1, explain: "「食死猫」指替人背黑锅、无辜受过。", explainEn: "食死貓 means taking the blame for someone else." },
  { prompt: "边个表达解作“机会多的是”？", promptEn: "Which expression means 'plenty of opportunities'?", options: ["大把世界", "坐定粒六", "湿湿碎"], answer: 0, explain: "「大把世界」劝人别吊死一处，机会多的是。", explainEn: "大把世界: do not fixate on one place, opportunities are everywhere." },
];

export default function Home() {
  const [activeWord, setActiveWord] = useState(0);
  const [question, setQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [voiceNote, setVoiceNote] = useState("");
  const activeAudio = useRef<HTMLAudioElement | null>(null);
  const word = words[activeWord];
  const current = quiz[question];

  const progress = useMemo(() => Math.round(((question + (selected !== null ? 1 : 0)) / quiz.length) * 100), [question, selected]);

  function playCantonese(src: string) {
    activeAudio.current?.pause();
    const audio = new Audio(src);
    activeAudio.current = audio;
    void audio.play();
  }

  function findCantoneseVoice() {
    const voices = window.speechSynthesis.getVoices();
    const score = (voice: SpeechSynthesisVoice) => {
      const lang = voice.lang.toLowerCase().replace("_", "-");
      const name = voice.name.toLowerCase();
      if (lang.startsWith("yue")) return 4;
      if (lang === "zh-hk" || lang.startsWith("zh-hk-")) return 3;
      if (name.includes("cantonese") || name.includes("粵語") || name.includes("粤语")) return 2;
      if (name.includes("hong kong") || name.includes("香港")) return 1;
      return 0;
    };
    return voices
      .map((voice) => ({ voice, score: score(voice) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)[0]?.voice;
  }

  function loadVoices(): Promise<void> {
    return new Promise((resolve) => {
      if (window.speechSynthesis.getVoices().length > 0) {
        resolve();
        return;
      }
      const timer = window.setTimeout(resolve, 1500);
      window.speechSynthesis.addEventListener(
        "voiceschanged",
        () => {
          window.clearTimeout(timer);
          resolve();
        },
        { once: true },
      );
    });
  }

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    let cancelled = false;
    const report = async () => {
      await loadVoices();
      if (cancelled) return;
      const voice = findCantoneseVoice();
      setVoiceNote(
        voice
          ? `粤语语音已就绪：${voice.name}（${voice.lang}）`
          : "未检测到粤语语音：请用 Chrome / Edge 打开，或在 Windows 设置里添加「中文（香港）」语音包。冇粤语语音时唔会用普通话顶替。",
      );
    };
    void report();
    window.speechSynthesis.addEventListener("voiceschanged", report);
    return () => {
      cancelled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", report);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function speakExpression(text: string) {
    if (!("speechSynthesis" in window)) {
      setVoiceNote("呢个浏览器唔支持语音朗读，请换 Chrome / Edge。");
      return;
    }
    await loadVoices();
    const voice = findCantoneseVoice();
    if (!voice) {
      // 冇粤语语音就唔读，唔好用普通话顶替，读错仲衰过唔读。
      setVoiceNote("未检测到粤语语音，已停止朗读（唔用普通话顶替）。请用 Chrome / Edge 打开，或在 Windows 设置 → 时间和语言 → 语音 里添加「中文（香港）」语音包后刷新。");
      return;
    }
    window.speechSynthesis.cancel();
    activeAudio.current?.pause();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === current.answer) setScore((value) => value + 1);
  }

  function nextQuestion() {
    if (question === quiz.length - 1) {
      setFinished(true);
      return;
    }
    setQuestion((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setQuestion(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="粤字醒首页"><span>粵</span> 粤字醒</a>
        <nav aria-label="主导航">
          <a href="#learn">识字</a><a href="#mistakes">避错</a><a href="#expressions">地道表达</a><a href="#quiz">挑战</a>
        </nav>
        <a className="nav-cta" href="#quiz">今日开练 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>●</span> 粤语唔止一种读法</p>
          <h1>一字多音，<br /><em>唔好读错。</em></h1>
          <p className="intro">从一句话的语境，听懂一个字的变化。每日 5 分钟，认清粤语多音字同常见错字。</p><p className="en intro-en">Hear how one character changes with context. Five minutes a day to master Cantonese polyphonic characters and common wrong characters.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#learn">开始第一课 <span>→</span></a>
            <button className="sound-button" onClick={() => playCantonese("/audio/hero.mp3")}>◖)) <span>听听粤语</span></button>
          </div>
          <div className="social-proof"><strong>3,280+</strong><span>个学习者今日已经醒目咗</span></div>
        </div>
        <div className="hero-stage" aria-label="行字多音示例">
          <div className="stamp">今日一字<br /><strong>01</strong></div>
          <div className="big-char">行</div>
          <div className="reading-card card-a"><b>haang4</b><span>行街 · 行路</span></div>
          <div className="reading-card card-b"><b>hong4</b><span>銀行 · 行家</span></div>
          <div className="connector c1" /><div className="connector c2" />
          <p className="stage-caption">同一个「行」字，<br />你读啱咗未？</p>
        </div>
      </section>

      <section className="ticker" aria-label="学习重点">
        <span>多音字</span><b>◆</b><span>正字辨析</span><b>◆</b><span>粤拼声调</span><b>◆</b><span>生活例句</span><b>◆</b><span>地道表达</span><b>◆</b><span>每日挑战</span>
      </section>

      <section className="lesson section" id="learn">
        <div className="section-heading">
          <div><p className="eyebrow dark"><span>●</span> 今日重点</p><h2>睇清语境，<br />自然读得啱。</h2></div>
          <p>点选汉字，比较它在不同词语里的读音。按小喇叭，还可以听整组词语。</p>
        </div>
        <div className="word-tabs" role="tablist" aria-label="选择多音字">
          {words.map((item, index) => <button role="tab" aria-selected={activeWord === index} key={item.char} onClick={() => setActiveWord(index)}><span>{item.char}</span><small>0{index + 1}</small></button>)}
        </div>
        <div className="word-workbench">
          <div className="word-focus"><span className="focus-label">多音字档案</span><strong>{word.char}</strong><p>{word.note}</p><p className="en en-light">{word.noteEn}</p></div>
          <div className="reading-list">
            {word.readings.map((reading, index) => (
              <article key={reading.jyutping}>
                <span className="reading-num">0{index + 1}</span>
                <div><p className="jyutping">{reading.jyutping}</p><h3>{reading.label}</h3><p>{reading.gloss}</p><p className="en">{reading.glossEn}</p></div>
                <div className="example"><span>例词</span><b>{reading.example}</b></div>
                <button className="play" aria-label={`播放${reading.example}的粤语录音`} onClick={() => playCantonese(reading.audio)}>▶</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mistakes section" id="mistakes">
        <div className="section-heading light">
          <div><p className="eyebrow"><span>●</span> 眼利训练</p><h2>唔好贪同音，<br />写错第二个字。</h2></div>
          <p>口语听落一样，写出来未必一样。认住字义，比死记字形更有效。</p>
        </div>
        <div className="mistake-grid">
          {mistakes.map((item, index) => <article key={item.title}>
            <div className="card-index">0{index + 1}</div><h3>{item.title}</h3>
            <p className="wrong"><span>×</span>{item.wrong}</p><p className="right"><span>✓</span>{item.right}</p>
            <p className="tip">{item.tip}</p><p className="en">{item.tipEn}</p>
          </article>)}
        </div>
        <div className="pronunciation-block">
          <div className="pronunciation-heading">
            <p><span>02</span> 读音陷阱</p>
            <h3>望落熟口熟面，<br />开口先知读错。</h3>
          </div>
          <div className="trap-list">
            {pronunciationTraps.map((item) => <article key={item.char}>
              <button className="trap-char" onClick={() => playCantonese(item.audio)} aria-label={`播放${item.char}字粤语例词`}>
                {item.char}<small>{item.traditional === item.char ? "" : `繁：${item.traditional}`}</small>
              </button>
              <div className="trap-copy">
                <p className="trap-jyutping">{item.jyutping}</p>
                <h4>{item.example}</h4>
                <p>{item.reminder}</p><p className="en en-light">{item.reminderEn}</p>
              </div>
              <button className="trap-play" onClick={() => playCantonese(item.audio)} aria-label={`听${item.example}的粤语录音`}>▶</button>
            </article>)}
          </div>
        </div>
        <div className="lazy-block">
          <div className="lazy-heading">
            <p><span>03</span> 懒音对照</p>
            <h3>讲快可以，<br />咬字都要清。</h3>
            <p className="lazy-note">口音会随地区和世代变化；这里以朗读、播音时较完整的粤拼作练习目标。</p>
          </div>
          <div className="lazy-list">
            <div className="lazy-labels"><span>字词</span><span>完整读音</span><span>常见省音</span></div>
            {lazySounds.map((item) => <article key={item.word}>
              <div className="lazy-word"><small>{item.pattern}</small><strong>{item.word}</strong></div>
              <p className="standard"><span>✓</span>{item.standard}</p>
              <p className="casual"><span>→</span>{item.casual}</p>
              <p className="mouth-tip">{item.tip}<span className="en">{item.tipEn}</span></p>
            </article>)}
          </div>
        </div>
      </section>


      <section className="expressions section" id="expressions">
        <div className="section-heading">
          <div><p className="eyebrow dark"><span>●</span> 地道表达</p><h2>普通话冇呢句，<br />粤语一讲就明。</h2></div>
          <p>冇谓、阴功呢类说法，普通话冇一对一嘅词，要成句记。每张卡有粤拼、普通话意思同例句，按喇叭听粤语朗读（用设备嘅粤语语音）。</p>
          {voiceNote && <p className="voice-note" role="status">{voiceNote}</p>}
        </div>
        <div className="expression-grid">
          {expressions.map((item, index) => <article key={item.phrase}>
            <div className="expression-top"><span className="card-index">{String(index + 1).padStart(2, "0")}</span><span className="register">{item.register}</span></div>
            <h3>{item.phrase}</h3>
            <p className="expression-jyutping">{item.jyutping}</p>
            <p className="written">{item.written}</p>
            <p className="meaning">{item.meaning}</p><p className="en meaning-en">{item.meaningEn}</p>
            <div className="expression-example">
              <b>{item.example}</b>
              <span>{item.exampleGloss}</span><span className="en">{item.exampleGlossEn}</span>
            </div>
            <p className="expression-note">{item.note}<span className="en">{item.noteEn}</span></p>
            <button className="expression-play" onClick={() => speakExpression(item.example)} aria-label={`听${item.phrase}例句的粤语朗读`}>▶ 听例句</button>
          </article>)}
        </div>
      </section>

      <section className="quiz-section section" id="quiz">
        <div className="quiz-intro"><p className="eyebrow dark"><span>●</span> 发音挑战</p><h2>你有几醒？</h2><p>快问快答，马上知道自己最容易错边度。</p><div className="quiz-mark">粤<br />字<br />醒</div></div>
        <div className="quiz-card">
          {finished ? <div className="result">
            <span className="result-icon">醒</span><p className="eyebrow dark">挑战完成</p><h3>{score} / {quiz.length}</h3><p>{score === quiz.length ? "全中！你对粤语字音好敏感。" : "有进步空间，返去温多次就稳阵。"}</p><button className="primary-button" onClick={restart}>再试一次 <span>↻</span></button>
          </div> : <>
            <div className="quiz-meta"><span>问题 {question + 1} / {quiz.length}</span><span>{progress}%</span></div>
            <div className="progress"><i style={{ width: `${progress}%` }} /></div>
            <h3>{current.prompt}</h3><p className="en quiz-prompt-en">{current.promptEn}</p>
            <div className="options">
              {current.options.map((option, index) => {
                const state = selected === null ? "" : index === current.answer ? "correct" : index === selected ? "wrong-answer" : "dim";
                return <button className={state} key={option} onClick={() => choose(index)} disabled={selected !== null}><span>{String.fromCharCode(65 + index)}</span>{option}<b>{state === "correct" ? "✓" : state === "wrong-answer" ? "×" : ""}</b></button>;
              })}
            </div>
            {selected !== null && <div className={`feedback ${selected === current.answer ? "good" : "try"}`}><strong>{selected === current.answer ? "答啱咗！" : "差少少！"}</strong><span>{current.explain}<span className="en">{current.explainEn}</span></span><button onClick={nextQuestion}>{question === quiz.length - 1 ? "睇成绩" : "下一题"} →</button></div>}
          </>}
        </div>
      </section>

      <footer><div className="brand"><span>粵</span> 粤字醒</div><p>听得明，更要读得准、写得啱。</p><a href="#top">返到上面 ↑</a></footer>
    </main>
  );
}
