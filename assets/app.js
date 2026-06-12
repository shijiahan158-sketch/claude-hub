/* ============================================================
   claude-hub · shared app shell
   ============================================================ */
(function () {
  "use strict";

  /* ---------- SVG icon set (Lucide-style, stroke) ---------- */
  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    arrowR: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowL: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2C6.5 2 2 6 2 11c0 4 3 7 7 7 1 0 2-1 2-2 0-.5-.2-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H14c3.3 0 6-2.7 6-6 0-3.9-3.6-7-8-7z"/>',
    flame: '<path d="M12 2c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1 .3-1.8.8-2.5C9 9 9 7 12 2z"/><path d="M12 22a6 6 0 0 0 6-6c0-2-1-3.5-2-5 .2 3-2 4-2 4 .3-2-1-4-2-5 .5 2.5-1.5 3.5-1.5 6A4.5 4.5 0 0 0 12 22z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    head: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 16a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/><path d="M3 16a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    trophy: '<path d="M6 9a6 6 0 0 0 12 0V4H6z"/><path d="M6 5H3v2a3 3 0 0 0 3 3"/><path d="M18 5h3v2a3 3 0 0 1-3 3"/><line x1="12" y1="15" x2="12" y2="19"/><line x1="8" y1="22" x2="16" y2="22"/><line x1="12" y1="19" x2="12" y2="22"/>',
    chart: '<line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="11" width="3" height="6"/><rect x="11" y="7" width="3" height="10"/><rect x="16" y="13" width="3" height="4"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
    star: '<polygon points="12 2 15 9 22 9.5 17 14.5 18.5 21.5 12 17.5 5.5 21.5 7 14.5 2 9.5 9 9 12 2"/>'
  };
  function svg(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }

  /* ---------- exam config ---------- */
  var EXAMS = {
    cet4:  { label: '英语四级', short: 'CET-4', date: '2026-06-13', color: '#2563eb' },
    cet6:  { label: '英语六级', short: 'CET-6', date: '2026-06-13', color: '#0e7490' },
    ielts: { label: '雅思 IELTS', short: 'IELTS', date: '2026-07-11', color: '#059669' }
  };
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function curExam() {
    var e = qs('exam') || localStorage.getItem('ch-exam') || 'cet6';
    if (!EXAMS[e]) e = 'cet6';
    localStorage.setItem('ch-exam', e);
    return e;
  }
  function daysTo(dateStr) {
    var t = new Date(dateStr + 'T09:00:00');
    var diff = Math.ceil((t - new Date()) / 86400000);
    return diff;
  }

  /* ---------- theme ---------- */
  var TKEY = 'ch-theme';
  function applyTheme(mode) {
    if (mode === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem(TKEY, mode); } catch (e) {}
  }
  function curTheme() { return localStorage.getItem(TKEY) || 'light'; }

  /* ---------- nav ---------- */
  var NAV = [
    { id: 'home', label: '首页', href: 'index.html', icon: 'home' },
    { id: 'dashboard', label: '备考中心', href: 'dashboard.html', icon: 'grid' },
    { id: 'study', label: '背单词', href: 'study.html', icon: 'book' },
    { id: 'words', label: '词表', href: 'words.html', icon: 'list' },
    { id: 'tests', label: '题库模考', href: 'tests.html', icon: 'target' },
    { id: 'notebook', label: '笔记本', href: 'notebook.html', icon: 'edit' }
  ];

  function mountChrome(active) {
    var ex = curExam();
    // header
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (n.id === active ? 'active' : '') + '">' + svg(n.icon, 'icon-sm') + n.label + '</a>';
    }).join('');
    var nav = document.createElement('header');
    nav.className = 'nav';
    nav.innerHTML =
      '<div class="nav-in">' +
        '<a class="brand" href="index.html"><span class="logo">' + svg('spark') + '</span>claude<b>hub</b></a>' +
        '<nav class="nav-links" aria-label="主导航">' + links + '</nav>' +
        '<div class="nav-right">' +
          '<a class="btn btn-primary btn-sm" href="dashboard.html?exam=' + ex + '">开始备考</a>' +
          '<button class="icon-btn nav-toggle" id="navToggle" aria-label="菜单">' + svg('menu') + '</button>' +
        '</div>' +
      '</div>';
    document.body.insertBefore(nav, document.body.firstChild);

    // mobile drawer
    var drawer = document.createElement('div');
    drawer.className = 'drawer';
    drawer.id = 'drawer';
    drawer.innerHTML =
      '<div class="drawer-panel">' +
        '<button class="icon-btn" id="drawerClose" style="align-self:flex-end" aria-label="关闭">' + svg('x') + '</button>' +
        NAV.map(function (n) { return '<a href="' + n.href + '" class="' + (n.id === active ? 'active' : '') + '">' + svg(n.icon, 'icon-sm') + n.label + '</a>'; }).join('') +
      '</div>';
    document.body.appendChild(drawer);

    // wire events
    document.getElementById('navToggle').onclick = function () { drawer.classList.add('open'); };
    document.getElementById('drawerClose').onclick = function () { drawer.classList.remove('open'); };
    drawer.onclick = function (e) { if (e.target === drawer) drawer.classList.remove('open'); };
  }

  function mountFooter() {
    var f = document.createElement('footer');
    f.className = 'footer';
    f.innerHTML = '<div class="wrap">claudehub · 四六级 / 雅思一站式备考 · 内容为占位演示，接真实词库与题库后即可上线 · <a href="index.html">返回首页</a></div>';
    document.body.appendChild(f);
  }

  /* ---------- pronounce (有道) ---------- */
  function speak(word) {
    try {
      var a = new Audio('https://dict.youdao.com/dictvoice?type=0&audio=' + encodeURIComponent(word));
      a.play().catch(function () {});
    } catch (e) {}
  }

  window.CH = {
    svg: svg, EXAMS: EXAMS, curExam: curExam, daysTo: daysTo, qs: qs,
    mountChrome: mountChrome, mountFooter: mountFooter, speak: speak,
    applyTheme: applyTheme, curTheme: curTheme
  };
})();
