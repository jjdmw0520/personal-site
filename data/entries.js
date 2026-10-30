/* =========================================================
   全站内容都在这个文件里。改完保存、push 到 GitHub 即可更新。

   profile  —— 主页；网站右上角可以中英切换
                name / nickname 两种语言下都一样
                note、tagline、bio 可以写成 { en: "...", zh: "..." }，
                跟着语言开关切换；写成普通字符串则两边都显示同一句
   条目里的文字字段（title / original / creator / duration / note /
   place / region / 每个 tag）都可以写成 { zh: "…", en: "…" }，
   跟着语言开关切换；写成普通字符串则两种语言下都一样

   travel   —— 旅行记录
   media    —— 动漫 / 电影 / 剧集 / 书 / 游戏，用 type 区分：
               type: "anime" | "movie" | "tv" | "book" | "game"
               （tv 这一类同时放电视剧和真人秀）

   date     ：看完 / 玩完 / 读完的日期，YYYY-MM-DD
              （只记得月份就写 2026-03-01，页面只显示到月）
   duration ：时长，怎么写都行 —— "12 集"、"2 小时 8 分"、
              "通关 30 小时"、"读了两周"；没有就留空 ""
   cover / link：可留空 ""
   ========================================================= */

window.SITE_DATA = {

  /* ---------- 主页 ---------- */
  profile: {
    name: "Ori Wang",
    nickname: "橘橘大魔王",
    siteTitle: "Ori Wang",           // 左上角站名 + 浏览器标签
    tagline: "",                     // 一句话签名，暂时留空
                                     // 想双语就写 { en: "...", zh: "..." }
    avatar: "",                      // 头像图片地址，留空则显示名字首字母
    note: {
      en: "I'm fascinated by the moment of arrival — stepping off the train into a city I've never seen, turning the last page, watching the credits roll. This site is where I keep a record of all my arrivals.",
      zh: "我着迷于「到达」的那一刻 —— 下了车走进一座没来过的城市，翻过最后一页，看着片尾字幕滚完。这个网站用来记录我所有的到达。"
    },
    bio: [],                         // 想写正式简介时在这里加段落；
                                     // 要双语就写 { en: ["…"], zh: ["…"] }
    links: [
      { label: "GitHub", url: "https://github.com/jjdmw0520" },
      { label: "Email", url: "mailto:jjdmw0520@gmail.com" }
    ]
  },

  /* ---------- 旅行 ---------- */
  travel: [
    {
      place: "示例：京都",
      region: "日本",              // 国家 / 地区
      date: "2026-04-03",          // 出发日
      dateEnd: "2026-04-09",       // 返程日（填了会自动算天数）；当天来回留空 ""
      tags: ["赏樱", "一个人"],
      note: "写一两句当时的印象：天气、吃到什么、最喜欢哪一段。",
      cover: "",                   // 照片地址，留空显示地名首字
      link: ""                     // 游记 / 相册链接
    },
    {
      place: "示例：青岛",
      region: "山东",
      date: "2026-08-15",
      dateEnd: "",
      tags: ["海边", "周末"],
      note: "",
      cover: "",
      link: ""
    }
  ],

  /* ---------- 动漫 / 电影 / 书 / 游戏 ---------- */
  media: [
    {
      type: "anime",
      title:    { zh: "穹庐下的魔女", en: "Jaadugar: A Witch in Mongolia" },
      original: "天幕のジャードゥーガル",
      year: 2026,
      creator:  { zh: "Science SARU · 原作 トマトスープ",
                  en: "Science SARU · manga by Tomato Soup" },
      date: "2026-09-13",
      duration: { zh: "全 12 集", en: "12 episodes" },
      tags: [
        { zh: "历史", en: "Historical" },
        { zh: "蒙古帝国", en: "Mongol Empire" },
        { zh: "山田尚子", en: "Naoko Yamada" }
      ],
      note: {
        zh: "画风非常特别，波斯图斯、蒙古草原和很多人物形象像刻在我脑子里一样明亮清晰。最喜欢还是希塔拉只有小小的主角光环，她会遇到教她知识、把她当作女儿的法提玛一家，也会蛰伏多年、逐渐了解蒙古（非常尊重历史进度的番，没有主角飞速成长debuff），还会被老魔女孛剌合真玩弄lol 希塔拉纠结是否要继续复仇的内心也很真实。知识改变命运，感谢这个番给我科普了蒙古帝国的历史 XD",
        en: "The art direction is something else — Tus in Persia, the Mongolian steppe and so many of the character designs are burned into my head, bright and sharp. What I love most is how small Sitara's plot armour is. She is taken in by Fatima's family, who teach her and treat her like a daughter; she lies low for years, slowly coming to understand the Mongols (the show respects real history — no sudden power-up for the heroine); and the old witch Boraqchin plays her like a fiddle, lol. Her wavering over whether to keep chasing revenge rings true too. Knowledge changes fate, and thanks to this one I got a crash course in the Mongol Empire XD"
      },
      cover: "assets/covers/jaadugar.jpg",   // 官方主视觉 ©トマトスープ（秋田書店）／天幕のジャードゥーガル製作委員会
      link: "https://anime-jaadugar.com/"
    },
    {
      type: "anime",
      title:    { zh: "虽然我不是完美恶女 雏宫蝶鼠替换传", en: "Though I Am an Inept Villainess" },
      original: "ふつつかな悪女ではございますが ～雛宮蝶鼠とりかえ伝～",
      year: 2026,
      creator:  { zh: "动画工房 · 监督 山﨑みつえ · 原作 中村飒希",
                  en: "Doga Kobo · dir. Mitsue Yamazaki · novels by Satsuki Nakamura" },
      date: "2026-10-28",
      duration: { zh: "全 11 集", en: "11 episodes" },
      tags: [
        { zh: "宫斗", en: "Palace intrigue" },
        { zh: "互换身体", en: "Body swap" },
        { zh: "中华风", en: "Chinese-inspired" }
      ],
      note: {
        zh: "制作精美、设定不雷的宫廷番。很喜欢女主玲琳，任何处境下都乐观坚强，还会自我pua。朱雅媚和黄绢秀之间的友谊是个小亮点，感情的转变很真实，最后的好结局也让人欣慰。",
        en: "A beautifully made palace drama with none of the tropes that usually put me off. I love the heroine, Reirin: upbeat and tough no matter what, and fully capable of gaslighting herself into seeing the bright side of anything. The friendship between Shu Gabi and Kou Kenshuu is a quiet highlight — the way their feelings shift rings true, and the happy ending is genuinely heartwarming."
      },
      cover: "assets/covers/futsutsuka-akujo.jpg",   // 官方主视觉（英文标题版）©中村颯希・一迅社／「ふつつかな悪女」製作委員会
      link: "https://en.wikipedia.org/wiki/Though_I_Am_an_Inept_Villainess"
    },
    {
      type: "anime",
      title:    { zh: "精灵守护者", en: "Moribito: Guardian of the Spirit" },
      original: "精霊の守り人",
      year: 2007,
      creator:  { zh: "Production I.G · 监督 神山健治 · 原作 上桥菜穗子",
                  en: "Production I.G · dir. Kenji Kamiyama · novel by Nahoko Uehashi" },
      date: "2026-10-16",
      duration: { zh: "全 26 集", en: "26 episodes" },
      tags: [
        { zh: "奇幻", en: "Fantasy" },
        { zh: "成长", en: "Coming of age" },
        { zh: "神山健治", en: "Kenji Kamiyama" }
      ],
      note: {
        zh: "22 集之前是温馨的日常，带一点紧张感和小冲突。第 22 集巴露莎说：明知自己还有能做的事，却选择逃避或什么都不做，是对生命的亵渎与失职。这句话一下子解释了基古罗的所作所为，也让我感慨人在命运面前何其渺小无助，却又因为信念而伟大。查古穆懂了、长大了，选择竭尽所能去承担、去对抗命运。旁人眼里，这不过是英雄皇子尽了本分；但我们看见了那些放下爱恨、熬过明枪暗箭的人，一起帮勇敢的查古穆做成了从没有人做成的事 —— 护住水精灵的卵直到孵化，还活了下来。纳吉之歌真的很好听，像置身田园，又像走过了万水千山。",
        en: "Until episode 22 it is mostly warm everyday life, with a little tension and a few small conflicts. Then Balsa says that if you know there is still something you can do and you run from it, or do nothing, you are betraying life itself. That one line suddenly explained everything Jiguro did, and it struck me how small and helpless people are before fate — and how great their convictions can make them. Chagum understands, grows up, and chooses to shoulder his burden and fight his fate with everything he has. To the rest of the world it is just a heroic prince doing his duty, but we saw the people who made it possible: setting aside old grudges and dodging knives in the dark, they helped a brave boy do what no one had done before — keep the water spirit's egg safe until it hatched, and live through it. And the Nahji song is beautiful; it feels like standing in quiet farmland and like having crossed a thousand mountains and rivers, both at once."
      },
      cover: "assets/covers/seirei-no-moribito.jpg",   // 官方主视觉（北美版标题）©上橋菜穂子・偕成社／「精霊の守り人」製作委員会
      link: { zh: "https://zh.wikipedia.org/wiki/守護者系列",
              en: "https://en.wikipedia.org/wiki/Moribito:_Guardian_of_the_Spirit" }
    },
    {
      type: "anime",
      title:    { zh: "十二国记", en: "The Twelve Kingdoms" },
      original: "十二国記",
      year: "2002–2003",
      creator:  { zh: "ぴえろ · 监督 小林常夫 · 原作 小野不由美",
                  en: "Pierrot · dir. Tsuneo Kobayashi · novels by Fuyumi Ono" },
      date: "2026-09-27",
      duration: { zh: "全 45 集", en: "45 episodes" },
      tags: [
        { zh: "异世界", en: "Isekai" },
        { zh: "成长", en: "Coming of age" },
        { zh: "群像", en: "Ensemble" }
      ],
      note: {
        zh: "请耐着性子看到六七集，然后你会爱上这个番的。一个非常罕见、甚至有点复杂的世界观，但故事讲得很有道理、毫不违和。阳子、泰麒、铃、祥琼的成长都让我有些感动，可能因为他们最初陷在泥潭里都很深，拨云见日的时候风景就更美。大家真的是破茧成蝶后很快长成了能独当一面的大人。十二国（可能有几国动漫里没有提到）的国情各有千秋，设定上非常用心，中国风的部分考据也扎实。",
        en: "Be patient through the first six or seven episodes — after that you will fall for it. The world building is unusual, even a little dense, but the story holds together and never feels forced. Youko, Taiki, Suzu and Shoukei all moved me as they grew, maybe because each of them starts out so deep in the mud that the view is all the better once the clouds part. They really do come out of the cocoon and grow into adults who can stand on their own. Each of the twelve kingdoms (a few never come up in the anime) has a character of its own — the setting is thought through, and the Chinese influence is clearly well researched."
      },
      cover: "assets/covers/juuni-kokuki.jpg",   // NHK 4K 复刻版主视觉 ©小野不由美・新潮社／NHK・NEP・ぴえろ
      link: { zh: "https://zh.wikipedia.org/wiki/十二國記",
              en: "https://en.wikipedia.org/wiki/The_Twelve_Kingdoms" }
    },
    {
      type: "anime",
      title:    { zh: "降世神通：最后的气宗", en: "Avatar: The Last Airbender" },
      original: "",
      year: "2005–2008",
      creator:  { zh: "Nickelodeon · 主创 Michael Dante DiMartino、Bryan Konietzko",
                  en: "Nickelodeon · created by Michael Dante DiMartino & Bryan Konietzko" },
      date: "2026-09-18",
      duration: { zh: "3 季 61 集", en: "3 seasons, 61 episodes" },
      tags: [
        { zh: "冒险", en: "Adventure" },
        { zh: "成长", en: "Coming of age" },
        { zh: "美式动画", en: "Western animation" }
      ],
      note: {
        zh: "剧情非常流畅，没想到二十年前的美式动画水平这么高。会看这部纯属误打误撞 —— 朋友推荐的是新上映的动画电影《降世神通》，我误以为说的是这部剧集，一口气连刷三季，反而觉得非常幸运。很喜欢主角团所有人善良但并不完美的样子，大家都有小情绪、有一时走不出的坎，但都真诚地互相帮助、知错就改，简直是我向往的人与人之间的相处方式。也很喜欢设定里每一个人都发现了自己的天赋，没有人是陪衬。最后非常不满 Zuko 那么晚才开窍，前期真的很烦。",
        en: "The story flows beautifully — I had no idea a Western cartoon from twenty years ago could be this good. I only came to it by accident: a friend recommended the new animated Avatar film, I assumed they meant the series, and I ended up bingeing all three seasons. Lucky mistake. I love that the whole main cast is kind without being perfect — they sulk, they get stuck on things they cannot let go of, and they still help each other honestly and own up when they are wrong. That is the way I wish people treated each other. I also love that everyone here finds a gift of their own; nobody is just set dressing. My one complaint: Zuko takes forever to wise up, and he is genuinely annoying early on."
      },
      cover: "assets/covers/avatar-last-airbender.jpg",   // 官方主视觉海报 ©Nickelodeon
      link: { zh: "https://zh.wikipedia.org/wiki/降世神通：最後的氣宗",
              en: "https://en.wikipedia.org/wiki/Avatar:_The_Last_Airbender" }
    },
    {
      type: "movie",
      title:    { zh: "降世神通：最后的气宗（动画电影）", en: "Avatar Aang: The Last Airbender" },
      original: "",
      year: 2026,
      creator:  { zh: "Avatar Studios · 导演 Lauren Montgomery · 动画 Flying Bark",
                  en: "Avatar Studios · dir. Lauren Montgomery · animation by Flying Bark" },
      date: "2026-09-29",
      duration: { zh: "99 分钟", en: "99 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "冒险", en: "Adventure" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "虽然才看完三季动画主线，见到长大后的神通小队还是倍感欣慰，对当年追过动画的人来说，这部电影的分量应该更重。电影故事线很不错，结局没有直接变出一整个气和族来圆 Aang 的梦，反而是来之不易的和平让他放下了失去族人的遗憾，这是我认为电影里处理最成熟的地方。双人御气的创意很不错，但御土（金属）、御水（血）、御火都没有亮眼表现，招式动作的刻画也大打折扣、失去了动画里水柔和、火猛烈、土厚重的美感，甚至 Katara 遇到危险时都没想到御血，有一点点吃书。",
        en: "I only finished the three seasons a couple of weeks ago, and seeing the gang all grown up still got to me. For the people who watched it as kids it must land much harder. The story works, and the ending is the most grown-up thing about it: it does not conjure a whole new nation of Air Nomads to grant Aang his wish; instead the hard-won peace is what finally lets him set down the loss of his people. The two-person airbending is a lovely idea. The bending itself is where it falls short — earth (and metal), water (and blood) and fire get nothing memorable, and the choreography loses what the series had: water soft, fire fierce, earth heavy. Katara does not even think to bloodbend when she is in danger, which feels like the film forgetting its own rules."
      },
      cover: "assets/covers/avatar-aang-film.jpg",   // 官方海报 ©Paramount／Nickelodeon
      link: { zh: "https://zh.wikipedia.org/wiki/降世神通：最後的氣宗_(動畫電影)",
              en: "https://en.wikipedia.org/wiki/Avatar_Aang:_The_Last_Airbender" }
    },
    {
      type: "tv",
      title:    { zh: "曼哈顿金牌经纪", en: "Owning Manhattan" },
      original: "",
      year: 2024,
      creator:  { zh: "Netflix · 主角 Ryan Serhant",
                  en: "Netflix · starring Ryan Serhant" },
      date: "2026-10-02",
      duration: { zh: "第一季 8 集", en: "Season 1, 8 episodes" },
      tags: [
        { zh: "真人秀", en: "Reality" },
        { zh: "房地产", en: "Real estate" },
        { zh: "纽约", en: "New York" }
      ],
      note: {
        zh: "为了租办公室时跟 broker 聊得顺一点才看的这部剧，没学到什么实操的东西，但狠狠欣赏了一波纽约豪宅和一群自信的中青年，挺不错的，属于是开眼了。",
        en: "I put this on hoping it would help me hold my own with brokers while hunting for an office. I did not pick up much practical advice, but I got a very good look at Manhattan's luxury listings and at a room full of extremely self-assured thirty- and forty-somethings. Eye-opening in the most literal sense — I will take it."
      },
      cover: "assets/covers/owning-manhattan.jpg",   // 官方海报 ©Netflix
      link: "https://www.netflix.com/title/81591298"
    },
    {
      type: "book",
      title: "示例：一本书",
      original: "",
      year: 1998,
      creator: "某作者",
      date: "2026-03-18",
      duration: "读了两周",
      tags: ["小说"],
      note: "通勤路上断断续续读完的。",
      cover: "",
      link: ""
    },
    {
      type: "game",
      title: "示例：一款游戏",
      original: "",
      year: 2022,
      creator: "某工作室",
      date: "2026-07-21",
      duration: "通关 30 小时",
      tags: ["独立", "解谜"],
      note: "结局收得很住。",
      cover: "",
      link: ""
    }
  ]
};
