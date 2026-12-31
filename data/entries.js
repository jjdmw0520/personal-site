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
   media    —— 动漫 / 电影 / 剧集 / 书和漫画 / 游戏，用 type 区分：
               type: "anime" | "movie" | "tv" | "book" | "game"
               （tv 这一类同时放电视剧和真人秀；
                 book 这一类同时放文字书和漫画，漫画加一行 format: "comic"）

   date     ：看完 / 玩完 / 读完的日期，YYYY-MM-DD
              （只记得月份就写 2026-03，只记得是年初 / 年中 / 年末就写 2026-early / 2026-mid / 2026-late，只记得年份就写 2026）
   duration ：时长，怎么写都行 —— "12 集"、"2 小时 8 分"、
              "通关 30 小时"、"读了两周"；没有就留空 ""
   cover / link：可留空 ""
   note     ：剧透用 ||两条竖线|| 包起来，页面上会变成彩条，悬停或点击才显示
   ========================================================= */

window.SITE_DATA = {

  /* ---------- 主页 ---------- */
  profile: {
    name: "Ori Wang",
    nickname: "君君大魔王",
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
    // 照这个格式加一条（把每行开头的 // 去掉即可）：
    // {
    //   place:   { zh: "京都", en: "Kyoto" },
    //   region:  { zh: "日本", en: "Japan" },   // 国家 / 地区
    //   date:    "2026-04-03",                // 出发日
    //   dateEnd: "2026-04-09",                // 返程日，填了会自动算天数；当天来回留空 ""
    //   tags:    [{ zh: "赏樱", en: "Cherry blossoms" }],
    //   note:    { zh: "一两句话。", en: "A line or two." },
    //   cover:   "assets/covers/kyoto.jpg",   // 照片，留空则显示地名首字
    //   link:    ""                           // 游记 / 相册链接
    // },
  ],

  /* ---------- 动漫 / 电影 / 书 / 游戏 ---------- */
  media: [
    {
      type: "movie",
      title:    { zh: "爱情假说", en: "The Love Hypothesis" },
      original: "",
      year: 2026,
      creator:  { zh: "克莱尔·斯坎隆 · Prime Video · 原著 Ali Hazelwood",
                  en: "Claire Scanlon · Prime Video · based on the novel by Ali Hazelwood" },
      date: "2026-12-26",
      duration: { zh: "112 分钟", en: "112 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "生物学家们在工作之外阴差阳错的恋爱故事，当下饭片看还行：男女主颜值在线，女主和闺蜜的友情也算讨喜。可惜「科学」这一层没有写好。《生活大爆炸》里的 Sheldon 凡事都用科学来解释，既专业又幽默，观众还听得懂；这部更像是把术语硬塞进台词，连本该好好表达感情的时刻也不例外，听得人一头雾水。实验室的细节也很难让人信服：在洗手间洗器皿，短裤外面套实验服，博士后去当博士生的 committee member，稍微了解这一行就容易出戏。为了成全朋友而找陌生人假扮情侣，这个设定也略显牵强。总的来说，它的热度比片子本身更让我意外。",
        en: "A story of biologists stumbling into love outside of work, and passable as something to have on over dinner. The leads are easy on the eyes, and the friendship between Olive and Anh is likable enough. The science is where it falls short. In The Big Bang Theory, Sheldon explains everything through science in a way that is accurate, funny and still easy to follow. Here the jargon feels wedged into the dialogue, even in moments that call for plain emotion, and I was often lost. The lab details are hard to believe too: glassware washed in a restroom, shorts under a lab coat, a postdoc sitting on a PhD student's committee. Anyone who knows the field a little will be pulled right out of it. Faking a relationship with a stranger for a friend's sake is also a bit of a stretch. In the end, its popularity surprised me more than the film did."
      },
      cover: "assets/covers/love-hypothesis.jpg",   // 官方海报（美国版）©Amazon MGM Studios
      link: { zh: "https://movie.douban.com/subject/37365064/",
              en: "https://en.wikipedia.org/wiki/The_Love_Hypothesis_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "空枪", en: "V" },
      original: "",
      year: 2026,
      creator:  { zh: "韩延 · 主演 朱一龙、檀健次、梁家辉",
                  en: "Han Yan · starring Zhu Yilong, Tan Jianci & Tony Leung Ka-fai" },
      date: "2026-12-25",
      duration: { zh: "160 分钟", en: "160 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "香港", en: "Hong Kong" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "主角万梓强演得很有张力，加上妆造，一身痞帅，相当抓人。他的行事作风有迹可循，故事也讲得流畅。最吸引我的是犯罪的细节，看他们如何谋划、如何得手，让人忍不住一直看下去。早有人劝他及时收手，不要树敌太多，老天爷不会永远站在他这边，||结局也正应了这些话||：凡事还是见好就收。",
        en: "The lead, Wan Ziqiang, is played with real intensity, and with the styling to match, his roguish charm is hard to look away from. His choices always make sense for who he is, and the story flows easily. What drew me in most was the detail of the crimes, how they are planned and how they are pulled off. People warn him early on to stop while he can, not to make too many enemies, and that luck will not be on his side forever. ||The ending proves them right||: it is best to quit while you are ahead."
      },
      cover: "assets/covers/kong-qiang.jpg",   // 官方定档海报 ©珠江电影集团 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/空枪",
              en: "https://en.wikipedia.org/wiki/V_(2026_film)" }
    },
    {
      type: "tv",
      title:    { zh: "后会友期", en: "I Miss You" },
      original: "",
      year: 2026,
      creator:  { zh: "芒果TV · 总导演 赵文海",
                  en: "Mango TV · dir. Zhao Wenhai" },
      date: "2026-12-24",
      duration: { zh: "11 期 + 大结局网络大电影", en: "11 episodes + finale film" },
      tags: [
        { zh: "真人秀", en: "Reality" },
        { zh: "友情", en: "Friendship" },
        { zh: "旅行", en: "Travel" }
      ],
      note: {
        zh: "几组旧友各有各的烦恼，放在一起看很妙。尤其是许飞和厉娜，隔着二十年回头看一段友谊，让我对「朋友」这件事也多了些理解。最喜欢的是结局：每个人的决定都很自然，不像为了综艺效果，就是当下真心想做的选择。两个人的生活早已不再重合，许飞还是愿意再同行一程，||把心里的话问出口，也算了了一桩心结||；两个电竞少年之间只是小小的不满，还没被时间磨成伤痕，||说开就和好了||。对他们、对观众，应该都有些启发。",
        en: "Several pairs of old friends, each with their own troubles, and seeing them side by side is fascinating. Xu Fei and Li Na got to me most: watching them look back at a friendship that began twenty years ago gave me a deeper sense of what friendship means. What I love most is the ending. Every decision feels natural, not something done for the cameras, just what each person truly wanted in that moment. Xu Fei and Li Na's lives no longer overlap, yet Xu Fei still came along for one more trip, ||asked what she had been wanting to ask, and seemed to find some closure||. The two young esports players had only a small falling-out that had not had time to leave a scar, ||so once they talked it through, they were friends again||. I think the show gave everyone something to take away, on screen and off."
      },
      cover: "assets/covers/hou-hui-you-qi.jpg",   // 官宣海报 ©芒果TV
      link: "https://www.mgtv.com/h/914227.html"
    },
    {
      type: "movie",
      title:    { zh: "你好，李焕英", en: "Hi, Mom" },
      original: "",
      year: 2021,
      creator:  { zh: "贾玲 · 主演 贾玲、张小斐",
                  en: "Jia Ling · starring Jia Ling & Zhang Xiaofei" },
      date: "2026-12-24",
      duration: { zh: "128 分钟", en: "128 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "亲情", en: "Family" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "主题曲《萱草花》我听了很多年，也很喜欢，却怕电影比歌还煽情，一直没敢看。看了才发现没有想象中夸张，煽情得恰到好处。女儿贾晓玲总觉得自己没给妈妈带来过什么快乐，以为穿越回了妈妈年轻的时候，便想尽办法逗她开心；||没想到妈妈是和她一起来的，早就什么都知道||。最打动我的是这份无条件的爱：妈妈不在意孩子要多出色，也不在意比不比得过别人，孩子的存在本身就是她的快乐。结局也很克制，没有再刻意催泪，只觉得温暖。",
        en: "I have loved the theme song, \"Daylily\" (萱草花), for years, but I put off the film because I was afraid it would be even more of a tearjerker. It turned out to be gentler than I imagined, and sentimental in just the right measure. Jia Xiaoling feels she never brought her mother much joy, so when she seems to have traveled back to her mother's youth, she tries everything to make her happy, ||only to learn that her mother came along with her and knew all the while||. What moved me most is how unconditional that love is. Her mother never needed her to excel or to outdo anyone; simply having her was happiness enough. The ending is restrained too, never straining for more tears, and it left me feeling warm."
      },
      cover: "assets/covers/hi-mom.jpg",   // 官方海报 ©北京文化／大碗娱乐 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/你好，李焕英",
              en: "https://en.wikipedia.org/wiki/Hi,_Mom_(2021_film)" }
    },
    {
      type: "movie",
      title:    { zh: "沙丘3", en: "Dune: Part Three" },
      original: "",
      year: 2026,
      creator:  { zh: "丹尼斯·维伦纽瓦 · 传奇影业 · 原著 弗兰克·赫伯特",
                  en: "Denis Villeneuve · Legendary Pictures · novels by Frank Herbert" },
      date: "2026-12-23",
      duration: { zh: "150 分钟", en: "150 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "史诗", en: "Epic" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "为了看它，我重新开了 AMC 会员，选的还是加州最贵的那一档。片中两位女性角色让我印象很深：厄莉娅是皇帝保罗的妹妹，人很漂亮，起初看着有些古怪，后来才发现相当聪明；契妮是他在沙漠部落里的恋人，有一股坚毅的气质，也很吸引人。不过整体看下来有些云里雾里：设定比较复杂，人物关系要边看边猜，一开始连保罗是好是坏都分不清，||几个角色的死也显得突兀||。作为 IP 大片，看一看也不算差，只是没有特别打动我。",
        en: "I rejoined AMC's membership just to see this, and on the priciest tier at that, the one for California. Two of the women really stayed with me: Alia, Emperor Paul's sister, who is beautiful, a bit odd at first and then clearly very sharp, and Chani, his lover from the desert tribes, whose quiet toughness is just as compelling. As a whole, though, much of it left me lost. The world is a complicated one, I had to work out who was who as I went, at first I couldn't even tell whether Paul was good or bad, and ||several deaths seemed to come out of nowhere||. As a big franchise film it is a decent enough watch, but it never really won me over."
      },
      cover: "assets/covers/dune-part-three.jpg",   // 官方海报 ©Warner Bros. Pictures／Legendary Pictures
      link: { zh: "https://zh.wikipedia.org/wiki/沙丘：第三部",
              en: "https://en.wikipedia.org/wiki/Dune:_Part_Three" }
    },
    {
      type: "book",
      format: "comic",
      title:    { zh: "蓝溪镇", en: "The Legend of Luo Xiaohei: Lanxi Town" },
      original: "罗小黑战记·蓝溪镇",
      year: "2018–2026",
      creator:  { zh: "木头（MTJJ）编 · 孙呱 绘",
                  en: "MTJJ · art by Sun Gua" },
      date: "2026-11-24",
      duration: { zh: "全 139 话", en: "139 chapters" },
      tags: [
        { zh: "漫画", en: "Manhua" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "罗小黑战记", en: "Luo Xiaohei" }
      ],
      note: {
        zh: "看完两部《罗小黑战记》大电影，喜欢上了这个世界观，才来补这部前传。画风我非常喜欢，老君、清凝、狗哥（玄离）三个人在镇上的日常也很温暖。感情写得很细，比如老君为什么开斗帅宫，||狗哥后来为什么离开||。当然也有些突兀的地方，像那伽的登场，还有||老君早年的徒弟，死的死、走的走||，看得有些不明不白，但不妨碍我喜欢。都说清凝仙子和老君的故事很悲，官方七夕发的贺图也专把人往悲处引；||三百年的分离确实让人难过，好在最后是个 happy ending||。",
        en: "I fell for this world through the two Legend of Hei films, so I went back to read the prequel. I adore the art, and the everyday life that Laojun, Qingning and Xuanli share in the town is full of warmth. The emotions are finely drawn, from why Laojun opens the Doushuai Palace arena to ||why Xuanli eventually leaves||. Some parts do feel abrupt: Naga appears almost out of nowhere, and ||Laojun's earlier disciples die or drift away|| without my ever quite understanding why. None of that kept me from loving it. Everyone says the story of Qingning and Laojun is heartbreaking, and even the official Qixi art leaned into the sorrow. ||Their three hundred years apart are truly sad, but thankfully it all comes to a happy ending||."
      },
      cover: "assets/covers/lanxi-town.jpg",   // 单行本第 1 册封面 ©木头・孙呱／江苏凤凰文艺出版社
      link: "https://manga.bilibili.com/detail/mc26551"
    },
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
        zh: "制作精美、设定不雷的宫廷番。很喜欢女主玲琳，任何处境下都乐观坚强，还会自我pua。朱雅媚和黄绢秀之间的友谊是个小亮点，感情的转变很真实，||最后的好结局也让人欣慰||。",
        en: "A beautifully made palace drama with none of the tropes that usually put me off. I love the heroine, Reirin: upbeat and tough no matter what, and fully capable of gaslighting herself into seeing the bright side of anything. The friendship between Shu Gabi and Kou Kenshuu is a quiet highlight — the way their feelings shift rings true, and ||the happy ending is genuinely heartwarming||."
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
        zh: "22 集之前是温馨的日常，带一点紧张感和小冲突。第 22 集巴露莎说：明知自己还有能做的事，却选择逃避或什么都不做，是对生命的亵渎与失职。这句话一下子解释了基古罗的所作所为，也让我感慨人在命运面前何其渺小无助，却又因为信念而伟大。查古穆懂了、长大了，选择竭尽所能去承担、去对抗命运。旁人眼里，这不过是英雄皇子尽了本分；但我们看见了那些放下爱恨、熬过明枪暗箭的人，一起帮勇敢的查古穆做成了从没有人做成的事 —— ||护住水精灵的卵直到孵化，还活了下来||。纳吉之歌真的很好听，像置身田园，又像走过了万水千山。",
        en: "Until episode 22 it is mostly warm everyday life, with a little tension and a few small conflicts. Then Balsa says that if you know there is still something you can do and you run from it, or do nothing, you are betraying life itself. That one line suddenly explained everything Jiguro did, and it struck me how small and helpless people are before fate — and how great their convictions can make them. Chagum understands, grows up, and chooses to shoulder his burden and fight his fate with everything he has. To the rest of the world it is just a heroic prince doing his duty, but we saw the people who made it possible: setting aside old grudges and dodging knives in the dark, they helped a brave boy do what no one had done before — ||keep the water spirit's egg safe until it hatched, and live through it||. And the Nahji song is beautiful; it feels like standing in quiet farmland and like having crossed a thousand mountains and rivers, both at once."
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
        zh: "剧情非常流畅，没想到二十年前的美式动画水平这么高。会看这部纯属误打误撞 —— 朋友推荐的是新上映的动画电影《降世神通》，我误以为说的是这部剧集，一口气连刷三季，反而觉得非常幸运。很喜欢主角团所有人善良但并不完美的样子，大家都有小情绪、有一时走不出的坎，但都真诚地互相帮助、知错就改，简直是我向往的人与人之间的相处方式。也很喜欢设定里每一个人都发现了自己的天赋，没有人是陪衬。最后非常不满 ||Zuko 那么晚才开窍，前期真的很烦||。",
        en: "The story flows beautifully — I had no idea a Western cartoon from twenty years ago could be this good. I only came to it by accident: a friend recommended the new animated Avatar film, I assumed they meant the series, and I ended up bingeing all three seasons. Lucky mistake. I love that the whole main cast is kind without being perfect — they sulk, they get stuck on things they cannot let go of, and they still help each other honestly and own up when they are wrong. That is the way I wish people treated each other. I also love that everyone here finds a gift of their own; nobody is just set dressing. My one complaint: ||Zuko takes forever to wise up, and he is genuinely annoying early on||."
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
        zh: "虽然才看完三季动画主线，见到长大后的神通小队还是倍感欣慰，对当年追过动画的人来说，这部电影的分量应该更重。电影故事线很不错，||结局没有直接变出一整个气和族来圆 Aang 的梦，反而是来之不易的和平让他放下了失去族人的遗憾||，这是我认为电影里处理最成熟的地方。双人御气的创意很不错，但御土（金属）、御水（血）、御火都没有亮眼表现，招式动作的刻画也大打折扣、失去了动画里水柔和、火猛烈、土厚重的美感，甚至 Katara 遇到危险时都没想到御血，有一点点吃书。",
        en: "I only finished the three seasons a couple of weeks ago, and seeing the gang all grown up still got to me. For the people who watched it as kids it must land much harder. The story works, and the ending is the most grown-up thing about it: ||it does not conjure a whole new nation of Air Nomads to grant Aang his wish; instead the hard-won peace is what finally lets him set down the loss of his people||. The two-person airbending is a lovely idea. The bending itself is where it falls short — earth (and metal), water (and blood) and fire get nothing memorable, and the choreography loses what the series had: water soft, fire fierce, earth heavy. Katara does not even think to bloodbend when she is in danger, which feels like the film forgetting its own rules."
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
      type: "movie",
      title:    { zh: "欢迎来龙餐馆", en: "Once Upon a Time in the Middle East" },
      original: "",
      year: 2026,
      creator:  { zh: "文牧野 · 监制 宁浩 · 主演 沈腾、蒋奇明",
                  en: "Wen Muye · produced by Ning Hao · starring Shen Teng & Jiang Qiming" },
      date: "2026-12-23",
      duration: { zh: "140 分钟", en: "140 minutes" },
      tags: [
        { zh: "战争", en: "War" },
        { zh: "剧情", en: "Drama" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "电影从徐福二十年后重返中东讲起，再回到他当年在龙餐馆掌勺的日子，故事讲得非常好。战争爆发后，他和大堂经理马俊生、徒弟赛夫一起守着这家餐馆，还收留了一群孤儿，让大家在战火里有了安身之所。他们善良、接地气，也懂得变通，再加上一手好厨艺，走到哪儿都能和人打成一片，||后来就算进了监狱，也照样张罗出一场圣诞大餐||。我正好是圣诞前后看的，觉得格外应景。||餐馆老板老扎（扎伊德）因为家破人亡走上了歧路，让人唏嘘，但他心里始终留着一点善意，最后还是帮了他们一把。||这么沉重的题材却拍得很幽默，我一边替他们担心，一边又忍不住笑，||看到善良的人最后有了好结果||，心里也跟着舒坦了。",
        en: "The story opens with chef Xu Fu returning to the Middle East after twenty years, and it is told wonderfully from there. In the middle of a war, he, floor manager Ma Junsheng and his young apprentice Seif keep the Loong Restaurant going, taking in orphans and giving everyone a place to belong. They are kind, down-to-earth and quick to adapt, and with cooking that good they can get along with anyone. ||They even pull off a Christmas feast in prison||, which felt just right, since I watched it around Christmas. ||Zaid, the owner, loses his family and takes a dark path, which is hard to watch, but enough of his humanity survives for him to help them in the end.|| For such a heavy subject it is very funny, and I kept laughing even while I worried for them. ||Seeing kindness rewarded in the end|| left me feeling good."
      },
      cover: "assets/covers/dragon-restaurant.jpg",   // 官方海报 ©坏猴子影业 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/欢迎来龙餐馆",
              en: "https://en.wikipedia.org/wiki/Once_Upon_a_Time_in_the_Middle_East" }
    },
    {
      type: "movie",
      title:    { zh: "诺曼底72小时", en: "Pressure" },
      original: "",
      year: 2026,
      creator:  { zh: "安东尼·马拉斯 · Working Title · 原作 大卫·海格（舞台剧） · 主演 安德鲁·斯科特、布兰登·费舍",
                  en: "Anthony Maras · Working Title · play by David Haig · starring Andrew Scott & Brendan Fraser" },
      date: "2026-06-06",
      duration: { zh: "100 分钟", en: "100 minutes" },
      tags: [
        { zh: "战争", en: "War" },
        { zh: "历史", en: "Historical" },
        { zh: "二战", en: "World War II" }
      ],
      note: {
        zh: "这部电影的题材选得很好，它把目光放在诺曼底登陆前最关键的几天，讲的却是战争背后的一份天气预报。气象学家斯塔格非常专业，在所有人都盼着好天气的时候，他坚持说暴风雨要来，也因此承受了很大的压力。好在一路上有人愿意帮他，比如艾森豪威尔的秘书凯，斯塔格也就这样慢慢说服了大家。片子拍得很文艺，人物的心理和周围的环境几乎融为一体，天气越是压抑，越能感受到他心里的挣扎。当年做预报还要往天上放探空气球，这样的画面我以前没有在别的电影里见过，觉得很特别。",
        en: "What a well-chosen subject: the film takes the most critical days before the Normandy landings and tells the story of the weather forecast behind them. James Stagg is a meteorologist who really knows his job. While everyone else is hoping for clear skies, he insists that a storm is coming, and he comes under enormous pressure for it. Luckily there are people willing to help, among them Eisenhower's secretary, Kay Summersby, and little by little he wins the others over. It has the feel of an arthouse film, with the characters' state of mind and their surroundings almost blending into one: the more oppressive the weather, the more you feel his inner struggle. Forecasting back then also meant sending balloons up into the sky, something I had never seen in a film before, and I found it quite special."
      },
      cover: "assets/covers/pressure.jpg",   // 官方海报 ©Working Title Films
      link: { zh: "https://zh.wikipedia.org/wiki/诺曼底72小时",
              en: "https://en.wikipedia.org/wiki/Pressure_(2026_film)" }
    },
    {
      type: "movie",
      title:    { zh: "超级马力欧银河大电影", en: "The Super Mario Galaxy Movie" },
      original: "",
      year: 2026,
      creator:  { zh: "Aaron Horvath、Michael Jelenic · 照明娱乐、任天堂",
                  en: "Aaron Horvath & Michael Jelenic · Illumination, Nintendo" },
      date: "2026-05-11",
      duration: { zh: "98 分钟", en: "98 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "冒险", en: "Adventure" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "这个 IP 我挺喜欢的。||碧姬公主和罗莎塔是姐妹，两人手拉手还能召唤宇宙力量||，这个设定很酷，也很温暖。罗莎塔和小星星们的互动也很可爱，她就像它们的妈妈。小绿龙耀西也不错。这些都是游戏里的角色，在电影里看到感觉还挺亲切的。",
        en: "I like this franchise. ||Princess Peach and Rosalina are sisters, and when they hold hands they can summon the power of the cosmos||, which is a cool idea and a sweet one too. Rosalina is also adorable with the little stars, the Lumas, who see her as their mom. Yoshi, the little green dinosaur, is fun too. They are all characters from the games, so it was nice to see such familiar faces in a movie."
      },
      cover: "assets/covers/super-mario-galaxy-movie.jpg",   // 官方海报 ©Nintendo／Universal Studios
      link: { zh: "https://zh.wikipedia.org/wiki/超級瑪利歐銀河電影版",
              en: "https://en.wikipedia.org/wiki/The_Super_Mario_Galaxy_Movie" }
    },
    {
      type: "movie",
      title:    { zh: "挽救计划", en: "Project Hail Mary" },
      original: "",
      year: 2026,
      creator:  { zh: "菲尔·罗德、克里斯托弗·米勒 · 原著 安迪·威尔 · 主演 瑞恩·高斯林",
                  en: "Phil Lord & Christopher Miller · novel by Andy Weir · starring Ryan Gosling" },
      date: "2026-03-27",
      duration: { zh: "156 分钟", en: "156 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "冒险", en: "Adventure" },
        { zh: "太空", en: "Space" }
      ],
      note: {
        zh: "我挺喜欢科幻片，这部在其中也算非常不错。它的设定独树一帜，拍成电影却不觉得违和，小说和电影应该都很出色。最喜欢的是宇航员格雷斯和小石头外星人 Rocky 的友谊，他们一开始连话都听不懂，先是互相交换东西，后来又一起在飞船上给 Rocky 搭出能待的地方，就这样循序渐进地成了好朋友。Rocky 非常可爱，主角演得也很好，大部分时间都是他独自和 Rocky 演对手戏，却完全撑得起来。后来才知道，||格雷斯当初是被地球上的人坑上飞船的||，还好||他最后去了 Rocky 的星球，那边专门给他造了一个能生活的舱||，有好朋友陪伴，也很好。",
        en: "I like sci-fi, and this is a really good one. The premise is unlike anything else, yet it never feels off on screen. I'm not sure whether to credit the novel or the film for that, so probably both. What I love most is the friendship between Grace, the astronaut, and Rocky, the little rock-like alien. At first they can't understand a word the other says, so they start by trading things, then work together to build a space on the ship where Rocky can survive, and step by step they become good friends. Rocky is just so cute, and the lead is great too: for most of the film he has only Rocky to act opposite, and he carries it. Later you find out that ||the people back on Earth had double-crossed Grace to get him on that ship||. Luckily ||he ends up on Rocky's planet, where they build him a dome he can live in||, and with a good friend around, that's not a bad way for things to turn out."
      },
      cover: "assets/covers/project-hail-mary.jpg",   // 官方海报 ©Amazon MGM Studios
      link: { zh: "https://zh.wikipedia.org/wiki/極限返航_(電影)",
              en: "https://en.wikipedia.org/wiki/Project_Hail_Mary_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "河狸变身计划", en: "Hoppers" },
      original: "",
      year: 2026,
      creator:  { zh: "Daniel Chong · 皮克斯",
                  en: "Daniel Chong · Pixar" },
      date: "2026-03-14",
      duration: { zh: "104 分钟", en: "104 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "科幻", en: "Sci-fi" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "这部电影很酷，我最大的收获是知道了河狸是怎么筑巢、怎么生活的。MIT 的吉祥物就是河狸，后来我带人参观时总会多讲几句，都是从这里学来的。我不太懂动物学，但觉得它对河狸生活环境的描述很不错，动物之间的规则也很有意思，比如它们依然会互相捕食，没有为了和谐就破坏自然法则。故事也是围着这片环境展开的：池塘是梅宝和奶奶最重要的回忆，为了保护它、把河狸找回来，她偷用了实验室的项目，变成一只河狸，去阻止市长修路的计划。剧情很标准，就是正义战胜邪恶，不过我挺喜欢这种直接的故事，没有太多反转，反而不会生硬。||中间也有波折，梅宝被强行退出了河狸的身体，无法再像以前那样和河狸国王乔治说话，但最后他们还是好朋友，一起坐在池塘边看风景，十分美好。||",
        en: "This movie is really cool, and the biggest thing I got out of it was learning how beavers build their homes and how they live. The beaver is MIT's mascot, so now whenever I show people around campus I throw in a few extra facts, all of them from this film. I don't know much about zoology, but I thought it did a nice job with the beavers' habitat, and the rules the animals live by are fun too. They still eat each other, for example; the film doesn't bend the laws of nature just to keep everyone friendly. The story grows out of that same place. The pond holds Mabel's most important memories of her grandmother, so to protect it and bring the beavers back, she sneaks into a lab project, becomes a beaver herself and sets out to stop the mayor's plan to build a road through it. The plot is pretty standard, good beats evil, but I like how direct it is. Without a lot of twists, it never feels forced. ||There are setbacks along the way: Mabel gets pulled out of the beaver's body and can no longer talk with George, the beaver king, the way she used to. But they stay good friends, and in the end they sit by the pond together and take in the view, which I loved.||"
      },
      cover: "assets/covers/hoppers.jpg",   // 官方海报 ©Disney／Pixar
      link: { zh: "https://zh.wikipedia.org/wiki/狸想世界",
              en: "https://en.wikipedia.org/wiki/Hoppers_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "荒岛求救", en: "Send Help" },
      original: "",
      year: 2026,
      creator:  { zh: "萨姆·雷米 · 主演 瑞秋·麦克亚当斯、迪伦·奥布莱恩",
                  en: "Sam Raimi · starring Rachel McAdams & Dylan O'Brien" },
      date: "2026-02-06",
      duration: { zh: "113 分钟", en: "113 minutes" },
      tags: [
        { zh: "惊悚", en: "Thriller" },
        { zh: "生存", en: "Survival" },
        { zh: "黑色幽默", en: "Black comedy" }
      ],
      note: {
        zh: "这部电影很有戏剧性，反转也多，堪称打工人的爽片。飞机失事以后，琳达和看不起她的领导布拉德利流落到荒岛上，两个人的地位一下子反了过来。没想到她的生存技能这么强，还能做出那么精致的食物，||后来才发现果然是假的，都是偷来的||。再往后她就||黑化了，为了一直压他一头，把来找他的人都杀了，最后连他也没有放过。我觉得领导罪不至死||，不过它本来就是黑色幽默，也就不必计较。看的时候心惊胆战，一直猜不到哪边会赢，惊悚片的效果确实拍出来了。",
        en: "Very dramatic, full of twists, and pure wish fulfillment for anyone with a boss. After a plane crash, Linda is stranded on an island with Bradley, the boss who looks down on her, and suddenly their positions are reversed. I didn't expect her survival skills to be that good, or that she could turn out such fancy food. ||Of course it turns out to be fake, all of it stolen.|| Then she ||goes to the dark side: to keep the upper hand, she kills the people who come looking for him, and in the end she finishes him off too. I don't think he deserved to die||, but it's a black comedy, so whatever. It really did keep me on edge, and I could never guess which of them would win, so it works as a thriller."
      },
      cover: "assets/covers/send-help.jpg",   // 官方海报 ©20th Century Studios
      link: { zh: "https://zh.wikipedia.org/wiki/荒島囚救",
              en: "https://en.wikipedia.org/wiki/Send_Help" }
    },
    {
      type: "movie",
      title:    { zh: "阿凡达：火与烬", en: "Avatar: Fire and Ash" },
      original: "",
      year: 2025,
      creator:  { zh: "詹姆斯·卡梅隆 · 光风暴娱乐",
                  en: "James Cameron · Lightstorm Entertainment" },
      date: "2025-12-20",
      duration: { zh: "197 分钟", en: "197 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "史诗", en: "Epic" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "这一部多了灰烬族，他们还与夸里奇联手，不过最吸引我的还是里面的女性角色，纳美人的女性非常美，而且各有各的厉害之处。印象最深的是妈妈奈蒂莉，她身上有纳美人的野性，也不像爸爸杰克有那么多顾虑，就是要保护家人，非常纯粹，帅气极了。||为了救杰克，她还把自己画成灰烬族的样子，混进了人类的基地。||琪莉我也很喜欢，||她相当于母神的孩子，可以操控自然的力量。||另外我之前一直有点担心蜘蛛，他是人类，没有纳美人那么高大灵活，还得戴面罩呼吸，和大家一起生活总会有些不方便。||好在这次阴差阳错，琪莉让他能直接在潘多拉呼吸了。||他自己也帮了不少忙。||最可惜的是海洋部落的妈妈罗娜尔，刚生下小女儿就死了，孩子们的一个好朋友也死了，对他们来说有些残忍。||其他的还是一如既往地好，这个 IP 确实很不错。",
        en: "This one introduces the Ash People, who team up with Quaritch, but what drew me in most was the female characters. Na'vi women really are beautiful, and each of them is formidable in her own way. The one who stayed with me most is Neytiri, the mom. She has all the wildness of the Na'vi, and unlike Jake, the dad, she doesn't get caught up in second thoughts. She is there to protect her family, pure and simple, and she is unbelievably cool. ||To rescue Jake, she even paints herself like one of the Ash People and slips into the human base.|| I'm very fond of Kiri too. ||She is more or less the child of the Great Mother and can command the forces of nature.|| I had also always worried a little about Spider. He is human, not as big or agile as the Na'vi, and he needs a mask to breathe, so living among them was bound to be hard on him. ||Luckily, by a twist of fate, Kiri makes it possible for him to breathe Pandora's air.|| He helps out quite a bit himself, too. ||The saddest part is Ronal, the mother in the ocean clan, who dies right after giving birth to a baby girl. One of the kids' good friends dies as well, which felt a little cruel to them all.|| Everything else is as good as ever. Avatar really is a great franchise."
      },
      cover: "assets/covers/avatar-fire-and-ash.jpg",   // 官方海报 ©20th Century Studios
      link: { zh: "https://zh.wikipedia.org/wiki/阿凡達：火與燼",
              en: "https://en.wikipedia.org/wiki/Avatar:_Fire_and_Ash" }
    },
    {
      type: "movie",
      title:    { zh: "咒术回战 涩谷事变×死灭回游 剧场版", en: "Jujutsu Kaisen: Execution" },
      original: "劇場版 呪術廻戦「渋谷事変 特別編集版」×「死滅回游 先行上映」",
      year: 2025,
      creator:  { zh: "御所园翔太 · MAPPA · 原作 芥见下下",
                  en: "Shota Goshozono · MAPPA · manga by Gege Akutami" },
      date: "2025-12-12",
      duration: { zh: "88 分钟", en: "88 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "动作", en: "Action" }
      ],
      note: {
        zh: "动画我只看过不到十集，所以这部从头到尾完全没看懂，不知道谁在打谁，也不知道为什么要打，就这么坐了 88 分钟。它默认你看过动画，这个人是谁、前因后果是什么，都不会再讲一遍，所以基本只适合粉丝看。但既然在电影院上映，我就会默认它可以单独当一部电影来看，不需要提前做功课。如果不是这样，最好事先标清楚，这一点做得很差。看完我对角色毫无印象，对这个 IP 的好感反而降低了。",
        en: "I've seen fewer than ten episodes of the anime, so I understood nothing here from start to finish. I didn't know who was fighting whom, or why, and I just sat there for 88 minutes. It assumes you've watched the show and never stops to explain who anyone is or what led up to all this, so it's really only for fans. But when something opens in theaters, I take it for granted that it works as a movie on its own, with no homework required. If it doesn't, it should say so up front, and on that count it does a really poor job. I came away with no impression of the characters, and I actually like the franchise less than I did before."
      },
      cover: "assets/covers/jujutsu-kaisen-execution.jpg",   // 官方海报 ©芥見下々／集英社・呪術廻戦製作委員会
      link: { zh: "https://movie.douban.com/subject/37505432/",
              en: "https://gkids.com/films/jujutsu-kaisen-execution" }
    },
    {
      type: "movie",
      title:    { zh: "疯狂动物城2", en: "Zootopia 2" },
      original: "",
      year: 2025,
      creator:  { zh: "杰拉德·布什、拜恩·霍华德 · 迪士尼动画",
                  en: "Jared Bush & Byron Howard · Walt Disney Animation Studios" },
      date: "2025-12-03",
      duration: { zh: "108 分钟", en: "108 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "这一部依然保持了高质量。第一部已经很出色，我原本还在想第二部能讲什么，结果讲得还是很好。印象最深的是沙漠里的那场狂欢节，所有动物都在唱歌跳舞，还有美貌的夏奇羊登台，场面特别盛大，那首《Zoo》也很洗脑。沼泽市场也做得很好，水生动物和爬行动物都住在那里。||爬行动物在动物城本来有自己的一块地方，后来被林雪猁家族占了，还被赶了出去，最后总算拿了回来，我觉得这个剧情设置得很好。||蛇盖瑞也很可爱，||这次立了大功，他冻得快撑不住的时候，朱迪还抱着他取暖。||大家的友情很温暖，画面也让人印象深刻。",
        en: "As high quality as ever. The first one was already very good, and I had wondered what a second one could possibly be about, but it tells its story really well. What stayed with me most is the festival in the desert, with all the animals singing and dancing and the gorgeous Gazelle up on stage. It's such a grand scene, and the song, Zoo, is a real earworm. Marsh Market is nicely done too, with its aquatic animals and reptiles. ||The reptiles once had their own part of Zootopia, until the Lynxley family took it over and they were driven out. In the end they finally get it back, and I like that as a story.|| Gary the snake is adorable as well. ||He really saves the day here, and when he is freezing, Judy hugs him to warm him up.|| The friendships are heartwarming, and the visuals are memorable."
      },
      cover: "assets/covers/zootopia-2.jpg",   // 官方院线海报（美国版）©Disney
      link: { zh: "https://zh.wikipedia.org/wiki/動物方城市2",
              en: "https://en.wikipedia.org/wiki/Zootopia_2" }
    },
    {
      type: "movie",
      title:    { zh: "电锯人剧场版：蕾塞篇", en: "Chainsaw Man – The Movie: Reze Arc" },
      original: "劇場版 チェンソーマン レゼ篇",
      year: 2025,
      creator:  { zh: "吉原达矢 · MAPPA · 原作 藤本树",
                  en: "Tatsuya Yoshihara · MAPPA · manga by Tatsuki Fujimoto" },
      date: "2025-10-29",
      duration: { zh: "100 分钟", en: "100 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "动作", en: "Action" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "那几个月看的日漫电影里，这部算是做得不错的。动画我之前只看过不到十集，不过这部讲的是电次和蕾塞相遇的故事，比较独立，看起来没有什么障碍。蕾塞很美，我挺喜欢她，而且||她是炸弹恶魔，能力特别强，公安那么多人都拦不住她||。她和电次的经历也有些相似，都没上过学，||打归打，她对电次应该是动了真心的。最后她本已决定回去找他，却在半路上被玛奇玛杀了||，十分可惜。其他人也很有意思，鲨鱼魔人比姆负责搞笑，早川秋和天使恶魔之间的情谊也不错，||天使快被台风卷走的时候，秋死死拉着他不放手。||整体剧情流畅，画面也还可以。",
        en: "Of the anime movies I saw in those few months, this was one of the better ones. I had only watched fewer than ten episodes of the show, but this is a fairly self-contained story about Denji meeting a girl named Reze, so I had no trouble following it. Reze is gorgeous and I like her a lot. ||She is also the Bomb Devil, and so powerful that all of Public Safety can't stop her.|| She and Denji have a bit in common, since neither of them ever went to school, ||and for all the fighting, I think she really did fall for him. In the end she makes up her mind to go back to him, only for Makima to have her killed on the way||, which is a shame. The others are fun too. Beam, the Shark Fiend, is there for the laughs, and I like the bond between Aki and the Angel Devil. ||When the typhoon is about to sweep Angel away, Aki holds on and won't let go.|| The story flows well, and the visuals are decent."
      },
      cover: "assets/covers/chainsaw-man-reze-arc.jpg",   // 官方海报 ©藤本タツキ／集英社・MAPPA
      link: { zh: "https://zh.wikipedia.org/wiki/劇場版『鏈鋸人_蕾潔篇』",
              en: "https://en.wikipedia.org/wiki/Chainsaw_Man_–_The_Movie:_Reze_Arc" }
    },
    {
      type: "movie",
      title:    { zh: "创：战神", en: "Tron: Ares" },
      original: "",
      year: 2025,
      creator:  { zh: "约阿希姆·伦宁 · 迪士尼",
                  en: "Joachim Rønning · Walt Disney Pictures" },
      date: "2025-10-11",
      duration: { zh: "119 分钟", en: "119 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "动作", en: "Action" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "最震撼的是光影效果，我到现在还记得。摩托车和武器上都带着光条，车驶过之后，还能拉出一道光的屏障，把追上来的人直接撞碎，特别酷。这种光影不只适合拍电影，做成乐园项目和周边也很合适，后来我们去迪士尼，还真看到了创的过山车。剧情也还不错，讲的是数字世界里的东西可以直接变成实体，虽然有点玄幻，具体是谁在打谁我也记不清了，不过单看特效就已经很过瘾。",
        en: "The light effects are absolutely stunning, and I still remember them now. The motorcycles and weapons are all lined with light, and as a bike speeds along it can even trail a wall of light that smashes whoever is chasing it to pieces, which is so cool. This kind of design isn't only good for movies, it would suit theme parks and merchandise too, and sure enough, when we went to Disney later on, there was a Tron roller coaster. The story is pretty good as well. It's about things from the digital world being turned straight into physical objects, and although that's a bit far-fetched and I no longer remember exactly who was fighting whom, the effects alone are a thrill to watch."
      },
      cover: "assets/covers/tron-ares.jpg",   // 官方海报 ©Disney
      link: { zh: "https://zh.wikipedia.org/wiki/創：戰神",
              en: "https://en.wikipedia.org/wiki/Tron:_Ares" }
    },
    {
      type: "movie",
      title:    { zh: "阿凡达：水之道", en: "Avatar: The Way of Water" },
      original: "",
      year: 2022,
      creator:  { zh: "詹姆斯·卡梅隆 · 光风暴娱乐",
                  en: "James Cameron · Lightstorm Entertainment" },
      date: "2025-10-04",
      duration: { zh: "192 分钟", en: "192 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "史诗", en: "Epic" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "我和鸟儿看这部纯属乌龙。当时听说《阿凡达》第三部要上映了，我打开 AMC 看到《阿凡达》，没有细看就买了票，看着看着才发现是《水之道》重映，早就看过了。不过再看一遍依然很有意思。这一部多了一个海洋部落，他们和森林部落的皮肤、肌肉线条都不一样，真有一种物种多样性的感觉。双方起初有些小冲突，但首领一家人都很好，孩子们之间的友谊也很有趣。洛阿克和图鲲帕亚坎这条线我也喜欢，帕亚坎被同伴赶了出来，大家都说它凶，||其实是因为人类杀了它的妈妈||，还好孩子们愿意相信它。可惜||最后的大战中大哥死了，他性格那么好||。蜘蛛还||把夸里奇救了上来||，简直是养虎为患。这个 IP 最吸引我的还是真实，演员的动作和表情都被捕捉下来，再变成纳美人的样子，看起来就像他们本来就长这样。",
        en: "Lulu and I saw this one entirely by mistake. We'd heard the third Avatar was coming out, so I opened the AMC app, saw the word Avatar and bought a ticket without reading any further. Only once we were watching did we realize it was a re-release of The Way of Water, which we had already seen. It was still a lot of fun the second time. This one brings in an ocean clan whose skin and muscles look different from those of the forest people, so it really feels like biodiversity at work. There is some friction at first, but the chief's family are good people, and the friendships among the kids are fun to watch. I also like the story of Lo'ak and Payakan, the whale-like tulkun. Payakan was cast out by his own kind and everyone calls him dangerous, when really ||it all began with humans killing his mother||. Luckily the kids believe in him. Sadly, ||the eldest brother, Neteyam, dies in the final battle, and he was such a good-natured guy||. And then Spider ||goes and pulls Quaritch out of the water||, which is just asking for trouble. What draws me to Avatar most is how real it looks. The actors' movements and expressions are captured and turned into the Na'vi, and you would think they had always looked that way."
      },
      cover: "assets/covers/avatar-way-of-water.jpg",   // 官方海报 ©20th Century Studios
      link: { zh: "https://zh.wikipedia.org/wiki/阿凡達：水之道",
              en: "https://en.wikipedia.org/wiki/Avatar:_The_Way_of_Water" }
    },
    {
      type: "movie",
      title:    { zh: "一战再战", en: "One Battle After Another" },
      original: "",
      year: 2025,
      creator:  { zh: "保罗·托马斯·安德森 · 华纳兄弟 · 主演 莱昂纳多·迪卡普里奥、西恩·潘",
                  en: "Paul Thomas Anderson · Warner Bros. · starring Leonardo DiCaprio & Sean Penn" },
      date: "2025-09-28",
      duration: { zh: "162 分钟", en: "162 minutes" },
      tags: [
        { zh: "动作", en: "Action" },
        { zh: "惊悚", en: "Thriller" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "这部电影拍得不错，有几分西部牛仔加枪战的感觉。主角鲍勃算不上能干，但很善良，为了寻找女儿薇拉一路奔波。印象最深的是他跟着一群年轻人在屋顶之间跑，结果自己掉了下去，这个有趣的场面我至今记忆犹新。薇拉也很顽强，||最后她自己解决了追杀她的人，和赶来的鲍勃在公路上重逢。||父女俩各自经历了不少磨难，这份父女情很好，整体是一次不错的体验。",
        en: "Well made, with a bit of a cowboy Western feel, plus gunfights. Bob, the lead, isn't the most capable guy, but he has a good heart, and he goes through all sorts of trouble to find his daughter, Willa. What I remember best is him running across the rooftops with a group of young people, only to fall off. It was funny, and the scene is still vivid in my mind. Willa is tough as well. ||In the end she deals with the man hunting her by herself, and is reunited on the highway with Bob, who has been racing to reach her.|| The two of them each go through quite an ordeal, and I liked the bond between father and daughter. Overall it was a good experience."
      },
      cover: "assets/covers/one-battle-after-another.jpg",   // 官方海报 ©Warner Bros. Pictures
      link: { zh: "https://zh.wikipedia.org/wiki/一戰再戰",
              en: "https://en.wikipedia.org/wiki/One_Battle_After_Another" }
    },
    {
      type: "movie",
      title:    { zh: "时光留声", en: "The History of Sound" },
      original: "",
      year: 2025,
      creator:  { zh: "奥利弗·赫曼努斯 · 原著 本·沙特克 · 主演 保罗·麦斯卡、乔什·奥康纳",
                  en: "Oliver Hermanus · short story by Ben Shattuck · starring Paul Mescal & Josh O'Connor" },
      date: "2025-09-20",
      duration: { zh: "128 分钟", en: "128 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "历史", en: "Historical" },
        { zh: "音乐", en: "Music" }
      ],
      note: {
        zh: "看片名我还以为是讲声音研究史的，没想到讲的是一对恋人。莱昂内尔和大卫在波士顿学音乐时认识，巧的是我也是在波士顿看的。后来两人结伴去缅因州的乡间收集民歌，这段我看得很入迷，每个人做音乐的方式都不一样，他们就用蜡筒一首一首录下来，非常有意思。可惜才看他们收集了两家，我就睡着了，醒来已经是很多年以后。那趟旅行之后两人就分开了，莱昂内尔写信一直等不到回音，||几年后找过去，才知道大卫早就自杀了。又过了几十年，当年录的那些蜡筒才寄到他手里||。结局非常悲伤，不过我想，至少那趟旅行大卫是快乐的。虽然中间睡了那么久，我还是挺喜欢这部电影。",
        en: "From the title I thought this would be about the history of sound research. Instead it's about a couple. Lionel and David meet while studying music in Boston, which happens to be where I saw the film. Later they set off together through rural Maine to collect folk songs, and I was completely absorbed by that part. Everyone they meet makes music in a different way, and the two of them record it song by song on wax cylinders, which was fascinating. Sadly, they had only collected from two households when I fell asleep, and by the time I woke up, many years had passed. After that trip the two of them part ways. Lionel's letters go unanswered, and ||when he goes looking for David a few years later, he learns that David took his own life long ago. Decades later, the cylinders they recorded finally arrive at his door||. It's a very sad ending, but I like to think that David was happy on that trip, at least. Even though I slept through so much of the middle, I still really like this film."
      },
      cover: "assets/covers/history-of-sound.jpg",   // 官方海报 ©MUBI
      link: { zh: "https://movie.douban.com/subject/35641244/",
              en: "https://en.wikipedia.org/wiki/The_History_of_Sound" }
    },
    {
      type: "movie",
      title:    { zh: "绮梦之旅", en: "A Big Bold Beautiful Journey" },
      original: "",
      year: 2025,
      creator:  { zh: "Kogonada · 主演 玛格特·罗比、科林·法瑞尔",
                  en: "Kogonada · starring Margot Robbie & Colin Farrell" },
      date: "2025-09-19",
      duration: { zh: "109 分钟", en: "109 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "大卫和莎拉本来不熟，结伴上路以后，一路上会遇到一扇扇门，推开就能回到过去，这个设定很新颖，我挺喜欢的。可惜第三扇门才看到一半，我就睡了过去，快到结尾才醒了一小会儿，||看到他们各自回到小时候的家，弥补了以前的遗憾。||所以这部我其实没怎么看，觉倒是睡得很香。不得不说，AMC 的 Signature Recliner 实在太舒服，人稍微有些困，片子又稍微不那么吸引人，很快就睡着了。",
        en: "David and Sarah barely know each other when they end up on the road together, and along the way they keep coming across doors that lead back into the past. It's a fresh idea, and I quite like it. Unfortunately, I dozed off halfway through the third door and only woke up for a little while near the end, ||when each of them goes back to their childhood home and makes up for old regrets.|| So I didn't really see much of this one, though I did sleep very well. I have to say, AMC's Signature Recliner is something else. If you're even slightly tired and the movie is even slightly less than gripping, you're out like a light."
      },
      cover: "assets/covers/big-bold-beautiful-journey.jpg",   // 官方海报 ©Sony Pictures
      link: { zh: "https://zh.wikipedia.org/wiki/奇幻導航",
              en: "https://en.wikipedia.org/wiki/A_Big_Bold_Beautiful_Journey" }
    },
    {
      type: "movie",
      title:    { zh: "唐顿庄园3：盛世终章", en: "Downton Abbey: The Grand Finale" },
      original: "",
      year: 2025,
      creator:  { zh: "西蒙·柯蒂斯 · Carnival Films",
                  en: "Simon Curtis · Carnival Films" },
      date: "2025-09-13",
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "历史", en: "Historical" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "这部电影是陪鸟儿去看的。鸟儿一直在追《唐顿庄园》，我之前从来没听说过，看完觉得很不错。故事发生在 1930 年的英国，讲的是一个贵族家庭在庄园里的生活。大女儿玛丽有些离经叛道，因为离婚被上流社会排挤，家里人便借着办晚宴帮她挽回名声。剧情细节我记不太清了，印象最深的是群像，出场的人那么多，每个人都有自己的特点，形象也很饱满，是一部很好的群戏。当时影院里来了很多老爷爷老奶奶，看来是个很受大家喜欢的老 IP。",
        en: "I went to this one to keep Lulu company. Lulu has followed Downton Abbey all along, while I had never even heard of it, but I ended up enjoying it. It's set in England in 1930 and follows the life of an aristocratic family on their estate. Mary, the eldest daughter, is a bit of a rebel. High society shuns her over her divorce, so the family uses a dinner party to help restore her reputation. I don't remember the plot in much detail. What stayed with me is the ensemble: there are so many characters, yet each has a distinct personality and feels fully drawn. There were a lot of elderly people in the theater that day, so I guess it's a long-running favorite."
      },
      cover: "assets/covers/downton-abbey-grand-finale.jpg",   // 官方海报 ©Focus Features
      link: { zh: "https://movie.douban.com/subject/35881440/",
              en: "https://en.wikipedia.org/wiki/Downton_Abbey:_The_Grand_Finale" }
    },
    {
      type: "movie",
      title:    { zh: "鬼灭之刃：无限城篇 第一章 猗窝座再袭", en: "Demon Slayer: Kimetsu no Yaiba – Infinity Castle" },
      original: "劇場版「鬼滅の刃」無限城編 第一章 猗窩座再来",
      year: 2025,
      creator:  { zh: "外崎春雄 · ufotable · 原作 吾峠呼世晴",
                  en: "Haruo Sotozaki · ufotable · manga by Koyoharu Gotouge" },
      date: "2025-09-13",
      duration: { zh: "155 分钟", en: "155 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "动作", en: "Action" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "这部电影是我提议去看的，结果鸟儿比我更喜欢。前面的动画我都看过，漫画也早就看完了大结局，平时看动画又习惯开 1.5 倍速，所以坐在影院里看两个半小时，便觉得节奏特别慢，一直在打斗，剧情却没有推进多少。不过||蝴蝶忍牺牲的那段||，虽然已经看过无数遍了，还是觉得她很勇敢，||尤其是她看见姐姐让她加油的那一刻||。鸟儿很喜欢||猗窝座还是人类时的爱情故事||，我倒觉得一般，有点为了悲剧而悲剧。",
        en: "I was the one who suggested seeing this, but Lulu ended up liking it more than I did. I've seen all of the anime that came before it, finished the manga long ago, and usually watch anime at 1.5x speed, so two and a half hours in a theater felt really slow, with constant fighting and not much progress in the story. Still, even though I've seen ||Shinobu's sacrifice|| countless times, I was struck again by how brave she is, ||especially in the moment when she sees her sister urging her on||. Lulu loved ||the love story from when Akaza was still human||. I thought it was just okay, a bit like tragedy for tragedy's sake."
      },
      cover: "assets/covers/demon-slayer-infinity-castle.jpg",   // 官方海报 ©吾峠呼世晴／集英社・アニプレックス・ufotable
      link: { zh: "https://zh.wikipedia.org/wiki/劇場版「鬼滅之刃」無限城篇_第一章_猗窩座再襲",
              en: "https://en.wikipedia.org/wiki/Demon_Slayer:_Kimetsu_no_Yaiba_–_The_Movie:_Infinity_Castle" }
    },
    {
      type: "movie",
      title:    { zh: "大白鲨（50 周年重映）", en: "Jaws (50th Anniversary)" },
      original: "",
      year: 1975,
      creator:  { zh: "史蒂文·斯皮尔伯格 · 环球影业 · 原著 彼得·本奇利",
                  en: "Steven Spielberg · Universal Pictures · novel by Peter Benchley" },
      date: "2025-09-10",
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "惊悚", en: "Thriller" },
        { zh: "经典重映", en: "Re-release" }
      ],
      note: {
        zh: "我和鸟儿纯粹是闲来无事才去看的。原以为 50 周年重映会加一些新特效，或者有什么新鲜的内容，没想到只是原样重新放映一遍。故事很简单，就是一条巨大的大白鲨，大家一起去抓它。当年的道具确实一般，鲨鱼头特别假，它一冒出来我们就想笑。不过偶尔看看老电影，感觉也不错。",
        en: "Lulu and I only went to this because we had nothing better to do. I figured a 50th anniversary re-release might come with some new effects or something fun, but it really was just the same movie shown again. The story is simple: there's an enormous great white shark, and everyone goes after it. The props of the time weren't great, and the shark's head looks so fake that we wanted to laugh every time it popped up. Still, it's nice to watch an old movie once in a while."
      },
      cover: "assets/covers/jaws.jpg",   // 官方海报 ©Universal Pictures
      link: { zh: "https://zh.wikipedia.org/wiki/大白鯊_(電影)",
              en: "https://en.wikipedia.org/wiki/Jaws_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "罗小黑战记2", en: "The Legend of Hei 2" },
      original: "",
      year: 2025,
      creator:  { zh: "木头（MTJJ）、顾杰 · 寒木春华",
                  en: "MTJJ & Gu Jie · HMCH" },
      date: "2025-09-07",
      duration: { zh: "120 分钟", en: "120 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "罗小黑战记", en: "Luo Xiaohei" }
      ],
      note: {
        zh: "画风一如既往地酷炫。最喜欢师姐鹿野，外冷内热，行事果决，为了替师父无限洗清嫌疑独当一面，帅气极了；她的过往很动人，也让人看到无限确实是位好师父。小黑与她从理念不合到并肩作战、彼此守护，最后和解，这条线写得很温暖。甲和乙贡献了不少笑点，哪吒活得自在，也强得过瘾。全片话不多，但句句有用，幽默也恰到好处，留出的空间正好让人沉浸在画面里；动作、特效、景深和空间感都非常出色。||反派灵遥的立场可以理解，我却始终喜欢不起来：妖精聚灵而生，本就不易，流石会馆的众妖却成了他的牺牲品，实在太惨。||",
        en: "The art is as dazzling as ever. My favorite is Luye, Xiaohei's senior under the same master: cool on the surface, warm underneath, and decisive in everything she does as she sets out to clear Wuxian's name. Her past is deeply moving, and it shows what a good master Wuxian has been. She and Xiaohei begin at odds, then fight side by side, protect each other and finally make peace, which gives the film its warmth. Jia and Yi bring plenty of laughs, and Nezha is as free-spirited as he is powerful. The script is spare, but every line counts and the humor lands, leaving room to sink into the visuals. The action, effects, depth and sense of space are all superb. ||I can understand where the villain, Lingyao, is coming from, but I still can't like him. Spirits are born from gathered spiritual energy, and no such life comes easily, yet he sacrifices those of the Liushi Guild Hall for his cause. It is heartbreaking.||"
      },
      cover: "assets/covers/legend-of-hei-2.jpg",   // 官方海报 ©寒木春华
      link: { zh: "https://zh.wikipedia.org/wiki/罗小黑战记2",
              en: "https://en.wikipedia.org/wiki/The_Legend_of_Hei_II" }
    },
    {
      type: "movie",
      title:    { zh: "封神第二部：战火西岐", en: "Creation of the Gods II: Demon Force" },
      original: "",
      year: 2025,
      creator:  { zh: "乌尔善 · 主演 费翔、于适",
                  en: "Wuershan · starring Fei Xiang & Yu Shi" },
      date: "2025-03",   // 大致时间：北美 2025-01-29 先在 IMAX 上映，01-31 扩大上映，过了一两个月在电脑上看的
      duration: { zh: "144 分钟", en: "144 minutes" },
      tags: [
        { zh: "奇幻", en: "Fantasy" },
        { zh: "史诗", en: "Epic" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部上映以后风评不太好，但我和鸟儿还是好奇，过了一两个月在电脑上一起看了。大家谈论最多的就是那个大蓝巨人，看起来确实有些滑稽。||它其实是纣王的儿子殷郊变的||。对我来说唯一的亮点，是闻仲攻打西岐那一段：天色骤然变黑，空中的镜子照下光来，被照到的人就动弹不得，||大家互相帮忙，一起守住西岐||，拍得还不错。其他剧情我已经记不太清了。",
        en: "The word on this one wasn't great after it came out, but Lulu and I were still curious, so a month or two later we watched it together on a computer. What people talked about most was the big blue giant, and it does look a bit silly. ||It's actually Yin Jiao, the king's son, in another form.|| For me the one highlight was Wen Zhong's attack on Xiqi. The sky goes dark, mirrors in the air shine beams of light down, and anyone caught in them can no longer move, ||while everyone helps each other to hold the city||. That part was pretty good. I don't remember much of the rest of the story."
      },
      cover: "assets/covers/creation-of-the-gods-2.jpg",   // 官方海报 ©北京文化 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/封神第二部：战火西岐",
              en: "https://en.wikipedia.org/wiki/Creation_of_the_Gods_II:_Demon_Force" }
    },
    {
      type: "movie",
      title:    { zh: "哪吒之魔童闹海", en: "Ne Zha 2" },
      original: "",
      year: 2025,
      creator:  { zh: "饺子 · 可可豆动画",
                  en: "Jiaozi · Chengdu Coco Cartoon" },
      date: "2025-02",   // 大致时间：北美 2025-02-14 上映，上映没多久去看的
      duration: { zh: "144 分钟", en: "144 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "有第一部在前，这一部给我的感觉就很一般，故事平平，哪吒甚至不太像一个正面形象。为了救敖丙，他去抓那些善良的妖，可它们什么坏事也没做，只是守着自己那一方土地，让大家过得安安稳稳。后来才知道，||是仙界的无量仙翁想把它们都炼成丹||。可是哪吒、敖丙，还有师父太乙真人，好像都没有自己的判断，仙界说什么就是什么，||非要到最后才发现不对||，我觉得有些说不过去。||哪吒的妈妈被炼成丹药那段||，也像是为了让人难过特意安排的，或者是在给下一部铺垫。不过这是 Viona 回国前，我、鸟儿和 Viona 最后几次聚在一起，当时还有点小插曲，所以看电影的那一天我还是印象很深。",
        en: "Coming after the first film, this one felt pretty average to me. The story is just okay, and Ne Zha hardly seems like a good guy anymore. To save Ao Bing, he goes around capturing kind-hearted demons who have done nothing wrong. They only look after their own patch of land and keep everyone there safe. Later we learn that ||Wuliang, the immortal in charge up in heaven, wants to refine them all into pills||. But Ne Zha, Ao Bing and their master, Taiyi, never seem to think for themselves. They go along with whatever heaven says and ||only realize something is wrong near the end||, which I found hard to buy. ||The part where Ne Zha's mother is turned into a pill|| also feels like it was put there just to make us sad, or to set up the next film. Still, it was one of the last times Lulu, Viona and I got together before Viona moved back home, and the day came with a little adventure of its own, so I still remember it very well."
      },
      cover: "assets/covers/ne-zha-2.jpg",   // 官方海报 ©光线影业 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/哪吒之魔童闹海",
              en: "https://en.wikipedia.org/wiki/Ne_Zha_2" }
    },
    {
      type: "movie",
      title:    { zh: "破·地狱", en: "The Last Dance" },
      original: "破·地獄",
      year: 2024,
      creator:  { zh: "陈茂贤 · 主演 黄子华、许冠文",
                  en: "Anselm Chan · starring Dayo Wong & Michael Hui" },
      date: "2024-12",   // 大致时间：北美 2024-12-06 上映，过了几天在波士顿 AMC 看的
      duration: { zh: "127 分钟", en: "127 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "香港", en: "Hong Kong" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影让我印象很深，也让我非常感动。它的想法很妙：为逝者办的那些仪式，其实更重要的是安慰还在世的人，让他们能走出来。主角道生原本是做婚庆的，半路才进了殡葬这一行，正因为是门外汉，他不会一味循规蹈矩，反而在做的过程中越来越能体察人心。||所以文哥去世以后，他才会顶着同行的反对，坚持让女儿文玥和哥哥志斌一起为父亲破地狱，这一段非常精彩。||这部电影给我的启发也很大。人已经走了，重要的是如何让活着的人早点走出悲伤，心里踏实一些，也把生死看开一点。",
        en: "This one left a deep impression on me, and I found it very moving. I love the idea at its heart: the rites we hold for the dead matter even more as a comfort to the living, a way to help them move on. Dominic, the lead, used to be a wedding planner and only ended up in the funeral business midway through his career. Because he is an outsider, he doesn't just follow the rules, and the longer he does the work, the better he understands what people are feeling. ||That's why, when Master Man dies, he stands up to everyone else in the trade and insists that Man's daughter, Yuet, perform the Break Hell's Gate ritual for their father together with her brother, Ben. It's a wonderful scene.|| The film gave me a lot to think about, too. Once someone is gone, what matters is helping the people left behind to find their way out of grief sooner, feel more at peace, and see life and death a little more calmly."
      },
      cover: "assets/covers/the-last-dance.jpg",   // 官方海报（英文版）©英皇电影
      link: { zh: "https://zh.wikipedia.org/wiki/破·地獄",
              en: "https://en.wikipedia.org/wiki/The_Last_Dance_(2024_film)" }
    },
    {
      type: "movie",
      title:    { zh: "好东西", en: "Her Story" },
      original: "",
      year: 2024,
      creator:  { zh: "邵艺辉 · 主演 宋佳、钟楚曦",
                  en: "Shao Yihui · starring Song Jia & Zhong Chuxi" },
      date: "2025-01",   // 大致时间：北美 2024-11-28 上映，看的是鸟儿的第三场，波士顿 AMC
      duration: { zh: "123 分钟", en: "123 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影很有趣，鸟儿特别喜欢，前后看了三场，第三场是叫上我一起去的。小叶非常美。她和邻居王铁梅性格相差很大，各有各的坎要过，王铁梅帮小叶走出来了一些，自己也跟着走出来了一些，这种互帮互助的感觉很好。",
        en: "This one is a lot of fun. Lulu loved it and saw it three times, bringing me along for the third. Xiao Ye is so beautiful. She and her neighbor, Wang Tiemei, are very different people, and each has something to get past. Tiemei helps Xiao Ye move forward a little and moves forward a little herself along the way, and I liked that feeling of two people helping each other."
      },
      cover: "assets/covers/her-story.jpg",   // 官方海报 ©麦特影业 等出品方
      link: { zh: "https://movie.douban.com/subject/36154853/",
              en: "https://en.wikipedia.org/wiki/Her_Story_(2024_film)" }
    },
    {
      type: "movie",
      title:    { zh: "热辣滚烫", en: "YOLO" },
      original: "",
      year: 2024,
      creator:  { zh: "贾玲 · 主演 贾玲、雷佳音、张小斐",
                  en: "Jia Ling · starring Jia Ling, Lei Jiayin & Zhang Xiaofei" },
      date: "2024-03",   // 大致时间：北美 2024-03-08 上映，上映没多久去看的
      duration: { zh: "129 分钟", en: "129 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部片子后来争议很大，但我至今仍觉得很不错。女主杜乐莹一开始过得一团糟，在家待了十年，不努力，又恋爱脑，身体也不好，可能比我们谁都要失败。可就是这样一个人，也会因为一件事去努力。她没有办法让教练昊坤好好打拳，便干脆自己去打，||练了一年，以业余选手的身份站上了赛场。她当然打不过专业选手，电影也没有硬让她赢||，但能走到那一步就已经非常棒了。我还特别喜欢主题曲《小美满》，看完以后经常听，也经常唱。它让人去留意生活里那些很小的事，小事里面也有很美妙的东西。世界是什么样，很多时候取决于你愿意怎样去看它。",
        en: "This film became quite controversial later on, but I still think it's pretty good. When we meet Du Leying, her life is a mess. She has spent ten years at home, doesn't try at anything, loses her head over love and isn't in good health. She may be doing worse than any of us. Yet even she can find something worth working for. When she can't get her coach, Hao Kun, to take his boxing seriously, she decides to do it herself, ||trains for a year and steps into the ring as an amateur. Of course she can't beat a professional, and the film doesn't force a win for her||, but just getting that far is already amazing. I also love the theme song, \"Xiao Mei Man\" (Little Happiness), which I've listened to and sung a lot ever since. It invites you to notice the small things in life, because there is something wonderful in them too. What the world looks like often depends on how you choose to see it."
      },
      cover: "assets/covers/yolo.jpg",   // 官方海报 ©新丽电影 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/热辣滚烫",
              en: "https://en.wikipedia.org/wiki/YOLO_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "你想活出怎样的人生（苍鹭与少年）", en: "The Boy and the Heron" },
      original: "君たちはどう生きるか",
      year: 2023,
      creator:  { zh: "宫崎骏 · 吉卜力工作室", en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2024-01",   // 大致时间：北美 2023-12-08 上映，过了一个月左右去看的
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "宫崎骏的动画电影我一直非常喜欢，如果要选最喜欢的三部，大概有两部都是他的作品，所以这部出来之前我的期待很高。画风还是熟悉的样子，但一开始我觉得很难看懂，很多东西不知道他在隐喻什么。我只看了一遍，后来却想了很久。网上有很多解读，有人说它是政治写照，我倒没有想得那么深，我看到的就是一个出生在富裕家庭的小孩子，还有他眼里的世界。真人的亲人都在竭尽全力保护他，在另一个世界里，||年轻时的妈妈火美也用火护着他||。最后||曾舅公想把石头和那个世界都交给他，他拒绝了||。我的理解是，他||没有留在别人想交给他的世界里，而是||去追求自己想要的东西。米津玄师唱的主题曲《地球仪》我也很喜欢，有一种要突破什么的力量。看完再想想，宫崎骏自己也生在一个条件不错的家庭，这给了他追求艺术的自由，这种感觉很奇妙。",
        en: "I've always loved Hayao Miyazaki's animated films. If you asked me for my top three, two of them would probably be his, so my expectations were very high before this one came out. The art still has that familiar look, but at first I found the film hard to follow, and I often couldn't tell what he was hinting at. I only saw it once, yet I kept thinking about it for a long time. There are many readings of it online, as a political statement and so on, but I didn't look for anything that deep. What I saw was a boy born into a well-off family, and the world through his eyes. Everyone in Mahito's family does all they can to protect him. In the other world, even ||his mother as a young girl, Himi, keeps him safe with her fire||. In the end ||his great-granduncle wants to hand him the stones and that whole world, and he says no||. The way I see it, he ||chooses not to stay in a world that others want to give him, and|| goes after what he wants for himself. I also love the theme song, \"Spinning Globe\" by Kenshi Yonezu, which has the energy of someone trying to break through. Looking back, Miyazaki himself was born into a comfortable family, which gave him the freedom to pursue his art, and I find that connection rather wonderful."
      },
      cover: "assets/covers/the-boy-and-the-heron.jpg",   // 日本官方海报 ©Studio Ghibli
      link: { zh: "https://zh.wikipedia.org/wiki/蒼鷺與少年",
              en: "https://en.wikipedia.org/wiki/The_Boy_and_the_Heron" }
    },
    {
      type: "movie",
      title:    { zh: "封神第一部：朝歌风云", en: "Creation of the Gods I: Kingdom of Storms" },
      original: "",
      year: 2023,
      creator:  { zh: "乌尔善 · 主演 费翔、于适",
                  en: "Wuershan · starring Fei Xiang & Yu Shi" },
      date: "2023-09",   // 大致时间：北美 2023-09-22 上映
      duration: { zh: "148 分钟", en: "148 minutes" },
      tags: [
        { zh: "奇幻", en: "Fantasy" },
        { zh: "史诗", en: "Epic" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "第一部的故事我觉得很不错，质子这个设定也很有意思。纣王殷寿把各路诸侯的儿子养在身边，叫他们儿子，其实是拿他们当工具，好控制各个诸侯国。这些质子朝夕相处，相处得像兄弟一样，这种感情很奇妙。后来四大伯侯私下商量要反他，||他就逼这几个质子去杀自己的父亲。除了崇应彪，其他人都下不了手||。虽然被养在纣王身边，但他们都知道那才是自己的父亲，没有泯灭人性，这一点很难得。||姬发最后也在大家的帮助下回到了自己的国家。||我特别喜欢妲己，演得实在太好了，尤其是她对纣王的那种感情，还有那种像人又像狐的感觉。特效在当时看来也还不错。",
        en: "I thought the story of this first part was pretty good, and the idea of the hostage sons is an interesting one. Yin Shou, King Zhou of Shang, keeps the sons of his lords at his side and calls them his own sons, but really they are tools for controlling each lord's land. Living side by side, these young men become like real brothers, and there is something strange and special about that bond. Later, when the four great dukes secretly discuss turning against him, ||he orders their sons to kill their own fathers. Apart from Chong Yingbiao, none of them can bring themselves to do it||. The king may have raised them, but they know who their real fathers are, and they never lose their humanity, which means a lot. ||In the end, with help from the others, Ji Fa makes it back to his homeland.|| I especially love Daji. The performance is just so good, above all her feelings for the king and the way she seems half human, half fox. The effects looked decent to me at the time, too."
      },
      cover: "assets/covers/creation-of-the-gods-1.jpg",   // 官方海报 ©北京文化 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/封神第一部：朝歌风云",
              en: "https://en.wikipedia.org/wiki/Creation_of_the_Gods_I:_Kingdom_of_Storms" }
    },
    {
      type: "movie",
      title:    { zh: "罗小黑战记", en: "The Legend of Hei" },
      original: "",
      year: 2019,
      creator:  { zh: "木头（MTJJ） · 寒木春华", en: "MTJJ · HMCH" },
      date: "2019-10",   // 大致时间：在北美看的，国内平台 2019-10-18 上线
      duration: { zh: "101 分钟", en: "101 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "罗小黑战记", en: "Luo Xiaohei" }
      ],
      note: {
        zh: "能力设定很新鲜：除了金、木、冰、火这些御灵系，还有感知、操控傀儡、夺取他人能力等等，小黑一个人就兼有御金、传送和领域。画面既有漫画的美感，又有动画的流畅，金属线的打斗尤其利落；虽是 2D，空间感却不输 3D，在楼宇与林木间穿梭的场面十分震撼。剧情中等偏上。||风息令人又气又怜，手段偏激，初衷却只是找回家园；他的同伴们温柔可爱；无限起初强势得让人反感，后来才显出可靠的一面。||看完略有遗憾，但画风和镜头实在让我喜欢。",
        en: "The powers feel fresh. Beyond metal, wood, ice and fire, there are spirits and humans who can sense things from afar, control puppets or steal the abilities of others, and Xiaohei alone can command metal, teleport and open a spatial domain. The film pairs the beauty of a comic with wonderfully fluid animation, and the metal-thread fights are especially crisp. Though it is 2D, its sense of space rivals 3D, and the chases between buildings and through the trees are breathtaking. The story is slightly above average. ||Fengxi is both infuriating and pitiable, extreme in his methods yet longing only for his lost home. His companions are gentle and endearing, while Wuxian seems overbearing at first and only later proves dependable.|| It left me with a few small regrets, but I truly love its art and camerawork."
      },
      cover: "assets/covers/legend-of-hei.jpg",   // 官方海报 ©寒木春华
      link: { zh: "https://zh.wikipedia.org/wiki/罗小黑战记_(电影)",
              en: "https://en.wikipedia.org/wiki/The_Legend_of_Hei" }
    },
    {
      type: "movie",
      title:    { zh: "哪吒之魔童降世", en: "Ne Zha" },
      original: "",
      year: 2019,
      creator:  { zh: "饺子 · 可可豆动画",
                  en: "Jiaozi · Chengdu Coco Cartoon" },
      date: "2019-09",   // 大致时间：北美 2019-08-29 先在 IMAX 上映，09-06 扩大上映，一个月内在电影院看的
      duration: { zh: "110 分钟", en: "110 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "虽然已经过去很多年，我仍记得自己当时非常喜欢。哪吒在中国已经被改编过很多次，动画、小说里都有他，这一部却与以往很不一样，没有直接把他写成一个正义的形象，灵珠和魔丸的设定也很新颖。而且剧本是做电影的人自己写的，并非改编自某一本小说，特效和其他各方面的表现也都不错。哪吒小时候总被大家当成妖怪，那种处境很容易引起共鸣。到最后，||灵珠也会犯错，魔丸也可以拯救苍生。哪吒和敖丙和解了||，这样的结局当然是好的，但我觉得最好的还是这个概念：不用在意别人怎么定义你，自己做什么才是最重要的。",
        en: "It's been many years, but I remember really enjoying this one when I saw it. Nezha has been adapted many times in China, in animation, novels and more, yet this version is quite different from the ones before. It doesn't simply present him as a righteous hero, and the idea of the Spirit Pearl and the Demon Orb feels truly fresh. The script was also written by the filmmakers themselves rather than adapted from a particular novel, and the effects and everything else are well done too. As a little boy, Ne Zha is treated like a monster by everyone around him, and it's easy to relate to what he goes through. By the end, ||the Spirit Pearl can do wrong too, and the Demon Orb can save everyone. Ne Zha and Ao Bing make peace||, and a happy ending is nice, of course, but what I like best is the idea behind it: you don't have to care how other people define you. What matters most is what you do."
      },
      cover: "assets/covers/ne-zha.jpg",   // 官方海报 ©光线影业 等出品方
      link: { zh: "https://zh.wikipedia.org/wiki/哪吒之魔童降世",
              en: "https://en.wikipedia.org/wiki/Ne_Zha_(2019_film)" }
    },
    {
      type: "movie",
      title:    { zh: "萤火虫之墓", en: "Grave of the Fireflies" },
      original: "火垂るの墓",
      year: 1988,
      creator:  { zh: "高畑勋 · 吉卜力工作室",
                  en: "Isao Takahata · Studio Ghibli" },
      date: "2011",   // 大致时间
      duration: { zh: "89 分钟", en: "89 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "战争", en: "War" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "影片讲述了战争中一对失去家园的兄妹。轰炸到来以前，清太和节子过着幸福无忧的生活，转眼之间，就只剩下两个人相依为命。清太要养活妹妹，却缺钱少粮，只能趁着空袭冒险潜入别人家里偷东西，每次得手，兄妹俩才能过上一段稍好的日子。后来节子病倒了，||神志不清，把玻璃弹珠当作最爱吃的糖果含在嘴里||。清太取出母亲留下的存款，好不容易买来了西瓜，||她却只吃下一点，便再也没有醒来||。||不久以后，清太也死在了车站||。当时看的时候，我对清太很恼火：兄妹俩原本借住在阿姨家，饭菜虽然简陋，可那时大家都吃不饱，他却不愿帮忙干活，还带着妹妹搬去防空洞单独生活。后来才想到，他自己也只是个孩子，一切又来得太突然，能做到这样已经不容易了。战争让孩子突然去承受一个他们根本不懂、也不知该如何面对的世界，实在是一场悲剧。",
        en: "The film follows a brother and sister who lose their home in the war. Before the bombing, Seita and Setsuko lived happily without a care, and then, in an instant, they have only each other. Seita has to provide for his little sister, but with so little money and food, all he can do is risk slipping into other people's houses to steal during the air raids, and each time he succeeds, the two of them can live a little better for a while. Then Setsuko falls ill, ||and in her confusion she sucks on glass marbles, taking them for the candy she loves||. Seita withdraws the savings their mother left and finally manages to buy a watermelon, ||but she eats only a little and never wakes again||. ||Not long after, Seita dies too, in a train station||. When I watched it, I was quite angry with Seita. The two of them had been staying with their aunt, and though the meals were meagre, no one had enough to eat back then, yet he was unwilling to help with the work and took his sister off to live on their own in a bomb shelter. Only later did it occur to me that he was just a child himself, that it had all happened too suddenly, and that managing even this much was hard enough. War suddenly forces children to bear a world they don't understand and have no idea how to face, and that is a true tragedy."
      },
      cover: "assets/covers/grave-of-the-fireflies.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/萤火虫之墓",
              en: "https://en.wikipedia.org/wiki/Grave_of_the_Fireflies" }
    },
    {
      type: "movie",
      title:    { zh: "天空之城", en: "Castle in the Sky" },
      original: "天空の城ラピュタ",
      year: 1986,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2011",   // 大致时间
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "冒险", en: "Adventure" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "这是我看的第一部宫崎骏电影，第一次只看了一半，但希达戴着项链从空中缓缓降落的画面，已经让我大开眼界。后来完整地看完，又被天空之城和城里的巨大机器人深深震撼。在我眼里，希达像是一位被保护着的小公主，可她来到地面以后，和巴鲁一起在海盗的飞船上干活，再脏再累也愿意做，而那群海盗其实也是很好的人。岛上的生态也美妙极了，废弃的城里长满了植物，还有小动物安静地生活着。希达善良而坚定，为了不让岛上的力量被坏人利用，||和巴鲁一起念出了毁灭咒语“巴鲁斯”||。||城堡随之崩塌，剩下的部分连着大树一起升上了高空，他们则乘着滑翔机离开了||。整部电影都非常梦幻。",
        en: "This was the first Hayao Miyazaki film I ever saw. The first time I only got through half of it, but the image of Sheeta drifting slowly down from the sky with her pendant had already opened my eyes. When I later watched it all the way through, I was awestruck by the castle in the sky and the giant robots there. To me Sheeta seems like a little princess who is being protected, and yet once she is down on the ground, she works alongside Pazu on the pirates' airship, willing to take on any job, however dirty or tiring. The pirates turn out to be good people too. The nature on the island is just as wonderful, with plants growing all over the deserted city and small animals living there in peace. Sheeta is kind and strong-willed, and to keep the island's power from being used by bad people, ||she and Pazu speak the spell of destruction, “Balse”, together||. ||The castle falls apart, and what is left of it rises high into the sky together with the great tree, while they leave on a glider||. The whole film feels like a dream."
      },
      cover: "assets/covers/castle-in-the-sky.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/天空之城",
              en: "https://en.wikipedia.org/wiki/Castle_in_the_Sky" }
    },
    {
      type: "movie",
      title:    { zh: "千与千寻", en: "Spirited Away" },
      original: "千と千尋の神隠し",
      year: 2001,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2011",   // 大致时间
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "这是我最早看的动画电影之一，它教会了我做人要善良、勤劳。千寻误入了神灵的世界，父母又被变成了猪，除了一开始就帮她的白龙，其他人的善意都不太明显，要找回爸爸妈妈一起离开，在当时看起来几乎不可能。可是她很坚定，先靠自己在油屋里站稳脚跟，有了能力以后，又去帮助白龙和无脸男。哪怕离目标远得摸不到边，她也没有放弃，愿意帮她的人也越来越多。钱婆婆还送了她一根编好的发绳，||最后她和父母一起离开时，头上依然戴着它||，像是对这段旅程的纪念。我也很喜欢周深唱的中文版主题曲《亲爱的旅人啊》。",
        en: "This was one of the first animated films I ever watched, and it taught me to be kind and hard-working. Chihiro wanders into the world of the spirits and her parents are turned into pigs. Apart from Haku, who helps her from the start, no one shows her much obvious kindness, and finding her parents and getting out together seems almost impossible. But she is determined. She first finds her feet at the bathhouse on her own, and once she is able to, she goes on to help Haku and No-Face. Even when her goal is hopelessly far out of reach, she never gives up, and more and more people become willing to help her. Zeniba also gives her a woven hair tie, ||and she is still wearing it when she finally leaves with her parents||, like a keepsake of the whole journey. I also love the Chinese version of the theme song, sung by Zhou Shen."
      },
      cover: "assets/covers/spirited-away.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/千与千寻",
              en: "https://en.wikipedia.org/wiki/Spirited_Away" }
    },
    {
      type: "movie",
      title:    { zh: "红猪", en: "Porco Rosso" },
      original: "紅の豚",
      year: 1992,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2011",   // 大致时间
      duration: { zh: "94 分钟", en: "94 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "冒险", en: "Adventure" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "当年看到有人评价，说红猪过的就是自己向往的生活，看看日落，喝喝美酒，十分潇洒，我出于好奇便找来看了。主角波鲁克是一位技艺高超的飞行员，曾在第一次世界大战中表现出色。后来他变成了猪的模样，独自居住在亚得里亚海的一座小岛上，以打击空中海盗为生，闲时抽烟饮酒，活得肆意洒脱。||最后的决斗在空中难分胜负，他便与对手跳入浅水，以拳击一决高下||，这也正符合他的性情。美丽的吉娜一直倾心于他，时常在花园里等待他的到来。||到了片尾，花园里已不见她等待的身影，只有一架红色的飞机静静停在一旁||。",
        en: "Years ago I came across a comment from someone who said that Porco Rosso was living the life they dreamed of, watching sunsets, drinking good wine and not having a care in the world, so I watched the film out of curiosity. Porco is a brilliant pilot who distinguished himself in the First World War. He has since taken on the face of a pig and lives alone on a small island in the Adriatic, making his living by fighting air pirates and spending his leisure hours smoking and drinking, entirely on his own terms. ||When the final duel cannot be settled in the air, he and his opponent leap into the shallows and decide it with their fists||, which is perfectly in keeping with his character. The beautiful Gina has long been in love with him and often waits in her garden for him to come. ||At the very end she is no longer there waiting, and only a red plane rests quietly beside the garden||."
      },
      cover: "assets/covers/porco-rosso.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/红猪",
              en: "https://en.wikipedia.org/wiki/Porco_Rosso" }
    },
    {
      type: "movie",
      title:    { zh: "哈尔的移动城堡", en: "Howl's Moving Castle" },
      original: "ハウルの動く城",
      year: 2004,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2011",   // 大致时间
      duration: { zh: "119 分钟", en: "119 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "这部电影是我上课时偷偷看完的，画面非常酷，尤其是后半段，哈尔牵着苏菲从花海走到空中，又松开手让她自己往前走，那一幕非常美。苏菲中了诅咒，变成了一位老婆婆，落差实在太大，没想到她自己倒是适应得很快。她离开了家，来到哈尔的移动城堡，本来只想随便找个地方活下去，却发现哈尔、小男孩马鲁克和小火苗卡西法都需要她，也在这里找到了自己的价值。哈尔并不在意她的外表，看重的是她美好的内心，带着她随城堡四处旅行，||自己则化身成一只黑色的大鸟，去阻止两国的战争||。||最后诅咒解开，苏菲也变回了年轻时的样子||。",
        en: "I watched this one in secret during class. It looks incredibly cool, especially the scene in the second half where Howl leads Sophie by the hand from a field of flowers out into the air, then lets go so she can walk on by herself. It is so beautiful. Sophie is put under a curse and becomes an old woman. The change is drastic, yet she adapts surprisingly quickly. She leaves home and comes to Howl's moving castle, only looking for somewhere to get by, but finds that Howl, the young boy Markl and the little flame Calcifer all need her, and she discovers her own worth there. Howl doesn't mind what she looks like and values the good person she is inside. He takes her travelling with the castle, ||while he turns into a great black bird and tries to stop the war between the two countries||. ||In the end the curse is broken, and Sophie is young again||."
      },
      cover: "assets/covers/howls-moving-castle.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/哈尔的移动城堡",
              en: "https://en.wikipedia.org/wiki/Howl's_Moving_Castle_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "悬崖上的金鱼姬", en: "Ponyo" },
      original: "崖の上のポニョ",
      year: 2008,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2021",   // 大致时间
      duration: { zh: "101 分钟", en: "101 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "五岁的宗介在海边救下一条小金鱼，给她取名叫波妞。波妞喜欢上了宗介，一心想变成人类，便从海底逃出来找他，却不小心引发了一场海啸。小镇被海水淹没，两人乘着用魔法变大的玩具船，一路寻找宗介的妈妈。波妞的妈妈是海之女神，身形巨大，看起来有些不近人情；爸爸藤本在她面前说不上什么话，却也是个不错的人，只是放心不下女儿。||最后，宗介答应无论波妞是鱼还是人都会喜欢她，波妞也放弃了魔法，变成人类，留在了宗介身边||。两个孩子一起经历了不少波折，这份喜欢单纯又可爱。",
        en: "Five-year-old Sosuke rescues a little goldfish by the sea and names her Ponyo. Ponyo takes a liking to him and longs to become human, so she escapes from the bottom of the sea to find him, setting off a tsunami by accident. With the town under water, the two of them set out in a toy boat made bigger by magic to look for Sosuke's mother. Ponyo's mother is the goddess of the sea, enormous and seemingly a little mean. Her father, Fujimoto, has little say in front of her, but he is a decent person too, only worried about his daughter. ||In the end Sosuke promises to love Ponyo whether she is a fish or a human, and Ponyo gives up her magic, becomes human and stays by his side||. The two children go through quite a lot together, and their fondness for each other is simple and adorable."
      },
      cover: "assets/covers/ponyo.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/崖上的波妞",
              en: "https://en.wikipedia.org/wiki/Ponyo" }
    },
    {
      type: "movie",
      title:    { zh: "夏日大作战", en: "Summer Wars" },
      original: "サマーウォーズ",
      year: 2009,
      creator:  { zh: "细田守 · MADHOUSE",
                  en: "Mamoru Hosoda · Madhouse" },
      date: "2019",   // 大致时间
      duration: { zh: "114 分钟", en: "114 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "科幻", en: "Sci-fi" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "暑假里，高中生健二跟着学姐夏希回到她的老家，为曾祖母荣奶奶庆祝九十岁生日。这一大家子人性格各异，有的气势十足，有的自由散漫，有的温柔亲切，聚在一起却其乐融融。荣奶奶个性鲜明，有一家之主的风范。没过多久，虚拟世界 OZ 遭到入侵，现实生活也随之陷入混乱，||荣奶奶又在这时突然离世||。一家人不分大人孩子，齐心协力投入战斗：健二负责破解密码，沉迷电脑的佳主马操纵游戏角色迎战，||夏希则凭着一手花札，赢回了被夺走的账号||。散是满天星，聚是一家人，这样的大家庭真好。",
        en: "During the summer holidays, high-school student Kenji goes with Natsuki, an older girl from his school, to her family home to celebrate her great-grandmother Sakae's ninetieth birthday. The members of this big family could hardly be more different: some are full of fire, some are carefree and easygoing, some are gentle and kind, yet together they are warm and happy. Sakae has a strong personality and the bearing of a true head of the family. Before long the virtual world OZ is hacked and real life is thrown into chaos too, ||and just then Sakae suddenly passes away||. Adults and children alike join the fight with one heart: Kenji cracks the codes, computer-obsessed Kazuma sends his game character into battle, ||and Natsuki wins back the stolen accounts with her skill at hanafuda cards||. Apart they are stars scattered across the sky, together they are one family, and a big family like this is a wonderful thing."
      },
      cover: "assets/covers/summer-wars.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/夏日大作戰",
              en: "https://en.wikipedia.org/wiki/Summer_Wars" }
    },
    {
      type: "movie",
      title:    { zh: "狼的孩子雨和雪", en: "Wolf Children" },
      original: "おおかみこどもの雨と雪",
      year: 2012,
      creator:  { zh: "细田守 · 地图工作室",
                  en: "Mamoru Hosoda · Studio Chizu" },
      date: "2013",   // 大致时间
      duration: { zh: "117 分钟", en: "117 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "大学生花爱上了一个狼人，生下姐姐雪和弟弟雨。||雨出生不久，爸爸外出寻找食物时意外身亡||。我总觉得他太不小心了，那种时候，安全比什么都要紧。两个孩子还不会控制自己，时常变成狼嚎叫，惊扰邻居，花便带着他们搬到乡下，在村民的帮助下学会了种田。小时候的雪无拘无束，在山野间四处奔跑，上学以后却一心想融入人类社会，||还因为失手抓伤同学草平而十分愧疚||。雨正好相反，从前胆小怕生，也不愿上学，后来却跟着山里的狐狸学习，||最终选择做一匹狼，守护山林||。||他把遇险的妈妈送下山，又在山顶以一声长啸向她告别||，这一幕令我十分感动。独自养大两个如此特殊的孩子实在不易，而孩子们也在曲折中各自找到了想要的生活。",
        en: "Hana, a university student, falls in love with a wolf man and has two children with him, a girl named Yuki and her younger brother Ame. ||Not long after Ame is born, their father dies in an accident while out looking for food||. I can't help feeling he was too careless, since at a time like that nothing matters more than staying safe. The children can't yet control themselves and often turn into wolves and howl, disturbing the neighbours, so Hana moves with them to the countryside, where she learns to farm with the villagers' help. As a little girl Yuki is completely free-spirited and runs wild in the hills, but once she starts school she sets her heart on fitting into human society, ||and feels terribly guilty after accidentally scratching her classmate Sohei||. Ame is just the opposite. He starts out timid and unwilling to go to school, but later he learns from a fox in the mountains ||and in the end chooses to be a wolf and watch over the forest||. ||After carrying his mother to safety, he says goodbye to her with a long howl from the mountaintop||, a scene that moved me deeply. Raising two such unusual children alone is truly hard, and the children, too, each find the life they want after many twists and turns."
      },
      cover: "assets/covers/wolf-children.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/狼的孩子雨和雪",
              en: "https://en.wikipedia.org/wiki/Wolf_Children" }
    },
    {
      type: "movie",
      title:    { zh: "朝花夕誓：于离别之朝束起约定之花", en: "Maquia: When the Promised Flower Blooms" },
      original: "さよならの朝に約束の花をかざろう",
      year: 2018,
      creator:  { zh: "冈田麿里 · P.A.WORKS",
                  en: "Mari Okada · P.A. Works" },
      date: "2019",   // 大致时间
      duration: { zh: "115 分钟", en: "115 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "伊欧夫一族以织布闻名，容貌停留在十五岁，能活数百年。邻国的国王觊觎他们的长寿，派兵毁掉了他们的家园。少女玛琪亚与族人失散，途中捡到一个男婴，取名艾瑞尔，在好心人的帮助下将他抚养长大。她既要融入人类社会，又要工作谋生，还是第一次做母亲，有过崩溃，也有过许多温馨的时刻，艾瑞尔让她体会到了做母亲的幸福。后来艾瑞尔渐渐长大，她的容貌却始终不变，旁人甚至以为两人是恋人，||艾瑞尔最终离开了她，独自从军，也有了自己的家庭||。她的好友蕾莉亚则被掳进王宫，被迫成为王妃，生下女儿，||最后从高台一跃而下，乘着巨兽离去，终于重获自由||。多年以后，||玛琪亚回到年迈的艾瑞尔身边，静静陪他走完了最后一程||。她曾经约定，做了母亲就不再哭，||离开时却还是放声大哭||。这部电影非常温柔，令我十分感动。",
        en: "The Iorph are a clan famed for their weaving, who keep the looks of a fifteen-year-old and live for hundreds of years. The king of a neighbouring country covets their long life and sends soldiers who destroy their home. Maquia, a young Iorph girl, is separated from her people. Along the way she finds a baby boy, names him Ariel and raises him with the help of kind strangers. She has to fit into human society and work for a living, all while being a mother for the first time. There are breakdowns, and there are many tender moments too, and Ariel shows her how happy being a mother can be. As he grows up her looks never change, until people even take the two of them for a couple, ||and in the end Ariel leaves her to join the army and starts a family of his own||. Her friend Leilia, meanwhile, is carried off to the palace, forced to become a princess and gives birth to a daughter, ||and at last she leaps from a high terrace and flies away on a great winged beast, free again||. Many years later, ||Maquia returns to the aged Ariel and quietly stays with him to the very end||. She had once promised that as a mother she would never cry again, ||yet as she leaves she weeps out loud||. It is a very gentle film, and it moved me deeply."
      },
      cover: "assets/covers/maquia.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/道別的早晨就用約定之花點綴吧",
              en: "https://en.wikipedia.org/wiki/Maquia:_When_the_Promised_Flower_Blooms" }
    },
    {
      type: "movie",
      title:    { zh: "对某飞行员的追忆", en: "The Princess and the Pilot" },
      original: "とある飛空士への追憶",
      year: 2011,
      creator:  { zh: "宍户淳 · MADHOUSE",
                  en: "Jun Shishido · Madhouse" },
      date: "2019",   // 大致时间
      duration: { zh: "100 分钟", en: "100 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "冒险", en: "Adventure" },
        { zh: "爱情", en: "Romance" }
      ],
      note: {
        zh: "飞行员查尔斯接到一项秘密任务，要驾驶水上飞机，护送未来的皇妃璜娜飞越一万两千公里的大海。璜娜起初还是一副大小姐的样子，查尔斯则凭着高超的技艺，一路保护着她。途中查尔斯受了伤，两人降落在一座岛上休整，有了更深入的交流。璜娜剪去长发，告别过去的自己，两人也渐渐生出感情。我印象最深的，是他们在空中飞行时，巨大的敌方舰队突然从云层里穿出来，那一幕非常震撼。可璜娜终究要嫁入皇室，||抵达之后，两人只能分别。查尔斯驾机盘旋，把作为报酬的砂金全部撒向天空，向她告别||。",
        en: "Charles, a pilot, is given a secret mission: to fly Juana, the future empress, across twelve thousand kilometres of ocean in a seaplane. At first Juana is still very much the pampered young lady, while Charles protects her all the way with his superb flying. When he is wounded, they land on an island to rest and come to know each other more deeply. Juana cuts off her long hair to leave her old self behind, and feelings slowly grow between them. What stayed with me most is the moment when, as they fly along, a gigantic enemy fleet suddenly breaks out of the clouds. It is a stunning sight. But Juana is bound to marry into the imperial family, ||and once they arrive they have to part. Charles circles in his plane and scatters all the gold dust he was paid across the sky to bid her farewell||."
      },
      cover: "assets/covers/princess-and-the-pilot.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/對某飛行員的追憶",
              en: "https://en.wikipedia.org/wiki/The_Princess_and_the_Pilot" }
    },
    {
      type: "movie",
      title:    { zh: "轻音少女 剧场版", en: "K-On! The Movie" },
      original: "映画 けいおん!",
      year: 2011,
      creator:  { zh: "山田尚子 · 京都动画",
                  en: "Naoko Yamada · Kyoto Animation" },
      date: "2018",   // 大致时间
      duration: { zh: "110 分钟", en: "110 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "音乐", en: "Music" },
        { zh: "山田尚子", en: "Naoko Yamada" }
      ],
      note: {
        zh: "影片讲述了轻音部的五个女孩去伦敦毕业旅行的故事。她们还是高中生，却各自掌握一样乐器，能够组成一支乐队，非常了不起。到了伦敦，趣事一件接着一件：想去寿司店吃饭，却被误认作前来表演的乐队，请上台演奏了一番，后来又登上露天舞台演出。夜里几个人在旅馆闲聊的场面也很有生活气息，十分可爱。片中的音乐很出色，我也是从这部剧场版开始喜欢《轻音少女》的。",
        en: "The film follows the five girls of the light music club on their graduation trip to London. They are only high school students, yet each of them has mastered an instrument and together they can form a band, which is really impressive. In London one funny thing happens after another: they go to a sushi restaurant for a meal, only to be mistaken for the band booked to perform and ushered on stage to play, and later they perform on an open-air stage as well. The scenes of them chatting at night in the hotel feel so true to life, and they are adorable. The music is excellent too, and this film is what made me fall in love with K-On!"
      },
      cover: "assets/covers/k-on-movie.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/K-ON!_(電影)",
              en: "https://en.wikipedia.org/wiki/K-On!" }
    },
    {
      type: "movie",
      title:    { zh: "萤火之森", en: "Hotarubi no Mori e" },
      original: "蛍火の杜へ",
      year: 2011,
      creator:  { zh: "大森贵弘 · Brain's Base",
                  en: "Takahiro Omori · Brain's Base" },
      date: "2012",   // 大致时间
      duration: { zh: "44 分钟", en: "44 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "爱情", en: "Romance" }
      ],
      note: {
        zh: "六岁的小萤在妖怪出没的森林里迷了路，一位戴着面具的少年阿银出现，将她平安带了出去。阿银一旦被人类触碰，便会永远消失。此后每年夏天，小萤都会回到森林与他相见，两个人越来越亲近，却连手也不能牵。||多年以后，在妖怪们的夏日祭上，阿银扶住一个险些跌倒的孩子，却不知那是人类||。我印象最深的，是||他与小萤终于相拥，随后化作点点绿光，渐渐消散||，令人十分悲伤。",
        en: "Six-year-old Hotaru gets lost in a forest where spirits live, and Gin, a boy in a mask, appears and leads her safely out. If a human ever touches him, he will vanish forever. Every summer after that Hotaru comes back to the forest to see him, and the two grow closer and closer, though they can never so much as hold hands. ||Years later, at the spirits' summer festival, Gin catches a child who is about to fall, not knowing the child is human||. What stayed with me most is the moment when ||he and Hotaru can finally embrace, before he turns into specks of green light and slowly fades away||. It is so sad."
      },
      cover: "assets/covers/hotarubi-no-mori-e.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/螢火之森",
              en: "https://en.wikipedia.org/wiki/Hotarubi_no_Mori_e" }
    },
    {
      type: "movie",
      title:    { zh: "声之形", en: "A Silent Voice" },
      original: "聲の形",
      year: 2016,
      creator:  { zh: "山田尚子 · 京都动画",
                  en: "Naoko Yamada · Kyoto Animation" },
      date: "2019",   // 大致时间
      duration: { zh: "130 分钟", en: "130 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "成长", en: "Coming of age" },
        { zh: "山田尚子", en: "Naoko Yamada" }
      ],
      note: {
        zh: "小时候的一点恶意，会给别人造成严重的后果，也会反过来伤到自己。石田将也小学时带头欺负听障女孩西宫硝子，害得她受伤、转学，自己也从此被同学孤立。到了高中，他觉得愧对母亲，打算还清当年的赔款就结束生命，却在归还硝子的笔记本时改变了主意，想和她重新做朋友。硝子同样把所有的不幸归咎于自己，||甚至想从阳台跳下去，将也为了救她坠入河中，昏迷不醒||。在把话说开之前，两个人都承受着巨大的压力，看得我有些悲伤。好在||将也醒了过来，亲口向她道歉||，他们还有机会接纳对方，也接纳自己。现实中往往没有这样的机会，所以我很替他们高兴。",
        en: "A little childhood malice can do serious harm to someone else, and it can come back to hurt you as well. In primary school Shoya Ishida leads the bullying of Shoko Nishimiya, a deaf girl, until she is injured and changes schools, and from then on his classmates shut him out too. By high school he feels so guilty towards his mother that he plans to pay back the compensation she once paid and then end his life, but when he returns Shoko's notebook he changes his mind and wants to be friends with her again. Shoko, too, blames herself for every misfortune, ||and even tries to jump from her balcony. Shoya falls into the river while saving her and is left in a coma||. Until they finally talk it through, both of them carry an enormous weight, which made me rather sad. Thankfully ||Shoya wakes up and apologises to her in person||, and they still have the chance to accept each other, and themselves. In real life that chance often never comes, so I am very happy for them."
      },
      cover: "assets/covers/a-silent-voice.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/電影版_聲之形",
              en: "https://en.wikipedia.org/wiki/A_Silent_Voice_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "伦敦一家人", en: "Ethel & Ernest" },
      original: "",
      year: 2016,
      creator:  { zh: "罗杰·梅因伍德",
                  en: "Roger Mainwood" },
      date: "2024",   // 大致时间
      duration: { zh: "94 分钟", en: "94 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "亲情", en: "Family" },
        { zh: "历史", en: "Historical" }
      ],
      note: {
        zh: "英国漫画家雷蒙德·布里格斯把父母的一生画成了书，这部动画便由此改编。送奶工欧内斯特和女佣埃塞尔相识、结婚，在伦敦的同一栋房子里住了四十年，一起熬过二战的轰炸，把儿子抚养长大，||直到 1971 年相继离世||。他们的一生非常平凡，却也幸福而满足。手绘的画面十分流畅，色调温馨，带着彩铅画般的质感，朴实无华，却很好看。",
        en: "The British illustrator Raymond Briggs drew his parents' life as a book, and this animated film is based on it. Ernest, a milkman, and Ethel, a maid, meet and marry, live in the same London house for forty years, get through the bombing of the Second World War together and raise their son, ||until they pass away one after the other in 1971||. Theirs is a very ordinary life, but a happy and contented one. The hand-drawn animation flows beautifully, with warm colors and a texture like colored pencil. It is plain and unadorned, yet lovely to look at."
      },
      cover: "assets/covers/ethel-and-ernest.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/伦敦一家人",
              en: "https://en.wikipedia.org/wiki/Ethel_&_Ernest_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "在这世界的角落", en: "In This Corner of the World" },
      original: "この世界の片隅に",
      year: 2016,
      creator:  { zh: "片渊须直 · MAPPA",
                  en: "Sunao Katabuchi · MAPPA" },
      date: "2025-early",   // 大致时间：2025 年初
      duration: { zh: "129 分钟", en: "129 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "战争", en: "War" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "铃是一位非常传统的日本女性，年纪轻轻就离开家乡广岛，嫁到了军港吴市。丈夫周作在海军做文书，两个人起初并不了解彼此，好在他为人很好，处处护着她，让我觉得有的时候是可以相信别人的。后来空袭越来越频繁，一家人只能躲进防空洞里，铃也时常担心远方的亲人。||一颗定时炸弹夺走了小侄女晴美，也让爱画画的铃失去了右手。||不久之后，||广岛被投下原子弹，她的父母都没能活下来||。战后，||她和周作收养了一个失去母亲的小女孩，才慢慢重新振作起来||。这是我在《萤火虫之墓》之后，看到的又一部从日本平民的角度描述战争的动画。它没有让我觉得这些人可恨，只觉得战争对双方国家的人民来说都是灾难。",
        en: "Suzu is a very traditional Japanese woman who leaves her hometown of Hiroshima at a young age to marry into a family in the naval port of Kure. Her husband, Shusaku, is a clerk for the navy, and at first they hardly know each other, but he is a good man who looks out for her in every way, which made me feel that sometimes it is all right to believe in other people. As the air raids grow more and more frequent, the family can only take cover in a shelter, and Suzu often worries about her relatives back home. ||A delayed-action bomb kills her little niece Harumi and costs Suzu, who loves to draw, her right hand.|| Not long after, ||the atomic bomb falls on Hiroshima, and neither of her parents survives||. When the war is over, ||she and Shusaku take in a little girl who has lost her mother, and Suzu slowly finds her way back to life||. After Grave of the Fireflies, this is another animated film I have seen that tells of the war through the eyes of ordinary Japanese people. It did not make me hate them. It only made me feel that war is a disaster for the people of both countries."
      },
      cover: "assets/covers/in-this-corner-of-the-world.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/謝謝你，在世界角落中找到我_(電影)",
              en: "https://en.wikipedia.org/wiki/In_This_Corner_of_the_World_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "游戏人生 零", en: "No Game No Life: Zero" },
      original: "ノーゲーム・ノーライフ ゼロ",
      year: 2017,
      creator:  { zh: "石塚敦子 · MADHOUSE",
                  en: "Atsuko Ishizuka · Madhouse" },
      date: "2019",   // 大致时间
      duration: { zh: "105 分钟", en: "105 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "战争", en: "War" }
      ],
      note: {
        zh: "我觉得《游戏人生》的种族设定很不错。故事发生在六千年前，各个种族为了争夺唯一神的宝座混战不休，弱小的人类濒临灭绝。人类的首领里克不愿再看到任何人死去，便与机凯种少女休比联手，暗中谋划结束这场大战。休比因为想弄懂人类的“心”，被同族切断了联系，却在与里克的相处中渐渐爱上了他，两人结为夫妻。||为了替里克完成计划，休比独自迎战天翼种，临死前重新连上全族，把这份心意传给了他们，又用最后的力气护住了婚戒||。最后，||机凯种倾全族之力帮助里克，大战终于结束，里克却也失去了生命||。他们那么弱小，却始终拼尽全力抗争，这份情谊让我十分佩服。",
        en: "I really like how the races in No Game No Life are conceived. The story is set six thousand years ago, when the races of the world are locked in endless war over the throne of the One True God and the weak human race is close to extinction. Riku, the leader of the humans, cannot bear to see anyone else die, so he joins forces with Schwi, an Ex Machina girl, and secretly plans to end the war. Schwi was cut off by her own kind for trying to understand the human heart, but as she spends time with Riku she slowly falls in love with him, and the two marry. ||To carry out the plan in his place, Schwi faces one of the Flügel alone. Before she dies she reconnects with her whole race and passes her feelings on to them, then uses the last of her strength to protect her wedding ring||. In the end ||the Ex Machina give everything they have to help Riku and the war is finally over, but Riku loses his life as well||. They were so weak, yet they fought back with everything they had, and I truly admire the bond between them."
      },
      cover: "assets/covers/no-game-no-life-zero.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/遊戲人生ZERO",
              en: "https://en.wikipedia.org/wiki/No_Game_No_Life:_Zero" }
    },
    {
      type: "movie",
      title:    { zh: "若能与你共乘海浪之上", en: "Ride Your Wave" },
      original: "きみと、波にのれたら",
      year: 2019,
      creator:  { zh: "汤浅政明 · Science SARU",
                  en: "Masaaki Yuasa · Science SARU" },
      date: "2019",   // 大致时间
      duration: { zh: "96 分钟", en: "96 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "雏子因为一场火灾结识了消防员港，两人很快相恋。港非常善良，却在一个下雪的清晨为了救人不幸遇难。此后，只要雏子唱起两人常唱的那首歌，港就会出现在水中。||直到她再次被困火场，港拼尽全力掀起大水，扑灭了大火，也与她告别||。雏子很让人心疼，||她一定不愿再失去港一次，可有些事终究要她自己去面对||。我印象最深的是一年后的圣诞节，||塔上的广播忽然念出港一年前留给她的话，她一下子悲伤到了极点，放声大哭||。这部电影给我的感觉就像是：我陪你走了一程，不幸离开，却仍愿倾尽全力再陪你一程，但接下来的路，只能你一个人走了。",
        en: "A fire brings Hinako together with Minato, a firefighter, and they soon fall in love. Minato is a deeply kind person, but one snowy morning he dies trying to save someone. After that, whenever Hinako sings the song they used to sing together, he appears in the water. ||Then she is trapped in a fire again, and he gives everything he has to raise a great wave that puts out the flames, and says goodbye||. My heart goes out to Hinako. ||She surely never wanted to lose him a second time, but some things she has to face on her own||. What stayed with me most is the Christmas one year later, ||when the tower's loudspeakers suddenly read out a message Minato had left for her the year before, and she is overwhelmed with grief and bursts into tears||. To me the film feels as if someone were saying: I walked part of the way with you and had to leave too soon, yet I would still give everything to walk a little further with you, but the road from here is one you have to walk alone."
      },
      cover: "assets/covers/ride-your-wave.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/乘浪之約",
              en: "https://en.wikipedia.org/wiki/Ride_Your_Wave" }
    },
    {
      type: "movie",
      title:    { zh: "白蛇：缘起", en: "White Snake" },
      original: "",
      year: 2019,
      creator:  { zh: "黄家康、赵霁 · 追光动画",
                  en: "Amp Wong & Zhao Ji · Light Chaser Animation" },
      date: "2019-03",   // 大致时间：中国 2019-01-11 上映、2019-02-17 下线，往后推一个月
      duration: { zh: "99 分钟", en: "99 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "影片讲的是白蛇与许仙前世的故事，题材选得很好，剧情也新颖。蛇妖小白失去记忆，被捕蛇村的少年阿宣救起，两人一同寻找她的过去，渐渐相爱。最令我感动的是阿宣的坚定。为了和小白在一起，||他宁愿变成妖||。宝青坊主提醒他，||他只会成为最弱小的那种妖，还会长出一条狗尾巴||，他还是答应了。到了最后的大战，||他为救小白和小青献出了生命||，令人悲伤。好在||五百年后，他转世成为许仙，与小白再次相遇||。",
        en: "The film tells the story of the White Snake and Xu Xian in a previous life, which is a great choice of subject, and the plot feels fresh too. Blanca, a snake spirit who has lost her memory, is rescued by Xuan, a young man from a village of snake catchers. They set out together to find her past and slowly fall in love. What moved me most is how steadfast Xuan is. To be with Blanca, ||he is willing to become a demon||. The mistress of the magic workshop warns him that ||he will only be the weakest kind of demon, with a dog's tail as well||, and he still says yes. In the final battle ||he gives his life to save Blanca and her sister Verta||, which is very sad. Happily, ||five hundred years later he is reborn as Xu Xian and meets Blanca again||."
      },
      cover: "assets/covers/white-snake.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/白蛇：缘起",
              en: "https://en.wikipedia.org/wiki/White_Snake_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "铃芽之旅", en: "Suzume" },
      original: "すずめの戸締まり",
      year: 2022,
      creator:  { zh: "新海诚 · CoMix Wave Films",
                  en: "Makoto Shinkai · CoMix Wave Films" },
      date: "2023-04",   // 大致时间：北美 2023-04-14 上映，在电影院看的
      duration: { zh: "122 分钟", en: "122 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "冒险", en: "Adventure" }
      ],
      note: {
        zh: "看的时候，我完全没有意识到它讲的是地震，只当它是一个奇幻的冒险故事：铃芽带着一把会跑的小椅子，一路追着逃走的猫，去关上各地的“门”，门关不上，大地就会震动。这一路上有神奇的相遇，有执着，有勇敢，||也有和草太的离别||，后来连姨妈也陪着她一起上路。直到看了别人的评论，我才明白那些门关住的就是地震。再回想最大的那一场，地面忽然塌陷，人腾空而起，画面虽然夸张，却非常生动，甚至有几分唯美。||铃芽小时候在地震里失去了妈妈||，||最后她在门的另一边遇见了小时候的自己，把妈妈做的小椅子交给了她||，像是终于从那段阴影里走出来了一点。我很喜欢新海诚的动画电影总有些超现实的东西，讲的却是现实。另外，我最喜欢的其实是周深唱的中文主题曲，歌词写得特别好。",
        en: "While I was watching, it never occurred to me that this was about earthquakes. I took it for a fantasy adventure: with a little chair that can run in tow, Suzume chases a runaway cat across the country, shutting \"doors\" along the way, because if a door stays open, the earth will shake. The journey is full of magical encounters, stubbornness and courage, ||and there's a parting with Souta too||, and later even her aunt joins her on the road. Only after reading what other people wrote did I realize that what those doors hold back is earthquakes. Thinking back to the biggest one, with the ground suddenly giving way and people leaping into the air, it's exaggerated but incredibly vivid, even beautiful in its way. ||Suzume lost her mother in an earthquake as a child||, and ||in the end, on the other side of the door, she meets her younger self and hands her the little chair her mother made||, as if she has finally stepped a little way out of that shadow. I love how Makoto Shinkai's animated films always have something surreal in them, yet what they're about is real life. And my favorite thing of all is actually the Chinese version of the theme song, sung by Zhou Shen. The lyrics are wonderful."
      },
      cover: "assets/covers/suzume.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/鈴芽之旅",
              en: "https://en.wikipedia.org/wiki/Suzume" }
    },
    {
      type: "movie",
      title:    { zh: "落凡尘", en: "Into the Mortal World" },
      original: "",
      year: 2024,
      creator:  { zh: "钟鼎",
                  en: "Zhong Ding" },
      date: "2024-08",   // 大致时间（中国 2024-07-12 上映）
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影是从广州美术学院的一个毕业作品发展来的，毕业作品能有这样的水准，当时看得我非常震撼。故事讲的是织女的两个孩子，哥哥金风在天上，妹妹小凡在人间，过得也很快乐。金风下凡去抓逃走的二十八星宿，遇到了小凡，两个人便结伴去找，这一段很有趣。后来才知道，||织女当年放走星宿，是为了不让战神利用它们，而战神就是金风的师父||，这个小反转也很不错。||到了最后，他们要用织女传下来的编织本领，一起把裂开的天幕补好。||整个故事很有想象力，也很流畅，人物塑造得很好。画面的色调和故事很配，3D 动作也很自然。",
        en: "This film grew out of a graduation project at the Guangzhou Academy of Fine Arts, and I was really blown away that student work could reach this standard. It follows the Weaver Girl's two children: Jinfeng, the brother, lives in the heavens, while his sister Xiaofan lives a happy life down on earth. Jinfeng comes down to catch the runaway spirits of the Twenty-Eight Mansions, meets Xiaofan, and the two team up to track them down, which is so much fun to watch. Later it turns out that ||the Weaver Girl set the spirits free to keep the God of War from using them, and the God of War is Jinfeng's own master||, a little twist that I liked too. ||In the end, they have to use the weaving skills passed down from their mother to mend the torn sky together.|| The whole story is imaginative and flows smoothly, with wonderfully drawn characters. The colours suit it perfectly, and the 3D animation feels natural."
      },
      cover: "assets/covers/into-the-mortal-world.jpg",   // 官方海报
      link: { zh: "https://movie.douban.com/subject/36624248/",
              en: "https://movie.douban.com/subject/36624248/" }
    },
    {
      type: "movie",
      title:    { zh: "风之谷", en: "Nausicaä of the Valley of the Wind" },
      original: "風の谷のナウシカ",
      year: 1984,
      creator:  { zh: "宫崎骏 · Topcraft",
                  en: "Hayao Miyazaki · Topcraft" },
      date: "2021",   // 大致时间
      duration: { zh: "117 分钟", en: "117 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "科幻", en: "Sci-fi" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "风之谷紧邻腐海，那里瘴气弥漫，巨虫出没，人人避之不及。十六岁的公主娜乌西卡却毫不畏惧，常常带着狐松鼠迪多，驾着滑翔翼飞去探查，想要弄懂这片森林。谷里的人生活安宁，也都很爱护她。直到多鲁美奇亚的军队闯入，要夺回坠落在谷中的古代兵器巨神兵，||杀害了她的父亲||，还把她带走做人质。一路上她始终很坚强，||发现腐海其实是在净化被污染的大地||。最后，为了平息王虫的愤怒，||她护着受伤的幼虫站到虫群面前，被撞倒在地。平静下来的王虫纷纷伸出金色的触手，将她托起、救活||，那一幕的画面十分震撼。她还只是个少女，却经历了这么多磨难，凭着好奇、善良和勇敢，探明了这片土地的秘密，也守护了它。",
        en: "The Valley of the Wind lies close to the Toxic Jungle, a place of poisonous air and giant insects that everyone else stays away from. But Nausicaä, the sixteen-year-old princess, is not afraid. With her fox-squirrel Teto she often flies out on her glider to explore, hoping to understand the forest. The people of the valley live in peace and care for her dearly. Then the Tolmekian army marches in to take back the Giant Warrior, an ancient weapon that has crashed in the valley. They ||kill her father|| and take her away as a hostage. She stays strong all the way through, ||and discovers that the jungle is in fact cleansing the polluted earth||. In the end, to calm the furious Ohm, ||she stands before the herd to protect a wounded young one and is struck down. The Ohm grow calm, reach out their golden feelers, lift her up and bring her back to life||. It is a breathtaking scene. She is only a girl, yet she goes through so much, and with her curiosity, kindness and courage she uncovers the secret of this land and protects it."
      },
      cover: "assets/covers/nausicaa.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/風之谷_(電影)",
              en: "https://en.wikipedia.org/wiki/Nausicaä_of_the_Valley_of_the_Wind_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "岁月的童话", en: "Only Yesterday" },
      original: "おもひでぽろぽろ",
      year: 1991,
      creator:  { zh: "高畑勋 · 吉卜力工作室",
                  en: "Isao Takahata · Studio Ghibli" },
      date: "2025-02",   // 大致时间
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "剧情", en: "Drama" },
        { zh: "成长", en: "Coming of age" }
      ],
      note: {
        zh: "我们是冲着吉卜力的名气去看的。鸟儿不太喜欢它粉嫩的色调，还说它评分虽高，却没有那么出圈，也是有原因的。我倒挺喜欢这种淡淡的色调，有一种回忆的感觉，画风也很温柔。妙子从东京请假去乡下小住，跟着大家一起干农活，一路上总会想起自己小学五年级时的事。细节我已经记得不多，印象里是一部很温馨的片子。",
        en: "We went into this one because of Studio Ghibli's name. Lulu isn't a fan of its soft, pinkish palette, and says that although it's rated pretty highly, there's a reason it isn't as widely known. I actually quite like the colors. They're faint, in a way that feels like a memory, and the drawing style is gentle too. Taeko takes time off from her job in Tokyo to stay in the countryside and help with the farm work, and all along the way she keeps thinking back to when she was in fifth grade. I don't remember many of the details, but it stays with me as a pretty heartwarming film."
      },
      cover: "assets/covers/only-yesterday.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/岁月的童话",
              en: "https://en.wikipedia.org/wiki/Only_Yesterday_(1991_film)" }
    },
    {
      type: "movie",
      title:    { zh: "侧耳倾听", en: "Whisper of the Heart" },
      original: "耳をすませば",
      year: 1995,
      creator:  { zh: "近藤喜文 · 吉卜力工作室",
                  en: "Yoshifumi Kondō · Studio Ghibli" },
      date: "2021",   // 大致时间
      duration: { zh: "111 分钟", en: "111 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "成长", en: "Coming of age" }
      ],
      note: {
        zh: "爱看书的初三女生月岛雫发现，自己从图书馆借来的书，总有一个叫天泽圣司的人先借过。后来她跟着一只猫走进一家古董店，认识了在那里学做小提琴的圣司。圣司拉琴，雫便和着琴声唱起《乡村路带我回家》，两人渐渐熟悉起来。||原来圣司早就注意到她，借那么多书，只是想让她看见自己的名字||。圣司决心去意大利学习制琴。这是一部 1995 年的电影，看到一个初中生愿意为了梦想走那么远的路，我觉得很了不起。雫受到触动，也开始埋头写小说。||圣司回来的那个清晨，带她到高处看日出，约定将来要和她结婚||。两个人都热爱文艺，也都很努力，彼此激励着去追逐梦想。整部电影平和而美好，又很励志。",
        en: "Shizuku, a book-loving girl in her last year of junior high, notices that every book she borrows from the library has already been checked out by someone called Seiji Amasawa. Later she follows a cat into an antique shop and gets to know Seiji, who is learning to make violins there. He plays and she sings Take Me Home, Country Roads along with him, and little by little they grow close. ||It turns out that Seiji noticed her long ago, and borrowed all those books just so that she would see his name||. Seiji is determined to go to Italy to study violin making. This is a film from 1995, and I found it remarkable that a boy in junior high would go so far for his dream. Inspired by him, Shizuku throws herself into writing a novel. ||On the morning he comes back, he takes her up to a high spot to watch the sunrise, and they promise to marry one day||. Both of them love the arts and work hard, and they spur each other on to follow their dreams. The whole film is gentle and lovely, and inspiring too."
      },
      cover: "assets/covers/whisper-of-the-heart.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/心之谷",
              en: "https://en.wikipedia.org/wiki/Whisper_of_the_Heart" }
    },
    {
      type: "movie",
      title:    { zh: "幽灵公主", en: "Princess Mononoke" },
      original: "もののけ姫",
      year: 1997,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2012",   // 大致时间
      duration: { zh: "133 分钟", en: "133 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "少年阿席达卡为保护村子，右臂沾上了邪魔神的诅咒，从此不得不离开族人，独自去寻找一线生机。途中他遇见了由白狼养大的幽灵公主小桑，她正拼尽全力守护森林，抵抗炼铁城镇的侵犯。两个人的行事截然不同：阿席达卡一边战斗，一边总在寻求商量的余地，小桑则与白狼并肩冲锋，英勇果敢，身手不凡。我非常喜欢她的装束，带着一种原始部落的美感。而诅咒的根源，||其实也是人类对自然的伤害，一颗铁弹让山中的猪神在仇恨里化作了邪魔||。||最后两个人合力将被砍下的头颅还给山兽神，枯萎的山林重现绿意，诅咒也随之消失||。",
        en: "Ashitaka, a young man protecting his village, has his right arm marked by a demon's curse and is forced to leave his people and go off alone in search of some way to survive. On the road he meets Princess Mononoke, San, a girl raised by white wolves, who is fighting with all she has to defend the forest against an ironmaking town. The two could hardly be more different: even as he fights, Ashitaka is always looking for room to talk things through, while San charges in alongside her wolves, brave and superbly skilled. I love the way she is dressed, which has a kind of primal, tribal beauty. As for where the curse came from, ||it too goes back to the harm people do to nature, an iron ball that turned a boar god of the mountains into a demon of hatred||. ||In the end the two of them return the severed head to the Forest Spirit, green comes back to the withered mountains, and the curse disappears||."
      },
      cover: "assets/covers/princess-mononoke.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/魔法公主",
              en: "https://en.wikipedia.org/wiki/Princess_Mononoke" }
    },
    {
      type: "movie",
      title:    { zh: "借东西的小人阿莉埃蒂", en: "Arrietty" },
      original: "借りぐらしのアリエッティ",
      year: 2010,
      creator:  { zh: "米林宏昌 · 吉卜力工作室",
                  en: "Hiromasa Yonebayashi · Studio Ghibli" },
      date: "2025-early",   // 大致时间
      duration: { zh: "95 分钟", en: "95 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "冒险", en: "Adventure" }
      ],
      note: {
        zh: "这部电影是鸟儿叫我看的，是宫崎骏参与的电影里我为数不多没看过的一部。鸟儿以前看过，很喜欢，就拉着我又看了一遍。阿莉埃蒂一家是住在地板下面的小人，靠从人类那里借一点小东西过日子，规矩是绝对不能被人类看见。阿莉埃蒂好奇心很强，只是有些鲁莽，第一次出去借东西就被男孩翔发现了。||后来妈妈被保姆抓走，关进了罐子里，是她和翔一起救出来的。一家人无法再住下去，最后在野外小人斯皮勒的帮助下搬走了。||",
        en: "Lulu got me to watch this one, one of the few films Hayao Miyazaki had a hand in that I had never seen. Lulu had already watched it and loved it, so we watched it together. Arrietty and her parents are tiny people who live under the floorboards and get by on little things borrowed from humans, and their rule is never to be seen. Arrietty is curious but a little reckless, and on her very first borrowing trip she is spotted by a boy named Sho. ||Later her mother is caught by the housekeeper and shut in a jar, and Arrietty and Sho rescue her together. The family can't stay any longer, and in the end they move away with the help of Spiller, a Borrower who lives in the wild.||"
      },
      cover: "assets/covers/arrietty.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/借物少女艾莉緹",
              en: "https://en.wikipedia.org/wiki/Arrietty" }
    },
    {
      type: "movie",
      title:    { zh: "起风了", en: "The Wind Rises" },
      original: "風立ちぬ",
      year: 2013,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2021",   // 大致时间
      duration: { zh: "126 分钟", en: "126 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "历史", en: "Historical" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "我很喜欢这部电影。堀越二郎从小就常常梦见自己在天上飞，因为近视当不了飞行员，便立志设计飞机。意大利设计师卡普罗尼常常出现在他的梦里，虽然也经历过飞机坠毁的失败，却始终激励着他向前。二郎很有天赋，毕业后进入三菱，渐渐得到信任，开始负责为海军设计战斗机。第一次试飞以失败告终，他却没有放弃，终于造出了理想中的飞机。失意的时候，他与菜穗子重逢并相爱。她喜欢画画，常在草坡上支起画架，画蓝天白云，画风吹过草地。||可她患有肺结核，试飞成功的那天，她留下信独自离开，两人再也没能相见||。战争结束后，||二郎的飞机没有一架回来，他在梦里又见到菜穗子，她让他好好活下去||。年轻人实现了梦想，||造出的飞机却被用于战争；爱人那么美好，却敌不过疾病||。整部电影就像晴空之下，总有一片阴影。",
        en: "I love this film. As a boy Jiro Horikoshi often dreams of flying through the sky. Too nearsighted to be a pilot, he sets his heart on designing planes instead. The Italian designer Caproni often appears in his dreams, and though Caproni's own planes sometimes crash too, he always spurs Jiro on. Jiro is gifted, joins Mitsubishi after graduating, gradually wins people's trust and is put in charge of designing a fighter for the navy. The first test flight ends in failure, but he does not give up, and in the end he builds the plane he has always imagined. When he is at his lowest, he meets Nahoko again and they fall in love. She loves to paint, and often sets up her easel on a grassy hillside to paint the blue sky and white clouds and the wind passing over the grass. ||But she has tuberculosis, and on the day the test flight succeeds she leaves on her own, with only letters behind her, and they never meet again||. After the war, ||not one of Jiro's planes has come back, and in a dream he sees Nahoko once more, telling him to live on||. A young man fulfills his dream, ||but the planes he builds are used for war, and the woman he loves, lovely as she is, cannot overcome her illness||. The whole film feels like a clear sky with a shadow always beneath it."
      },
      cover: "assets/covers/the-wind-rises.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/風起",
              en: "https://en.wikipedia.org/wiki/The_Wind_Rises" }
    },
    {
      type: "movie",
      title:    { zh: "疯狂动物城", en: "Zootopia" },
      original: "",
      year: 2016,
      creator:  { zh: "拜伦·霍华德、里奇·摩尔 · 迪士尼",
                  en: "Byron Howard & Rich Moore · Disney" },
      date: "2017",   // 大致时间
      duration: { zh: "108 分钟", en: "108 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "冒险", en: "Adventure" }
      ],
      note: {
        zh: "兔子朱迪和狐狸尼克都很有趣，两个人的相遇始于一场骗局。朱迪刚当上警察，第一天被派去贴罚单，却被尼克哄着帮他买了一根大冰棍，他转身就把冰棍化开，做成小冰棍去卖。后来尼克被朱迪拉来一起查失踪案，||最后发现羊副市长才是真正的坏蛋，把她抓了起来||，整个过程惊险又刺激。他们的友谊和信任也是这样一点点建立起来的。",
        en: "Judy the rabbit and Nick the fox are so much fun, and the way they meet all starts with a con. Judy has just become a police officer and spends her first day writing parking tickets, when Nick sweet-talks her into buying him a giant ice pop, which he promptly melts down and turns into little ones to sell. Later Judy ropes him into helping with a missing-persons case, ||and in the end they find out that the real villain is the sheep, the assistant mayor, and she gets arrested||. It's thrilling all the way through. Their friendship and trust build up bit by bit along the way."
      },
      cover: "assets/covers/zootopia.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/動物方城市",
              en: "https://en.wikipedia.org/wiki/Zootopia" }
    },
    {
      type: "movie",
      title:    { zh: "我想吃掉你的胰脏", en: "I Want to Eat Your Pancreas" },
      original: "君の膵臓をたべたい",
      year: 2018,
      creator:  { zh: "牛岛新一郎 · Studio VOLN",
                  en: "Shinichiro Ushijima · Studio VOLN" },
      date: "2019",   // 大致时间
      duration: { zh: "108 分钟", en: "108 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "成长", en: "Coming of age" }
      ],
      note: {
        zh: "樱良患有胰脏的绝症，时日无多，却依然乐观，觉得既然如此就更应该好好享受，于是拉着同班的男主到处吃好吃的，做自己想做的事。男主原本总是独来独往，也因此一点点被治愈。||可惜她刚刚出院，就在去见男主的路上遇到随机行凶的人，不幸去世||。我当时想过，||她也许不用再承受之后的痛苦了||，但还是觉得十分惋惜，||她那么乐观，说不定还能活得更久，明明还能吃到更多的烤肉||。||男主悲痛得连葬礼都没有去，后来读到樱良的日记和留给他的话，才放声大哭。他也开始学着与人来往，和樱良最好的朋友恭子成了朋友||。",
        en: "Sakura has a terminal illness of the pancreas and little time left, yet she stays cheerful and decides that this is all the more reason to enjoy life. So she drags a boy from her class along to eat good food and do the things she has always wanted to do. He has always kept to himself, and little by little her company heals him. ||Sadly, just after she leaves the hospital, she runs into a random attacker on her way to meet him and is killed||. At the time I thought that ||perhaps she would be spared the pain that lay ahead||, but I still felt it was such a pity. ||She was so full of cheer, she might have lived longer, and there was so much more grilled meat she could have eaten||. ||The boy is so stricken that he cannot even go to her funeral. Only later, when he reads her diary and the words she left for him, does he break down in tears. He also starts learning to let people in, and becomes friends with Kyoko, Sakura's best friend||."
      },
      cover: "assets/covers/i-want-to-eat-your-pancreas.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/動畫電影版_我想吃掉你的胰臟",
              en: "https://en.wikipedia.org/wiki/I_Want_to_Eat_Your_Pancreas_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "利兹与青鸟", en: "Liz and the Blue Bird" },
      original: "リズと青い鳥",
      year: 2018,
      creator:  { zh: "山田尚子 · 京都动画",
                  en: "Naoko Yamada · Kyoto Animation" },
      date: "2025-early",   // 大致时间
      duration: { zh: "90 分钟", en: "90 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "音乐", en: "Music" },
        { zh: "山田尚子", en: "Naoko Yamada" }
      ],
      note: {
        zh: "这部电影是鸟儿介绍给我的。那天鸟儿在做 Western blot，我们就在实验室二楼的会议室里看完了它，现在想起来很有趣。故事讲的是管乐团里的两个女孩，吹双簧管的霙和吹长笛的希美，要一起合奏《利兹与青鸟》这首曲子。霙很内向，但其实是更有天赋的那一个。练习的时候，两个人的合奏总是对不上，关系也变得有些别扭。||后来霙终于放开来吹，希美才发现两个人的差距有这么大，难过得哭了||。不过||最后她们把话说开，也和好了||。画风也很唯美。当时我就在想，如果要在这两个人里选一个来当，我一定要当技术比较好的那个，不然压力太大了。",
        en: "Lulu introduced me to this one. Lulu was running a Western blot that day, so we watched it in the second-floor meeting room of the lab, which is a fun memory now. It's about two girls in a school concert band, Mizore on the oboe and Nozomi on the flute, who have to play a duet in a piece called Liz and the Blue Bird. Mizore is very shy, but she is actually the more gifted of the two. In practice their parts never quite come together, and things get a little awkward between them. ||When Mizore finally plays without holding back, Nozomi realizes how big the gap is and ends up in tears.|| But ||in the end they talk it out and make up||. The art is quite beautiful too. At the time I kept thinking that if I had to be one of the two, I'd definitely want to be the better player. Being the other one seems like so much pressure."
      },
      cover: "assets/covers/liz-and-the-blue-bird.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/莉茲與青鳥",
              en: "https://en.wikipedia.org/wiki/Liz_and_the_Blue_Bird" }
    },
    {
      type: "movie",
      title:    { zh: "蓦然回首", en: "Look Back" },
      original: "ルックバック",
      year: 2024,
      creator:  { zh: "押山清高 · Studio Durian",
                  en: "Kiyotaka Oshiyama · Studio Durian" },
      date: "2024-11",   // 大致时间：2024-11-07 上线网络，按上线当月记
      duration: { zh: "58 分钟", en: "58 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "成长", en: "Coming of age" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "两个女孩都很喜欢画画，藤野活泼合群，京本几乎不来上学，天赋却高得多，她登在校报上的画简直惊为天人。后来，开朗的藤野带着沉默的京本一起画漫画，四处投稿、参加比赛，还拿了奖。只是京本不甘心一直做她的副手，想自己去学画画，两个人就这样分开了。||几年以后，有人闯进学校行凶，京本遇害了||。接着有一段像是藤野的想象，||她及时赶到，救下了京本||，这一段刻画得非常出色，我当时甚至怀疑，想象中的那个才是真正的结局。||可京本还是不在了，藤野走进她的房间，看到里面摆满了自己的漫画||，原来那份友谊一直都在，藤野也回去继续画了。两个人之间的感情有些别扭，却很真实。",
        en: "Two girls both love to draw. Fujino is lively and gets along with everyone, while Kyomoto hardly ever comes to school but is far more gifted, and her drawings in the school paper are simply astonishing. Later the more outgoing Fujino gets the quiet Kyomoto to make manga with her, and they send their work off to competitions and even win a prize. But Kyomoto doesn't want to be her assistant forever and decides to study art on her own, and so they go their separate ways. ||A few years later, a man breaks into the art school on a killing spree, and Kyomoto is murdered||. What follows feels like something Fujino is imagining, ||where she gets there in time and saves Kyomoto||. That sequence is incredibly well done, and I even wondered at the time whether the imagined version was the real ending. ||But Kyomoto is still gone, and Fujino walks into her room to find it full of her own manga||. The friendship had been there all along, and Fujino goes back to drawing. What they feel for each other is awkward and tangled, and very real."
      },
      cover: "assets/covers/look-back.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/驀然回首_(2024年電影)",
              en: "https://en.wikipedia.org/wiki/Look_Back_(2024_film)" }
    },
    {
      type: "movie",
      title:    { zh: "头脑特工队2", en: "Inside Out 2" },
      original: "",
      year: 2024,
      creator:  { zh: "凯尔西·曼恩 · 皮克斯",
                  en: "Kelsey Mann · Pixar" },
      date: "2024-06",   // 大致时间：北美 2024-06-14 上映，在北美电影院看的
      duration: { zh: "96 分钟", en: "96 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "成长", en: "Coming of age" },
        { zh: "续作", en: "Sequel" }
      ],
      note: {
        zh: "我觉得这部电影很好，整个剧情都不错。莱莉升高中之前去参加冰球训练营，初中生、高中生之间的友谊很真实，什么样的情绪都有：会嫉妒，会不安，也会为了融入大家而装酷。但也有正面的一面，你努力拼搏、善意待人，别人总归是能感受到的。||莱莉最好的两个朋友要去别的高中了||。以前的朋友总会有走散的时候，但只要心里还想着彼此，就没有那么值得难过，总归还会再遇见，也会有新的朋友。我是先看的这一部，后来补了第一部，才知道焦焦、慕慕、丧丧和尬尬是这一部新出现的情绪，个个都很可爱，||后来也很好地融入了进去||。成长的过程中，你会有越来越多的感情，有些可能连自己都叫不出名字，但它们都是你的一部分。",
        en: "I thought this was pretty good, and the whole story works well. Riley goes to a hockey camp just before starting high school, and the friendships between the kids there feel very real, with every kind of emotion in them: jealousy, insecurity, acting cool just to fit in. But there's a positive side too. If you work hard and treat people with kindness, they will feel it. ||Riley's two best friends are going to a different high school.|| Old friends do drift apart sometimes, but as long as you still think of each other, it isn't something to be so sad about. You'll meet again, and there will be new friends too. I saw this one first and caught up on the original later, and only then did I realize that Anxiety, Envy, Ennui and Embarrassment were new to this film. They're all pretty cute, ||and in the end they fit right in||. As you grow up, you have more and more feelings, some you may not even be able to name, but they are all part of you."
      },
      cover: "assets/covers/inside-out-2.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/腦筋急轉彎2",
              en: "https://en.wikipedia.org/wiki/Inside_Out_2" }
    },
    {
      type: "movie",
      title:    { zh: "魔女宅急便", en: "Kiki's Delivery Service" },
      original: "魔女の宅急便",
      year: 1989,
      creator:  { zh: "宫崎骏 · 吉卜力工作室",
                  en: "Hayao Miyazaki · Studio Ghibli" },
      date: "2012",   // 大致时间
      duration: { zh: "102 分钟", en: "102 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "宫崎骏", en: "Hayao Miyazaki" }
      ],
      note: {
        zh: "13 岁的小魔女琪琪带着黑猫吉吉离开家乡，独自来到人类的城市历练。她骑着扫帚替人送货谋生，在努力照顾好自己的同时，也热心地帮助身边的人。历练的过程并不顺利，||她一度情绪低落，连飞行的能力也失去了||。后来城里的飞船发生意外，||她的朋友蜻蜓悬在半空，琪琪这才重新飞了起来，几经惊险，终于将他救下||。",
        en: "Kiki, a 13-year-old witch, leaves home with her black cat Jiji and goes to a human city on her own to learn her way in the world. She makes a living delivering goods on her broomstick, and while working hard to look after herself, she is also always ready to help the people around her. It isn't an easy journey, ||and at one point she becomes so low that she even loses her ability to fly||. Then an airship accident strikes the city ||and leaves her friend Tombo dangling in mid-air. Only then does Kiki take to the sky again, and after several close calls she finally saves him||."
      },
      cover: "assets/covers/kikis-delivery-service.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/魔女宅急便",
              en: "https://en.wikipedia.org/wiki/Kiki's_Delivery_Service" }
    },
    {
      type: "movie",
      title:    { zh: "猫的报恩", en: "The Cat Returns" },
      original: "猫の恩返し",
      year: 2002,
      creator:  { zh: "森田宏幸 · 吉卜力工作室",
                  en: "Hiroyuki Morita · Studio Ghibli" },
      date: "2012",   // 大致时间
      duration: { zh: "75 分钟", en: "75 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "冒险", en: "Adventure" }
      ],
      note: {
        zh: "女高中生小春从车轮前救下一只猫，没想到它竟是猫国的王子。只是猫国的报恩并不像真正的报恩，反而将她强行带走，还要她嫁给王子。好在猫男爵十分仗义，得知此事便出手相助，帮她逃离猫国。我印象最深的是最后的逃亡，||小春一路奔上高塔，又从高空坠落，被成群的乌鸦接住||。急速的上升与下降让人仿佛身临其境，许多日本动画电影里都有这样的场面。",
        en: "Haru, a high school student, saves a cat from being hit by a truck, only to find that it is the prince of the Cat Kingdom. But the cats' way of repaying her hardly feels like gratitude: they carry her off by force and want her to marry the prince. Luckily the Baron is a true gentleman, and once he learns what is going on he steps in to help her escape. What I remember best is the final escape, ||when Haru races up a high tower, then plunges from the sky and is caught by a great flock of crows||. The rapid climb and fall make you feel as if you were there yourself, and a lot of Japanese animated films have scenes like this."
      },
      cover: "assets/covers/the-cat-returns.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/猫的报恩",
              en: "https://en.wikipedia.org/wiki/The_Cat_Returns" }
    },
    {
      type: "movie",
      title:    { zh: "秒速五厘米", en: "5 Centimeters per Second" },
      original: "秒速5センチメートル",
      year: 2007,
      creator:  { zh: "新海诚 · CoMix Wave Films",
                  en: "Makoto Shinkai · CoMix Wave Films" },
      date: "2012",   // 大致时间
      duration: { zh: "63 分钟", en: "63 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "这应该是我看的第一部新海诚的动画。印象最深的是漫天飘落的樱花，画面非常唯美。“樱花飘落的速度是每秒五厘米”这句台词在当时堪称经典，十分文艺。具体的剧情我已经记不太清了，只记得贵树和明里自小要好，却因为搬家分隔两地。贵树坐列车去见明里，途中遇上大雪，耽搁了好几个小时，看得人十分着急。||多年以后，他们在铁路道口擦肩而过，等电车驶过，明里已经离开了||。年少时的恋情||未必都会有结果||，但日后回想起来，贵树和明里应该还会记得那一趟趟列车，记得樱花飘落的速度。",
        en: "This was probably the first Makoto Shinkai film I ever saw. What stayed with me most is the cherry blossom drifting down everywhere, and the visuals are exquisite. The line about cherry blossom petals falling at five centimeters per second was a real classic at the time, and very poetic. I no longer remember the plot in detail, only that Takaki and Akari are close as children but are separated when their families move away. When Takaki takes the train to see Akari, a heavy snowfall holds him up for hours, and it made me anxious just to watch. ||Years later they pass each other at a railway crossing, and by the time the train has gone by, Akari has already left||. Young love ||doesn't always lead somewhere||, but when Takaki and Akari look back on it, I think they will still remember all those trains, and the speed at which cherry blossom falls."
      },
      cover: "assets/covers/5-centimeters-per-second.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/秒速5公分",
              en: "https://en.wikipedia.org/wiki/5_Centimeters_per_Second" }
    },
    {
      type: "movie",
      title:    { zh: "言叶之庭", en: "The Garden of Words" },
      original: "言の葉の庭",
      year: 2013,
      creator:  { zh: "新海诚 · CoMix Wave Films",
                  en: "Makoto Shinkai · CoMix Wave Films" },
      date: "2013",   // 大致时间
      duration: { zh: "46 分钟", en: "46 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "高中生孝雄立志成为制鞋师，每逢下雨的早晨便逃课去庭园，在亭子里遇见了雪野。两个人在雨中慢慢吐露心声，孝雄也渐渐喜欢上了她，||后来才知道，雪野是自己学校的古文老师，因为学生造谣中伤而不敢去上课||。新海诚善于用景物烘托人物的情感，我印象最深的也是那座微雨中的庭园，满眼青翠，安静而朦胧。||雪野最终辞职回了家乡，分别之前，两个人在楼梯转角相拥而泣||。彼此在意的人||却不得不分开||，令人惋惜。",
        en: "Takao, a high school student who dreams of becoming a shoemaker, skips class on rainy mornings to go to a garden, and there, in a small pavilion, he meets Yukino. As the rain falls they slowly open up to each other, and Takao comes to have feelings for her, ||only to find out later that she teaches classical literature at his own school and has been too afraid to go to work because of the rumours students spread about her||. Makoto Shinkai is very good at using scenery to bring out what his characters feel, and what stayed with me most is that garden in the light rain, green everywhere, quiet and hazy. ||In the end Yukino resigns and goes back to her hometown, and before they part the two of them hold each other in tears on the stairs||. It is sad to see two people who care about each other ||have to go their separate ways||."
      },
      cover: "assets/covers/garden-of-words.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/言葉之庭",
              en: "https://en.wikipedia.org/wiki/The_Garden_of_Words" }
    },
    {
      type: "movie",
      title:    { zh: "头脑特工队", en: "Inside Out" },
      original: "",
      year: 2015,
      creator:  { zh: "彼特·道格特 · 皮克斯",
                  en: "Pete Docter · Pixar" },
      date: "2024-06",   // 大致时间：具体记不清，看完第二部之后在网上补的，和第二部写同一个月
      duration: { zh: "95 分钟", en: "95 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "成长", en: "Coming of age" }
      ],
      note: {
        zh: "这是看完第二部之后补的，想看看第一部讲了什么。与第二部相比，这一部的情感要简单一些，莱莉的脑子里只有五种情绪。||乐乐太想让莱莉一直快乐了，总不让忧忧插手。可最后还是靠忧忧，莱莉才把心里的难过说了出来。||其实各种各样的情绪都很重要，它们加在一起，才是一个完整的你。",
        en: "I caught up on this one after seeing the second film, because I wanted to know what the first was about. Compared with the sequel, the emotions here are simpler, with only five of them in Riley's head. ||Joy wants so badly for Riley to be happy all the time that she keeps Sadness from getting involved. But in the end, it's thanks to Sadness that Riley is able to say how sad she really is.|| All kinds of emotions matter, and only together do they make you a whole person."
      },
      cover: "assets/covers/inside-out.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/腦筋急轉彎_(電影)",
              en: "https://en.wikipedia.org/wiki/Inside_Out" }
    },
    {
      type: "movie",
      title:    { zh: "你的名字。", en: "Your Name" },
      original: "君の名は。",
      year: 2016,
      creator:  { zh: "新海诚 · CoMix Wave Films",
                  en: "Makoto Shinkai · CoMix Wave Films" },
      date: "2017-04",   // 大致时间：北美 2017-04-07 上映，上映时在北美电影院看的
      duration: { zh: "107 分钟", en: "107 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "爱情", en: "Romance" }
      ],
      note: {
        zh: "这是我在电影院看的第一部新海诚的电影。三叶和泷发现彼此会互换身体，慢慢适应以后，成了非常信赖对方的朋友。||后来泷才知道，三叶住的镇子会被彗星击中，而他们之间隔了整整三年||。||为了赶在彗星落下之前让镇上的人撤离，也为了见到对方||，他们骑车、奔跑，一路冲上山顶，这几段戏都特别有感染力。画面的颜色也格外明亮，不管讲的是开心还是悲伤，都亮得让人一眼就记住。||最后两个人虽然忘了对方，却还是重逢了，结局也算圆满||。不过最让我震撼的，始终是山顶上的那一幕：他们喊着彼此的名字，||指尖划过不同的时空||，那种张力令我至今难忘。",
        en: "This was the first Makoto Shinkai film I saw in a cinema. Mitsuha and Taki discover that they keep switching bodies, and as they slowly get used to it, they become friends who trust each other completely. ||Only later does Taki learn that a comet is going to strike Mitsuha's town, and that the two of them are a full three years apart||. ||To get everyone out before the comet falls, and to finally see each other||, they cycle and run all the way to the top of the mountain, and every one of those scenes sweeps you along. The colors are exceptionally bright too. Whether the moment is happy or sad, they glow in a way you remember at once. ||In the end they forget each other, yet still find each other again, so it counts as a happy ending||. But what moved me most has always been that scene on the mountaintop: the two of them calling out each other's names, ||their fingertips brushing across different times||. I still can't forget the power of it."
      },
      cover: "assets/covers/your-name.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/你的名字。",
              en: "https://en.wikipedia.org/wiki/Your_Name" }
    },
    {
      type: "movie",
      title:    { zh: "大鱼海棠", en: "Big Fish & Begonia" },
      original: "",
      year: 2016,
      creator:  { zh: "梁旋、张春",
                  en: "Liang Xuan & Zhang Chun" },
      date: "2016-07",   // 中国 2016-07-08 上映，刚上映时看的
      duration: { zh: "105 分钟", en: "105 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影的主题曲非常优美，2D 画面也做得很好，融入了不少中国风的元素。椿和族人住的那栋楼参考了福建土楼，楼里每个人都有自己的能力，掌管着自然万物，这些设定很有想象力。椿坐船去见灵婆的那一段也很美，可以说是画面支撑着我看完了整部电影。就连海报也艺术感十足。差就差在剧情，逻辑实在站不住脚，人物的动机常常来得莫名其妙。椿想复活为救她而死的鲲，这一点我可以理解，但||代价是海水倒灌，整个家园都被淹没||，她不应该为了自己的私心，让身负重要职责的族人一起承担。湫也没有自己的判断，椿要做什么他就跟着做，告白的台词也让人觉得尴尬。",
        en: "The theme song is beautiful, and the 2D animation is very well done, with plenty of Chinese elements woven in. The building where Chun and her people live is modelled on the tulou, the earthen roundhouses of Fujian, and everyone in it has a power of their own and watches over some part of nature, all of which is very imaginative. The scene where Chun takes a boat to see the Soul Keeper is lovely too, and it was really the visuals that carried me through to the end. Even the posters are works of art. Where it falls short is the plot: the logic is really poor, and the characters' motives often seem to come out of nowhere. I can understand why Chun wants to bring back Kun, who died saving her, but ||the price is that the sea pours in and floods their whole home||, and she should not make her people, who all have important duties, pay for her own selfish wish. Qiu has no judgement of his own either. He goes along with whatever Chun wants, and the lines he uses to declare his love are cringeworthy."
      },
      cover: "assets/covers/big-fish-and-begonia.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/大鱼海棠",
              en: "https://en.wikipedia.org/wiki/Big_Fish_&_Begonia" }
    },
    {
      type: "movie",
      title:    { zh: "天气之子", en: "Weathering with You" },
      original: "天気の子",
      year: 2019,
      creator:  { zh: "新海诚 · CoMix Wave Films",
                  en: "Makoto Shinkai · CoMix Wave Films" },
      date: "2020-01",   // 大致时间：北美 2020-01-17 上映，一上映就在电影院看的
      duration: { zh: "112 分钟", en: "112 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "爱情", en: "Romance" }
      ],
      note: {
        zh: "新海诚的画面一向明亮，尤其是他笔下的天空，清澈通透，看了心情就会变好。这部的故事也和天空有关：阳菜能唤来阳光，帆高便和她一起替人把雨天变晴，以此赚钱。来找他们的人起初都将信将疑，等到云层散开，阳光真的洒下来，又都觉得很神奇，这一段很有趣。可是没过多久，烦恼就接连找上门来：离家出走的帆高被警察追查，没有监护人的阳菜和弟弟眼看就要被分开，||而阳菜每用一次能力，身体就会变得更透明||。后面有两段画面特别有张力：一段是||阳菜消失以后，帆高为了找回她，举着枪和警察对峙||，这在动画电影里很少见；另一段是||他冲上云层，拉住阳菜的手，两个人一起从高空坠落||。剧情有些魔幻，不过看下来很舒服。",
        en: "Makoto Shinkai's films are always full of light, and the skies he draws in particular are so clear and luminous that just looking at them lifts my mood. The story here is about the sky too: Hina can call out the sunshine, so she and Hodaka start turning rainy days sunny for people and make money from it. Their customers are half doubtful at first, then amazed when the clouds part and sunlight really does come pouring down, and that stretch is great fun. Before long, though, troubles come knocking one after another: the police are after Hodaka, who has run away from home, Hina and her little brother, who have no guardian, are about to be separated, ||and each time Hina uses her power, her body turns more transparent||. Two later scenes are especially gripping. In one, ||after Hina disappears, Hodaka holds a gun in a standoff with the police, determined to get her back||, which you rarely see in an animated film. In the other, ||he makes it up above the clouds and takes Hina's hand, and the two of them come falling through the sky together||. The plot is a little surreal, but it was a pleasant watch all the same."
      },
      cover: "assets/covers/weathering-with-you.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/天气之子",
              en: "https://en.wikipedia.org/wiki/Weathering_with_You" }
    },
    {
      type: "movie",
      title:    { zh: "荒野机器人", en: "The Wild Robot" },
      original: "",
      year: 2024,
      creator:  { zh: "克里斯·桑德斯 · 梦工厂动画",
                  en: "Chris Sanders · DreamWorks Animation" },
      date: "2025-01",   // 大致时间
      duration: { zh: "102 分钟", en: "102 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "科幻", en: "Sci-fi" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "当时我们在找电影看，发现这部评分挺高的，又是动画电影，就一边吃土豆饼一边看了。机器人罗兹本来是一件货物，运输的时候掉到了一座荒岛上。它学会了听懂各种动物说话，和它们一起冒险，还养大了一只小雁。||它教会了小雁飞，让小雁赶上了雁群的迁徙。我印象里还有一个特别大的笼子，里面全是鸟，其实那是雁群路上躲暴风雨的温室。||整部电影还不错，不过我记得最清楚的是那天的土豆饼，非常好吃，可惜后来那家店关门了。",
        en: "We were looking for something to watch, saw that this one had pretty high ratings and was animated too, and watched it while eating potato pancakes. Roz is a robot, a piece of cargo that gets lost in transit and washes up on a wild island. It learns to understand all kinds of animals, goes on adventures with them, and raises a little gosling. ||It teaches the gosling to fly in time to join the flock's migration. I also remember a huge cage full of birds, which was really the greenhouse where the geese take shelter from a storm along the way.|| It's a decent film, but what I remember best is the potato pancakes that day. They were really good. Sadly, the place later closed."
      },
      cover: "assets/covers/the-wild-robot.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/荒野機器人",
              en: "https://en.wikipedia.org/wiki/The_Wild_Robot" }
    },
    {
      type: "movie",
      title:    { zh: "烟花", en: "Fireworks" },
      original: "打ち上げ花火、下から見るか?横から見るか?",
      year: 2017,
      creator:  { zh: "新房昭之、武内宣之 · SHAFT",
                  en: "Akiyuki Shinbo & Nobuyuki Takeuchi · Shaft" },
      date: "2019",   // 大致时间
      duration: { zh: "90 分钟", en: "90 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "爱情", en: "Romance" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "这是一部爱情片，情节却十分玄幻。典道每掷出一次玻璃球，他和奈砂就会来到另一个时空，好像总能找到一个世界，让他们把每个选择都做到最好。||可是对其他人来说，两人也许从第一次掷球起就消失了，新学期点名时也没有再出现||。为了更完美的可能，就放弃原来世界里的一切，我觉得有些绝情。何况每次让他们重来的，不过是一个小小的岔路口，其实不值得付出这样的代价。到后来，||连烟花的形状都完全变了，这里已经不是他们原来的世界||，看得我有些伤感。",
        en: "This is a love story, but the plot is pure fantasy. Each time Norimichi throws a glass ball, he and Nazuna land in another timeline, as if there must be a world somewhere in which they get every choice right. ||But to everyone else, the two of them may have vanished the first time he threw it, and when the register is called in the new term they are not there||. Giving up everything in your original world for a more perfect possibility feels rather heartless to me. Besides, what sends them back each time is only a small fork in the road, and it isn't really worth such a price. Later on, ||even the shape of the fireworks has changed completely, and this is no longer the world they came from||, which left me a little sad."
      },
      cover: "assets/covers/fireworks.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/煙花_(2017年電影)",
              en: "https://en.wikipedia.org/wiki/Fireworks_(2017_film)" }
    },
    {
      type: "movie",
      title:    { zh: "你的颜色", en: "The Colors Within" },
      original: "きみの色",
      year: 2024,
      creator:  { zh: "山田尚子 · Science SARU",
                  en: "Naoko Yamada · Science SARU" },
      date: "2025-early",   // 大致时间：北美 2025-01-24 上映
      duration: { zh: "100 分钟", en: "100 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "音乐", en: "Music" },
        { zh: "山田尚子", en: "Naoko Yamada" }
      ],
      note: {
        zh: "女主角户津子能看到别人身上的颜色。她被同学君身上好看的蓝色吸引，后来又认识了男孩瑠衣，他身上是绿色的，三个人便组了一支乐队。瑠衣住在海岛上，她们坐船过去，在一座旧教堂里练习。瑠衣会弹一种叫特雷门的乐器，手不用碰到，对着空气挥动就能发声，我看的时候还不知道现实中真的有这种乐器。||最后他们在学校的演出上，表演了三个人各自写的歌。||画风很唯美，他们一起做音乐的场面也很有趣。",
        en: "Totsuko, the main character, can see people as colors. She is drawn to the beautiful blue of her classmate Kimi, then meets Rui, a boy who is green, and the three of them start a band. Rui lives on an island, so the girls take a boat over and they practice in an old church. He plays an instrument called the theremin, which makes sound when you move your hands in the air without touching it. When I watched the film, I didn't even know it was a real thing. ||In the end, they perform at a school festival, each with a song of their own.|| The art is quite beautiful, and it's fun to watch them make music together."
      },
      cover: "assets/covers/the-colors-within.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/你的顏色",
              en: "https://en.wikipedia.org/wiki/The_Colors_Within" }
    },
    {
      type: "movie",
      title:    { zh: "肖申克的救赎", en: "The Shawshank Redemption" },
      original: "",
      year: 1994,
      creator:  { zh: "弗兰克·德拉邦特 · 主演 蒂姆·罗宾斯、摩根·弗里曼",
                  en: "Frank Darabont · starring Tim Robbins & Morgan Freeman" },
      date: "2022",   // 大致时间：2022 或 2023 年补的
      duration: { zh: "142 分钟", en: "142 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "犯罪", en: "Crime" }
      ],
      note: {
        zh: "安迪非常聪明，在肖申克监狱里也能找到生存的办法。他帮狱警算税、理财，慢慢站稳了脚跟，还和瑞德成了可以互相信赖的朋友。||这么多年，他一直没有放弃偷偷挖洞，还让瑞德弄来海报，把洞口遮住||。最让我感触的是图书管理员布鲁克斯，他在监狱里其实过得还不错，||出狱以后却上吊了||。一个人脱离社会太久，即使回去，也没有人在等他，没有什么值得留恋。||最后安迪骗过监狱长，成功逃了出去，作恶多端的监狱长只好自尽||，这一段非常精彩。||后来他在海滩上等到了瑞德||，结局非常完美。",
        en: "Andy is incredibly smart, and even inside Shawshank he finds a way to get by. Doing the guards' taxes and handling their money, he slowly finds his footing, and he and Red become friends who can truly rely on each other. ||All those years he never stops secretly digging his tunnel, with a poster Red got him covering the hole||. What moved me most was Brooks, the prison librarian. He actually had a decent life inside, ||but after his release he hanged himself||. When someone has been cut off from society for too long, there may be no one waiting for them out there, and nothing left to hold on to. ||In the end Andy outwits the warden and escapes, and the warden, who has done so much wrong, takes his own life||. That part is just brilliant. ||Later, Red finds him waiting on a beach||, and it's a perfect ending."
      },
      cover: "assets/covers/shawshank-redemption.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/肖申克的救赎",
              en: "https://en.wikipedia.org/wiki/The_Shawshank_Redemption" }
    },
    {
      type: "movie",
      title:    { zh: "阿甘正传", en: "Forrest Gump" },
      original: "",
      year: 1994,
      creator:  { zh: "罗伯特·泽米吉斯 · 主演 汤姆·汉克斯",
                  en: "Robert Zemeckis · starring Tom Hanks" },
      date: "2022",   // 大致时间：和《肖申克的救赎》同一时期补的
      duration: { zh: "142 分钟", en: "142 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "爱情", en: "Romance" },
        { zh: "历史", en: "Historical" }
      ],
      note: {
        zh: "我印象最深的还是那句“Run, Forrest, run!”。阿甘的智力比一般人低一些，小时候腿上还要戴支架，后来却因为跑得特别快，再加上有很多人帮他，进了橄榄球队，在球场上闪闪发光，让人觉得一切皆有可能。大学毕业以后他去参了军，身边也一直有爱他的人。最有趣的是，丹中尉用他们的钱买了苹果的股票，阿甘还以为那是一家水果公司，结果赚了一大笔，从此不必再为生活发愁。||最后他的儿子也在当年那个路口坐上了校车，而且是个很聪明的孩子||，我很喜欢这一幕。电影没有拍完阿甘的一生，但他的人生走到这里，已经很完美了。",
        en: "What has stuck with me most is still that line, \"Run, Forrest, run!\" Forrest isn't as bright as most people, and as a child he even had to wear leg braces. But because he can run incredibly fast, and because so many people help him along the way, he makes it onto the football team and shines on the field, which makes you feel that anything is possible. After college he joins the army, and there are always people around who love him. The funniest part is when Lieutenant Dan puts their money into Apple. Forrest thinks it's some kind of fruit company, and they make so much that he never has to worry about money again. ||At the end, his son gets on the school bus at the very same spot he once did, and he's a really smart kid||. I love that scene. The film doesn't follow Forrest's whole life, but by this point, it already feels pretty perfect."
      },
      cover: "assets/covers/forrest-gump.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/阿甘正传",
              en: "https://en.wikipedia.org/wiki/Forrest_Gump" }
    },
    {
      type: "movie",
      title:    "1917",
      original: "",
      year: 2019,
      creator:  { zh: "萨姆·门德斯",
                  en: "Sam Mendes" },
      date: "2020-01",   // 大致时间：北美 2019-12-25 小范围上映，2020-01-10 扩大上映，刚上映时在电影院看的
      duration: { zh: "119 分钟", en: "119 minutes" },
      tags: [
        { zh: "战争", en: "War" },
        { zh: "历史", en: "Historical" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "当时听说这部电影是一镜到底，一上映我就去电影院看了，其实更像是两镜，中途切过一次。故事发生在一战，斯科菲尔德和战友接到任务，要去通知另一支部队取消进攻。镜头跟着他从自己的战壕出发，走过德军留下的据点，又走进一座打成废墟的小城，遇到躲在地下室里的女人和孩子，||最后总算把命令送到，让进攻停了下来||。台词不算多，镜头感却特别好，一直紧跟着人物走，有时候甚至像第一人称视角。这么多年过去，我还记得这一路是怎么走的，可见当时的印象有多深。",
        en: "I'd heard this film was done in a single shot, so I went to see it in the cinema as soon as it came out. It actually plays more like two, with one cut partway through. It's set in the First World War, where Schofield and a fellow soldier are sent to tell another battalion to call off an attack. The camera follows him out of his own trench, through positions the Germans have left behind and into a small town in ruins, where he comes across a woman and a baby hiding in a basement, ||until he finally delivers the order and the attack is stopped||. There isn't much dialogue, but the camerawork is superb, staying so close to him that at times it almost feels like first person. All these years later I can still remember the route he takes, which shows how strong an impression it made."
      },
      cover: "assets/covers/1917.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/1917_(電影)",
              en: "https://en.wikipedia.org/wiki/1917_(2019_film)" }
    },
    {
      type: "movie",
      title:    { zh: "小妇人", en: "Little Women" },
      original: "",
      year: 2019,
      creator:  { zh: "格蕾塔·葛韦格",
                  en: "Greta Gerwig" },
      date: "2019-12",   // 大致时间：北美 2019-12-25 上映，刚上映时在电影院看的
      duration: { zh: "135 分钟", en: "135 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "爱情", en: "Romance" }
      ],
      note: {
        zh: "这部电影刚上映我就去电影院看了，画面和布景都很精致。故事发生在十九世纪的美国，乔一直想写作，非常坚定，性格也很好。不管是妹妹生病、家里过得艰难，还是坐着马车往返大城市，都拍得很真实，我虽然没有经历过那个年代，却觉得那就是当时会发生的事。||最后她成了作家，还与出版商谈下了版权和版税||。在那个年代，这不是大多数女孩会走的路，但她很有天赋，又很努力，走得很好。",
        en: "I saw this in the cinema right when it came out, and the visuals and sets are exquisite. It takes place in nineteenth-century America, where Jo has always wanted to write. She's very determined, and she has a good nature too. Whether it's her sister falling ill, the family struggling to get by, or the carriage rides to and from the big city, it all feels true to life. I never lived through that era, but it seemed like exactly what would have happened then. ||In the end she becomes a writer, and even negotiates the copyright and royalties with her publisher||. It wasn't a path most girls would have taken in those days, but she's very talented and works very hard, and she does it well."
      },
      cover: "assets/covers/little-women.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/小婦人_(2019年電影)",
              en: "https://en.wikipedia.org/wiki/Little_Women_(2019_film)" }
    },
    {
      type: "movie",
      title:    { zh: "奥本海默", en: "Oppenheimer" },
      original: "",
      year: 2023,
      creator:  { zh: "克里斯托弗·诺兰 · 主演 基里安·墨菲",
                  en: "Christopher Nolan · starring Cillian Murphy" },
      date: "2023-08",   // 大致时间：北美 2023-07-21 上映，一两个月内在电影院看的
      duration: { zh: "180 分钟", en: "180 minutes" },
      tags: [
        { zh: "历史", en: "Historical" },
        { zh: "剧情", en: "Drama" },
        { zh: "二战", en: "World War II" }
      ],
      note: {
        zh: "这部传记片拍得非常完整，详细地讲述了奥本海默这个人：他过着怎样的生活，做着怎样的科研，后来如何去了洛斯阿拉莫斯的基地造原子弹，还有他的爱情，他与别人的交流和争执，都拍了进去。原子弹造出来以后，他开始后悔，故事也转向了政治。||有人对他怀恨在心，翻出旧账来审查他，最后取消了他的安全许可||，那一段看起来很阴暗。",
        en: "This biopic is remarkably complete, and it tells you a great deal about Oppenheimer as a person: what his everyday life was like, what research he did, how he ended up at the Los Alamos base building the atomic bomb, along with his love life and his conversations and arguments with other people. Once the bomb is built, he begins to regret it, and from there it's all politics. ||A man with a grudge has his past dug up and used against him in a hearing, and in the end his security clearance is taken away||. That part feels pretty dark."
      },
      cover: "assets/covers/oppenheimer.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/奧本海默_(電影)",
              en: "https://en.wikipedia.org/wiki/Oppenheimer_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "海上钢琴师", en: "The Legend of 1900" },
      original: "La leggenda del pianista sull'oceano",
      year: 1998,
      creator:  { zh: "朱塞佩·托纳多雷 · 主演 蒂姆·罗斯",
                  en: "Giuseppe Tornatore · starring Tim Roth" },
      date: "2016",   // 大致时间
      duration: { zh: "165 分钟", en: "165 minutes" },   // 完整版；国际版 125 分钟
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "音乐", en: "Music" }
      ],
      note: {
        zh: "这是一部比较老的电影，画质没有那么好，但它的设定和船上的场景都让我觉得很唯美。1900 还是婴儿时就被遗弃在船上，在那里长大，也一直在那里弹琴，从来没有上过岸。他也曾||想过下船，可是走到一半，看到眼前的城市，还是转身回去了||。到了最后，||这艘船要被炸掉，他依然选择留在船上||。他就像大海的孩子，或者说是这艘轮船的孩子，他的艺术只在自己的世界里永生，不属于岸上的人群。整个故事很文艺，有一种孤独，也有一种独自美丽的高傲。",
        en: "This is a fairly old film, and the picture quality is not that great, but the premise and the scenes on board the ship feel so beautiful to me. Abandoned on an ocean liner as a baby, 1900 grows up there, plays the piano there, and never once sets foot on land. He does once ||think about leaving, but halfway down the gangway, with the city right in front of him, he turns back||. In the end, ||the ship is about to be blown up, and he still chooses to stay on board||. He is like a child of the sea, or rather a child of that ship. His art lives forever only in his own world and does not belong to the crowds on shore. The whole story is very poetic. There is a loneliness to it, and also the pride of being beautiful all on one's own."
      },
      cover: "assets/covers/legend-of-1900.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/海上鋼琴師",
              en: "https://en.wikipedia.org/wiki/The_Legend_of_1900" }
    },
    {
      type: "movie",
      title:    { zh: "猫鼠游戏", en: "Catch Me If You Can" },
      original: "",
      year: 2002,
      creator:  { zh: "史蒂文·斯皮尔伯格 · 主演 莱昂纳多·迪卡普里奥、汤姆·汉克斯",
                  en: "Steven Spielberg · starring Leonardo DiCaprio & Tom Hanks" },
      date: "2012",   // 大致时间
      duration: { zh: "141 分钟", en: "141 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "这部电影改编自弗兰克本人的自传，看得非常过瘾。他伪造证件和支票的技术炉火纯青，但最吸引我的是他的自信，仿佛只要足够自信，冒充谁都不会被人识破。他和探员卡尔之间的较量也很有趣，卡尔屡次被他戏弄，机场那一次尤其精彩，||卡尔带人围住了一辆车，车里却只是弗兰克花钱雇来的司机||。后来||他被捕了，还能从飞机上再次逃脱，可惜卡尔太了解他，又在他母亲家中将他抓获||。||最后，他开始协助卡尔识别假支票。||",
        en: "Based on Frank Abagnale's own autobiography, this film is hugely entertaining. He is a master at forging IDs and checks, but what draws me in most is his confidence, as if, with enough of it, he could pass for anyone and never be found out. The contest between him and Carl, the FBI agent, is great fun as well. Carl is fooled time and again, and the airport scene is especially good, ||when he and his men surround a car, only to find a driver Frank has paid to be there||. Later, ||even after his arrest, he manages to escape once more, from a plane, but Carl knows him too well and catches him again at his mother's house||. ||In the end, he starts helping Carl identify fake checks.||"
      },
      cover: "assets/covers/catch-me-if-you-can.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/捉智雙雄",
              en: "https://en.wikipedia.org/wiki/Catch_Me_If_You_Can" }
    },
    {
      type: "movie",
      title:    { zh: "遗愿清单", en: "The Bucket List" },
      original: "",
      year: 2007,
      creator:  { zh: "罗伯·莱纳 · 主演 杰克·尼科尔森、摩根·弗里曼",
                  en: "Rob Reiner · starring Jack Nicholson & Morgan Freeman" },
      date: "2025",   // 大致时间
      duration: { zh: "97 分钟", en: "97 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "这部电影一直很有名，不过我最近才看。富豪爱德华和修车工卡特都得了绝症，在医院里成了病友，于是照着一张清单一起周游世界，体验了各自从没有过的生活。这样的友谊不太写实，现实里很难遇到，但他们跨越了种族和身份，真心地互相帮助，在当年应该很令人震撼。||最后两个人的骨灰一起留在了雪山上||，也算是善终，这份友谊十分可贵。鸟儿对这部没什么印象，因为摩根·弗里曼在《肖申克的救赎》里的角色太经典，已经在心里根深蒂固了。",
        en: "This film has always been well known, but I only got around to it now. Edward, a billionaire, and Carter, a mechanic, are both terminally ill and end up sharing a hospital room, so they set off around the world together with a list of things to do, each getting a taste of a life he had never known. A friendship like this isn't very realistic, and you'd rarely come across one in real life, but they genuinely help each other across lines of race and class, which must have been quite striking at the time. ||In the end, their ashes are left side by side on a snowy mountain||. It's a good way to go, and a friendship to treasure. The film didn't leave much of an impression on Lulu, because Morgan Freeman's role in The Shawshank Redemption is such a classic that it's the one that has stuck."
      },
      cover: "assets/covers/the-bucket-list.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/一路玩到掛",
              en: "https://en.wikipedia.org/wiki/The_Bucket_List" }
    },
    {
      type: "movie",
      title:    { zh: "熔炉", en: "Silenced" },
      original: "도가니",
      year: 2011,
      creator:  { zh: "黄东赫 · 主演 孔刘、郑有美",
                  en: "Hwang Dong-hyuk · starring Gong Yoo & Jung Yu-mi" },
      date: "2017",   // 大致时间
      duration: { zh: "125 分钟", en: "125 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "犯罪", en: "Crime" }
      ],
      note: {
        zh: "这部电影当年非常有名，韩国还因为它修改了法律，我便和本科的朋友们一起找来看了。美术老师姜仁浩到一所聋哑学校任教，慢慢发现孩子们一直在被校长和老师虐待、性侵。他和人权组织的徐幼真耐心地陪着孩子们，直到他们愿意敞开心扉，甚至愿意站出来作证，一起把学校告上了法庭，可施暴者最后都被轻判。整个过程令人心酸，那些人简直禽兽不如，再重的惩罚都不为过。",
        en: "This film was so well known at the time, and even led South Korea to change its laws, that my college friends and I decided to watch it together. Kang In-ho, an art teacher, takes a job at a school for deaf children and slowly discovers that the students have been beaten and sexually abused by the principal and teachers. Together with Seo Yoo-jin, who works for a human rights group, he patiently stays by the children until they are willing to open up, and even to testify, and they take the school to court, only for those men to get off with light sentences. The whole thing is heartbreaking to watch. Those people are worse than animals, and no punishment would be too harsh."
      },
      cover: "assets/covers/silenced.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/熔炉_(电影)",
              en: "https://en.wikipedia.org/wiki/Silenced_(2011_film)" }
    },
    {
      type: "movie",
      title:    { zh: "少年派的奇幻漂流", en: "Life of Pi" },
      original: "",
      year: 2012,
      creator:  { zh: "李安",
                  en: "Ang Lee" },
      date: "2016",   // 大致时间
      duration: { zh: "127 分钟", en: "127 minutes" },
      tags: [
        { zh: "冒险", en: "Adventure" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "少年派在海上漂流，一开始他在救生艇上跟动物搏斗，很有意思。可是到了最后，||这些动物换成了跟他一起逃上船的人||，再回头想，就觉得有些阴森。我印象最深的是那只陪了他一路的老虎，||上岸以后走进了林子，就像他自己平安回到了岸上，却也消失在了人海里||。海上还有一座特别漂亮的岛，||其实是会吃人的||。鸟儿也看过这部电影，记得派在岛上好不容易碰到一眼清泉，||到了晚上却变得很危险||。鸟儿觉得它拍得很新奇，李安给了人很大的惊喜。哪怕过去十年了，这部电影还是独树一帜。",
        en: "Pi is adrift at sea, and at first his struggles with the animals on the lifeboat are quite fun to watch. But in the end, ||the animals are replaced by the people who escaped onto the boat with him||, and looking back, it all feels rather dark. What stayed with me most is the tiger that was with him the whole way: ||once ashore, it walks into the jungle, as if Pi himself had made it safely back to land, only to disappear into the crowd||. There is also a stunningly beautiful island out at sea, ||which actually eats people||. Lulu has seen the film too, and remembers Pi finally coming across a clear spring on the island, ||only for it to turn dangerous at night||. Lulu found the filmmaking really fresh and thought Ang Lee had pulled off a wonderful surprise. Even ten years on, there is still nothing quite like it."
      },
      cover: "assets/covers/life-of-pi.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/少年Pi的奇幻漂流_(電影)",
              en: "https://en.wikipedia.org/wiki/Life_of_Pi_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "星际穿越", en: "Interstellar" },
      original: "",
      year: 2014,
      creator:  { zh: "克里斯托弗·诺兰 · 主演 马修·麦康纳",
                  en: "Christopher Nolan · starring Matthew McConaughey" },
      date: "2025-early",   // 大致时间
      duration: { zh: "169 分钟", en: "169 minutes" },
      tags: [
        { zh: "科幻", en: "Sci-fi" },
        { zh: "太空", en: "Space" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "这部电影也是鸟儿推荐给我的，是我特别喜欢的一部科幻片。我最喜欢的是它的故事线非常完整：库珀和女儿墨菲在房间的沙尘里看出一组坐标，顺着找到了秘密基地，他被选中送上太空，再根据前人传回来的信号，一颗颗星球地去给人类找新家园。||最后他掉进黑洞，来到墨菲房间的书架背后，才发现当初留下坐标的就是他自己。他通过手表把数据传给墨菲，再由女儿解出最后的答案。||从头到尾形成了一个闭环，让人看得非常舒服。中间也充满了各种奇思妙想，我印象最深的是那些星球，每一颗都有自己的特点。||尤其是全是海水的那颗，巨浪像山一样压过来，实在太震撼了。||当时我正好在玩《星际拓荒》，也是去各种完全不一样的星球，找前辈们留下的足迹和记号，两边带给我的震撼是一样的。",
        en: "This is another one Lulu recommended to me, and it's a sci-fi film I really, really love. What I like most is how complete the story is. Cooper and his daughter Murph find a set of coordinates in the dust in her bedroom and follow them to a secret base. He is chosen to go into space, and then, guided by the signals of those who went before, travels from planet to planet looking for a new home for humanity. ||In the end he falls into a black hole and finds himself behind the bookshelf in Murph's room, where he realizes he was the one who left the coordinates in the first place. He sends her the data through her watch, and it's his daughter who works out the final answer.|| Everything comes full circle, which makes it so satisfying to watch. It's also full of imaginative ideas along the way. What stayed with me most is the planets, each with its own character. ||Especially the one covered in water, where a wave as big as a mountain comes crashing in. It was just stunning.|| I happened to be playing Outer Wilds at the time, which also has you traveling to wildly different planets and following the traces left by those who came before, and both of them blew me away."
      },
      cover: "assets/covers/interstellar.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/星际穿越",
              en: "https://en.wikipedia.org/wiki/Interstellar_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "西虹市首富", en: "Hello Mr. Billionaire" },
      original: "",
      year: 2018,
      creator:  { zh: "闫非、彭大魔 · 主演 沈腾、宋芸桦",
                  en: "Yan Fei & Peng Damo · starring Shen Teng & Vivian Sung" },
      date: "2025-early",   // 大致时间：和《抓娃娃》差不多同一段时间看的
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "守门员王多鱼突然有机会继承一大笔遗产，条件是先在一个月里花光十亿。他专挑会赔钱的项目投资，没想到越折腾越有钱，剧情又俗又夸张，但确实很搞笑。开头他守门的那场球，恰好就是《抓娃娃》里马成钢一家去捡瓶子的那一场，这个 callback 很妙。鸟儿印象最深的是片中的《卡路里》，非常洗脑，不过也觉得一个月花光十亿实在太离谱，如果电影上映时就看，感触可能会更多。",
        en: "Wang Duoyu, a goalkeeper, suddenly has a huge inheritance waiting for him, on one condition: he first has to burn through a billion yuan in a month. He throws money at whatever looks sure to lose, yet the more he messes about, the richer he gets. It's corny and over the top, but it really is funny. The match he plays at the very beginning turns out to be the same one where Ma Chenggang's family is collecting bottles in Successor, which is a lovely callback. What stuck with Lulu most is the song \"Calorie\", an absolute earworm, though Lulu also finds the idea of spending a billion in a month completely ridiculous, and thinks it might have meant more to see it back when it came out."
      },
      cover: "assets/covers/hello-mr-billionaire.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/西虹市首富",
              en: "https://en.wikipedia.org/wiki/Hello_Mr._Billionaire" }
    },
    {
      type: "movie",
      title:    { zh: "夏洛特烦恼", en: "Goodbye Mr. Loser" },
      original: "",
      year: 2015,
      creator:  { zh: "闫非、彭大魔 · 主演 沈腾、马丽",
                  en: "Yan Fei & Peng Damo · starring Shen Teng & Ma Li" },
      date: "2025-early",   // 大致时间：和《抓娃娃》差不多同一段时间看的
      duration: { zh: "104 分钟", en: "104 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "爱情", en: "Romance" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "夏洛去参加当年的校花秋雅的婚礼，喝醉后一觉醒来，竟然回到了学生时代，接着闹出了一连串笑话。鸟儿很喜欢这部电影，觉得人活第一遍的时候，往往不知道什么最重要，总觉得这也不好，那也不好。等到重来一遍，||夏洛真的成了大明星，也追到了秋雅，才发现这些都是浮于表面的东西，只有妻子马冬梅对他真心诚意||。鸟儿还觉得那首歌的安排很妙：夏洛成名靠的都是别人的歌，自己写的只有一首《一次就好》，当年唱给了秋雅，||可真正最喜欢它的人，是马冬梅||。",
        en: "Xia Luo goes to the wedding of Qiu Ya, the girl everyone had a crush on at school, gets drunk, and wakes up to find himself back in his school days, which sets off one hilarious mess after another. Lulu loves this film. The first time we live our lives, Lulu says, we often don't know what matters most, and nothing ever seems good enough. Given a second go, ||Xia Luo really does become a star and win Qiu Ya over, only to find that all of it is just surface, and that his wife, Ma Dongmei, is the one who truly loves him||. Lulu also thinks the way the film uses one song is brilliant: Xia Luo gets famous on other people's songs, and the only one he wrote himself is \"Once Is Enough\". He sang it to Qiu Ya back then, ||but the person who loved it most was Ma Dongmei||."
      },
      cover: "assets/covers/goodbye-mr-loser.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/夏洛特烦恼",
              en: "https://en.wikipedia.org/wiki/Goodbye_Mr._Loser" }
    },
    {
      type: "movie",
      title:    { zh: "驴得水", en: "Mr. Donkey" },
      original: "",
      year: 2016,
      creator:  { zh: "周申、刘露",
                  en: "Zhou Shen & Liu Lu" },
      date: "2020",   // 大致时间
      duration: { zh: "111 分钟", en: "111 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "剧情", en: "Drama" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "几个老师在偏远的山区办学，经费不够，就把一头拉水的驴报成老师“吕得水”，多领一份工资。后来上面派人来检查，他们只好找了一个木讷的铜匠来冒充。我最佩服的是张一曼，她很有才华，却甘愿留在乡村小学里教孩子，能有她这样的老师，是这所小学的福气。这部电影让我看到了另一个视角下的世界，在那样的年代，普及教育很不容易，甚至要靠骗才能把学校撑下去，但确实有人一直在坚持。",
        en: "A few teachers are running a school in a remote mountain area, and because money is short, they put the donkey that carries their water on the books as a teacher called Lü Deshui and collect an extra salary. When an inspector is sent to check on them, they have to get a slow, awkward coppersmith to pose as him. The one I admire most is Zhang Yiman, who is so talented and yet happy to stay and teach children in a village school, and the school is lucky to have her. The film showed me the world from another angle: in those days, bringing education to everyone was so hard that they had to lie just to keep a school going, and yet there really were people who never gave up on it."
      },
      cover: "assets/covers/mr-donkey.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/驴得水",
              en: "https://en.wikipedia.org/wiki/Mr._Donkey" }
    },
    {
      type: "movie",
      title:    { zh: "谁先爱上他的", en: "Dear Ex" },
      original: "誰先愛上他的",
      year: 2018,
      creator:  { zh: "徐誉庭、许智彦 · 主演 邱泽、谢盈萱",
                  en: "Mag Hsu & Hsu Chih-yen · starring Roy Chiu & Hsieh Ying-xuan" },
      date: "2025-08",   // 大致时间：和《春光乍泄》差不多时候看的
      duration: { zh: "99 分钟", en: "99 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "台湾", en: "Taiwan" }
      ],
      note: {
        zh: "鸟儿很喜欢这部电影，也推荐给了我，觉得它的视角很独特，讲的是原配和小三之间的事，而这个小三是个男人。真正该怪的其实是已经去世的丈夫宋正远，他既伤害了自己爱的人，也伤害了妻子和儿子，可整部片子又拍得很滑稽。鸟儿也很喜欢邱泽，他凭这部片子拿下了台北电影奖的影帝。片中还有一个很妙的笑话，阿杰让刘三莲别叫他小三，要叫就叫小王，当时大家都没反应过来，后来才发现“王”字中间那一竖，正好是个“1”。我觉得阿杰这个人很有意思，他日子过得一般，还要帮忙照顾宋正远的儿子，为人却很好，对什么事都有自己的见解，排着自己的小剧场，活得通透又潇洒。",
        en: "Lulu loves this film and recommended it to me. What makes it special, Lulu says, is its point of view: it's about a wife and the other woman, except that the other woman is a man. The one really to blame is the late husband, Song Zhengyuan, who hurt the person he loved as well as his wife and son, and yet the whole thing is played for comedy. Lulu is also a big fan of Roy Chiu, who won Best Actor at the Taipei Film Awards for this role. There's a brilliant joke in it, too. Jay tells Liu Sanlian not to call him xiao san, the usual word for a mistress, but xiao wang, \"little king\". Nobody got it at first, and only later did we notice that the stroke down the middle of the character 王 looks just like a \"1\", which is slang for a top. I found Jay really interesting. He doesn't have much, and he ends up having to look after Song Zhengyuan's son, but he's a good person with his own take on everything, putting on his own little plays and living with a clear head and a free spirit."
      },
      cover: "assets/covers/dear-ex.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/誰先愛上他的",
              en: "https://en.wikipedia.org/wiki/Dear_Ex" }
    },
    {
      type: "movie",
      title:    { zh: "泳者之心", en: "Young Woman and the Sea" },
      original: "",
      year: 2024,
      creator:  { zh: "约阿希姆·罗宁 · 主演 黛西·雷德利",
                  en: "Joachim Rønning · starring Daisy Ridley" },
      date: "2024-late",   // 大致时间
      duration: { zh: "129 分钟", en: "129 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "历史", en: "Historical" }
      ],
      note: {
        zh: "这部电影根据真事改编，讲的是特鲁迪横渡英吉利海峡的故事。在她之前，连男选手也屡屡失败，她还是往身上涂了厚厚一层油，毅然出发。一路上有风浪，有水母群，||第一次横渡时，还有自己的教练故意使绊子||。我印象很深的是，她快要力竭的时候，姐姐梅格跳下海陪她游了一段。最后天色已黑，船也无法跟随，她只能独自凭着勇气，认准一个方向往前游，||如有神助一般，真的看到了岸上的光||。故事没有那么跌宕起伏，但我觉得挺好的。她是个很勇敢的女孩，这部片子也是一首勇气的赞歌。",
        en: "Based on a true story, this one follows Trudy as she sets out to swim across the English Channel. Even the men who tried before her had failed many times, but she covers herself in a thick layer of grease and sets off anyway. Along the way there are rough seas and swarms of jellyfish, ||and on her first attempt, even her own coach sabotages her||. One moment that really stayed with me is when she's running out of strength and her sister Meg jumps into the sea to swim alongside her for a while. At the end it's already dark, and the boat can't follow her any further, so she can only pick a direction and swim on alone, on courage. ||Then, as if someone up there were helping her, she really does see lights on the shore||. The story doesn't have that many ups and downs, but I liked it. She's a very brave girl, and the film is an ode to courage."
      },
      cover: "assets/covers/young-woman-and-the-sea.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/泳者之心",
              en: "https://en.wikipedia.org/wiki/Young_Woman_and_the_Sea" }
    },
    {
      type: "movie",
      title:    { zh: "姥姥的外孙", en: "How to Make Millions Before Grandma Dies" },
      original: "หลานม่า",
      year: 2024,
      creator:  { zh: "帕特·波尼蒂帕特",
                  en: "Pat Boonnitipat" },
      date: "2024-late",   // 大致时间
      duration: { zh: "125 分钟", en: "125 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "泰国", en: "Thailand" }
      ],
      note: {
        zh: "这部电影非常妙，讲了一个很真实的故事。阿安去照顾生病的姥姥，起初的动机并不单纯：他看到堂妹照顾老人得到了遗产，也想效仿。可是相处久了，他真的有了感情。别人冷落姥姥、欺负姥姥，他会着急，会替她鸣不平，到后来反而成了最在意姥姥的人，也不再图什么了。这份感情是一点点加深的，拍得很自然。||姥姥一直想要一块好墓地，最后是阿安用姥姥悄悄留给他的钱买下的||。两个人对彼此的这份善意，真的打动了我。鸟儿最感动的是，姥姥疼得厉害的时候，喊的是爸爸妈妈，老人也曾经是小孩。还有结尾，||阿安以为姥姥什么都没留给自己，后来才想起小时候说过要给姥姥买新房子，这句话只有姥姥一直记着||。",
        en: "I thought this one was brilliant, and it tells a story that feels pretty true to life. When M goes to look after his sick grandmother, his motive is actually a tiny bit wicked: his cousin inherited a fortune after caring for an old relative, and he wants to do the same. But as they spend time together, he really does grow attached to her. When others neglect her or take advantage of her, he gets worried and indignant on her behalf, and in the end he's the one who cares about her most, no longer wanting anything in return. Their bond deepens little by little, and it all feels very natural. ||She had always wanted a good burial plot, and in the end M buys it for her with the money she had quietly left him||. The kindness between the two of them really moved me. What moved Lulu most was that when Grandma is in terrible pain, it's her mom and dad she cries out for. Old people were children once too. And then there's the ending, ||when M thinks she left him nothing, and only later remembers promising as a child to buy her a new house, a promise she alone had kept in mind all along||."
      },
      cover: "assets/covers/how-to-make-millions.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/姥姥的外孙",
              en: "https://en.wikipedia.org/wiki/How_to_Make_Millions_Before_Grandma_Dies" }
    },
    {
      type: "movie",
      title:    { zh: "飞驰人生2", en: "Pegasus 2" },
      original: "",
      year: 2024,
      creator:  { zh: "韩寒 · 主演 沈腾",
                  en: "Han Han · starring Shen Teng" },
      date: "2024-02",   // 大致时间：美国 2024-02-09 小范围上映，在电影院看的
      duration: { zh: "121 分钟", en: "121 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "续作", en: "Sequel" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "以前我并不知道有这个系列，是一个朋友叫我去电影院看的，结果笑得停不下来。老头乐的车标特别有趣，比奥迪多一个环，就叫“奥运”；墙上写着“巴音布鲁克永远的王”，掉了一横，就成了“永远的土”；张驰身为教练，开车却开不过厉小海，还把自己的车开翻了。可最后一上赛道，他又特别勇敢，关键时刻也很冷静。沈腾的电影常给我这种感觉：主角是个不起眼的小人物，却很有能力，也一直坚持自己的梦想。赛道那一段看得人热血沸腾。",
        en: "I didn't even know this series existed until a friend dragged me to the cinema, and I ended up laughing my head off. The logos on the knockoff mini electric cars are hilarious: the one with one more ring than Audi is called \"Olympic\". A slogan on the wall reads \"Forever the King of Bayinbuluke\", until the character for \"king\" (王) loses a stroke and turns into \"dirt\" (土). And Zhang Chi is supposed to be the coach, yet he can't outdrive Li Xiaohai and even flips his own car. But once he's finally on the track, he's incredibly brave, and calm when it counts. Shen Teng's films often give me this feeling: the hero is a nobody, but he has real ability and never lets go of his dream. The race itself is thrilling."
      },
      cover: "assets/covers/pegasus-2.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/飞驰人生2",
              en: "https://en.wikipedia.org/wiki/Pegasus_2_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "抓娃娃", en: "Successor" },
      original: "",
      year: 2024,
      creator:  { zh: "闫非、彭大魔 · 主演 沈腾、马丽",
                  en: "Yan Fei & Peng Damo · starring Shen Teng & Ma Li" },
      date: "2025-early",   // 大致时间（北美 2024-08-02 上映）
      duration: { zh: "133 分钟", en: "133 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "亲情", en: "Family" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影我挺喜欢，从头笑到尾。马成钢和春兰这对夫妻很搞笑，对中国应试教育的吐槽也非常诙谐幽默。反差很大：明明是富豪家庭，非要把家里弄得一穷二白，什么事都要演戏，背后还有一个大团队做后勤，就为了让孩子好好读书。我只顾着笑，都没来得及替这对父母担心，万一被发现了该怎么办。当然，孩子马继业也确实很好，学习出色，也养成了一些优秀的品质。||不过这么聪明的孩子，迟早会发现不对劲。高考的时候他终于弄清了真相，后来去了自己喜欢的体育大学，走了一条比较平凡、但也自由的路。||哥哥马大俊也很幽默，我倒是更喜欢他的那种生活。",
        en: "I really liked this one, and I laughed from start to finish. Ma Chenggang and Chunlan are a hilarious couple, and the way the film pokes fun at exam-driven education in China is very witty. The contrast is huge: they are a super-rich family who insist on living as if they had nothing, acting out every little thing with a big support team behind the scenes, all so that their son will study hard. I was too busy laughing to even get nervous for the parents about being found out. To be fair, their son Jiye is a great kid. He does well in school and picks up some really good qualities along the way. ||But a kid that smart was bound to notice something was off sooner or later. During the college entrance exam he finally gets to the truth, and he later goes to the sports university he actually wants, a more ordinary path but a free one.|| His older brother Dajun is very funny too, and I have to say I like his kind of life better."
      },
      cover: "assets/covers/successor.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/抓娃娃_(电影)",
              en: "https://en.wikipedia.org/wiki/Successor_(2024_film)" }
    },
    {
      type: "movie",
      title:    { zh: "向阳·花", en: "We Girls" },
      original: "",
      year: 2025,
      creator:  { zh: "冯小刚 · 主演 赵丽颖、兰西雅",
                  en: "Feng Xiaogang · starring Zhao Liying & Lan Xiya" },
      date: "2025-mid",   // 大致时间：中国 2025-04-04 上映，影院下线后在家看的
      duration: { zh: "124 分钟", en: "124 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "犯罪", en: "Crime" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "影片讲的是一群女孩因为各种原因入狱，在狱中相识，组成了“向阳花小队”，一起练舞，互相帮助。出狱以后，她们一点点走出困境，有的离开了糟糕的家庭，||有的摆脱了从小控制自己的盗窃团伙，最后大家一起开了一家洗车店||。我觉得这部电影还不错，题材新颖，故事也有逻辑。鸟儿觉得，如果是新人导演拍的，这部已经很好了，可这是拍过《非诚勿扰》的冯小刚，当然会期待他拍出更好的电影。这次的话题选得很大，深度却不够。",
        en: "A group of women who are in prison for all sorts of reasons get to know each other there, form a dance troupe called the Sunflower Team, and look out for one another. After their release they slowly work their way out of their troubles. One leaves a bad family behind, ||another breaks free from the gang of thieves that has controlled her since she was a child, and in the end they open a car wash together||. I thought it was pretty good, with a fresh subject and a story that makes sense. For Lulu, it would be a very good film from a first-time director, but this is Feng Xiaogang, who made If You Are the One, so of course you expect something better. He has picked a big topic this time without going deep enough."
      },
      cover: "assets/covers/we-girls.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/向阳·花",
              en: "https://en.wikipedia.org/wiki/We_Girls_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "追梦赤子心", en: "Rudy" },
      original: "",
      year: 1993,
      creator:  { zh: "大卫·安斯保 · 主演 肖恩·奥斯汀",
                  en: "David Anspaugh · starring Sean Astin" },
      date: "2025-late",   // 大致时间
      duration: { zh: "114 分钟", en: "114 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "成长", en: "Coming of age" }
      ],
      note: {
        zh: "这部电影是根据真实故事改编的。鲁迪从小就想去圣母大学打橄榄球，可是他成绩不好，个子又小，没什么人当真。他申请了好几次才考上，又靠着一股拼劲进了陪练队，却一直没有机会上场。||后来队友们一个个把自己的球衣放到教练桌上，要求让他上场，最后一场比赛里，全场都在喊他的名字||。这一路有他自己的努力，也有大家的支持，结局很圆满，也很励志。不过我和鸟儿都觉得片子本身比较一般，过了一段时间，只看片名，我已经想不起它讲的是什么。",
        en: "This film is based on a true story. Rudy has dreamed of playing football at Notre Dame since he was a kid, but his grades are poor and he's small, so hardly anyone takes him seriously. It takes him several applications to get in, and sheer grit earns him a place on the practice squad, yet he never gets a chance to play. ||Then, one by one, his teammates lay their jerseys on the coach's desk, asking for him to be allowed to play, and in the final game the whole stadium chants his name||. He gets there through his own hard work and everyone's support, and it's an uplifting story with a happy ending. Still, Lulu and I both found the film itself fairly average, and after a while I couldn't even remember from the title what it was about."
      },
      cover: "assets/covers/rudy.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/追梦赤子心",
              en: "https://en.wikipedia.org/wiki/Rudy_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "南京照相馆", en: "Dead to Rights" },
      original: "",
      year: 2025,
      creator:  { zh: "申奥 · 主演 刘昊然、王传君、高叶",
                  en: "Shen Ao · starring Liu Haoran, Wang Chuanjun & Gao Ye" },
      date: "2025-08",   // 大致时间：北美 2025-08-15 上映，上映时在波士顿看的
      duration: { zh: "137 分钟", en: "137 minutes" },
      tags: [
        { zh: "历史", en: "Historical" },
        { zh: "战争", en: "War" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "南京沦陷后，邮差阿昌为了活命，冒充照相馆的师傅给日军洗照片，和老板老金一家，还有后来躲进来的林毓秀等人一起藏在照相馆里。他们原本并不是一路人，一开始也有争执，又不能让日军发现，只能好几个人分一两个人的口粮，日子十分艰难。让他们洗照片的日军伊藤年纪不大，却坏到了极点。他们在照片里看到了屠杀的场面，知道自己迟早会被灭口，||便提前把底片调了包||。可是手无寸铁的人终究很难逃过追杀，||伊藤给的出城证其实是个陷阱，老金的妻子和女儿在城门口就被杀害了||。他们曾在照相馆的风景布景前拍下一张很棒的合影，好像真的一起去过很多地方，||可最后只有林毓秀和老金的小儿子活了下来||。这确实是一部讲述苦难的电影。",
        en: "After Nanjing falls, a postman named Ah Chang poses as a photo developer to stay alive, developing pictures for the Japanese army while hiding in a photo studio with its owner, Lao Jin, and his family, along with Lin Yuxiu and others who take shelter there later. They come from different walks of life and argue at first, and since the soldiers must not find out how many of them there are, they have to split one or two people's rations among them all. Life is terribly hard. Ito, the Japanese soldier who has them develop his film, is young but utterly evil. Having seen the massacre in the photographs, they know they will be silenced sooner or later, ||so they swap the negatives in advance||. But it is hard for unarmed people to escape being hunted down, ||and the exit passes Ito gives them turn out to be a trap: Lao Jin's wife and daughter are killed right at the city gate||. At one point they take a wonderful group photo in front of the studio's painted scenery, as if they had really travelled to all those places together, ||but in the end only Lin Yuxiu and Lao Jin's baby son survive||. It truly is a film about suffering."
      },
      cover: "assets/covers/dead-to-rights.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/南京照相館",
              en: "https://en.wikipedia.org/wiki/Dead_to_Rights_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "金陵十三钗", en: "The Flowers of War" },
      original: "",
      year: 2011,
      creator:  { zh: "张艺谋 · 主演 克里斯蒂安·贝尔、倪妮",
                  en: "Zhang Yimou · starring Christian Bale & Ni Ni" },
      date: "2025-08",   // 大致时间：和《南京照相馆》同一个月看的
      duration: { zh: "146 分钟", en: "146 minutes" },
      tags: [
        { zh: "历史", en: "Historical" },
        { zh: "战争", en: "War" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "南京沦陷后，玉墨和一群秦淮河的风尘女子躲进了一座教堂，和在那里避难的女学生们住到了一起。后来日军要把学生们带走，||玉墨她们出于善良，决定扮成学生替她们去||。人数还差一个，||教堂里的男孩乔治便男扮女装，加入了她们||，学生们这才有机会逃出去。整部电影闪耀着人性的光辉，可惜没有对十三钗的每一个人都做细致的刻画。鸟儿觉得，民族大义根植在每个人的心中，这些女子起初显得有些自私，最后却||为了救这些孩子从容赴死||。银幕上的风尘女子大多是负面形象，很少有电影把她们刻画得这样光辉，鸟儿觉得这个反转很妙。",
        en: "After Nanjing falls, Yu Mo and a group of courtesans from the Qinhuai River take refuge in a church, where they end up living alongside the schoolgirls who are sheltering there. When the Japanese army comes to take the girls away, ||Yu Mo and the others, out of sheer kindness, decide to dress up as students and go in their place||. They are still one person short, ||so George, a boy from the church, disguises himself as a girl and joins them||, and that is what gives the students a chance to escape. The whole film shines with the best of human nature, though it is a pity that not every one of the thirteen is drawn in detail. Lulu feels that a sense of duty to one's country is rooted in everyone's heart: these women seem rather selfish at first, yet in the end they ||calmly go to their deaths to save the children||. Women like them are mostly shown in a negative light on screen, and few films portray them with such radiance. Lulu thought that was a brilliant reversal."
      },
      cover: "assets/covers/flowers-of-war.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/金陵十三钗",
              en: "https://en.wikipedia.org/wiki/The_Flowers_of_War" }
    },
    {
      type: "movie",
      title:    { zh: "釜山行", en: "Train to Busan" },
      original: "부산행",
      year: 2016,
      creator:  { zh: "延相昊 · 主演 孔刘",
                  en: "Yeon Sang-ho · starring Gong Yoo" },
      date: "2026-early",   // 大致时间
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "惊悚", en: "Thriller" },
        { zh: "动作", en: "Action" }
      ],
      note: {
        zh: "一列开往釜山的火车上，丧尸病毒突然爆发了。沿途的车站一个个沦陷，火车不敢再停，后来前面的铁轨也堵住了，剩下的人只能下车，另找一辆能开的车。一路上不断有人为了别人牺牲，||最后只有怀孕的成景和小女孩秀安活着走到了釜山||。鸟儿本来就喜欢丧尸题材，觉得这部的设定很妙，它没有去拍整座城市的大场面，而是把故事放进一列火车里，大家要一节车厢一节车厢地闯过去。鸟儿最喜欢尚华这个大哥，他一直护着自己的妻子，关键时刻也很果断。孔刘演的爸爸很帅，他的女儿也很机智。",
        en: "A zombie virus suddenly breaks out on a train bound for Busan. One station after another falls and the train doesn't dare to stop, and when the track ahead is blocked, the survivors have to get off and find another train that still runs. All along the way people give up their lives for others, ||and in the end only the pregnant Seong-kyeong and the little girl Su-an make it to Busan alive||. Lulu has always liked zombie stories and thinks the setup here is brilliant: instead of large-scale scenes across a whole city, it puts everything on one train, where they have to fight their way through carriage by carriage. Lulu's favourite is the big guy, Sang-hwa, who protects his wife the whole way and is decisive when it counts. Gong Yoo is very handsome as the father, and his daughter is quick-witted too."
      },
      cover: "assets/covers/train-to-busan.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/釜山行",
              en: "https://en.wikipedia.org/wiki/Train_to_Busan" }
    },
    {
      type: "movie",
      title:    { zh: "天才枪手", en: "Bad Genius" },
      original: "ฉลาดเกมส์โกง",
      year: 2017,
      creator:  { zh: "纳塔吾·彭皮里亚",
                  en: "Nattawut Poonpiriya" },
      date: "2018-early",   // 大致时间：泰国 2017-05-03，中国 2017-10-13 上映
      duration: { zh: "130 分钟", en: "130 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "惊悚", en: "Thriller" },
        { zh: "泰国", en: "Thailand" }
      ],
      note: {
        zh: "这几个学生非常聪明，帮人考试作弊的办法层出不穷。一开始是用弹钢琴的手势传答案，后来干脆利用时差，飞到悉尼先考，再把答案背下来传回泰国。鸟儿觉得最妙的是把答案做成条形码，印在铅笔上带进考场。女主角小琳也很漂亮。||最后她不愿再继续下去，主动向考试机构坦白了一切||，这个结局也很好。",
        en: "These students are seriously clever, with one way after another of helping people cheat in exams. At first they pass on answers with hand signals based on piano pieces, and later they simply use the time difference, flying to Sydney to sit the test first, memorising the answers and sending them back to Thailand. For Lulu, the most brilliant part is turning the answers into barcodes and printing them on pencils to take into the exam room. Lynn, the lead, is very pretty too. ||In the end she doesn't want to go on with it and confesses everything to the exam board||, which I thought was a good way to end it."
      },
      cover: "assets/covers/bad-genius.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/模犯生",
              en: "https://en.wikipedia.org/wiki/Bad_Genius_(2017_film)" }
    },
    {
      type: "movie",
      title:    { zh: "三块广告牌", en: "Three Billboards Outside Ebbing, Missouri" },
      original: "",
      year: 2017,
      creator:  { zh: "马丁·麦克唐纳 · 主演 弗兰西斯·麦克多蒙德",
                  en: "Martin McDonagh · starring Frances McDormand" },
      date: "2017-late",   // 大致时间：北美 2017-11-10 上映
      duration: { zh: "115 分钟", en: "115 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "犯罪", en: "Crime" },
        { zh: "黑色幽默", en: "Black comedy" }
      ],
      note: {
        zh: "这部片子留给我的印象一直很阴沉，看的时候有些害怕。米尔德里德的女儿被人奸杀，案子迟迟没有进展，她便在路边租下三块广告牌，公开质问警长，和镇上的人闹得很僵。我还记得她在店里上班时，进来过一个面露不善的男人，怎么看都不像好人。||一直到最后，凶手也没有找到||，不过镇上人之间的矛盾慢慢解开了一些，||她还和原本作对的警察迪克森一起上路，去找另一个疑似强奸犯||，也算是一个比较光明的结局。",
        en: "What has stayed with me from this film is how gloomy it feels, and I was a little scared watching it. Mildred's daughter has been raped and murdered, and with the case going nowhere, she rents three billboards by the road to call out the police chief, which puts her at odds with the whole town. I also remember a menacing man coming into the shop where she works, who looked like bad news from every angle. ||The killer is never found||, but some of the conflicts between the townspeople slowly ease, ||and she sets off with Dixon, the policeman she used to be up against, to track down another suspected rapist||, which makes for a fairly hopeful ending."
      },
      cover: "assets/covers/three-billboards.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/三块广告牌",
              en: "https://en.wikipedia.org/wiki/Three_Billboards_Outside_Ebbing,_Missouri" }
    },
    {
      type: "movie",
      title:    { zh: "飞驰人生", en: "Pegasus" },
      original: "",
      year: 2019,
      creator:  { zh: "韩寒 · 主演 沈腾",
                  en: "Han Han · starring Shen Teng" },
      date: "2024-early",   // 大致时间：2024 年 2 月看完第二部之后补的
      duration: { zh: "98 分钟", en: "98 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "剧情", en: "Drama" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "我是先看了第二部，觉得这个系列很不错，才回头补了这一部。故事比第二部简单一些，但同样搞笑。最后那场比赛，领航员孙宇强赛前受了伤，张驰只能独自上场。没有人为他报路，他撞上了路中间的石头，赛车也透支得太厉害。冲线之前，他其实可以选择：||他知道再不减速就刹不住了，会飞出悬崖，可他还是全速冲了过去||。我很喜欢他的这个选择，特别勇敢。赛车对他来说实在太重要了，||重要到可以用命去换这个第一||。最后画面里出现了一片海，可巴音布鲁克并没有海，||让人觉得他多半已经死了，又希望这么勇敢、有梦想的人还活着||。还好第二部把这个结局圆了回来。",
        en: "I saw the second film first and liked the series so much that I went back for this one. The story is a bit simpler than the second film's, but it's just as funny. Before the final race, his co-driver Sun Yuqiang gets hurt, so Zhang Chi has to go it alone. With no one calling out the road for him, he hits a rock in the middle of the track, and the car is pushed far past its limits. Before the finish line, he actually has a choice: ||he knows that if he doesn't slow down now, he won't be able to stop and will fly off the cliff, but he goes through at full speed anyway||. I love that choice. It's so brave. Racing means that much to him, ||enough to trade his life for first place||. At the end a stretch of sea appears on screen, but there is no sea in Bayinbuluke, ||which makes you think he's probably dead, while hoping that someone so brave, with such a dream, is still alive||. Luckily the second film smooths that ending over."
      },
      cover: "assets/covers/pegasus.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/飞驰人生",
              en: "https://en.wikipedia.org/wiki/Pegasus_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "看不见的朋友", en: "Hello Ghost!" },
      original: "我的麻吉4個鬼",
      year: 2023,
      creator:  { zh: "谢沛如 · 主演 曾敬骅、邵雨薇",
                  en: "Hsieh Pei-ju · starring Tseng Jing-hua & Shao Yu-wei" },
      date: "2025-early",   // 大致时间（台湾 2023-08-18 上映；翻拍自韩国片《开心家族》）
      duration: { zh: "104 分钟", en: "104 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "亲情", en: "Family" },
        { zh: "台湾", en: "Taiwan" }
      ],
      note: {
        zh: "这部电影很有趣，也很温暖。阿纬孤身一人，觉得人生没有指望，想要自杀，结果没有死成，还被四个鬼附了身，必须帮他们逐一实现愿望，他们才肯离开。鸟儿说，阿纬一开始不胜其烦：一个总要抽烟开车，一个啰里啰嗦，一个吵着要出去玩，还有一个一直在哭，也不知道是为什么。||直到他尝到小时候的味道，才想起他们就是自己的奶奶、爸爸、哥哥和妈妈||。原来他们不是来添乱的，||是看他一个人在世上太苦，想把他拉回来，再陪他吃一顿团圆饭||。鸟儿觉得非常温馨。",
        en: "This one is fun, and pretty heartwarming too. A-Wei is all alone and feels there's nothing left to hope for. He tries to end his life, but he survives, and four ghosts attach themselves to him. They won't leave until he's helped each of them fulfill a wish. Lulu says he's fed up with them at first: one always wants to smoke and drive, one never stops nagging, one keeps begging to go out and play, and one just cries all the time, nobody knows why. ||Then he tastes something from his childhood and remembers: they're his grandmother, his father, his older brother and his mother||. It turns out they never came to make trouble. ||They saw how hard life was for him on his own, and wanted to pull him back and share one more family meal with him||. Lulu found it really, really heartwarming."
      },
      cover: "assets/covers/hello-ghost.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/我的麻吉4個鬼",
              en: "https://mydramalist.com/730603-hello-ghost" }
    },
    {
      type: "movie",
      title:    { zh: "乔伊", en: "Joy" },
      original: "",
      year: 2024,
      creator:  { zh: "本·泰勒 · 主演 托马辛·麦肯齐、比尔·奈伊",
                  en: "Ben Taylor · starring Thomasin McKenzie & Bill Nighy" },
      date: "2024-late",   // 大致时间
      duration: { zh: "115 分钟", en: "115 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "历史", en: "Historical" }
      ],
      note: {
        zh: "这部电影根据真事改编，讲述了试管婴儿是如何研究出来的。珍·普迪和两位男科学家一起做这项研究，付出了很多，功劳却多年无人提起。细节我已经记得不多，印象最深的就是这一点，女性在科学上的贡献就这样被忽略，十分可惜。鸟儿说，在当时西方的观念里，孩子是上帝的礼物，所以珍的家人也无法接受她做的事。鸟儿觉得这种有划时代意义的人物很值得拍成电影，我也觉得这个视角很独特。",
        en: "Based on a true story, this one is about how IVF came to be. Jean Purdy worked on the research alongside two male scientists and contributed a great deal, yet for many years her part in it went unmentioned. I don't remember many of the details, but that's what stuck with me most: a woman's contribution to science was simply overlooked, which is a real shame. Lulu points out that in the Western thinking of the time, children were a gift from God, so even Jean's own family couldn't accept what she was doing. Lulu thinks people who changed an era like this are well worth making a film about, and I find the perspective quite distinctive too."
      },
      cover: "assets/covers/joy.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/一個奇蹟的誕生",
              en: "https://en.wikipedia.org/wiki/Joy_(2024_film)" }
    },
    {
      type: "movie",
      title:    { zh: "恶意", en: "Malice" },
      original: "",
      year: 2025,
      creator:  { zh: "来牧宽、姚文逸 · 主演 张小斐",
                  en: "Lai Mukuan & Yao Wenyi · starring Zhang Xiaofei" },
      date: "2025-07",   // 大致时间：北美 2025-07-05 上映，刚上映时在电影院看的
      duration: { zh: "100 分钟", en: "100 minutes" },
      tags: [
        { zh: "惊悚", en: "Thriller" },
        { zh: "剧情", en: "Drama" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "媒体人叶攀抢先报道了一起医院坠楼案，先后把护士和死者的母亲推到风口浪尖，||后来才发现，背后推波助澜的是她的助理晨晨。她当年的一篇报道害过人，晨晨是回来复仇的||。我感受最深的是，公众的恶意会在一个人身上不断发酵，直到把人彻底压垮。哪怕这个人本性不坏，也没想过做坏事，还是会遭到各种恶意，有些有迹可循，有些莫名其妙。舆论确实可怕，不过只要不去听，也就没什么好怕的。鸟儿觉得片子比较一般，陈思诚监制如今已经不等于质量保证：明星的名气越来越大，架构却和以前一样，故事线简单，反转也只有一两次。",
        en: "Ye Pan, a journalist, is the first to report on a deadly fall at a hospital, and her stories push first a nurse and then the victim's mother into the eye of the storm. ||Only later does she find out that her own assistant, Chenchen, has been fanning the flames. One of Ye Pan's old reports once ruined someone, and Chenchen has come back for revenge||. What struck me most is how much the public's malice can build up around one person, enough to crush them completely. Even someone who isn't a bad person and never meant any harm can still be hit with all kinds of malice, some of it with a traceable cause and some of it out of nowhere. Public opinion really is scary, but as long as you don't listen to it, there's nothing much to be afraid of. Lulu found the film fairly average, and says that having Chen Sicheng as producer is no longer a guarantee of quality: the stars keep getting bigger, but the structure is the same as ever, with a very simple storyline and only a twist or two."
      },
      cover: "assets/covers/malice.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/恶意_(电影)",
              en: "https://www.imdb.com/title/tt33294119/" }
    },
    {
      type: "movie",
      title:    { zh: "胭脂扣", en: "Rouge" },
      original: "",
      year: 1987,
      creator:  { zh: "关锦鹏 · 主演 梅艳芳、张国荣",
                  en: "Stanley Kwan · starring Anita Mui & Leslie Cheung" },
      date: "2024-12",   // 大致时间：2024 年年末（台湾 1987-12-05，香港 1988-01-07 上映）
      duration: { zh: "96 分钟", en: "96 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "香港", en: "Hong Kong" }
      ],
      note: {
        zh: "鸟儿说，这部电影讲的是名妓如花和富家公子十二少的故事。十二少家里不同意，两个人便约好一起吞鸦片殉情。如花成了孤魂野鬼，五十多年后又回来找他，||才知道十二少当年根本没有死||。鸟儿觉得梅艳芳和张国荣都特别传神，演这种民国时期的香港故事非常有韵味，便拉着我一起看。不过节奏实在太慢，画质也很老。片子的同名主题曲《胭脂扣》倒是很有名。",
        en: "As Lulu tells it, this is the story of Fleur, a celebrated courtesan, and Chan Chen-pang, a rich man's son. His family won't accept her, so the two agree to die together by swallowing opium. Fleur becomes a wandering ghost, and more than fifty years later she comes back to look for him, ||only to learn that he never died at all||. Lulu thinks Anita Mui and Leslie Cheung are both wonderfully expressive, and that they bring so much old-time charm to this story of 1930s Hong Kong, so I got pulled in to watch it too. The pace is really slow, though, and the picture quality shows its age. The theme song, which shares the film's Chinese title, is very well known."
      },
      cover: "assets/covers/rouge.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/胭脂扣",
              en: "https://en.wikipedia.org/wiki/Rouge_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "盲井", en: "Blind Shaft" },
      original: "",
      year: 2003,
      creator:  { zh: "李杨",
                  en: "Li Yang" },
      date: "2024-12",   // 大致时间：2024 年年末（2003-02-12 柏林电影节首映）
      duration: { zh: "92 分钟", en: "92 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "剧情", en: "Drama" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "鸟儿说以前没看过这种片子。它在国内没能公映，讲的是人性的险恶：唐朝阳和宋金明专门骗人去矿上打工，让对方冒充自己的亲戚，再在井下把人害死，骗取赔偿金。后来他们盯上了十六岁的元凤鸣，||怀疑他就是之前害死的那个人的儿子||，不敢贸然下手，还假惺惺地讲起道义，说要先让他长大成人。不过鸟儿觉得人物塑造得很好，除去杀人这部分，他们也是有血有肉的人。像宋金明会把钱寄回家，惦记孩子读书，花钱找了乐子又后悔，觉得不如给孩子买点东西。恶人不是纯粹的恶，好人也不是纯粹的好，||元凤鸣最后拿到了钱，他是好是坏也说不清||。我倒觉得元凤鸣没那么简单，有些事是真不懂，有些时候又像在装傻，||说不定就是来复仇的。那两个人最后都死在井下，他名义上是宋金明的侄子，赔偿金反而到了他手里，也算恶有恶报||。片子很老了，拍的又是荒山和破旧的街区，整部看下来很压抑。",
        en: "Lulu had never seen a film like this before. It was never released in mainland China, and it's about how vicious people can be: Tang Zhaoyang and Song Jinming lure people into working in the mines, have them pose as a relative, then kill them underground and pocket the compensation. Then they set their sights on sixteen-year-old Yuan Fengming. ||Suspecting he's the son of a man they killed earlier||, they don't dare rush into it, and even put on a show of decency, saying he should get to become a man first. Still, Lulu thinks the characters are really well written. Apart from the killing, they're flesh-and-blood people. Song sends money home and cares about his child's schooling, and after paying for a good time he regrets it, thinking he should have bought something for his kid instead. The bad aren't purely bad and the good aren't purely good, ||and with Yuan ending up with the money, it's hard to say which he is||. I don't think Yuan is that simple, though. Some things he really doesn't understand, but at other times he seems to be playing dumb, ||and maybe he came for revenge. The two men both die underground, and since he's Song's nephew on paper, the compensation goes to him instead, so I'd say they got what they deserved||. It's an old film, shot among barren hills and run-down streets, and the whole thing feels pretty oppressive."
      },
      cover: "assets/covers/blind-shaft.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/盲井",
              en: "https://en.wikipedia.org/wiki/Blind_Shaft" }
    },
    {
      type: "movie",
      title:    { zh: "花月杀手", en: "Killers of the Flower Moon" },
      original: "",
      year: 2023,
      creator:  { zh: "马丁·斯科塞斯 · 主演 莱昂纳多·迪卡普里奥、莉莉·格莱斯顿",
                  en: "Martin Scorsese · starring Leonardo DiCaprio & Lily Gladstone" },
      date: "2024",   // 大致时间：看年度电影榜单时补的
      duration: { zh: "206 分钟", en: "206 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "历史", en: "Historical" },
        { zh: "剧情", en: "Drama" }
      ],
      note: {
        zh: "这部电影根据真事改编，故事发生在一百年前的美国俄克拉何马州。奥塞奇人的土地下发现了石油，整个部落很快富裕起来，也因此被人盯上。||厄内斯特娶了奥塞奇女人莫莉，他的舅舅黑尔为了把她家的石油收益弄到手，让人把她的亲人一个接一个害死||。片子有些长，细节我已经记不清了，只记得死了很多人，而他们争来争去，争的不过是钱。故事讲得不错，只是我很讨厌这个结局：||无辜的人死的死、伤的伤，坏人却没有受到多重的惩罚||。",
        en: "Based on a true story, this one is set in Oklahoma a hundred years ago. Oil is found under the land of the Osage people, and the whole tribe suddenly becomes rich, which also makes them a target. ||Ernest marries Mollie, an Osage woman, and his uncle Hale has her relatives killed one after another to get hold of the family's oil money||. The film is a bit long and I no longer remember the details, only that so many people died, and that what it all came down to was money. The story is well told, but I really dislike how it ends: ||innocent people are left dead or broken, while the ones who did it get off far too lightly||."
      },
      cover: "assets/covers/killers-of-the-flower-moon.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/花月殺手_(電影)",
              en: "https://en.wikipedia.org/wiki/Killers_of_the_Flower_Moon" }
    },
    {
      type: "movie",
      title:    { zh: "无名", en: "Hidden Blade" },
      original: "",
      year: 2023,
      creator:  { zh: "程耳 · 主演 梁朝伟、王一博",
                  en: "Cheng Er · starring Tony Leung Chiu-wai & Wang Yibo" },
      date: "2023-02",   // 大致时间：北美 2023-02-17 上映，上映时在电影院看的
      duration: { zh: "128 分钟", en: "128 minutes" },
      tags: [
        { zh: "惊悚", en: "Thriller" },
        { zh: "历史", en: "Historical" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这部电影是一个朋友拉着我去看的。故事发生在抗战时期的上海，讲的是地下党潜伏在敌人内部，冒着危险向外传递情报，日本人、汪伪和重庆方面也都牵涉其中。我还记得何先生和叶先生扭打在一起的那场戏，其他的印象就不深了。这可能与剪辑有关，它的时间线是打乱的，到后面才慢慢揭开每个人的真实立场，只看一遍不容易理清。",
        en: "A friend dragged me along to this one. It's set in Shanghai during the war against Japan and follows underground Communists planted among the enemy, risking their lives to pass intelligence out. The Japanese, Wang Jingwei's puppet regime and the people from Chongqing are all tangled up in it too. I still remember the scene where Mr. He and Mr. Ye are locked in a brawl, but not much else stayed with me. The editing may have something to do with it: the timeline is scrambled, and only later does it slowly reveal who is working for whom, so it's hard to piece together in a single viewing."
      },
      cover: "assets/covers/hidden-blade.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/无名_(2023年电影)",
              en: "https://en.wikipedia.org/wiki/Hidden_Blade" }
    },
    {
      type: "movie",
      title:    { zh: "出走的决心", en: "Like a Rolling Stone" },
      original: "",
      year: 2024,
      creator:  { zh: "尹丽川 · 主演 咏梅",
                  en: "Yin Lichuan · starring Yong Mei" },
      date: "2024-late",   // 大致时间
      duration: { zh: "106 分钟", en: "106 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "李红为家里操劳了大半辈子，最后实在无法忍受，独自开车去旅行了。我看完以后没有留下太多印象，因为在我看来这是一件很平常的事：过得不开心就应该离开，去做自己想做的事，只是希望她前面能再坚定一些。鸟儿比较喜欢咏梅，也早就看过原型苏敏的新闻，没想到会拍成电影。现实里的苏敏宁可把钱给出去也要离婚，非常果决。鸟儿觉得电影把姜武演的丈夫美化得太多：苏敏讲过自己遭受家暴，片子里却弱化了很多，没有把真实的故事拍得精彩。",
        en: "After spending most of her life slaving away for her family, Li Hong finally can't take it anymore and drives off on her own to travel. Not much of it stuck with me afterward, because to me it's a perfectly ordinary thing: if you're unhappy, you should leave and go do what you want to do. I just wished she'd been a bit firmer early on. Lulu is rather fond of Yong Mei, and had read the news about Su Min, the real woman behind the story, long before, never expecting it to become a film. In real life, Su Min was willing to hand over money just to get her divorce, which was very decisive. Lulu feels the film is far too kind to the husband, played by Jiang Wu. Su Min has spoken about being beaten, yet the film tones that down a lot, and the real story doesn't come through as powerfully as it could have."
      },
      cover: "assets/covers/like-a-rolling-stone.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/出走的决心",
              en: "https://www.themoviedb.org/movie/1324509" }
    },
    {
      type: "movie",
      title:    { zh: "芭比", en: "Barbie" },
      original: "",
      year: 2023,
      creator:  { zh: "格蕾塔·葛韦格 · 主演 玛格特·罗比",
                  en: "Greta Gerwig · starring Margot Robbie" },
      date: "2023-08",   // 大致时间：北美 2023-07-21 上映，一两个月内在电影院看的
      duration: { zh: "114 分钟", en: "114 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "我和好姐妹们穿着各种粉色的小裙子，一起去电影院看了这部电影。它的风格独树一帜，里面的人都像是洋娃娃活了过来。芭比原本在芭比乐园里过得很好，有一天身体突然出了毛病，只好开着车，一路经过各种不同的风景，来到现实世界，却发现那里和她想的完全不一样，没有人那样捧着她。||等她再回去，芭比乐园已经被肯他们占领，芭比们又一起把它夺了回来||。这是一部大女主的电影，很欢乐，看得也很痛快。闲暇时和朋友一起去看，不用去想它有什么意义，就很好。",
        en: "I went to see this one in the cinema with my girlfriends, all of us dressed up in pink. Its style is truly one of a kind, and everyone in it looks like a doll come to life. Barbie is living happily in Barbieland until one day things start going wrong with her body, so she has to drive through all kinds of different landscapes to the real world, only to find it's nothing like she imagined, and nobody there adores her the way they do at home. ||By the time she gets back, Ken and the others have taken over Barbieland, and the Barbies band together to win it back||. It's very much a film with a strong heroine, cheerful and really satisfying to watch. It's great for a free day out with friends, with no need to think about what it all means."
      },
      cover: "assets/covers/barbie.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/Barbie芭比",
              en: "https://en.wikipedia.org/wiki/Barbie_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "小小的我", en: "Big World" },
      original: "",
      year: 2024,
      creator:  { zh: "杨荔钠 · 主演 易烊千玺",
                  en: "Yang Lina · starring Jackson Yee" },
      date: "2025-early",   // 大致时间（中国 2024-12-27 上映，2025-01-30 上线网络）
      duration: { zh: "131 分钟", en: "131 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "鸟儿说，这部电影讲的是患有脑瘫的刘春和与家人的故事。刘春和想当老师，鸟儿觉得不太现实：大人还能克制住自己好奇的眼光，小孩子的好奇甚至恶意是拦不住的，真站上讲台会很难，也不知道刘春和有没有想到这一层。和雅雅的那条线，鸟儿看得也不太舒服：片子想说刘春和跟普通人一样，也会有欲望，可雅雅跟他做朋友更像是出于怜悯，没有什么耐心，也不愿意更深入地了解他。所以对鸟儿来说，这部片子就是让人关注一下这个弱势群体，仅此而已。我对剧情印象不深，倒是没想到易烊千玺能演得这么像，看得出是下了功夫的，演技确实不错。",
        en: "As Lulu describes it, this is the story of Liu Chunhe, a young man with cerebral palsy, and his family. Chunhe wants to be a teacher, which Lulu finds a bit unrealistic: adults can keep their curious looks in check, but there's no holding back children's curiosity, or even their meanness, so standing in front of a class would be really hard, and it isn't clear whether Chunhe has thought about that. The storyline with Yaya made Lulu a little uncomfortable too. The film wants to say that Chunhe is like anyone else and has desires of his own, but Yaya's friendship seems to come more from pity; she doesn't have much patience and isn't willing to get to know him any better. So for Lulu, the film gets people to pay some attention to a vulnerable group, and that's about it. The plot didn't leave much of an impression on me, but I didn't expect Jackson Yee to be so convincing in the role. You can tell he put in the work, and he really can act."
      },
      cover: "assets/covers/big-world.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/小小的我_(电影)",
              en: "https://en.wikipedia.org/wiki/Big_World_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "春光乍泄", en: "Happy Together" },
      original: "春光乍洩",
      year: 1997,
      creator:  { zh: "王家卫 · 主演 张国荣、梁朝伟",
                  en: "Wong Kar-wai · starring Leslie Cheung & Tony Leung Chiu-wai" },
      date: "2025-08-09",   // 香港 1997-05-30 上映
      duration: { zh: "96 分钟", en: "96 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "剧情", en: "Drama" },
        { zh: "香港", en: "Hong Kong" }
      ],
      note: {
        zh: "我们是在剑桥的一家老电影院看的。整部片子画面很暗，镜头一直像在抖，有些像偷拍出来的，却也很应景，何宝荣和黎耀辉在异乡过的就是那种漂着、没着落的日子。他们俩同频的时候，一起生活很快乐；不同频的时候，矛盾又很大，就这样分分合合，||最后各自走上了各自的生活，有时候怀念一下，有时候也不怀念||。鸟儿夸我这个品评非常厉害，因为这种一抖一抖的感觉，正是王家卫很典型的抽帧手法：抽掉一些画面，再把剩下的拼起来，看起来便一卡一卡的。鸟儿觉得这部片子也是在讲遗憾：两个人一直约好要去看伊瓜苏瀑布，||最后站在瀑布前的却只有黎耀辉一个人||。不知道瀑布能不能洗掉那份怅然，还是会像“喜马拉雅山上的猴子”一样，越叫自己别想，越会想起来。",
        en: "We saw this one at an old movie theater in Cambridge. The whole film is dark and the camera always seems to be shaking, almost as if it had been shot in secret, but that suits the story, since Ho Po-wing and Lai Yiu-fai are living a drifting, unsettled life far from home. When the two of them are in sync, they're happy just living together; when they aren't, they clash badly. So they keep breaking up and getting back together, ||until each goes off to live his own life, sometimes missing the other and sometimes not||. Lulu was really impressed that I'd picked up on this, because that jittery feeling is in fact one of Wong Kar-wai's signature techniques, step-printing: some of the frames are taken out and the rest are put back together, so the movement looks choppy. To Lulu, this is also a film about regret. The two of them had always promised to see Iguazu Falls together, ||but in the end only Lai Yiu-fai is standing there||. Who knows whether the falls can wash that sadness away, or whether it's like the old story about the monkey in the Himalayas: the more you tell yourself not to think of it, the more you do."
      },
      cover: "assets/covers/happy-together.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/春光乍洩",
              en: "https://en.wikipedia.org/wiki/Happy_Together_(1997_film)" }
    },
    {
      type: "movie",
      title:    { zh: "岁月神偷", en: "Echoes of the Rainbow" },
      original: "歲月神偷",
      year: 2010,
      creator:  { zh: "罗启锐 · 监制 张婉婷 · 主演 任达华、吴君如",
                  en: "Alex Law · produced by Mabel Cheung · starring Simon Yam & Sandra Ng" },
      date: "2024-11",   // 大致时间（香港 2010-03-11 上映）
      duration: { zh: "117 分钟", en: "117 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" },
        { zh: "香港", en: "Hong Kong" }
      ],
      note: {
        zh: "故事发生在六十年代的香港，一开始，一家四口的日子平凡而美好。爸爸是鞋匠，手艺非常好，给妈妈做的鞋又好看又合脚；哥哥成绩好，跑步也快，还和一个漂亮的女孩子互相喜欢；弟弟则十分活泼。生活里有许多这样的小美好。可是突然之间，灾难接连而来。||台风把店刮得一塌糊涂，哥哥又得了白血病||，大人们顾不上弟弟，他便独自在街上游荡。一切变得太快了，好像一下子什么都没有了。||最后哥哥还是走了，几年后爸爸也不在了，只剩下妈妈和弟弟，一起去给他们扫墓。||人生里好像总有太多不得已、又必须去面对的灾难，主题曲给我的也是这种感觉。",
        en: "The film is set in 1960s Hong Kong, and at first a family of four lives a life that is ordinary but lovely. The father is a shoemaker with wonderful skills, and the shoes he makes for his wife are beautiful and fit her perfectly. The older son does well in school, runs fast, and has a pretty girl who likes him as much as he likes her, and the younger one is a lively little kid. Their days are full of small, good things like these. Then all of a sudden, one disaster follows another. ||A typhoon wrecks the shop, the older brother gets leukemia||, and with the grown-ups unable to look after him, the younger boy wanders the streets alone. Everything changes so fast, as if it were all gone in an instant. ||In the end the older brother dies, and a few years later the father is gone too, leaving only the mother and the younger son to visit their graves together.|| Life seems to have so many disasters that nobody chooses and everyone has to face, and the theme song gave me the same feeling."
      },
      cover: "assets/covers/echoes-of-the-rainbow.jpg",   // 官方海报 ©美亚娱乐
      link: { zh: "https://zh.wikipedia.org/wiki/歲月神偷",
              en: "https://en.wikipedia.org/wiki/Echoes_of_the_Rainbow" }
    },
    {
      type: "movie",
      title:    { zh: "送你一朵小红花", en: "A Little Red Flower" },
      year: 2020,
      creator:  { zh: "韩延 · 主演 易烊千玺、刘浩存",
                  en: "Han Yan · starring Jackson Yee & Liu Haocun" },
      date: "2025-early",   // 大致时间（中国 2020-12-31 上映）
      duration: { zh: "122 分钟", en: "122 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "韦一航和马小远都得过脑瘤，谁也不知道什么时候会复发。因为无法出远门，马小远就带着他假装去各地旅行，把冷库当成南极，把沙堆当成沙漠。我很喜欢马小远，漂亮、天真，又很乐观，演员演得也非常好。他们晚上在楼顶、在野营地的那些时光，非常美好。||后来他们真的出发去青海了，马小远却在火车上晕倒，不久就去世了。||我尤其喜欢它的主题曲，唱的是一种很积极的态度：多站在别人的角度想一想，去感受、去理解每个人命运里的挣扎；就算去不了远方，也可以靠想象走到那里，生活是什么样，其实可以自己来定义。歌里唱的也都是电影里的细节，有他们俩互相道歉时喝的冰水和烈酒，也有他们假装去过的雪山和远方。我觉得生活里总会有一些这样有趣的小美好。",
        en: "Wei Yihang and Ma Xiaoyuan have both had brain tumors, and neither knows when theirs might come back. Since they can't travel far, Xiaoyuan takes him on pretend trips around the world, where a cold storage room becomes Antarctica and a pile of sand becomes a desert. I like Xiaoyuan a lot. She's pretty, innocent, and optimistic, and the actress plays her really well. Their nights on the rooftop and at the campsite are just lovely. ||Later they really do set off for Qinghai, but Xiaoyuan faints on the train, and before long she dies.|| I especially love the theme song and its positive outlook: see things from other people's side, and try to feel and understand the struggles in each person's life. Even if you can't travel far, you can get there in your imagination, and what your life looks like is really up to you to define. And the lyrics are actually full of details from the film: the ice water and strong liquor the two of them drink to apologize to each other, and the snowy mountains and faraway places they pretend to visit. Whatever happens, I think life always has room for fun little moments like these."
      },
      cover: "assets/covers/a-little-red-flower.jpg",   // 官方海报 ©横店影业
      link: { zh: "https://zh.wikipedia.org/wiki/送你一朵小红花",
              en: "https://en.wikipedia.org/wiki/A_Little_Red_Flower" }
    },
    {
      type: "movie",
      title:    { zh: "机器人之梦", en: "Robot Dreams" },
      year: 2023,
      creator:  { zh: "巴勃罗·贝格尔 · 改编自萨拉·瓦伦的同名绘本",
                  en: "Pablo Berger · based on Sara Varon's graphic novel" },
      date: "2025-01",   // 大致时间（西班牙 2023-12-06 上映）
      duration: { zh: "102 分钟", en: "102 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "友情", en: "Friendship" },
        { zh: "无对白", en: "No dialogue" }
      ],
      note: {
        zh: "这部电影是鸟儿推荐给我的，鸟儿非常喜欢，每次看都特别难过，还会去找它的音乐和剪辑来看。鸟儿觉得它讲的是年少的遗憾：那么要好的两个朋友，阴差阳错就被迫分开了，和《岁月神偷》一样，让人感受到人生的无常。它从头到尾没有一句台词，角色的表情也很简单，可是靠音乐和动作，还是能感受到特别浓的感情。我看的时候更多是着急，觉得那只小狗实在太沉默了。机器人困在海滩上无法动弹，小狗明明那么想把它接回来，试了几次行不通，便一直等到第二年。||后来两边都有了新伙伴，机器人在楼上看见小狗路过，也没有下去相认，只放了那首老歌，躲起来跟着一起跳舞。||在我看来，把话说开就好了，||四个人住得那么近，完全可以一起玩||。",
        en: "Lulu recommended this one to me. Lulu loves it, gets really sad every time, and goes looking for the music and fan edits afterward. To Lulu, it's about the regrets of being young: two such close friends are pulled apart by a twist of fate, and like Echoes of the Rainbow, it makes you feel how unpredictable life is. There isn't a single line of dialogue, and the characters' faces are drawn very simply, yet through the music and the way they move, you can still feel so much emotion. Me, I was mostly impatient, because Dog is just too quiet about it all. Robot is stuck on the beach, unable to move, and Dog so badly wants to bring him home, but when a few attempts don't work, he simply waits until the next year. ||Later they each have a new friend. Robot sees Dog passing by from upstairs, but instead of going down to him, he just plays their old song and dances along out of sight.|| If you ask me, they should have just talked it through. ||The four of them live so close by, they could easily all have been friends||."
      },
      cover: "assets/covers/robot-dreams.jpg",   // 官方海报（西班牙版） ©BTeam Pictures
      link: { zh: "https://zh.wikipedia.org/wiki/再見機器人",
              en: "https://en.wikipedia.org/wiki/Robot_Dreams_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "后天", en: "The Day After Tomorrow" },
      year: 2004,
      creator:  { zh: "罗兰·艾默里奇 · 主演 丹尼斯·奎德、杰克·吉伦哈尔",
                  en: "Roland Emmerich · starring Dennis Quaid & Jake Gyllenhaal" },
      date: "2026-03",   // 大致时间：2026 年 3、4 月重看；第一遍约 2013 年
      duration: { zh: "123 分钟", en: "123 minutes" },
      tags: [
        { zh: "灾难", en: "Disaster" },
        { zh: "科幻", en: "Sci-fi" }
      ],
      note: {
        zh: "这部电影我看过两遍，第一遍大概是 2013 年前后，当时就觉得特别震撼。两次印象最深的都是同样的两个画面：一个是洪水瞬间淹没了整个纽约，山姆他们刚躲进图书馆，大水就扑到了眼前，后来连巨大的货轮都漂到了门外；另一个是他们在图书馆里烧书取暖。这次重看，又多记住了一幕：杰克带着两个同事赶去纽约救人，||半路上弗兰克为了不拖累同伴，自己割断了绳子||。还有最后，大半个北半球都被冰雪盖住了。2004 年的电影，现在再看依然很震撼，拍得真好。",
        en: "I've seen this one twice. The first time was around 2013, and it blew me away even then. Both times, the same two images stayed with me most. One is the flood swallowing New York in an instant: Sam and the others have only just made it into the library when the water comes crashing right up to them, and later even a huge cargo ship drifts up outside. The other is them burning the library's books to keep warm. This time, one more scene stuck with me: Jack and two colleagues are on their way to New York to rescue them, ||when Frank cuts his own rope so he won't drag the others down||. And then there's the ending, with much of the Northern Hemisphere buried under ice and snow. It's a film from 2004, and it's still just as stunning today. Really well made."
      },
      cover: "assets/covers/the-day-after-tomorrow.jpg",   // 官方海报 ©20th Century Fox
      link: { zh: "https://zh.wikipedia.org/wiki/明日之後_(電影)",
              en: "https://en.wikipedia.org/wiki/The_Day_After_Tomorrow" }
    },
    {
      type: "movie",
      title:    { zh: "八仙！", en: "All Wishes Come True!" },
      year: 2026,
      creator:  { zh: "牟正洋 · 东方梦工厂",
                  en: "Mou Zhengyang · Pearl Studio" },
      date: "2026-08",   // 大致时间（中国 2026-07-18 上映，美国 2026-08-14）
      duration: { zh: "144 分钟", en: "144 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "吕洞宾、钟离权他们八个，一开始就是一堆臭鱼烂虾，没钱也没法力，只会些旁门左道。他们盘下一间破道观假扮神仙，本来是想挖地道去偷福禄寿三星的宝贝，没想到替百姓办事办出了名气，香火越来越旺，连蓝采和捏的红土小鸭子都成了保佑大家的吉祥物。||最后，他们就靠这些底层混出来的小手段，赢了法力高强的神仙。||我觉得这样很好，臭鱼烂虾也有臭鱼烂虾的本事。每个人无论会些什么，都可以活得很好，还能活得很正义。",
        en: "Lü Dongbin, Zhongli Quan and the rest of the eight start out as a bunch of misfits, with no money, no magic, and only a few shady tricks between them. They take over a run-down temple and pose as immortals, planning to tunnel their way to the treasure of the three star gods, Fu, Lu and Shou. But they turn out to be so good at helping ordinary people that the temple gets busier and busier, and even the little red clay ducks that Lan Caihe makes become everyone's lucky charm. ||In the end, the small tricks they picked up at the bottom are what win them the fight against gods with real power.|| I like that. Even misfits have talents of their own. Whatever it is you can do, you can live well, and live by what's right, too."
      },
      cover: "assets/covers/all-wishes-come-true.jpg",   // 官方海报 ©东方梦工厂
      link: { zh: "https://zh.wikipedia.org/wiki/八仙！",
              en: "https://en.wikipedia.org/wiki/All_Wishes_Come_True!" }
    },
    {
      type: "movie",
      title:    { zh: "给阿嬷的情书", en: "Dear You" },
      year: 2026,
      creator:  { zh: "蓝鸿春 · 主演 李思潼、王彦桐",
                  en: "Lan Hongchun · starring Li Sitong & Wang Yantong" },
      date: "2026-09",   // 大致时间（中国 2026-04-30 上映）
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "晓伟欠了债，听说当年下南洋的阿公在泰国发了财，便跑去找他。而阿嬷淑柔在老家等了很多年，一直没有等到阿公回来。到了那边才知道，阿公木生||没留下什么钱，他很早就去世了，是在船上碰到有人抢劫，出手帮忙时掉进了河里||。后来那么多年寄回家的信，||都是他的朋友南枝替他写的||。木生是个很好的人，帮过南枝一家，也支持大家在旅社里开班教中文，所以那家人一直记得他。最后||阿嬷去泰国见到了南枝，两位老人见面的时候也是开心的||。故事很新颖，也很温馨，没有什么套路。它没有落在钱上，也没有非要人人圆满，只是找到了当年的真相，最后以亲情收尾，结束得刚刚好。",
        en: "Xiaowei is in debt, and he's heard that his grandfather, who left for Southeast Asia long ago, got rich in Thailand, so he goes looking for him. His grandmother, Shurou, has waited at home for years, but her husband never came back. Once he gets there, he learns that his grandfather, Musheng, ||left no fortune and died long ago: he stepped in during a robbery on a boat and fell into the river||. All the letters that kept coming home for years afterward ||were written for him by his friend Nanzhi||. Musheng was a very good man. He helped Nanzhi's family and supported the Chinese classes held at their inn, so the family has always remembered him. In the end, ||Shurou travels to Thailand and meets Nanzhi, and it's a happy moment for the two old women||. The story feels fresh and warm, and not at all formulaic. It isn't about the money, and it doesn't insist on a perfect ending for everyone. It just uncovers what really happened and closes on family, at just the right place."
      },
      cover: "assets/covers/dear-you.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/给阿嬷的情书",
              en: "https://en.wikipedia.org/wiki/Dear_You_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "小黄人与大怪兽", en: "Minions & Monsters" },
      year: 2026,
      creator:  { zh: "皮埃尔·柯芬 · 照明娱乐",
                  en: "Pierre Coffin · Illumination" },
      date: "2026-09",   // 大致时间（美国 2026-07-01 上映）
      duration: { zh: "90 分钟", en: "90 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "这部电影非常好笑！我特别喜欢一大群小黄人凑在一起叽叽喳喳的声音，不管是笑还是说话，听着都很欢乐。他们到处找邪恶又伟大的主人，结果把主人一个个都坑了，后来误打误撞闯进好莱坞的片场，成了默片明星。可是有声电影出来以后，没人听得懂他们说话，电影公司就把他们开除了。首领迪克要带大家继续去找新主人，后来跟了外星机器人多特；詹姆斯却想自己拍一部怪兽电影，亨利和艾德就留下来帮他，还用魔法书召唤出了真的怪兽。结果怪兽在街上大闹了一场，||最后大家又聚到一起，把它打败了。艾德把整场大战都拍了下来，詹姆斯的电影也就这么拍成了。||小黄人好像永远没有烦恼，实在太可爱了。最后大家在一起快快乐乐的，这样就很好。",
        en: "So, so funny! I love the sound of a whole crowd of Minions chattering away together. Whether they're laughing or talking, it's just joyful. They go around looking for a great evil master to serve and manage to do in every one they find, until they stumble onto a Hollywood set and become silent film stars. But when sound films arrive, nobody can understand a word they say, and the studio fires them. Their leader, Dick, takes the tribe off to find a new master, and they end up with an alien robot named Dort. James would rather make a monster movie of his own, so Henry and Ed stay behind to help him, and they use a spell book to summon real monsters. The monsters wreak havoc in the streets, and ||in the end everyone comes back together to beat them. Ed gets the whole battle on film, and that's how James's movie gets made.|| Minions never seem to have a care in the world, and they're just too cute. In the end they're all happy together, and that's good enough for me."
      },
      cover: "assets/covers/minions-and-monsters.jpg",   // 官方海报 ©Universal / Illumination
      link: { zh: "https://zh.wikipedia.org/wiki/小小兵&大怪獸",
              en: "https://en.wikipedia.org/wiki/Minions_%26_Monsters" }
    },
    {
      type: "movie",
      title:    { zh: "我，许可", en: "It's OK" },
      year: 2026,
      creator:  { zh: "杨荔钠 · 主演 文淇、秦海璐",
                  en: "Yang Lina · starring Wen Qi & Qin Hailu" },
      date: "2026-09",   // 大致时间（中国 2026-04-03 上映）
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "剧情", en: "Drama" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "一部以小见大的小片子，讲的都是日常生活里的事。许可是个小学老师，要做一个切除子宫息肉的小手术，明明已经是成年人了，医院却因为她没结婚，坚持要家属签字，她只好去找思想很传统的妈妈胡春蓉。妈妈一开始不肯签，想让她先结婚再说。可妈妈自己过得也不顺，和丈夫闹了矛盾，从家里跑了出来，||做保姆时又被雇主的儿子骚扰||，是许可陪着她||取证、报警||，还鼓励她出去工作。后来||妈妈终于愿意签字了，许可却已经找到了不用家属签字也肯做手术的医生||。妈妈也||找到了工作，决定离婚，去过自己的生活||。两个人在相处里慢慢更了解对方，也更愿意替对方去想，原来觉得“我是为你好”、怎么都接受不了的事，最后也都能接受了，十分温馨。",
        en: "A small film that says a lot through little everyday things. Xu Ke is a primary school teacher who needs a minor operation to remove a uterine polyp. She's a grown adult, but because she isn't married, the hospital insists on a family member's signature, so she has to turn to her very traditional mother, Hu Chunrong. At first her mother refuses to sign and wants her to get married first. But her mother is having a hard time too. She has left home after falling out with her husband, and ||when she works as a housekeeper, her employer's son harasses her||. Xu Ke helps her ||gather evidence and go to the police||, and encourages her to find work. ||By the time her mother is finally willing to sign, Xu Ke has already found a doctor who'll operate without a signature.|| Her mother ||finds a job as well, and decides to get a divorce and live her own life||. As they spend time together, the two of them slowly come to understand each other better and see things from the other's side. Things they once couldn't accept, always \"for your own good,\" they can accept in the end. It's a heartwarming watch."
      },
      cover: "assets/covers/its-ok.jpg",   // 官方海报
      link: "https://zh.wikipedia.org/wiki/我，许可"
    },
    {
      type: "movie",
      title:    { zh: "超时空辉夜姬！", en: "Cosmic Princess Kaguya!" },
      original: "超かぐや姫！",
      year: 2026,
      creator:  { zh: "山下清悟 · Studio Colorido",
                  en: "Shingo Yamashita · Studio Colorido" },
      date: "2026-02",   // 大致时间（Netflix 2026-01-22 全球上线）
      duration: { zh: "142 分钟", en: "142 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "音乐", en: "Music" },
        { zh: "科幻", en: "Sci-fi" }
      ],
      note: {
        zh: "我很喜欢这部电影。彩叶努力学习、努力打工，从月亮来的辉夜一开始却什么都不懂，两个人性格相差很大，住在一起的日常非常可爱。虚拟世界“月读”的设定也很不错，大家可以换上和现实里完全不同的装扮，一起唱歌、比赛、办活动，看着就很快乐。剧情也设置得很好。||辉夜回月亮做完工作，又急急忙忙赶回来，却意外落到八千年前，成了八千代，一直等到彩叶出现||；而彩叶||花了十年，给她做出一个现实里的身体，让她真正回到自己身边||。两个人的情谊非常深厚。不过我还是更喜欢小辉夜的样子。||对辉夜来说，八千代也是她自己；可如果我是彩叶，明明三个人一起待过一段时间，现在却要告诉自己她们是同一个人，会觉得有些割裂。||",
        en: "I really like this one. Iroha works hard at school and at her part-time jobs, while Kaguya, who comes from the Moon, knows nothing about anything at first. They couldn't be more different, and their everyday life together is just adorable. The virtual world, Tsukuyomi, is a great idea too. People can dress up as someone completely different from who they are in real life, and sing, compete and put on events together, and it all looks like so much fun. I think the plot is set up nicely. ||Kaguya finishes her work on the Moon and hurries back, only to land 8,000 years in the past by accident. She becomes Yachiyo and waits all that time for Iroha to appear||, while Iroha ||spends ten years building her a body in the real world, so that she can truly be by her side again||. The bond between them runs really deep. Still, I like the younger Kaguya best. ||To Kaguya, Yachiyo is simply herself. But if I were Iroha, after the three of us had spent all that time together, having to tell myself that the two of them are the same person would feel a bit jarring.||"
      },
      cover: "assets/covers/cosmic-princess-kaguya.jpg",   // 官方海报（日版） ©コロリド・ツインエンジンパートナーズ
      link: { zh: "https://zh.wikipedia.org/wiki/超時空輝耀姬！",
              en: "https://en.wikipedia.org/wiki/Cosmic_Princess_Kaguya!" }
    },
    {
      type: "movie",
      title:    { zh: "浪浪人生", en: "Row to Win" },
      year: 2025,
      creator:  { zh: "马林 · 监制 韩寒 · 主演 黄渤、范丞丞、殷桃",
                  en: "Ma Lin · produced by Han Han · starring Huang Bo, Fan Chengcheng & Yin Tao" },
      date: "2026-early",   // 大致时间（中国 2025-09-30 上映）
      duration: { zh: "123 分钟", en: "123 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "亲情", en: "Family" }
      ],
      note: {
        zh: "鸟儿觉得这部片子比较一般，煽情有些太用力。黄荣发一心想靠自己撑起这个家，结果海边加油站赔了钱，后来又查出很重的心脏病，||就连他当年在船上救过的人，最后也成了大老板出现||，一件件都像是特意安排的。这些苦难都不是很落地，感觉作家是在闭门造车地写苦难。我印象最深的就是那个加油站，开在海边，想给来往的船加油，这个点子很有想象力。不过他没有资质，也没有人脉，赔了也在意料之中，要是真做成了，我反而会觉得奇怪。",
        en: "Lulu found this one pretty average, and felt it tries a bit too hard to be moving. Huang Rongfa is set on holding the family up all by himself, but he loses money on a seaside fuel station, then turns out to have serious heart disease, ||and even the man he once saved on a ship shows up at the end as a big boss||. Each turn feels arranged for effect. The hardship isn't very grounded, as if the writer were making it up behind closed doors. What I remember most is that fuel station, built by the sea to refuel passing boats. It's a pretty imaginative idea. But with no license and no connections, it's no surprise that it lost money. If it had actually worked out, I'd have found that stranger."
      },
      cover: "assets/covers/row-to-win.jpg",   // 官方海报 ©万达电影 / 亭东影业
      link: "https://zh.wikipedia.org/wiki/浪浪人生"
    },
    {
      type: "movie",
      title:    { zh: "巨洪", en: "The Great Flood" },
      original: "대홍수",
      year: 2025,
      creator:  { zh: "金秉祐 · 主演 金多美、朴海秀",
                  en: "Kim Byung-woo · starring Kim Da-mi & Park Hae-soo" },
      date: "2026-09",   // 大致时间（Netflix 2025-12-19 上线）
      duration: { zh: "108 分钟", en: "108 minutes" },
      tags: [
        { zh: "灾难", en: "Disaster" },
        { zh: "科幻", en: "Sci-fi" }
      ],
      note: {
        zh: "鸟儿很喜欢这部片子，说它讲的是一个妈妈历尽千辛万苦去救自己儿子的故事，妙就妙在结局。安娜后来经历的其实都是||数字模拟，洪水会一遍遍重来||，可不管她怎么试，都救不了儿子子仁。最后她||在顶楼的衣柜里找到了他||，本来以为找到孩子就没事了，可||直升机上下来的人也未必是好人||，这还不是解法。真正的解法是||母子俩在海水里抱在了一起，整个数字世界随之崩塌，他们也成了全人类的希望||。所以爱才是打破一切障碍的唯一解法。我自己的感觉是，它很像一个解谜游戏：水会一点点淹上来，主线是把孩子带到楼顶，支线是顺路多救几个人，哪些楼梯能走、哪些人来得及救，都要取舍。我觉得这个解谜的过程很有趣。",
        en: "Lulu really likes this one, and describes it as the story of a mother who goes through everything to save her son, with an ending that's the brilliant part. What An-na goes through later is all ||a digital simulation. The flood starts over again and again||, and whatever she tries, she can't save her son, Ja-in. In the end she ||finds him in a closet on the top floor|| and thinks that's it, but ||the people coming off the helicopter aren't necessarily the good guys||, and this isn't the solution either. The real solution comes when ||mother and son hold each other in the water. The whole digital world collapses, and the two of them become humanity's hope||. So love is the one thing that can break through every barrier. To me, it felt a lot like a puzzle game. The water keeps creeping up. The main quest is getting the kid to the roof, and the side quests are saving a few more people along the way. Which stairs you can take and who you still have time to save are all choices you have to make. I had a good time following her as she figured it all out."
      },
      cover: "assets/covers/the-great-flood.jpg",   // 官方海报（韩版） ©Netflix
      link: { zh: "https://zh.wikipedia.org/wiki/巨洪",
              en: "https://en.wikipedia.org/wiki/The_Great_Flood_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "惊天魔盗团3", en: "Now You See Me: Now You Don't" },
      year: 2025,
      creator:  { zh: "鲁本·弗雷斯彻 · 主演 杰西·艾森伯格、伍迪·哈里森",
                  en: "Ruben Fleischer · starring Jesse Eisenberg & Woody Harrelson" },
      date: "2025-11",   // 大致时间，按上映当月记（美国 2025-11-14 上映）
      duration: { zh: "112 分钟", en: "112 minutes" },
      tags: [
        { zh: "犯罪", en: "Crime" },
        { zh: "魔术", en: "Magic" }
      ],
      note: {
        zh: "前两部我没看过，对四骑士这些老成员谈不上有感情，不过这部的机关设计得很不错，场面也很华丽，像法国城堡里的那一段，||还有最后墙壁一倒、金库变成舞台的换场||，都很好看。只是新老成员的搭配让我觉得有些奇怪。这次加入了三个年轻魔术师，新人有高光当然好，可几乎每次都是老手没办法，靠新人想出主意，老手们好像突然都不灵光了。||最后才知道，整件事都是新人查理设的局，连四骑士也是他假借组织的名义召集来的。||",
        en: "I haven't seen the first two films, so I don't have much attachment to the original Horsemen. Still, the tricks and contraptions in this one are nicely designed and the set pieces are lavish, like the sequence in the French château, ||or the switch at the end, when the walls fall away and the vault turns out to be a stage||. What felt a bit odd to me was the mix of old and new members. Three young magicians join this time, and it's great for newcomers to have their moments, but nearly every time the veterans are stuck and it's the newcomers who come up with the plan. It's as if the old hands had suddenly lost their touch. ||In the end it turns out that the whole thing was set up by Charlie, one of the newcomers, who even brought the Horsemen together by posing as their secret society.||"
      },
      cover: "assets/covers/now-you-see-me-now-you-dont.jpg",   // 官方海报 ©Lionsgate
      link: { zh: "https://zh.wikipedia.org/wiki/出神入化3",
              en: "https://en.wikipedia.org/wiki/Now_You_See_Me:_Now_You_Don't" }
    },
    {
      type: "movie",
      title:    { zh: "飞驰人生3", en: "Pegasus 3" },
      original: "",
      year: 2026,
      creator:  { zh: "韩寒 · 主演 沈腾",
                  en: "Han Han · starring Shen Teng" },
      date: "2026-09",   // 大致时间（中国 2026-02-17 上映，美国 2026-02-27）
      duration: { zh: "125 分钟", en: "125 minutes" },
      tags: [
        { zh: "喜剧", en: "Comedy" },
        { zh: "续作", en: "Sequel" },
        { zh: "华语", en: "Chinese-language" }
      ],
      note: {
        zh: "这一部大不如以前。这次张驰受邀带一支“赛车国家队”，去参加沐尘100拉力赛。||后来他发现决赛的车手早就内定好了，干脆以个人身份参赛，最后又拿了冠军。||笑点依然有，只是故事没有什么新意，每次都是张驰落魄一阵，再重新回到赛场，再这样拍下去就没有意思了。情节也比前两部松散，看的时候有些出戏。",
        en: "This one isn't nearly as good as the earlier films. This time Zhang Chi is invited to lead a \"national racing team\" in the Muchen 100 Rally. ||When he finds out that the drivers for the final were picked long before, he simply enters on his own, and ends up winning again.|| It still has its laughs, but the story has run out of new ideas. Every time, Zhang Chi hits a rough patch and then makes his way back to the track, and it won't stay fun if they keep doing that. The plot is also looser than in the first two, and it took me out of the film a little."
      },
      cover: "assets/covers/pegasus-3.jpg",   // 官方海报
      link: { zh: "https://zh.wikipedia.org/wiki/飞驰人生3",
              en: "https://en.wikipedia.org/wiki/Pegasus_3_(film)" }
    },
    {
      type: "movie",
      title:    { zh: "永恒站", en: "Eternity" },
      year: 2025,
      creator:  { zh: "大卫·费恩 · 主演 伊丽莎白·奥尔森、迈尔斯·特勒、卡勒姆·特纳",
                  en: "David Freyne · starring Elizabeth Olsen, Miles Teller & Callum Turner" },
      date: "2026-09",   // 大致时间（美国 2025-11-26 上映）
      duration: { zh: "114 分钟", en: "114 minutes" },
      tags: [
        { zh: "爱情", en: "Romance" },
        { zh: "奇幻", en: "Fantasy" },
        { zh: "喜剧", en: "Comedy" }
      ],
      note: {
        zh: "人死后会先来到一个中转站，要在七天之内选一个世界去度过永恒，选了就不能反悔；也可以留在站里工作，等自己想等的人，只是不一定等得到。琼来到这里时，有两个人在等她：一个是相伴六十五年的丈夫拉里，一个是年轻时就战死的第一任丈夫卢克，他在站里当酒保，等了她六十七年。琼||先跟卢克走了，日子久了却总想起和拉里在一起的点点滴滴，最后还是逃了回来||。拉里||也一直没走，接替卢克当了酒保，两个人就一起去过他们的永恒了||。故事很有新意，看到他们做选择的时候，我也会跟着在意。这个设定很好，我至今都还记得。",
        en: "When people die, they first arrive at a place called the Junction, where they have seven days to choose a world to spend eternity in, and there's no changing your mind. You can also stay, take a job there, and wait for someone, though they may never come. When Joan arrives, two people are waiting for her: Larry, her husband of 65 years, and Luke, her first husband, who died young in the war and has been tending bar at the Junction for 67 years, waiting for her. Joan ||goes with Luke at first, but as time passes she keeps thinking back to all the little moments with Larry, and in the end she escapes and comes back||. Larry ||never left either. He'd taken over Luke's job at the bar, and the two of them go off to their own eternity together||. It's a fresh idea for a story, and I found myself caring about the choices they made. The setup is really good, and it has stuck with me to this day."
      },
      cover: "assets/covers/eternity.jpg",   // 官方海报 ©A24
      link: { zh: "https://zh.wikipedia.org/wiki/換乘真愛",
              en: "https://en.wikipedia.org/wiki/Eternity_(2025_film)" }
    },
    {
      type: "movie",
      title:    { zh: "浪浪山小妖怪", en: "Nobody" },
      year: 2025,
      creator:  { zh: "於水 · 上海美术电影制片厂",
                  en: "Yu Shui · Shanghai Animation Film Studio" },
      date: "2025-11",   // 大致时间，按北美上映当月记（中国 2025-08-02，美国和加拿大 2025-11-07）
      duration: { zh: "118 分钟", en: "118 minutes" },
      tags: [
        { zh: "动画电影", en: "Animated feature" },
        { zh: "喜剧", en: "Comedy" },
        { zh: "奇幻", en: "Fantasy" }
      ],
      note: {
        zh: "影片讲的是四个小妖怪假扮唐僧师徒去取经的故事。鸟儿看得特别感动，觉得他们虽然是草根，但草根也在努力。鸟儿很喜欢黄鼠狼精，还把这部推荐给了妹妹，妹妹也觉得不错。我则是一路都在担心他们露馅：除了猩猩怪凭体格还有一点战力，其他几个实在太弱，却又那么想帮人，村民们也那么崇拜他们。孩子被抓走是生死攸关的事，答应了要救，要是做不到，人家该有多失望。||后来他们果然露馅了，可明知道打不过，还是冲了上去，最后四个一起使出合体大招，打败了黄眉怪，孩子们也得救了，总算没有辜负大家。||看到那里，我很欣慰。",
        en: "The story of four little monsters who pass themselves off as the monk Tang Sanzang and his disciples and set out to fetch the scriptures. Lulu found it really moving: they may be nobodies, but nobodies try hard too. Lulu really likes the weasel, and recommended the film to a younger sister, who liked it as well. As for me, I spent the whole time worrying that they'd be found out. Apart from the gorilla, who has a bit of strength thanks to his size, they're hopeless in a fight, yet they want so much to help, and the villagers look up to them so much. When children have been taken, it's a matter of life and death. If you promise to save them and can't, imagine how let down everyone would be. ||They do get found out, but they charge in anyway, knowing they can't win. In the end the four of them combine in one ultimate move and defeat Yellow Brow, and the children are saved. They didn't let everyone down after all.|| That was a real relief to me."
      },
      cover: "assets/covers/nobody-langlang-mountain.jpg",   // 官方海报 ©上海美术电影制片厂
      link: { zh: "https://zh.wikipedia.org/wiki/浪浪山小妖怪",
              en: "https://en.wikipedia.org/wiki/Nobody_(2025_film)" }
    },
  ]
};
