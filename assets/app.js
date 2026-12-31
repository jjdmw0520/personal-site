/* 个人小站 —— 纯静态，无依赖。内容见 data/entries.js */
(function () {
  'use strict';

  var DATA = window.SITE_DATA || {};
  var PROFILE = DATA.profile || {};

  /* ---------- 语言 ---------- */
  var LANG_KEY = 'site-lang';
  var lang = 'en';

  var STR = {
    zh: {
      htmlLang: 'zh-CN',
      skip: '跳到主要内容',
      navLabel: '主导航',
      themeLabel: '切换深浅色',
      langLabel: 'Switch to English',
      langBtn: 'EN',
      sortLabel: '排序方式',
      about: '关于',
      travel: '旅行',
      media: '记录',
      travelTitle: '旅行',
      mediaTitle: '看过玩过',
      searchTravel: '搜索地点、地区、标签、随笔…',
      searchMedia: '搜索标题、作者、标签、短评…',
      sortRecent: '最近去的', sortOldest: '最早去的', sortName: '地名 A→Z',
      mSortRecent: '最近完成', mSortOldest: '最早完成', mSortTitle: '标题 A→Z',
      spoiler: '剧透，点击显示',
      all: '全部',
      empty: '没有符合条件的条目。',
      nothingYet: '还没有记录。',
      host: '由 GitHub Pages 托管',
      statTrips: '旅行', statPlaces: '个地方', statThisYear: '今年',
      months: null
    },
    en: {
      htmlLang: 'en',
      skip: 'Skip to content',
      navLabel: 'Main navigation',
      themeLabel: 'Toggle dark mode',
      langLabel: '切换到中文',
      langBtn: '中',
      sortLabel: 'Sort by',
      about: 'About',
      travel: 'Travel',
      media: 'Log',
      travelTitle: 'Travel',
      mediaTitle: 'Watched, read, played',
      searchTravel: 'Search places, regions, tags, notes…',
      searchMedia: 'Search titles, creators, tags, notes…',
      sortRecent: 'Most recent', sortOldest: 'Oldest first', sortName: 'By name',
      mSortRecent: 'Most recent', mSortOldest: 'Oldest first', mSortTitle: 'By title',
      spoiler: 'Spoiler, click to reveal',
      all: 'All',
      empty: 'Nothing matches these filters.',
      nothingYet: 'Nothing here yet.',
      host: 'Hosted on GitHub Pages',
      statTrips: 'Trips', statPlaces: 'places', statThisYear: 'this year',
      months: ['January', 'February', 'March', 'April', 'May', 'June',
               'July', 'August', 'September', 'October', 'November', 'December']
    }
  };

  function t(key) { return STR[lang][key]; }

  /* media 里的四种类型 */
  var TYPES = [
    { key: 'anime', zh: '动漫', en: 'Anime',  unit: '部',
      creator: { zh: '制作', en: 'Studio' },   verb: { zh: '看完于', en: 'Watched on' } },
    { key: 'movie', zh: '电影', en: 'Movies', unit: '部',
      creator: { zh: '导演', en: 'Director' }, verb: { zh: '看完于', en: 'Watched on' } },
    { key: 'tv',    zh: '剧集', en: 'TV',     unit: '部',
      creator: { zh: '出品', en: 'Network' },  verb: { zh: '看完于', en: 'Watched on' } },
    { key: 'book',  zh: '书和漫画', en: 'Books & Comics', unit: '本',
      badge: { zh: '书', en: 'Books' },   /* 卡片上的小标签；漫画见 FORMATS */
      creator: { zh: '作者', en: 'Author' },   verb: { zh: '读完于', en: 'Read on' } },
    { key: 'game',  zh: '游戏', en: 'Games',  unit: '款',
      creator: { zh: '开发', en: 'Developer' },verb: { zh: '玩完于', en: 'Played on' } }
  ];

  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* 短评里用 ||…|| 包住的是剧透：平时是彩条，悬停、点击或用键盘才显示 */
  var SPOILER = /\|\|([\s\S]+?)\|\|/g;
  var SPOILER_COLORS = 6;   /* 对应 style.css 的 .spoiler-0 … .spoiler-5 */
  var spoilerCount = 0;
  function noteHtml(note) {
    var text = pick(note);
    if (!text) return '';
    return '<p class="card-note">' + esc(text).replace(SPOILER, function (_, x) {
      return '<span class="spoiler spoiler-' + (spoilerCount++ % SPOILER_COLORS) + '" role="button" tabindex="0" aria-expanded="false" aria-label="' +
        esc(t('spoiler')) + '">' + x + '</span>';
    }) + '</p>';
  }
  function noteWords(note) { return both(note).replace(SPOILER, '$1'); }

  function toggleSpoiler(el) {
    var open = el.getAttribute('aria-expanded') !== 'true';
    el.setAttribute('aria-expanded', String(open));
    if (open) el.removeAttribute('aria-label');
    else el.setAttribute('aria-label', t('spoiler'));
  }

  function arr(v) { return Array.isArray(v) ? v : []; }

  /* 支持 "文本" 或 { en: "...", zh: "..." } 两种写法 */
  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[lang] || v.en || v.zh || '';
  }

  function pickList(v) {
    if (Array.isArray(v)) return v;
    if (v && typeof v === 'object') return arr(v[lang] || v.en || v.zh);
    return [];
  }

  /* 标签可以是 "科幻" 或 { zh: "科幻", en: "Sci-fi" }：key 固定，显示跟语言走 */
  function tagKey(v) {
    if (typeof v === 'string') return v;
    return (v && (v.zh || v.en)) || '';
  }

  /* 搜索时把两种语言的文字都算进去 */
  function both(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    if (Array.isArray(v)) return v.map(both).join(' ');
    return [v.en, v.zh].filter(Boolean).join(' ');
  }

  function typeOf(key) {
    for (var i = 0; i < TYPES.length; i++) if (TYPES[i].key === key) return TYPES[i];
    return { key: key, zh: key, en: key, unit: '个',
             creator: { zh: '作者', en: 'By' }, verb: { zh: '完成于', en: 'Finished on' } };
  }
  function typeName(ty) { return lang === 'en' ? ty.en : ty.zh; }

  /* 同一类里的细分：条目写 format: "comic"，卡片标签就显示「漫画」 */
  var FORMATS = { comic: { zh: '漫画', en: 'Comics' } };
  function badgeName(item, ty) {
    return pick(FORMATS[item.format] || ty.badge) || typeName(ty);
  }

  /* ---------- 两个列表页 ---------- */
  var PAGES = {
    travel: {
      nav: function () { return t('travel'); },
      title: function () { return t('travelTitle'); },
      hasTypes: false,
      placeholder: function () { return t('searchTravel'); },
      sorts: function () {
        return [['date-desc', t('sortRecent')], ['date-asc', t('sortOldest')],
                ['title-asc', t('sortName')]];
      },
      items: function () { return arr(DATA.travel); },
      titleOf: function (i) { return pick(i.place) || pick(i.title) || ''; },
      words: function (i) {
        return [both(i.place), both(i.title), both(i.region), noteWords(i.note), both(i.tags)];
      },
      card: travelCard,
      count: function (n, m, showing) {
        if (lang === 'en') {
          var s = n + (n === 1 ? ' trip' : ' trips') + ' · ' + m + ' this year';
          return showing == null ? s : s + ' · showing ' + showing;
        }
        var z = '共 ' + n + ' 次 · 今年 ' + m + ' 次';
        return showing == null ? z : z + ' · 当前显示 ' + showing + ' 次';
      }
    },
    media: {
      nav: function () { return t('media'); },
      title: function () { return t('mediaTitle'); },
      hasTypes: true,
      placeholder: function () { return t('searchMedia'); },
      sorts: function () {
        return [['date-desc', t('mSortRecent')], ['date-asc', t('mSortOldest')],
                ['title-asc', t('mSortTitle')]];
      },
      items: function () { return arr(DATA.media); },
      titleOf: function (i) { return pick(i.title); },
      words: function (i) {
        return [both(i.title), both(i.original), both(i.creator),
                noteWords(i.note), both(i.duration), both(i.tags)];
      },
      card: mediaCard,
      count: function (n, m, showing, typeKey) {
        if (lang === 'en') {
          var s = n + (n === 1 ? ' entry' : ' entries') + ' · ' + m + ' this year';
          return showing == null ? s : s + ' · showing ' + showing;
        }
        var unit = typeKey ? typeOf(typeKey).unit : '个';
        var z = '共 ' + n + ' ' + unit + ' · 今年 ' + m + ' ' + unit;
        return showing == null ? z : z + ' · 当前显示 ' + showing + ' ' + unit;
      }
    }
  };

  /* ---------- 主题 ---------- */
  var THEME_KEY = 'site-theme';

  function applyTheme(mode) {
    document.documentElement.setAttribute(
      'data-theme', (mode === 'light' || mode === 'dark') ? mode : 'auto');
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    applyTheme(saved);
    $('theme-btn').addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      if (current !== 'light' && current !== 'dark') {
        current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved === 'zh' || saved === 'en') lang = saved;
    else lang = /^zh\b/i.test(navigator.language || '') ? 'zh' : 'en';

    $('lang-btn').addEventListener('click', function () {
      lang = lang === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      renderAll();
    });
  }

  /* ---------- 日期 ---------- */
  function parts(d) {
    var m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(String(d || ''));
    return m ? { y: m[1], mo: Number(m[2]), d: m[3] ? Number(m[3]) : null } : null;
  }

  /* 只记得是年初 / 年中 / 年末的日期：2025-early、2025-mid、2025-late */
  var FUZZY = {
    early: { zh: '年初', en: 'early', key: '-00' },     // 排在 1 月前面
    mid:   { zh: '年中', en: 'mid',   key: '-06-99' },  // 排在 6 月和 7 月之间
    late:  { zh: '年末', en: 'late',  key: '-13' }      // 排在 12 月后面
  };
  function fuzzy(d) {
    var m = /^(\d{4})-(early|mid|late)$/.exec(String(d || ''));
    return m ? { y: m[1], w: FUZZY[m[2]] } : null;
  }

  /* 只记得年份的日期：2016 */
  function yearOnly(d) { return /^\d{4}$/.test(String(d || '')); }

  function formatDate(d) {
    if (yearOnly(d)) return lang === 'en' ? String(d) : d + ' 年';
    var f = fuzzy(d);
    if (f) return lang === 'en' ? f.w.en + (f.w === FUZZY.mid ? '-' : ' ') + f.y : f.y + ' ' + f.w.zh;
    var p = parts(d);
    if (!p) return esc(d || '');
    if (lang === 'en') {
      var mo = t('months')[p.mo - 1];
      return p.d ? mo + ' ' + p.d + ', ' + p.y : mo + ' ' + p.y;
    }
    return p.y + ' 年 ' + p.mo + ' 月' + (p.d ? ' ' + p.d + ' 日' : '');
  }

  /* 只写到年、年初 / 年中 / 年末或月份的日期，英文用 in 不用 on：Watched in September 2019 */
  function dateVerb(ty, d) {
    var p = parts(d), v = pick(ty.verb);
    return yearOnly(d) || fuzzy(d) || (p && !p.d) ? v.replace(/ on$/, ' in') : v;
  }

  function formatRange(from, to) {
    if (!to) return formatDate(from);
    var a = parts(from), b = parts(to);
    if (!a || !b) return formatDate(from);
    if (lang === 'en') {
      var mA = t('months')[a.mo - 1], mB = t('months')[b.mo - 1];
      if (a.y === b.y && a.mo === b.mo && a.d && b.d) return mA + ' ' + a.d + ' – ' + b.d + ', ' + a.y;
      if (a.y === b.y) return mA + (a.d ? ' ' + a.d : '') + ' – ' + mB + (b.d ? ' ' + b.d : '') + ', ' + a.y;
      return formatDate(from) + ' – ' + formatDate(to);
    }
    if (a.y === b.y) {
      return a.y + ' 年 ' + a.mo + ' 月' + (a.d ? ' ' + a.d + ' 日' : '') +
             ' – ' + b.mo + ' 月' + (b.d ? ' ' + b.d + ' 日' : '');
    }
    return formatDate(from) + ' – ' + formatDate(to);
  }

  /* 旅行天数：有返程日就自动算，含头尾 */
  function tripDays(from, to) {
    if (!from || !to) return '';
    var a = Date.parse(from), b = Date.parse(to);
    if (isNaN(a) || isNaN(b) || b < a) return '';
    var n = Math.round((b - a) / 86400000) + 1;
    return lang === 'en' ? n + (n === 1 ? ' day' : ' days') : n + ' 天';
  }

  /* ---------- 卡片 ---------- */
  function metaBits(list) {
    return list.filter(Boolean).map(function (x) {
      return '<span class="when">' + x + '</span>';
    }).join('<span class="sep">·</span>');
  }

  function coverHtml(item, label, wide) {
    if (item.cover) {
      return '<div class="cover' + (wide ? ' wide' : '') + '">' +
             '<img src="' + esc(item.cover) + '" alt="" loading="lazy"></div>';
    }
    return '<div class="cover' + (wide ? ' wide' : '') + '" aria-hidden="true">' +
           esc(String(label || '?').charAt(0)) + '</div>';
  }

  function titleHtml(text, link) {
    var x = esc(text);
    if (link) x = '<a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + x + '</a>';
    return '<h2 class="card-title">' + x + '</h2>';
  }

  function tagsHtml(tags) {
    var x = arr(tags).map(function (v) {
      return '<span class="chip">' + esc(pick(v)) + '</span>';
    }).join('');
    return x ? '<div class="card-tags">' + x + '</div>' : '';
  }

  function mediaCard(item) {
    var ty = typeOf(item.type);
    var title = pick(item.title), original = pick(item.original), creator = pick(item.creator);
    var meta = [];
    if (original) meta.push(esc(original));
    if (item.year) meta.push(esc(item.year));
    if (creator) meta.push(pick(ty.creator) + (lang === 'en' ? ': ' : '：') + esc(creator));

    return '<article class="card">' + coverHtml(item, title) +
      '<div class="card-body">' +
        titleHtml(title, pick(item.link)) +
        '<p class="card-meta"><span class="badge badge-' + esc(ty.key) + '">' +
          esc(badgeName(item, ty)) + '</span>' + (meta.length ? meta.join(' · ') : '') + '</p>' +
        '<div class="row">' + metaBits([
          item.date ? dateVerb(ty, item.date) + ' ' + formatDate(item.date) : '',
          pick(item.duration) ? esc(pick(item.duration)) : ''
        ]) + '</div>' +
        noteHtml(item.note) +
        tagsHtml(item.tags) +
      '</div></article>';
  }

  function travelCard(item) {
    var name = pick(item.place) || pick(item.title) || '';
    var region = pick(item.region);
    return '<article class="card">' + coverHtml(item, name, true) +
      '<div class="card-body">' +
        titleHtml(name, pick(item.link)) +
        (region ? '<p class="card-meta">' + esc(region) + '</p>' : '') +
        '<div class="row">' + metaBits([
          item.date ? formatRange(item.date, item.dateEnd) : '',
          tripDays(item.date, item.dateEnd)
        ]) + '</div>' +
        noteHtml(item.note) +
        tagsHtml(item.tags) +
      '</div></article>';
  }

  /* ---------- 页面外壳 ---------- */
  function renderChrome() {
    var title = pick(PROFILE.siteTitle) || pick(PROFILE.name) || 'Personal site';
    document.documentElement.lang = t('htmlLang');
    document.title = title;
    $('brand-name').textContent = title;
    $('skip-link').textContent = t('skip');
    $('nav').setAttribute('aria-label', t('navLabel'));
    $('theme-btn').setAttribute('aria-label', t('themeLabel'));
    $('lang-btn').setAttribute('aria-label', t('langLabel'));
    $('lang-btn').textContent = t('langBtn');
    $('sort-label').textContent = t('sortLabel');
    $('empty').textContent = t('empty');
    $('foot-host').textContent = t('host');
    $('foot-name').textContent = '© ' + new Date().getFullYear() + ' ' + (pick(PROFILE.name) || title);

    $('nav').innerHTML = '<a href="#/about" data-route="about">' + esc(t('about')) + '</a>' +
      Object.keys(PAGES).map(function (k) {
        return '<a href="#/' + k + '" data-route="' + k + '">' + esc(PAGES[k].nav()) + '</a>';
      }).join('');
    markNav(currentRoute());
  }

  /* ---------- 关于 ---------- */
  function renderAbout() {
    var name = pick(PROFILE.name) || 'Your Name';
    var nick = pick(PROFILE.nickname);
    $('about-name').innerHTML = esc(name) +
      (nick ? ' <span class="nickname">' + esc(nick) + '</span>' : '');

    var tagline = pick(PROFILE.tagline);
    $('about-tagline').textContent = tagline;
    $('about-tagline').hidden = !tagline;

    $('avatar').innerHTML = PROFILE.avatar
      ? '<img src="' + esc(PROFILE.avatar) + '" alt="' + esc(name) + '">'
      : esc(name.charAt(0));

    var note = pick(PROFILE.note);
    $('about-note').innerHTML = note ? '<p>' + esc(note) + '</p>' : '';
    $('about-note').hidden = !note;

    $('about-bio').innerHTML = pickList(PROFILE.bio).map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('');

    $('about-links').innerHTML = arr(PROFILE.links).map(function (l) {
      var external = !/^mailto:/.test(l.url || '');
      return '<li><a href="' + esc(l.url) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
        esc(pick(l.label)) + '</a></li>';
    }).join('');

    var year = String(new Date().getFullYear());
    var inYear = function (i) { return String(i.date || '').slice(0, 4) === year; };

    var trips = arr(DATA.travel);
    var places = {};
    trips.forEach(function (x) { if (x.region) places[x.region] = 1; });
    var nPlaces = Object.keys(places).length;
    var tiles = [{
      href: '#/travel',
      num: trips.length,
      label: lang === 'en'
        ? t('statTrips') + ' · ' + nPlaces + ' ' + t('statPlaces')
        : t('statTrips') + ' · ' + nPlaces + ' ' + t('statPlaces')
    }];

    TYPES.forEach(function (ty) {
      var list = arr(DATA.media).filter(function (i) { return i.type === ty.key; });
      var n = list.filter(inYear).length;
      tiles.push({
        href: '#/media/' + ty.key,
        num: list.length,
        label: lang === 'en'
          ? ty.en + ' · ' + n + ' this year'
          : ty.zh + ' · 今年 ' + n + ' ' + ty.unit
      });
    });

    $('about-stats').innerHTML = tiles.map(function (x) {
      return '<a class="stat" href="' + x.href + '">' +
        '<div class="stat-num">' + x.num + '</div>' +
        '<div class="stat-label">' + esc(x.label) + '</div></a>';
    }).join('');
  }

  /* ---------- 列表 ---------- */
  var state = { page: null, q: '', sort: 'date-desc', tag: '', type: '' };

  /* 排序用：年初在 1 月之前，年中在 6 月和 7 月之间，年末在 12 月之后；只有年份的比年初还靠前（页面默认新的在上，所以显示在年初下面） */
  function dateKey(i) {
    var f = fuzzy(i.date);
    return f ? f.y + f.w.key : String(i.date || '');
  }

  function visible() {
    var page = PAGES[state.page];
    var q = state.q.toLowerCase();
    return page.items().filter(function (i) {
      if (state.type && i.type !== state.type) return false;
      if (state.tag && arr(i.tags).map(tagKey).indexOf(state.tag) === -1) return false;
      if (!q) return true;
      return page.words(i).join(' ').toLowerCase().indexOf(q) !== -1;
    }).sort(function (a, b) {
      switch (state.sort) {
        case 'date-asc':  return !a.date - !b.date || dateKey(a).localeCompare(dateKey(b));  // 没写日期的排最后
        case 'title-asc': return page.titleOf(a).localeCompare(page.titleOf(b),
                                 lang === 'en' ? 'en' : 'zh-Hans-CN');
        default:          return dateKey(b).localeCompare(dateKey(a));
      }
    });
  }

  function renderTypebar() {
    var page = PAGES[state.page];
    if (!page.hasTypes) { $('typebar').innerHTML = ''; return; }
    var all = page.items();
    var btn = function (key, text, n) {
      return '<button class="type-btn" type="button" data-type="' + esc(key) + '" aria-pressed="' +
        (state.type === key) + '">' + esc(text) + ' <span class="n">' + n + '</span></button>';
    };
    $('typebar').innerHTML = btn('', t('all'), all.length) + TYPES.map(function (ty) {
      return btn(ty.key, typeName(ty),
        all.filter(function (i) { return i.type === ty.key; }).length);
    }).join('');
  }

  function renderTagbar() {
    var page = PAGES[state.page];
    var counts = {}, labels = {};
    page.items().forEach(function (i) {
      if (state.type && i.type !== state.type) return;
      arr(i.tags).forEach(function (x) {
        var k = tagKey(x);
        if (!k) return;
        counts[k] = (counts[k] || 0) + 1;
        labels[k] = pick(x);
      });
    });
    var tags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    if (state.tag && tags.indexOf(state.tag) === -1) state.tag = '';

    $('tagbar').innerHTML = tags.map(function (k) {
      return '<button class="tag-btn" type="button" data-tag="' + esc(k) + '" aria-pressed="' +
        (state.tag === k) + '">' + esc(labels[k]) + ' <span class="n">' + counts[k] +
        '</span></button>';
    }).join('');
  }

  function renderCards() {
    var page = PAGES[state.page];
    var list = visible();
    spoilerCount = 0;
    $('cards').innerHTML = list.map(page.card).join('');
    $('empty').hidden = list.length > 0;
    $('empty').textContent = page.items().length ? t('empty') : t('nothingYet');

    var year = String(new Date().getFullYear());
    var scope = page.items().filter(function (i) { return !state.type || i.type === state.type; });
    var thisYear = scope.filter(function (i) { return String(i.date || '').slice(0, 4) === year; }).length;
    $('list-sub').textContent = page.count(
      scope.length, thisYear,
      list.length === scope.length ? null : list.length,
      state.type);
  }

  function renderListChrome() {
    var page = PAGES[state.page];
    $('list-title').textContent = page.title();
    $('search').placeholder = page.placeholder();
    $('sort').innerHTML = page.sorts().map(function (s) {
      return '<option value="' + s[0] + '">' + esc(s[1]) + '</option>';
    }).join('');
    $('sort').value = state.sort;
  }

  function renderList(key, type) {
    if (state.page !== key) {
      state.q = ''; state.tag = ''; state.sort = 'date-desc';
      $('search').value = '';
    }
    state.page = key;
    state.type = PAGES[key].hasTypes ? (type || '') : '';
    renderListChrome();
    renderTypebar();
    renderTagbar();
    renderCards();
  }

  function initControls() {
    $('search').addEventListener('input', function (e) {
      state.q = e.target.value.trim();
      renderCards();
    });
    $('sort').addEventListener('change', function (e) {
      state.sort = e.target.value;
      renderCards();
    });
    $('typebar').addEventListener('click', function (e) {
      var btn = e.target.closest('.type-btn');
      if (!btn) return;
      state.type = btn.getAttribute('data-type');
      if (history.replaceState) {
        history.replaceState(null, '', '#/media' + (state.type ? '/' + state.type : ''));
      }
      renderTypebar();
      renderTagbar();
      renderCards();
    });
    $('tagbar').addEventListener('click', function (e) {
      var btn = e.target.closest('.tag-btn');
      if (!btn) return;
      var tag = btn.getAttribute('data-tag');
      state.tag = state.tag === tag ? '' : tag;
      renderTagbar();
      renderCards();
    });
    $('cards').addEventListener('click', function (e) {
      var s = e.target.closest('.spoiler');
      if (s) toggleSpoiler(s);
    });
    $('cards').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var s = e.target.closest('.spoiler');
      if (!s) return;
      e.preventDefault();
      toggleSpoiler(s);
    });
  }

  /* ---------- 路由：#/about、#/travel、#/media、#/media/anime ---------- */
  function currentRoute() {
    var key = (location.hash || '').replace(/^#\/?/, '').split('/')[0] || 'about';
    return PAGES[key] ? key : 'about';
  }

  function markNav(key) {
    var links = $('nav').querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute('data-route') === key) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  }

  function route(keepScroll) {
    var path = (location.hash || '').replace(/^#\/?/, '').split('/');
    var key = currentRoute();

    $('view-about').hidden = key !== 'about';
    $('view-list').hidden = key === 'about';
    if (key !== 'about') renderList(key, path[1]);
    markNav(key);
    if (!keepScroll) window.scrollTo(0, 0);
  }

  /* 切换语言时：重画所有文字，保留当前筛选状态 */
  function renderAll() {
    renderChrome();
    renderAbout();
    if (state.page && currentRoute() !== 'about') {
      renderListChrome();
      renderTypebar();
      renderTagbar();
      renderCards();
    }
  }

  initTheme();
  initLang();
  initControls();
  renderChrome();
  renderAbout();
  window.addEventListener('hashchange', function () { route(false); });
  route(true);
})();
