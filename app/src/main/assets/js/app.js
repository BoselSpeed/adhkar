(function () {
  'use strict';

  var DATA = window.ADHKAR;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var COUNT_KEY = 'adhkar.v3';
  var FAV_KEY = 'adhkar.favs.v2';
  var OLD_FAV_KEY = 'adhkar.favs.v1';
  var THEME_KEY = 'adhkar.theme.v1';
  var LANG_KEY = 'adhkar.lang.v1';
  var POS_KEY = 'adhkar.pos.v2';
  var REM_KEY = 'adhkar.reminders.v1';
  var REM_KEYS = ['morning', 'evening'];
  var SPLIT_CHAPTER = 27; // باب أذكار الصباح والمساء

  /* ===== اللغات: الواجهة عربية أو إنجليزية، ونصوص الأذكار تبقى عربية ===== */
  var I18N = {
    ar: {
      langBtn: 'EN',
      langSwitch: 'التبديل إلى الإنجليزية',
      themeToDark: 'التبديل إلى الأسود',
      themeToLight: 'التبديل إلى الأبيض',
      themeToastDark: 'تم التحويل إلى الأسود',
      themeToastLight: 'تم التحويل إلى الأبيض',
      motionStop: 'إيقاف حركة الزخرفة',
      motionPlay: 'تشغيل حركة الزخرفة',
      dailyReminder: 'التذكير اليومي',
      favTitle: 'المفضلة',
      chaptersTitle: 'أبواب الكتاب',
      homeFoot: 'اضغط على الصفحة مع كل مرة تقولها · للذكر التالي اسحب يسارًا أو اضغط «التالي»',
      backHome: 'رجوع إلى الرئيسية',
      reset: 'إعادة',
      resetAria: 'إعادة العدّ',
      reminderMeta: 'إشعار في الوقت الذي تختاره',
      reminderIntro: 'اختر الوقت الذي يصلك فيه التذكير كل يوم، وأوقفه متى شئت.',
      morningTitle: 'أذكار الصباح',
      eveningTitle: 'أذكار المساء',
      morningBellAria: 'تفعيل تذكير أذكار الصباح',
      eveningBellAria: 'تفعيل تذكير أذكار المساء',
      morningTimeAria: 'وقت تذكير أذكار الصباح',
      eveningTimeAria: 'وقت تذكير أذكار المساء',
      reminderOn: 'تذكير يومي',
      reminderOff: 'التذكير متوقف',
      reminderLabel: 'وقت التذكير',
      reminderNote: 'يصل الإشعار كل يوم في الوقت المحدد.<br>إن لم يصل الإشعار فاسمح به من إعدادات الهاتف.',
      remSubMorning: 'الصباح ',
      remSubEvening: 'المساء ',
      remOffAll: 'غير مفعّل',
      bookmarkAdd: 'إضافة الباب إلى المفضلة',
      bookmarkRemove: 'إزالة الباب من المفضلة',
      favAdded: 'أُضيف إلى المفضلة',
      favRemoved: 'أُزيل من المفضلة',
      complete: '✓ مكتمل',
      favTitleShort: 'المفضلة',
      doneMark: 'تمّ الذكر',
      numAria: 'رقم الذكر في الكتاب',
      donePill: 'تمّ',
      tapHint: 'اضغط للعدّ',
      prev: 'السابق',
      next: 'التالي',
      prevAria: 'الذكر السابق',
      nextAria: 'الذكر التالي',
      swipeHint: 'اسحب يسارًا أو اضغط «التالي» للذكر التالي',
      doneNext: 'تمّ الذكر · اسحب يسارًا أو اضغط «التالي»',
      doneOnly: 'تمّ الذكر',
      lastDhikr: 'هذا آخر ذكر',
      firstDhikr: 'هذا أول ذكر',
      resetToast: 'أُعيد العدّ',
      notifAndroidOnly: 'الإشعارات تعمل داخل تطبيق أندرويد',
      allowNotif: 'اسمح بالإشعارات ليصلك التذكير',
      enableNotifSettings: 'فعّل الإشعارات من إعدادات الهاتف',
      remStopped: 'تم إيقاف التذكير',
      remTimeSaved: 'تم حفظ الوقت',
      remEnabled: 'تم تفعيل التذكير',
      remSaveFail: 'تعذّر حفظ التذكير'
    },
    en: {
      langBtn: 'ع',
      langSwitch: 'Switch to Arabic',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      themeToastDark: 'Dark mode on',
      themeToastLight: 'Light mode on',
      motionStop: 'Pause ornament motion',
      motionPlay: 'Play ornament motion',
      dailyReminder: 'Daily reminder',
      favTitle: 'Favorites',
      chaptersTitle: 'Book chapters',
      homeFoot: 'Tap the page each time you say it · For the next dhikr, swipe left or tap “Next”',
      backHome: 'Back to home',
      reset: 'Reset',
      resetAria: 'Reset count',
      reminderMeta: 'A notification at the time you choose',
      reminderIntro: 'Choose the time you get the reminder each day, and turn it off whenever you want.',
      morningTitle: 'Morning adhkar',
      eveningTitle: 'Evening adhkar',
      morningBellAria: 'Turn on morning adhkar reminder',
      eveningBellAria: 'Turn on evening adhkar reminder',
      morningTimeAria: 'Morning adhkar reminder time',
      eveningTimeAria: 'Evening adhkar reminder time',
      reminderOn: 'Daily reminder',
      reminderOff: 'Reminder is off',
      reminderLabel: 'Reminder time',
      reminderNote: 'The notification comes every day at the set time.<br>If it does not come, allow notifications in your phone settings.',
      remSubMorning: 'Morning ',
      remSubEvening: 'Evening ',
      remOffAll: 'Off',
      bookmarkAdd: 'Add chapter to favorites',
      bookmarkRemove: 'Remove chapter from favorites',
      favAdded: 'Added to favorites',
      favRemoved: 'Removed from favorites',
      complete: '✓ Done',
      favTitleShort: 'Favorites',
      doneMark: 'Dhikr complete',
      numAria: 'Dhikr number in the book',
      donePill: 'Done',
      tapHint: 'Tap to count',
      prev: 'Previous',
      next: 'Next',
      prevAria: 'Previous dhikr',
      nextAria: 'Next dhikr',
      swipeHint: 'Swipe left or tap “Next” for the next dhikr',
      doneNext: 'Done · Swipe left or tap “Next”',
      doneOnly: 'Done',
      lastDhikr: 'This is the last dhikr',
      firstDhikr: 'This is the first dhikr',
      resetToast: 'Count reset',
      notifAndroidOnly: 'Reminders work in the Android app',
      allowNotif: 'Allow notifications to get the reminder',
      enableNotifSettings: 'Turn on notifications in phone settings',
      remStopped: 'Reminder turned off',
      remTimeSaved: 'Time saved',
      remEnabled: 'Reminder turned on',
      remSaveFail: 'Could not save reminder'
    }
  };

  var lang = (function () {
    try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  })();

  function isRtl() { return lang === 'ar'; }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key; }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function num(n) { return lang === 'ar' ? toAr(n) : String(n); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function plain(s) {
    return String(s).replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '').replace(/\s+/g, ' ').trim();
  }
  // بديل عن Element.closest يدعم متصفحات WebView القديمة
  function closest(target, sel) {
    var el = target;
    while (el && el.nodeType === 1) {
      if (el.closest) return el.closest(sel);
      if (el.matches) { if (el.matches(sel)) return el; }
      else if (el.msMatchesSelector && el.msMatchesSelector(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }
  function countLabel(n) {
    if (lang === 'ar') {
      if (n === 1) return 'ذكر واحد';
      if (n === 2) return 'ذكران';
      if (n >= 3 && n <= 10) return toAr(n) + ' أذكار';
      return toAr(n) + ' ذكرًا';
    }
    return n === 1 ? '1 dhikr' : n + ' adhkar';
  }

  /* ===== تجهيز الكتاب والأقسام ===== */
  var BOOK = [];
  var CHAPTERS = [];
  var BY_ID = {};
  var BY_CH = {};
  var MAX_ID = 0;

  DATA.chapters.forEach(function (ch) {
    var items = ch.items.map(function (it) {
      var o = { id: it.id, c: it.c, t: it.t, ch: ch.n, chTitle: ch.title };
      BOOK.push(o);
      BY_ID[it.id] = o;
      if (it.id > MAX_ID) MAX_ID = it.id;
      return o;
    });
    CHAPTERS.push({ n: ch.n, title: ch.title, items: items });
    BY_CH[ch.n] = true;
  });

  function sectionItems(list) {
    var out = [];
    (list || []).forEach(function (it) {
      var b = BY_ID[it.id];
      if (!b) return;
      out.push({ id: it.id, c: it.c || b.c, t: it.t || b.t, ch: b.ch, chTitle: b.chTitle });
    });
    return out;
  }

  var COLLECTIONS = {
    morning: { key: 'morning', title: 'أذكار الصباح', items: sectionItems(DATA.morning) },
    evening: { key: 'evening', title: 'أذكار المساء', items: sectionItems(DATA.evening) }
  };
  CHAPTERS.forEach(function (ch) {
    var key = 'ch' + ch.n;
    COLLECTIONS[key] = { key: key, title: ch.title, num: ch.n, items: ch.items };
  });

  /* ===== عناصر الصفحة ===== */
  var homeEl = $('#home');
  var readerEl = $('#reader');
  var remindersEl = $('#reminders');
  var viewport = $('#viewport');
  var chapterList = $('#chapterList');
  var favList = $('#favList');
  var favHead = $('#favHead');
  var favSep = $('#favSep');
  var readerTitle = $('#readerTitle');
  var readerMeta = $('#readerMeta');
  var secBar = $('#secBar');
  var resetBtn = $('#resetBtn');
  var toastEl = $('#toast');
  var toastTimer = 0;

  /* ===== الحالة ===== */
  // المفضلة الآن أبواب (أرقام الفصول)؛ ننقل نجمة الأذكار القديمة إلى أبوابها
  var favs = (function () {
    try {
      var a = JSON.parse(localStorage.getItem(FAV_KEY) || 'null');
      if (Array.isArray(a)) {
        var clean = [];
        a.forEach(function (n) {
          n = parseInt(n, 10);
          if (BY_CH[n] && clean.indexOf(n) < 0) clean.push(n);
        });
        clean.sort(function (x, y) { return x - y; });
        return clean;
      }
      var old = JSON.parse(localStorage.getItem(OLD_FAV_KEY) || '[]');
      if (Array.isArray(old) && old.length) {
        var out = [];
        old.forEach(function (id) {
          var it = BY_ID[id];
          if (it && out.indexOf(it.ch) < 0) out.push(it.ch);
        });
        out.sort(function (x, y) { return x - y; });
        localStorage.setItem(FAV_KEY, JSON.stringify(out));
        localStorage.removeItem(OLD_FAV_KEY);
        return out;
      }
    } catch (e) {}
    return [];
  })();
  var pos = (function () {
    try {
      var o = JSON.parse(localStorage.getItem(POS_KEY) || '{}');
      if (o && typeof o === 'object') return o;
    } catch (e) {}
    return {};
  })();
  var theme = (function () {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
  })();

  function zeroCounts() {
    var a = [], i;
    for (i = 0; i <= MAX_ID; i++) a.push(0);
    return a;
  }
  var day = today();
  var staleStore = false;
  var counts = (function () {
    var arr = zeroCounts();
    try {
      var s = JSON.parse(localStorage.getItem(COUNT_KEY) || 'null');
      if (!s || s.date !== day || !Array.isArray(s.counts)) {
        if (s && s.date !== day) staleStore = true;
        return arr;
      }
      for (var i = 1; i <= MAX_ID; i++) {
        var item = BY_ID[i];
        if (!item) continue;
        var v = parseInt(s.counts[i], 10) || 0;
        arr[i] = clamp(v, 0, item.c);
      }
    } catch (e) {}
    return arr;
  })();

  function saveCounts() {
    try { localStorage.setItem(COUNT_KEY, JSON.stringify({ date: day, counts: counts })); } catch (e) {}
  }
  if (staleStore) saveCounts();
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {}
  }
  function savePos() {
    try { localStorage.setItem(POS_KEY, JSON.stringify(pos)); } catch (e) {}
  }

  // تصفير الأعداد تلقائيًا عند دخول يوم جديد (حتى لو بقي التطبيق مفتوحًا)
  function ensureToday() {
    var t0 = today();
    if (t0 === day) return false;
    day = t0;
    counts = zeroCounts();
    saveCounts();
    return true;
  }

  /* ===== الوضع: أبيض / أسود ===== */
  function applyTheme() {
    var dark = theme === 'dark';
    var root = document.documentElement;
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    var meta = document.getElementById('themeColor');
    if (meta) meta.setAttribute('content', dark ? '#000000' : '#ffffff');
    $$('.theme-btn').forEach(function (b) {
      b.checked = !dark;
      b.setAttribute('aria-label', dark ? t('themeToLight') : t('themeToDark'));
    });
    if (window.Android && window.Android.setChrome) {
      try { window.Android.setChrome(dark); } catch (e) {}
    }
  }

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    applyTheme();
    haptic(10);
    toast(theme === 'dark' ? t('themeToastDark') : t('themeToastLight'));
  }

  function haptic(ms) {
    if (window.Android && window.Android.vibrate) {
      try { window.Android.vibrate(ms); return; } catch (e) {}
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (e) {}
    }
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1900);
  }

  /* ===== الإحصاءات والمفضلة ===== */
  function isFav(ch) { return favs.indexOf(ch) >= 0; }

  function getItems(key) {
    return COLLECTIONS[key] ? COLLECTIONS[key].items : [];
  }

  function stats(key) {
    var items = getItems(key);
    var done = 0, total = 0, itemsDone = 0;
    for (var i = 0; i < items.length; i++) {
      var n = counts[items[i].id] || 0;
      done += n;
      total += items[i].c;
      if (n >= items[i].c) itemsDone++;
    }
    return { done: done, total: total, p: total ? done / total : 0, itemsDone: itemsDone, itemsTotal: items.length };
  }

  /* ===== الرئيسية: بطاقة لكل باب ===== */
  /* علامة الحفظ على البطاقات
     From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/hard-liger-45
     MIT License, Copyright (c) elijahgummer (Elijah W Gummer) */
  var BOOKMARK_SVG = '<svg class="bookmark-toggle__icon" viewBox="0 0 10 22" xmlns="http://www.w3.org/2000/svg" height="24" width="24" aria-hidden="true"><g fill-rule="evenodd" fill="none"><g transform="translate(-265 -2679)" fill="#242424"><g fill="#242424" transform="translate(56 160)"><path fill="#242424" d="M219 2521v16.998c0 .891-1.077 1.337-1.707.707l-2.586-2.586a1 1 0 0 0-1.414 0l-2.586 2.586c-.63.63-1.707.184-1.707-.707V2521a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2"></path></g></g></g></svg>';

  function bookmarkBtn(n) {
    var on = isFav(n);
    return '' +
      '<label class="bookmark-toggle">' +
        '<input type="checkbox" class="bookmark-toggle__input" data-star="' + n + '"' + (on ? ' checked' : '') +
          ' aria-label="' + (on ? t('bookmarkRemove') : t('bookmarkAdd')) + '">' +
        BOOKMARK_SVG +
        '<span class="bookmark-toggle__shimmer" aria-hidden="true"></span>' +
      '</label>';
  }

  function splitBtn(key, name) {
    return '' +
      '<button type="button" class="split-btn" data-open="' + key + '" data-stat-key="' + key + '">' +
        '<span class="split-name"><bdi>' + name + '</bdi></span>' +
        '<span class="sc-meta"><span class="sc-count"></span><span class="sc-prog"></span></span>' +
        '<span class="sc-bar"><i></i></span>' +
      '</button>';
  }

  function cardHTML(ch) {
    if (ch.n === SPLIT_CHAPTER) {
      return '' +
        '<div class="split-card">' +
          '<span class="sc-num">' + num(ch.n) + '</span>' +
          '<div class="sc-body">' +
            '<div class="split-head">' +
              '<span class="sc-title"><bdi>' + ch.title + '</bdi></span>' +
              bookmarkBtn(ch.n) +
            '</div>' +
            '<div class="split-btns">' +
              splitBtn('morning', 'أذكار الصباح') +
              splitBtn('evening', 'أذكار المساء') +
            '</div>' +
          '</div>' +
        '</div>';
    }
    var key = 'ch' + ch.n;
    return '' +
      '<div class="section-card">' +
        '<button type="button" class="sc-main" data-open="' + key + '" data-stat-key="' + key + '">' +
          '<span class="sc-num">' + num(ch.n) + '</span>' +
          '<span class="sc-body">' +
            '<span class="sc-title"><bdi>' + ch.title + '</bdi></span>' +
            '<span class="sc-meta"><span class="sc-count"></span><span class="sc-prog"></span></span>' +
            '<span class="sc-bar"><i></i></span>' +
          '</span>' +
        '</button>' +
        bookmarkBtn(ch.n) +
      '</div>';
  }

  // الأبواب المفضلة تنتقل إلى الأعلى، ثم خط فاصل، ثم بقية أبواب الكتاب
  function buildHome() {
    var favHtml = '', restHtml = '';
    CHAPTERS.forEach(function (ch) {
      if (isFav(ch.n)) favHtml += cardHTML(ch);
      else restHtml += cardHTML(ch);
    });
    favHead.hidden = favSep.hidden = favList.hidden = !favHtml;
    favList.innerHTML = favHtml;
    chapterList.innerHTML = restHtml;
    var bm = $('#bookMeta');
    if (bm) {
      bm.textContent = lang === 'ar'
        ? toAr(CHAPTERS.length) + ' بابًا · ' + toAr(BOOK.length) + ' ذكرًا'
        : CHAPTERS.length + ' chapters · ' + BOOK.length + ' adhkar';
    }
  }

  function paintCard(root, key) {
    var s = stats(key);
    var bar = $('.sc-bar i', root);
    var prog = $('.sc-prog', root);
    var count = $('.sc-count', root);
    if (bar) bar.style.width = (s.p * 100) + '%';
    if (count) count.textContent = countLabel(s.itemsTotal);
    if (prog) prog.textContent = (s.itemsTotal && s.itemsDone >= s.itemsTotal)
      ? t('complete')
      : (lang === 'ar' ? toAr(Math.round(s.p * 100)) + '٪' : Math.round(s.p * 100) + '%');
  }

  function updateHome() {
    ensureToday();
    $$('[data-stat-key]').forEach(function (el) {
      paintCard(el, el.getAttribute('data-stat-key'));
    });
  }

  /* ===== القارئ ===== */
  var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';

  var view = 'home';
  var curKey = null;
  var order = [];
  var cur = 0;
  var currentItem = null;
  var currentEl = null;
  var pageSeq = 0;
  var animating = false;
  var drag = null;
  var suppressClickUntil = 0;
  var hinted = false;

  function countOf(item) { return clamp(counts[item.id] || 0, 0, item.c); }

  function pageHTML(item, idx, total) {
    var n = countOf(item);
    var foot;
    if (item.c <= 10) {
      var pips = '';
      for (var k = 0; k < item.c; k++) pips += '<i class="pip' + (k < n ? ' on' : '') + '"></i>';
      foot = '<div class="pips" aria-hidden="true">' + pips + '</div>';
    } else {
      foot = '<div class="minibar" aria-hidden="true"><i style="width:' + (n / item.c * 100) + '%"></i></div>';
    }
    // في العربية: السابق على اليمين والتالي على اليسار. في الإنجليزية: العكس.
    var chevPrev = isRtl() ? CHEV_R : CHEV_L;
    var chevNext = isRtl() ? CHEV_L : CHEV_R;
    return '' +
      '<div class="page-scroll">' +
        '<div class="page-in">' +
          '<div class="page-top">' +
            '<span class="page-ch">' + num(item.ch) + ' · <bdi>' + item.chTitle + '</bdi></span>' +
            '<span class="done-mark" role="img" aria-label="' + t('doneMark') + '">' + CHECK_SVG + '</span>' +
            '<span class="page-num" aria-label="' + t('numAria') + '">' + num(item.id) + '</span>' +
          '</div>' +
          '<p class="dhikr-text">' + item.t + '</p>' +
        '</div>' +
      '</div>' +
      '<footer class="page-foot">' +
        '<div class="count-row">' +
          '<span class="dhikr-count"><b class="c-now">' + num(n) + '</b><span class="c-sep">/</span><span class="c-total">' + num(item.c) + '</span></span>' +
          '<span class="done-pill">' + CHECK_SVG + t('donePill') + '</span>' +
          '<span class="tap-hint">' + t('tapHint') + '</span>' +
        '</div>' +
        foot +
        '<div class="page-nav">' +
          '<button type="button" class="nav-btn" data-act="prev"' + (idx <= 0 ? ' disabled' : '') + ' aria-label="' + t('prevAria') + '">' + chevPrev + t('prev') + '</button>' +
          '<span class="page-pos">' + num(idx + 1) + ' / ' + num(total) + '</span>' +
          '<button type="button" class="nav-btn" data-act="next"' + (idx >= total - 1 ? ' disabled' : '') + ' aria-label="' + t('nextAria') + '">' + t('next') + chevNext + '</button>' +
        '</div>' +
      '</footer>';
  }

  function makePage(item, idx, total) {
    var el = document.createElement('article');
    var n = countOf(item);
    el.className = 'page' + (n >= item.c ? ' done' : '') + (n > 0 && n < item.c ? ' started' : '');
    el.setAttribute('data-id', item.id);
    el.setAttribute('data-idx', idx);
    el.innerHTML = pageHTML(item, idx, total);
    return el;
  }

  function rememberPos() {
    if (curKey && currentItem) {
      pos[curKey] = currentItem.id;
      savePos();
    }
  }

  function updateReaderMeta() {
    readerMeta.textContent = num(cur + 1) + ' / ' + num(order.length);
    secBar.style.width = (order.length ? ((cur + 1) / order.length * 100) : 0) + '%';
  }

  function renderCurrent() {
    pageSeq++;
    drag = null;
    animating = false;
    var item = order[cur];
    if (!item) return;
    currentItem = item;
    viewport.innerHTML = '';
    currentEl = makePage(item, cur, order.length);
    currentEl.style.transform = 'translateX(0)';
    viewport.appendChild(currentEl);
    rememberPos();
    updateReaderMeta();
  }

  function leaveReader() {
    pageSeq++;
    drag = null;
    animating = false;
    viewport.innerHTML = '';
    currentEl = null;
    currentItem = null;
  }

  function showView(v) {
    view = v;
    document.body.classList.toggle('in-reader', v === 'reader');
    if (toastEl) toastEl.classList.remove('show');
    homeEl.hidden = v !== 'home';
    readerEl.hidden = v !== 'reader';
    remindersEl.hidden = v !== 'reminders';
    window.scrollTo(0, 0);
  }

  function readerTitleFor(key) {
    if (key === 'morning') return t('morningTitle');
    if (key === 'evening') return t('eveningTitle');
    var col = COLLECTIONS[key];
    return col ? (col.num ? plain(col.title) : col.title) : '';
  }

  function openCollection(key, startId) {
    var col = COLLECTIONS[key];
    if (!col) return false;
    ensureToday();
    leaveReader();
    curKey = key;
    order = getItems(key);
    if (!order.length) { curKey = null; return false; }
    var want = (startId !== undefined && startId !== null) ? startId : pos[key];
    var idx = 0;
    if (want) {
      for (var i = 0; i < order.length; i++) {
        if (order[i].id === want) { idx = i; break; }
      }
    }
    cur = idx;
    readerTitle.textContent = readerTitleFor(key);
    showView('reader');
    renderCurrent();
    updateHome();
    if (!hinted && order.length > 1) {
      hinted = true;
      var k = key;
      setTimeout(function () {
        if (view === 'reader' && curKey === k) toast(t('swipeHint'));
      }, 600);
    }
    return true;
  }

  function goHome() {
    leaveReader();
    showView('home');
    updateHome();
  }

  /* ===== العدّ ===== */
  function countTap() {
    if (!currentItem || !currentEl) return;
    if (ensureToday()) renderCurrent();
    var item = currentItem;
    var el = currentEl;
    var n = countOf(item);
    if (n >= item.c) return;
    n += 1;
    counts[item.id] = n;
    saveCounts();

    var done = n >= item.c;
    var now = $('.c-now', el);
    if (now) {
      now.textContent = num(n);
      now.classList.remove('pop');
      void now.offsetWidth;
      now.classList.add('pop');
    }
    el.classList.toggle('started', n > 0 && !done);
    el.classList.toggle('done', done);
    $$('.pip', el).forEach(function (p, k) { p.classList.toggle('on', k < n); });
    var bar = $('.minibar > i', el);
    if (bar) bar.style.width = (n / item.c * 100) + '%';

    if (done) {
      el.classList.remove('just-done');
      void el.offsetWidth;
      el.classList.add('just-done');
      setTimeout(function () { el.classList.remove('just-done'); }, 650);
      haptic(30);
      toast(cur < order.length - 1 ? t('doneNext') : t('doneOnly'));
    } else {
      haptic(9);
    }
  }

  // علامة الحفظ على الباب: الباب المفضّل ينتقل إلى أعلى الرئيسية
  function toggleFav(n) {
    if (!BY_CH[n]) return;
    var wasFav = isFav(n);
    if (wasFav) favs.splice(favs.indexOf(n), 1);
    else {
      favs.push(n);
      favs.sort(function (a, b) { return a - b; });
    }
    saveFavs();
    haptic(14);
    buildHome();
    updateHome();
    toast(wasFav ? t('favRemoved') : t('favAdded'));
  }

  function doReset() {
    if (view !== 'reader' || !curKey) return;
    COLLECTIONS[curKey].items.forEach(function (it) { counts[it.id] = 0; });
    saveCounts();
    renderCurrent();
    updateHome();
    haptic(15);
    toast(t('resetToast'));
  }


  /* ===== التنقل بين الصفحات: إلى اليسار = التالي دائمًا (اتجاه القراءة) ===== */
  function startPreview(dir) {
    var ni = cur + dir;
    if (ni < 0 || ni >= order.length) return;
    var W = viewport.clientWidth || 1;
    var ne = makePage(order[ni], ni, order.length);
    ne.style.transition = 'none';
    ne.style.transform = 'translateX(' + (dir > 0 ? W : -W) + 'px)';
    viewport.appendChild(ne);
    drag.neighbor = ne;
  }

  function settle(dir, go) {
    var W = viewport.clientWidth || 1;
    var ne = dir.neighbor;
    var mySeq = ++pageSeq;
    animating = true;
    if (go && ne) {
      currentEl.style.transition = 'transform .26s cubic-bezier(.2,.8,.2,1)';
      currentEl.style.transform = 'translateX(' + (go > 0 ? -W : W) + 'px)';
      ne.style.transition = 'transform .26s cubic-bezier(.2,.8,.2,1)';
      ne.style.transform = 'translateX(0)';
      var old = currentEl;
      var newIdx = cur + go;
      setTimeout(function () {
        if (mySeq !== pageSeq) return;
        if (old.parentNode) old.parentNode.removeChild(old);
        cur = newIdx;
        currentItem = order[cur];
        currentEl = ne;
        currentEl.style.transition = '';
        currentEl.style.transform = '';
        rememberPos();
        updateReaderMeta();
        animating = false;
      }, 270);
    } else {
      currentEl.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1)';
      currentEl.style.transform = 'translateX(0)';
      if (ne) {
        ne.style.transition = 'transform .24s cubic-bezier(.2,.8,.2,1)';
        ne.style.transform = 'translateX(' + (dir.dir > 0 ? W : -W) + 'px)';
        setTimeout(function () {
          if (mySeq !== pageSeq) return;
          if (ne.parentNode) ne.parentNode.removeChild(ne);
          animating = false;
        }, 250);
      } else {
        setTimeout(function () { if (mySeq === pageSeq) animating = false; }, 250);
      }
      if (Math.abs(dir.dx) > Math.max(56, W * 0.18)) {
        toast(dir.dir > 0 ? t('lastDhikr') : t('firstDhikr'));
      }
    }
  }

  function slide(dir) {
    if (view !== 'reader' || animating || !currentEl) return;
    var ni = cur + dir;
    if (ni < 0 || ni >= order.length) {
      toast(dir > 0 ? t('lastDhikr') : t('firstDhikr'));
      return;
    }
    var W = viewport.clientWidth || 1;
    var mySeq = ++pageSeq;
    animating = true;
    var ne = makePage(order[ni], ni, order.length);
    ne.style.transition = 'none';
    ne.style.transform = 'translateX(' + (dir > 0 ? W : -W) + 'px)';
    viewport.appendChild(ne);
    currentEl.style.transition = 'none';
    void ne.offsetWidth;
    currentEl.style.transition = 'transform .26s cubic-bezier(.2,.8,.2,1)';
    ne.style.transition = 'transform .26s cubic-bezier(.2,.8,.2,1)';
    currentEl.style.transform = 'translateX(' + (dir > 0 ? -W : W) + 'px)';
    ne.style.transform = 'translateX(0)';
    var old = currentEl;
    setTimeout(function () {
      if (mySeq !== pageSeq) return;
      if (old.parentNode) old.parentNode.removeChild(old);
      cur = ni;
      currentItem = order[cur];
      currentEl = ne;
      currentEl.style.transition = '';
      currentEl.style.transform = '';
      rememberPos();
      updateReaderMeta();
      animating = false;
    }, 270);
  }

  /* ===== اللمس والسحب: إلى اليسار = التالي، وإلى اليمين = السابق ===== */
  function dragStart(id, x, y, target) {
    if (view !== 'reader' || animating) return;
    drag = {
      id: id, x0: x, y0: y, t0: Date.now(), axis: null, dx: 0, dy: 0,
      dir: 1, moved: false, neighbor: null, target: target, captured: false
    };
  }

  function dragMove(id, x, y, ev) {
    if (!drag || id !== drag.id) return;
    var dx = x - drag.x0;
    var dy = y - drag.y0;
    if (!drag.axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        drag.axis = 'x';
        drag.dir = dx < 0 ? 1 : -1;
        drag.moved = true;
        suppressClickUntil = Date.now() + 450;
        if (ev && ev.pointerId !== undefined && !drag.captured) {
          drag.captured = true;
          try { viewport.setPointerCapture(ev.pointerId); } catch (err) {}
        }
        startPreview(drag.dir);
        if (currentEl) currentEl.style.transition = 'none';
      } else {
        drag.axis = 'y';
        drag.moved = true;
        return;
      }
    }
    if (drag.axis !== 'x') return;
    var W = viewport.clientWidth || 1;
    var ni = cur + drag.dir;
    var edge = !(ni >= 0 && ni < order.length);
    var d = edge ? dx * 0.28 : dx;
    drag.dx = d;
    if (currentEl) currentEl.style.transform = 'translateX(' + d + 'px)';
    if (drag.neighbor) {
      drag.neighbor.style.transform = 'translateX(' + (drag.dir > 0 ? d + W : d - W) + 'px)';
    }
    if (ev && ev.cancelable) ev.preventDefault();
  }

  function isActionTarget(target) {
    return !!closest(target, '[data-act]');
  }

  function dragEnd(id, cancelled) {
    if (!drag || id !== drag.id) return;
    var d = drag;
    drag = null;
    if (d.axis === 'x') {
      suppressClickUntil = Date.now() + 120;
      var W = viewport.clientWidth || 1;
      var th = Math.max(56, W * 0.18);
      var quick = (Date.now() - d.t0) < 280 && Math.abs(d.dx) > 26;
      var ni = cur + d.dir;
      var valid = ni >= 0 && ni < order.length;
      var go = (!cancelled && (Math.abs(d.dx) > th || quick) && valid) ? d.dir : 0;
      settle(d, go);
    } else if (d.moved) {
      suppressClickUntil = Date.now() + 90;
    } else if (!cancelled && view === 'reader' && !animating && !isActionTarget(d.target)) {
      // لمسة سريعة: نعدّ مباشرة عند رفع الإصبع (أسرع وأدق من انتظار حدث click)
      suppressClickUntil = Date.now() + 420;
      countTap();
    }
  }

  if (window.PointerEvent) {
    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragStart(e.pointerId, e.clientX, e.clientY, e.target);
    });
    window.addEventListener('pointermove', function (e) { dragMove(e.pointerId, e.clientX, e.clientY, e); });
    window.addEventListener('pointerup', function (e) { dragEnd(e.pointerId, false); });
    window.addEventListener('pointercancel', function (e) { dragEnd(e.pointerId, true); });
  } else {
    // متصفحات WebView القديمة التي لا تدعم Pointer Events
    viewport.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      var tt = e.touches[0];
      dragStart(tt.identifier, tt.clientX, tt.clientY, e.target);
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (!drag) return;
      for (var i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === drag.id) {
          dragMove(drag.id, e.touches[i].clientX, e.touches[i].clientY, e);
          return;
        }
      }
    }, { passive: false });
    window.addEventListener('touchend', function () {
      if (drag) dragEnd(drag.id, false);
    });
    window.addEventListener('touchcancel', function () {
      if (drag) dragEnd(drag.id, true);
    });
  }

  viewport.addEventListener('click', function (e) {
    if (view !== 'reader' || animating) return;
    if (Date.now() < suppressClickUntil) return;
    var btn = closest(e.target, '[data-act]');
    if (btn) {
      var act = btn.getAttribute('data-act');
      if (act === 'prev') slide(-1);
      else if (act === 'next') slide(1);
      return;
    }
    countTap();
  });

  document.addEventListener('keydown', function (e) {
    if (view !== 'reader') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); slide(isRtl() ? 1 : -1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); slide(isRtl() ? -1 : 1); }
  });

  /* ===== التذكير اليومي ===== */
  var remState = {
    morning: { on: true, hour: 7, minute: 0 },
    evening: { on: true, hour: 18, minute: 0 }
  };
  var remOn = { morning: $('#rem-morning-on'), evening: $('#rem-evening-on') };
  var remTime = { morning: $('#rem-morning-time'), evening: $('#rem-evening-time') };

  function parseTime(v) {
    var m = /^(\d{1,2}):(\d{2})/.exec(v || '');
    if (!m) return null;
    var h = parseInt(m[1], 10), mi = parseInt(m[2], 10);
    if (isNaN(h) || isNaN(mi) || h < 0 || h > 23 || mi < 0 || mi > 59) return null;
    return { hour: h, minute: mi };
  }

  function formatTime(h, m) {
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    if (lang === 'ar') return toAr(h12) + ':' + toAr(pad2(m)) + ' ' + (h < 12 ? 'ص' : 'م');
    return h12 + ':' + pad2(m) + ' ' + (h < 12 ? 'AM' : 'PM');
  }

  function loadReminders() {
    var src = null;
    if (window.Android && window.Android.getReminders) {
      try { src = JSON.parse(window.Android.getReminders()); } catch (e) { src = null; }
    }
    if (!src) {
      try { src = JSON.parse(localStorage.getItem(REM_KEY) || 'null'); } catch (e) { src = null; }
    }
    REM_KEYS.forEach(function (k) {
      var s = src && src[k];
      var d = remState[k];
      if (!s || typeof s !== 'object') return;
      d.on = !!s.on;
      var h = parseInt(s.hour, 10), m = parseInt(s.minute, 10);
      if (!isNaN(h) && h >= 0 && h <= 23) d.hour = h;
      if (!isNaN(m) && m >= 0 && m <= 59) d.minute = m;
    });
  }

  function paintReminders() {
    REM_KEYS.forEach(function (k) {
      if (remOn[k]) remOn[k].checked = remState[k].on;
      if (remTime[k]) remTime[k].value = pad2(remState[k].hour) + ':' + pad2(remState[k].minute);
      var card = remindersEl.querySelector('.rem-card[data-key="' + k + '"]');
      if (card) card.classList.toggle('off', !remState[k].on);
      var state = document.getElementById('rem-' + k + '-state');
      if (state) state.textContent = remState[k].on ? t('reminderOn') : t('reminderOff');
    });
    var sub = $('#reSub');
    if (sub) {
      var parts = [];
      REM_KEYS.forEach(function (k) {
        if (remState[k].on) {
          parts.push((k === 'morning' ? t('remSubMorning') : t('remSubEvening')) + formatTime(remState[k].hour, remState[k].minute));
        }
      });
      sub.textContent = parts.length ? parts.join(' · ') : t('remOffAll');
    }
  }

  function saveReminder(k, timeChanged) {
    var st = remState[k];
    if (!(window.Android && window.Android.setReminder)) {
      try { localStorage.setItem(REM_KEY, JSON.stringify(remState)); } catch (e) {}
      toast(t('notifAndroidOnly'));
      return;
    }
    var res = 'error';
    try { res = String(window.Android.setReminder(k, st.on, st.hour, st.minute)); } catch (e) { res = 'error'; }
    if (res === 'needPermission') toast(t('allowNotif'));
    else if (res === 'blocked') toast(t('enableNotifSettings'));
    else if (res === 'ok') {
      if (!st.on) toast(t('remStopped'));
      else toast(timeChanged ? t('remTimeSaved') : t('remEnabled'));
    } else toast(t('remSaveFail'));
  }

  function openReminders() {
    leaveReader();
    loadReminders();
    paintReminders();
    showView('reminders');
  }

  REM_KEYS.forEach(function (k) {
    if (remOn[k]) {
      remOn[k].addEventListener('change', function () {
        remState[k].on = remOn[k].checked;
        paintReminders();
        haptic(9);
        saveReminder(k, false);
      });
    }
    if (remTime[k]) {
      remTime[k].addEventListener('change', function () {
        var tt = parseTime(remTime[k].value);
        if (!tt) { paintReminders(); return; }
        remState[k].hour = tt.hour;
        remState[k].minute = tt.minute;
        paintReminders();
        saveReminder(k, true);
      });
    }
  });

  window.__notifyPermission = function (granted) {
    toast(granted ? t('remEnabled') : t('enableNotifSettings'));
  };

  /* ===== زر الرجوع في الهاتف ===== */
  window.__back = function () {
    if (view === 'reminders') { goHome(); return true; }
    if (view === 'reader') { goHome(); return true; }
    return false;
  };

  /* فتح قسم مباشرة (عند الضغط على الإشعار) */
  window.__open = function (key) {
    if (!COLLECTIONS[key]) return false;
    return openCollection(key);
  };

  /* ===== حركة زخرفة الرئيسية: مقدمة ثم تنفّس، مع إيقاف مؤقت ===== */
  var homeHead = $('#home .home-head');
  var motionBtn = $('#motionBtn');
  var heroLogo = homeHead ? $('.hero-logo', homeHead) : null;
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var motionPaused = false;

  function paintMotion() {
    if (!homeHead || !motionBtn) return;
    homeHead.classList.toggle('motion-paused', motionPaused);
    motionBtn.setAttribute('aria-pressed', motionPaused ? 'true' : 'false');
    motionBtn.setAttribute('aria-label', motionPaused ? t('motionPlay') : t('motionStop'));
  }
  if (homeHead && motionBtn) {
    if (reduceMotion && reduceMotion.matches) homeHead.classList.remove('motion-intro');
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      paintMotion();
      haptic(10);
    });
    if (heroLogo) {
      heroLogo.addEventListener('animationend', function (e) {
        if (e.animationName === 'heroIn') homeHead.classList.remove('motion-intro');
      });
    }
    paintMotion();
  }

  /* ===== اللغة: تحديث النصوص والاتجاه ===== */
  function applyLanguage() {
    var root = document.documentElement;
    var rtl = isRtl();
    root.setAttribute('lang', rtl ? 'ar' : 'en');
    root.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (I18N[lang][k] !== undefined) el.innerHTML = I18N[lang][k];
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (I18N[lang][k] !== undefined) el.setAttribute('aria-label', I18N[lang][k]);
    });
    $$('.lang-btn').forEach(function (b) {
      b.textContent = t('langBtn');
      b.setAttribute('aria-label', t('langSwitch'));
    });
    if (window.Android && window.Android.setLang) {
      try { window.Android.setLang(lang); } catch (e) {}
    }
    applyTheme();
    paintMotion();
    buildHome();
    updateHome();
    paintReminders();
    if (view === 'reader' && currentItem) {
      readerTitle.textContent = readerTitleFor(curKey);
      renderCurrent();
    }
  }

  function toggleLang() {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    hinted = false;
    applyLanguage();
    haptic(10);
    toast(lang === 'en' ? 'English interface' : 'الواجهة بالعربية');
  }

  /* ===== الأحداث ===== */
  document.addEventListener('click', function (e) {
    if (view !== 'home') return;
    var s = closest(e.target, '[data-star]');
    if (s) { toggleFav(parseInt(s.getAttribute('data-star'), 10)); return; }
    var b = closest(e.target, '[data-open]');
    if (b) openCollection(b.getAttribute('data-open'));
  });
  $('#backBtn').addEventListener('click', goHome);
  resetBtn.addEventListener('click', doReset);
  $('#remindersBtn').addEventListener('click', openReminders);
  $('#remBackBtn').addEventListener('click', goHome);
  $$('.theme-btn').forEach(function (b) {
    b.addEventListener('click', toggleTheme);
  });
  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', toggleLang);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    if (ensureToday()) {
      updateHome();
      if (view === 'reader' && currentItem) renderCurrent();
    }
  });

  loadReminders();
  applyLanguage();
})();
