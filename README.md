# 君君大魔王的小站

欢迎大家来我的小站！欢迎来看，也欢迎讨论。

👉 **https://jjdmw0520.github.io/**

这里记录我看过、读过、玩过的东西，还有去过的地方。目前主要更新了电影，其他的还没有来得及写，之后有空会慢慢更新。

想聊聊某部电影，可以在 [Issues](https://github.com/jjdmw0520/jjdmw0520.github.io/issues) 里留言。短评里的剧透用彩色条遮住了，点一下才会显示。

---

下面是这个网站的使用说明。

纯静态网站，没有框架、没有构建步骤，直接扔到 GitHub Pages 就能跑。

```
index.html          页面骨架
assets/style.css    样式（浅色 / 深色双主题）
assets/app.js       渲染 + 搜索 + 筛选 + 路由
data/entries.js     ★ 所有内容都在这里
.nojekyll           让 GitHub Pages 原样发布文件
```

右上角有两个开关：**中 / EN** 切换整站语言，**◐** 切换深浅色，两个选择都会记在浏览器里。

三个页面（hash 路由，可以单独分享链接）：

| 地址 | 内容 |
|---|---|
| `#/about` | 主页，英文自我介绍 |
| `#/travel` | 旅行 |
| `#/media` | 动漫 / 电影 / 剧集 / 书和漫画 / 游戏，页内可按类型切换 |
| `#/media/game` | 直接打开「游戏」这一类 |

## 一、同步与上线

代码在公开仓库 **jjdmw0520/jjdmw0520.github.io**，网站由 GitHub Pages 托管。
推送到 `main` 之后，过一两分钟网站就会自动更新。

### 在另一台电脑上第一次拿到代码

```bash
gh repo clone jjdmw0520/jjdmw0520.github.io
```

（没装 `gh` 的话：`git clone https://github.com/jjdmw0520/jjdmw0520.github.io.git`，按提示登录 GitHub。）

### 日常改动

```bash
git pull                      # 开始改之前，先拉下别的电脑上的改动
# …… 编辑 data/entries.js、加封面图 ……
git add -A
git commit -m "add: 精灵守护者"
git push                      # 改完推上去
```

换到另一台电脑时同样先 `git pull`。两边都改了同一处又没先 pull，git 会提示冲突，按提示合并即可。

### 注意

仓库是公开的，推送上去的内容和历史记录所有人都能看到，不想公开的东西不要写进来（包括代码注释）。

## 二、加一条记录

打开 `data/entries.js`。

**动漫 / 电影 / 剧集 / 书和漫画 / 游戏** —— 加进 `media` 数组，用 `type` 区分
（漫画也用 `type: "book"`，再加一行 `format: "comic"`，卡片上就会标「漫画」）：

```js
{
  type: "game",              // anime | movie | tv | book | game
  title: "标题",
  original: "原名",           // 没有写 ""
  year: 2024,                // 发布年份
  creator: "作者 / 导演 / 制作公司 / 开发商",
  date: "2026-09-18",        // 你看完 / 读完 / 玩完的日期；只记得月份写 "2026-09"，只记得是年初 / 年中 / 年末写 "2026-early" / "2026-mid" / "2026-late"，只记得年份写 "2026"
  duration: "通关 30 小时",    // 时长，随便写："12 集"、"169 分钟"、"读了两周"
  tags: ["独立", "解谜"],      // 标签会自动变成页面上的筛选按钮
  note: "一两句话的评论。",
  cover: "",                 // 封面图地址，留空显示首字方块
  link: ""                   // 豆瓣 / Bangumi / Steam 链接，留空则标题不可点
}
```

**旅行** —— 加进 `travel` 数组：

```js
{
  place: "京都",
  region: "日本",             // 国家 / 地区
  date: "2026-04-03",        // 出发日
  dateEnd: "2026-04-09",     // 返程日，填了会自动算天数；当天来回留空 ""
  tags: ["赏樱"],
  note: "一两句话。",
  cover: "",                 // 照片地址
  link: ""                   // 游记 / 相册
}
```

每个 `{ ... }` 之间记得有逗号。改完直接双击 `index.html` 就能在浏览器里看效果。

### 遮住剧透

短评里会剧透的部分，用 `||` 前后包起来：

```js
note: { zh: "故事讲得很好，||最后主角回家了||。", en: "Well told, and ||he makes it home in the end||." }
```

页面上会变成一条彩色的条，鼠标悬停或点一下才显示文字（手机上点一下）。
六种颜色自动轮换，不用自己选；想换颜色就改 `assets/style.css` 里的 `.spoiler`。
中英文要分别包。搜索仍然能搜到被遮住的文字。

### 封面图

图片放 `assets/covers/`，`cover` 写相对路径（例如 `assets/covers/jaadugar.jpg`）。
卡片里按 5:7 竖版裁切，宽度存到 400–600px 就够了，一张控制在 200KB 以内，
页面才不会越加越慢。留空则显示标题首字的方块。

macOS 自带的命令可以直接缩图：

```bash
sips -s format jpeg -s formatOptions 85 -Z 600 原图.png --out assets/covers/名字.jpg
```

用的是官方宣传图的话，版权行建议像 `data/entries.js` 里那样用注释记一句出处。

## 三、语言

界面文字（导航、按钮、日期、"看完于 / Watched on"、统计行等）由 `assets/app.js`
顶部的 `STR` 表提供，中英各一份，想改措辞在那里改。

**内容里的任何文字字段都可以写成双语**，跟着开关切换：

```js
title: { zh: "穹庐下的魔女", en: "Jaadugar: A Witch in Mongolia" },
note:  { zh: "中文短评……",   en: "English note…" },
tags:  [{ zh: "历史", en: "Historical" }, "TV"]
```

适用于 `title` / `original` / `creator` / `duration` / `note` / `place` / `region`
和每一个 tag，主页的 `note` / `tagline` / `bio` 也一样。写成普通字符串
（比如 `name`、`nickname`、上面的 `"TV"`）则两种语言下都显示同一个值 ——
只想写一种语言完全可以，不会报错，只是切到另一边还是这句。

搜索会同时匹配两种语言；标签筛选按中文（或你写的那个字符串）作为内部 key，
切语言时筛选不会丢。

默认语言：第一次访问按浏览器语言判断（中文环境进中文，其他进英文），
之后用访客自己点的那个。

## 四、主页

`data/entries.js` 顶部的 `profile`：名字、一句话签名 `tagline`、头像 `avatar`
（留空就用名字首字母）、几段自我介绍 `bio`、外链 `links`。这一页是英文的。

主页上的数字方块（Trips / Anime / Movies / Books / Games）会根据数据自动统计，
点一下就跳到对应列表，不用手动维护。

## 五、本地预览

```bash
python3 -m http.server 4173
```

打开 http://localhost:4173 。
