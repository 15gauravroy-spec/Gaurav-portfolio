/* Gaurav Kumar Roy — portfolio interactions. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var MEDIA = window.MEDIA || {};
  var CATS = window.CATEGORIES || [];

  var ICON = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',
    doc: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 1.5h5l3 3v10H4z M9 1.5v3h3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function img(path, size) { return 'assets/work/' + path.replace(/\/(\d+)$/, size === 't' ? '/t/$1' : '/$1') + '.jpg'; }
  function driveView(id) { return 'https://drive.google.com/file/d/' + id + '/view'; }
  function driveEmbed(id) { return 'https://drive.google.com/file/d/' + id + '/preview'; }
  function byId(id) { for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i]; return null; }
  function catName(key) { for (var i = 0; i < CATS.length; i++) if (CATS[i].key === key) return CATS[i].name; return key; }
  function mediaOf(p) { return MEDIA[p.id] || []; }
  function countLabel(list) {
    var im = 0, vd = 0, pd = 0;
    list.forEach(function (m) { if (m.k === 'video') vd++; else if (m.k === 'pdf') pd++; else im++; });
    var out = [];
    if (im) out.push(im + (im === 1 ? ' design' : ' designs'));
    if (vd) out.push(vd + (vd === 1 ? ' film' : ' films'));
    if (pd) out.push(pd + (pd === 1 ? ' print file' : ' print files'));
    return out.join(' · ');
  }

  /* ---------- small fills from SITE ---------- */
  $$('[data-site]').forEach(function (el) {
    var v = SITE[el.getAttribute('data-site')];
    if (v != null) el.textContent = v;
  });
  $$('[data-mail]').forEach(function (el) { el.setAttribute('href', 'mailto:' + SITE.email); });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $$('[data-count-projects]').forEach(function (el) { el.textContent = PROJECTS.length; });
  $$('[data-count-of]').forEach(function (el) {
    var l = MEDIA[el.getAttribute('data-count-of')]; if (l) el.textContent = l.length;
  });
  $$('[data-count-pieces]').forEach(function (el) {
    var n = 0; Object.keys(MEDIA).forEach(function (k) { n += MEDIA[k].length; }); el.textContent = n;
  });

  /* ---------- header ---------- */
  var hdr = $('[data-hdr]');
  if (hdr) {
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 240 && y > lastY + 4) hdr.classList.add('is-hidden');
      else if (y < lastY - 4 || y < 240) hdr.classList.remove('is-hidden');
      lastY = y;
    }, { passive: true });
  }
  var menu = $('#menu'), menuBtn = $('.hdr__menu');
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    doc.style.overflow = open ? 'hidden' : '';
    if (open) $('.menu__close', menu).focus(); else menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(true); });
  if (menu) {
    $('.menu__close', menu).addEventListener('click', function () { setMenu(false); });
    menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  /* ---------- split headings into words ---------- */
  function split(el) {
    var i = 0;
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.textContent = '';
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var s = document.createElement('span'); s.style.setProperty('--wi', i++); s.textContent = part;
          w.appendChild(s); el.appendChild(w);
        });
      } else if (n.nodeName === 'BR') {
        el.appendChild(n);
      } else {
        var w2 = document.createElement('span'); w2.className = 'w';
        var s2 = document.createElement('span'); s2.style.setProperty('--wi', i++);
        s2.appendChild(n); w2.appendChild(s2); el.appendChild(w2);
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  function observeReveals(root) {
    var els = $$('[data-reveal], [data-split]', root);
    els.forEach(function (el) { if (el.hasAttribute('data-split') && !el.__split) { el.__split = 1; split(el); } });
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- loader (home, once per session) ---------- */
  function heroReady() { var h = $('.hero'); if (h) h.classList.add('is-ready'); }
  if ($('.hero')) {
    var seen = false;
    try { seen = sessionStorage.getItem('gkr-seen') === '1'; sessionStorage.setItem('gkr-seen', '1'); } catch (e) {}
    if (seen || reduce) {
      requestAnimationFrame(heroReady);
    } else {
      var L = document.createElement('div');
      L.className = 'loader';
      L.setAttribute('aria-hidden', 'true');
      L.innerHTML = '<div class="loader__word">' + 'GAURAV'.split('').map(function (c, i) { return '<span style="animation-delay:' + (i * 60) + 'ms">' + c + '</span>'; }).join('') + '</div><div class="loader__count">Portfolio — ' + new Date().getFullYear() + '</div>';
      document.body.appendChild(L);
      var done = function () { L.classList.add('is-done'); setTimeout(heroReady, 350); setTimeout(function () { L.remove(); }, 1300); };
      var t0 = Date.now();
      var go = function () { setTimeout(done, Math.max(0, 1100 - (Date.now() - t0))); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
      setTimeout(done, 2600);
    }
  }

  /* ---------- stacked cards: scale the card being covered ---------- */
  var cards = $$('.scard');
  if (cards.length && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      if (window.innerWidth <= 760) { cards.forEach(function (c) { c.style.transform = ''; c.style.filter = ''; }); return; }
      for (var i = 0; i < cards.length - 1; i++) {
        var cur = cards[i], next = cards[i + 1];
        var top = parseFloat(getComputedStyle(cur).top) || 0;
        var h = cur.offsetHeight;
        var d = next.getBoundingClientRect().top - top;
        var p = clamp(1 - d / h, 0, 1);
        cur.style.transform = 'scale(' + (1 - p * 0.05).toFixed(4) + ')';
        cur.style.filter = p > 0.01 ? 'brightness(' + (1 - p * 0.18).toFixed(3) + ')' : '';
      }
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- services hover preview ---------- */
  var svcList = $('.svc__list'), pv = $('.svc__preview');
  if (svcList && pv && fine && !reduce) {
    var pimgs = $$('img', pv), mx = 0, my = 0, px = 0, py = 0, raf = 0;
    var loop = function () {
      px += (mx - px) * 0.16; py += (my - py) * 0.16;
      pv.style.transform = 'translate(' + (px - 150) + 'px,' + (py - 190) + 'px) rotate(' + clamp((mx - px) * 0.04, -6, 6) + 'deg)';
      raf = requestAnimationFrame(loop);
    };
    $$('.svc__item', svcList).forEach(function (li, i) {
      li.addEventListener('mouseenter', function () { pimgs.forEach(function (im, j) { im.classList.toggle('is-on', j === i); }); });
    });
    svcList.addEventListener('mouseenter', function (e) { mx = px = e.clientX; my = py = e.clientY; pv.classList.add('is-on'); cancelAnimationFrame(raf); loop(); });
    svcList.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });
    svcList.addEventListener('mouseleave', function () { pv.classList.remove('is-on'); setTimeout(function () { cancelAnimationFrame(raf); }, 400); });
  }

  /* ---------- cursor label on media ---------- */
  if (fine && !reduce) {
    var cur = document.createElement('div'); cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cur);
    var cx = 0, cy = 0, tx = 0, ty = 0, on = false;
    document.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function tick() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(tick); })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('[data-cursor]');
      if (t) { cur.textContent = t.getAttribute('data-cursor'); if (!on) { cx = tx; cy = ty; } cur.classList.add('is-on'); on = true; }
      else if (on) { cur.classList.remove('is-on'); on = false; }
    });
  }

  /* ---------- lightbox ---------- */
  var lb, lbItems = [], lbIndex = 0, lbReturn = null;
  function buildLb() {
    lb = document.createElement('div');
    lb.className = 'lb'; lb.hidden = true;
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Media viewer');
    lb.innerHTML =
      '<div class="lb__top"><span class="lb__count"></span><button class="lb__close" type="button" aria-label="Close">' + ICON.close + '</button></div>' +
      '<div class="lb__stage"></div>' +
      '<div class="lb__bot"><div><p class="lb__cap"></p><a class="lb__ext" target="_blank" rel="noopener"></a></div>' +
      '<div class="lb__navs"><button class="lb__nav" type="button" data-dir="-1" aria-label="Previous">' + ICON.prev + '</button>' +
      '<button class="lb__nav" type="button" data-dir="1" aria-label="Next" style="transform:scaleX(-1)">' + ICON.prev + '</button></div></div>';
    document.body.appendChild(lb);
    $('.lb__close', lb).addEventListener('click', closeLb);
    $$('.lb__nav', lb).forEach(function (b) { b.addEventListener('click', function () { showLb(lbIndex + Number(b.getAttribute('data-dir'))); }); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb__stage')) closeLb(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowRight') showLb(lbIndex + 1);
      else if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      else if (e.key === 'Tab') {
        var f = $$('button, a[href]', lb).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
  function showLb(i) {
    if (!lbItems.length) return;
    lbIndex = (i + lbItems.length) % lbItems.length;
    var el = lbItems[lbIndex];
    var kind = el.getAttribute('data-kind') || 'image';
    var stage = $('.lb__stage', lb);
    var cap = el.getAttribute('data-cap') || '';
    var drive = el.getAttribute('data-drive');
    if (kind === 'image') {
      stage.innerHTML = '<img alt="' + esc(cap) + '" src="' + esc(el.getAttribute('href')) + '">';
    } else {
      var cls = kind === 'pdf' ? 'is-doc' : (el.hasAttribute('data-tall') ? 'is-tall' : '');
      stage.innerHTML = '<iframe class="' + cls + '" src="' + driveEmbed(drive) + '" title="' + esc(cap || 'Video') + '" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    }
    $('.lb__count', lb).textContent = String(lbIndex + 1).padStart(2, '0') + ' / ' + String(lbItems.length).padStart(2, '0');
    $('.lb__cap', lb).textContent = cap;
    var ext = $('.lb__ext', lb);
    if (drive) { ext.href = driveView(drive); ext.textContent = kind === 'pdf' ? 'Open the PDF in Google Drive ↗' : 'Open in Google Drive ↗'; ext.hidden = false; }
    else { ext.hidden = true; ext.removeAttribute('href'); }
    $$('.lb__nav', lb).forEach(function (b) { b.style.visibility = lbItems.length > 1 ? '' : 'hidden'; });
    // warm the next image
    var nx = lbItems[(lbIndex + 1) % lbItems.length];
    if (nx && (nx.getAttribute('data-kind') || 'image') === 'image') { var pre = new Image(); pre.src = nx.getAttribute('href'); }
  }
  function openLb(group, el) {
    if (!lb) buildLb();
    lbItems = $$('[data-lb="' + group + '"]');
    lbReturn = el;
    lb.hidden = false;
    doc.style.overflow = 'hidden';
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    showLb(lbItems.indexOf(el));
    $('.lb__close', lb).focus();
  }
  function closeLb() {
    if (!lb || lb.hidden) return;
    lb.classList.remove('is-open');
    $('.lb__stage', lb).innerHTML = '';
    lb.hidden = true;
    doc.style.overflow = '';
    if (lbReturn) lbReturn.focus();
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-lb]');
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openLb(el.getAttribute('data-lb'), el);
  });

  /* ---------- media tile markup ---------- */
  function tile(m, group, extraClass) {
    var ft = (window.FILM_TITLES || {})[m.s];
    var cap = esc((ft && ft.title) || m.t || '');
    var thumb = img(m.s, 't');
    var dims = m.w && m.h ? ' width="' + Math.round(m.w / 2) + '" height="' + Math.round(m.h / 2) + '"' : '';
    if (m.k === 'image') {
      return '<a class="gitem ' + (extraClass || '') + '" href="' + img(m.s) + '" data-lb="' + group + '" data-cap="' + cap + '" data-cursor="View">' +
        '<img src="' + thumb + '" alt="' + cap + '" loading="lazy" decoding="async"' + dims + '></a>';
    }
    var label = m.k === 'pdf' ? ICON.doc + 'PDF' : ICON.play + 'Play';
    var media = m.missing
      ? '<span class="gitem__ph">' + esc(cap) + '</span>'
      : '<img src="' + thumb + '" alt="' + cap + '" loading="lazy" decoding="async"' + dims + '>' + (ft && ft.dark ? '<span class="over-title">' + cap + '</span>' : '');
    return '<a class="gitem ' + (extraClass || '') + '" href="' + driveView(m.id) + '" target="_blank" rel="noopener" data-lb="' + group + '" data-kind="' + m.k + '" data-drive="' + m.id + '" data-cap="' + cap + '"' + (m.h > m.w && m.k === 'video' ? ' data-tall' : '') + ' data-cursor="' + (m.k === 'pdf' ? 'Open' : 'Play') + '">' +
      media + '<span class="gitem__tag">' + label + '</span></a>';
  }

  /* ---------- work index page ---------- */
  var wg = $('#work-grid');
  if (wg) {
    var counts = {};
    PROJECTS.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
    var fbar = $('#filters');
    var btns = '<span class="mono">Filter</span><button type="button" data-f="all" aria-pressed="true">All <small>' + PROJECTS.length + '</small></button>';
    CATS.forEach(function (c) { if (counts[c.key]) btns += '<button type="button" data-f="' + c.key + '" aria-pressed="false">' + esc(c.name) + ' <small>' + counts[c.key] + '</small></button>'; });
    fbar.innerHTML = btns;
    wg.innerHTML = PROJECTS.map(function (p) {
      var list = mediaOf(p);
      var hasVideo = list.some(function (m) { return m.k === 'video'; });
      return '<a class="wcard" href="project.html?id=' + p.id + '" data-cat="' + p.category + '" data-reveal>' +
        '<div class="wcard__media" data-cursor="View">' + (hasVideo ? '<span class="wcard__badge">Video</span>' : '') +
        '<img src="' + img(p.cover, p.coverSize === 'l' ? 'l' : 't') + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async"></div>' +
        '<div class="wcard__meta"><div><h3>' + esc(p.title) + '</h3><p><b>' + list.length + '</b> · ' + esc(p.kicker) + '</p></div>' +
        '<span class="wcard__kind">' + esc(catName(p.category)) + '</span></div></a>';
    }).join('');
    var shown = $('#shown-count');
    var apply = function (f) {
      var n = 0;
      $$('.wcard', wg).forEach(function (c) { var ok = f === 'all' || c.getAttribute('data-cat') === f; c.hidden = !ok; if (ok) { n++; c.classList.add('is-in'); } });
      $$('button', fbar).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === f)); });
      if (shown) shown.textContent = n;
    };
    fbar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var f = b.getAttribute('data-f'); apply(f);
      history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f);
    });
    var h = location.hash.replace('#', '');
    if (h && counts[h]) apply(h);
  }

  /* ---------- project page ---------- */
  var pr = $('#project');
  if (pr) {
    var id = new URLSearchParams(location.search).get('id');
    var p = byId(id) || PROJECTS[0];
    var idx = PROJECTS.indexOf(p);
    var nextP = PROJECTS[(idx + 1) % PROJECTS.length];
    var list = mediaOf(p);
    document.title = p.title + ' — ' + p.kicker + ' | ' + SITE.name;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', p.summary);

    var meta = [['Client', p.client], ['Role', p.role], ['Channels', (p.channels || []).join(', ')], ['In this project', countLabel(list)]];
    var story = '';
    if (p.brief || p.approach || p.result) {
      story = '<div class="wrap proj-story"><h2 data-split>' + esc(p.storyTitle || 'The work') + '</h2><div class="proj-story__text">' +
        (p.brief ? '<section data-reveal><p class="mono mute">The brief</p><p>' + esc(p.brief) + '</p></section>' : '') +
        (p.approach ? '<section data-reveal><p class="mono mute">My approach</p><p>' + esc(p.approach) + '</p></section>' : '') +
        (p.result ? '<section data-reveal><p class="mono mute">What was delivered</p><p>' + esc(p.result) + '</p></section>' : '') +
        '</div></div>';
    }
    var secs = p.sections && p.sections.length ? p.sections : [{ g: null, title: 'All pieces' }];
    var used = {};
    var gal = secs.map(function (s, si) {
      var items = list.filter(function (m) { return s.g == null ? !used[m.s] : (Array.isArray(s.g) ? s.g.indexOf(m.g) > -1 : m.g === s.g); });
      items.forEach(function (m) { used[m.s] = 1; });
      if (!items.length) return '';
      return '<section class="gal-sec wrap"><div class="gal-sec__head"><h3>' + esc(s.title) + '</h3><span class="mono mute">' + countLabel(items) + '</span></div>' +
        (s.note ? '<p class="mute" style="max-width:60ch;margin:-4px 0 18px">' + esc(s.note) + '</p>' : '') +
        '<div class="gallery">' + items.map(function (m) { return tile(m, 'p' + si); }).join('') + '</div></section>';
    }).join('');
    var left = list.filter(function (m) { return !used[m.s]; });
    if (left.length) gal += '<section class="gal-sec wrap"><div class="gal-sec__head"><h3>More from this project</h3><span class="mono mute">' + countLabel(left) + '</span></div><div class="gallery">' + left.map(function (m) { return tile(m, 'px'); }).join('') + '</div></section>';

    pr.innerHTML =
      '<header class="proj-head wrap">' +
        '<div class="proj-head__top"><a class="link" href="work.html">← All work</a><span class="mono mute">' + String(idx + 1).padStart(2, '0') + ' / ' + String(PROJECTS.length).padStart(2, '0') + '</span></div>' +
        '<div class="proj-head__grid"><h1 data-split>' + esc(p.title) + '</h1>' +
        '<div style="display:grid;gap:18px;justify-items:start"><p class="mono mute">' + esc(catName(p.category)) + ' · ' + esc(p.kicker) + '</p><p class="proj-head__sum" data-reveal>' + esc(p.summary) + '</p></div></div>' +
        '<dl class="proj-meta" data-reveal>' + meta.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1] || '—') + '</dd></div>'; }).join('') + '</dl>' +
      '</header>' +
      '<div class="proj-cover" data-reveal><img src="' + img(p.cover) + '" alt="' + esc(p.title) + ' — cover"></div>' +
      story + '<div style="padding-top:' + (story ? '0' : 'clamp(48px,6vw,96px)') + '">' + gal + '</div>' +
      '<div class="wrap"><a class="next-proj" href="project.html?id=' + nextP.id + '"><span class="mono">Next project · ' + esc(catName(nextP.category)) + '</span><h2>' + esc(nextP.title) + ' →</h2></a></div>';
  }

  /* ---------- AI films row (home) ---------- */
  var fr = $('#films-row');
  if (fr) {
    var titles = window.FILM_TITLES || {};
    var order = Object.keys(titles);
    var films = (MEDIA['ai-films'] || []).filter(function (m) { return m.k === 'video'; })
      .sort(function (a, b) { return (order.indexOf(a.s) + 1 || 99) - (order.indexOf(b.s) + 1 || 99); });
    fr.innerHTML = films.map(function (m) {
      var t = titles[m.s] || {};
      return '<a class="film" href="' + driveView(m.id) + '" target="_blank" rel="noopener" data-lb="films" data-kind="video" data-drive="' + m.id + '" data-cap="' + esc(t.title || m.t) + '"' + (m.h > m.w ? ' data-tall' : '') + ' data-cursor="Play" data-reveal>' +
        '<div class="film__media"><img src="' + img(m.s, 't') + '" alt="" loading="lazy" decoding="async"' + (m.h > m.w ? ' style="object-position:50% 30%"' : '') + '>' +
        (t.dark ? '<span class="over-title">' + esc(t.title) + '</span>' : '') +
        '<span class="film__play">' + ICON.play + 'Play film</span></div>' +
        '<div><h3>' + esc(t.title || m.t) + '</h3><p>' + esc(t.sub || 'AI film · Jivo Wellness') + '</p></div></a>';
    }).join('');
  }

  /* ---------- contact form → Web3Forms (falls back to an email draft) ---------- */
  var form = $('#contact-form');
  if (form) {
    var status = $('.form__status', form);
    var btnTxt = $('.btn__txt', form);
    var say = function (html, ok) { status.innerHTML = html; status.classList.toggle('is-ok', !!ok); };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.classList.contains('is-sending')) return;
      var fd = new FormData(form);
      var val = function (k) { return (fd.get(k) || '').toString().trim(); };
      var name = val('name'), from = val('email'), msg = val('message'), company = val('company'), timeline = val('timeline');
      var needs = fd.getAll('needs').join(', ') || 'Not sure yet';

      if (!name || !from || !msg) { say('Please add your name, email and a few lines about the work.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) { say('Please check your email address so I can reply.'); $('#f-email').focus(); return; }
      if (fd.get('botcheck')) return; // filled in by a spam bot, not a person

      var subject = 'Project enquiry from ' + name + (company ? ' (' + company + ')' : '');
      var body = 'Hi Gaurav,\n\n' + msg + '\n\nWhat I need: ' + needs +
        (company ? '\nBrand / company: ' + company : '') + (timeline ? '\nTimeline: ' + timeline : '') +
        '\n\n— ' + name + '\n' + from;
      var draft = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      if (!SITE.formKey) {
        window.location.href = draft;
        say('Your email app should open with the message ready to send. If it doesn’t, write to <a href="mailto:' + SITE.email + '">' + SITE.email + '</a>.');
        return;
      }

      form.classList.add('is-sending');
      if (btnTxt) btnTxt.textContent = 'Sending…';
      say('');
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: SITE.formKey,
          subject: subject,
          from_name: name + ' via portfolio',
          name: name,
          email: from,
          'What they need': needs,
          'Brand / company': company || '—',
          'Timeline': timeline || '—',
          message: msg,
          botcheck: false
        })
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || r.status); }); })
        .then(function () {
          form.reset();
          say('Thanks, ' + esc(name.split(' ')[0]) + '. Your message is on its way, and I’ll reply to ' + esc(from) + '.', true);
        })
        .catch(function () {
          say('Sorry, that didn’t go through. <a href="' + esc(draft) + '">Send it from your email app</a> instead, or write to <a href="mailto:' + SITE.email + '">' + SITE.email + '</a>.');
        })
        .then(function () {
          form.classList.remove('is-sending');
          if (btnTxt) btnTxt.textContent = 'Send message';
        });
    });
  }

  observeReveals(document);
})();
