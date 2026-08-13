(function () {
  'use strict';

  /* ---------- mobile nav (home) ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var mobileNav = document.querySelector('nav.mobile');
  if (menuBtn && mobileNav) {
    function setMenu(open) {
      mobileNav.classList.toggle('open', open);
      menuBtn.textContent = open ? '\u00d7' : '\u2630';
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    menuBtn.addEventListener('click', function () {
      setMenu(!mobileNav.classList.contains('open'));
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- code syntax highlighter ---------- */
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlight(codeEl, lang) {
    var raw = codeEl.textContent;
    var out = esc(raw);
    var held = [];
    var MARK = '\u0001';

    function hold(re, cls) {
      out = out.replace(re, function () {
        var m = arguments[0];
        var html = typeof cls === 'function'
          ? cls.apply(null, arguments)
          : '<span class="' + cls + '">' + m + '</span>';
        held.push(html);
        return MARK + (held.length - 1) + MARK;
      });
    }
    function restore() {
      while (/\u0001\d+\u0001/.test(out)) {
        out = out.replace(/\u0001(\d+)\u0001/g, function (_, i) { return held[+i]; });
      }
      return out;
    }

    if (lang === 'css') {
      hold(/\/\*[\s\S]*?\*\//g, 'tok-comment');
      hold(/@[\w-]+/g, 'tok-at');
      hold(/^[^{}\n]*\{/gm, 'tok-sel');
      hold(/:\s*[^;{}\n]*/g, 'tok-value');
      hold(/(^|\s)([\w-]+)(\s*)(?=\u0001\d+\u0001)/g, function (m, lead, name, trail) {
        return lead + '<span class="tok-prop">' + name + '</span>' + trail;
      });
    } else {
      hold(/&lt;!--[\s\S]*?--&gt;/g, 'tok-comment');
      hold(/&lt;!DOCTYPE[\s\S]*?&gt;/gi, 'tok-doctype');
      hold(/"([^"]*)"/g, 'tok-str');
      hold(/'([^']*)'/g, 'tok-str');
      hold(/&lt;\/?[a-zA-Z][\w:-]*/g, 'tok-tag');
      hold(/\s([\w-]+)(?==)/g, function (m, name) {
        return m.charAt(0) + '<span class="tok-attr">' + name + '</span>';
      });
    }
    codeEl.innerHTML = restore();
  }

  document.querySelectorAll('code[class*="lang-"]').forEach(function (c) {
    var m = c.className.match(/lang-([\w]+)/);
    highlight(c, m ? m[1] : '');
  });

  /* ---------- copy buttons ---------- */
  var live = document.createElement('div');
  live.className = 'sr-live';
  live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  document.querySelectorAll('.code').forEach(function (block) {
    var btn = block.querySelector('.copy-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var text = block.querySelector('code').textContent;
      var done = function () {
        btn.textContent = 'copied \u2713';
        btn.classList.add('copied');
        live.textContent = 'Code copied to clipboard';
        setTimeout(function () {
          btn.textContent = 'copy';
          btn.classList.remove('copied');
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { /* ignore */ }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- guide: TOC scrollspy ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-link'));
  var topics = tocLinks.map(function (l) {
    var id = l.getAttribute('href').slice(1);
    return { id: id, link: l, el: document.getElementById(id) };
  }).filter(function (t) { return t.el; });

  var activeId = null;
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    tocLinks.forEach(function (l) {
      l.classList.toggle('active', l.getAttribute('href') === '#' + id);
    });
    var activeLink = tocLinks.filter(function (l) {
      return l.getAttribute('href') === '#' + id;
    })[0];
    if (activeLink && activeLink.scrollIntoView) {
      var list = document.querySelector('.toc-list');
      if (list) {
        var lb = activeLink.getBoundingClientRect();
        var rb = list.getBoundingClientRect();
        if (lb.top < rb.top || lb.bottom > rb.bottom) {
          activeLink.scrollIntoView({ block: 'nearest' });
        }
      }
    }
  }

  if ('IntersectionObserver' in window && topics.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: '-90px 0px -70% 0px', threshold: 0 });
    topics.forEach(function (t) { io.observe(t.el); });
  } else {
    window.addEventListener('scroll', function () {
      var pos = window.scrollY + 140;
      var cur = topics[0] ? topics[0].id : '';
      topics.forEach(function (t) {
        if (t.el.offsetTop <= pos) cur = t.id;
      });
      setActive(cur);
    });
  }

  /* ---------- guide: TOC search filter ---------- */
  var search = document.getElementById('tocSearch');
  if (search) {
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      document.querySelectorAll('.toc-group').forEach(function (g) {
        var any = false;
        g.querySelectorAll('.toc-link').forEach(function (l) {
          var show = !q || l.textContent.toLowerCase().indexOf(q) !== -1;
          l.style.display = show ? '' : 'none';
          if (show) any = true;
        });
        g.style.display = any ? '' : 'none';
      });
    });
  }

  /* ---------- guide: mobile TOC drawer ---------- */
  var tocBtn = document.querySelector('.toc-open-btn');
  var side = document.querySelector('.g-side');
  var backdrop = document.querySelector('.g-backdrop');
  function setToc(open) {
    if (!side) return;
    side.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('show', open);
    if (tocBtn) tocBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeToc() { setToc(false); }
  if (tocBtn && side) {
    tocBtn.addEventListener('click', function () {
      setToc(!side.classList.contains('open'));
    });
    if (backdrop) backdrop.addEventListener('click', closeToc);
    document.querySelectorAll('.toc-link').forEach(function (l) {
      l.addEventListener('click', closeToc);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && side.classList.contains('open')) {
        closeToc();
        tocBtn.focus();
      }
    });
  }

  /* ---------- reading progress bar ---------- */
  var fill = document.querySelector('.p-fill');
  var pct = document.querySelector('.p-pct');
  if (fill) {
    var update = function () {
      var doc = document.documentElement;
      var scrolled = window.scrollY;
      var total = doc.scrollHeight - window.innerHeight;
      var p = total > 0 ? (scrolled / total) * 100 : 0;
      fill.style.width = p + '%';
      if (pct) pct.textContent = Math.round(p) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- back to top ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- keyboard: Alt+/ focuses TOC search ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.altKey && (e.key === '/' || e.code === 'Slash')) {
      var s = document.getElementById('tocSearch');
      if (s) {
        e.preventDefault();
        s.focus();
        s.select();
      }
    }
  });

  /* ---------- keyboard: Alt+Down/Up jump to next/previous topic ---------- */
  var allTopics = Array.prototype.slice.call(document.querySelectorAll('.topic'));
  if (allTopics.length) {
    var topicIndex = function () {
      var pos = window.scrollY + 160;
      var idx = -1;
      for (var i = 0; i < allTopics.length; i++) {
        if (allTopics[i].offsetTop <= pos) idx = i;
      }
      return idx;
    };
    document.addEventListener('keydown', function (e) {
      if (!e.altKey || !allTopics.length) return;
      if (e.key === 'ArrowDown' || e.key === 'j') {
        var next = allTopics[topicIndex() + 1];
        if (next) { e.preventDefault(); next.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
      if (e.key === 'ArrowUp' || e.key === 'k') {
        var prev = allTopics[topicIndex() - 1];
        if (prev) { e.preventDefault(); prev.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
    });
  }

  /* ---------- console greeting ---------- */
  console.log('%c<DevPath/>', 'color:#6fc2a4;font-family:monospace;font-size:16px;font-weight:bold;');
  console.log('Full HTML (87 topics) and CSS (163 topics) references. Open the guides from the nav.');
})();
