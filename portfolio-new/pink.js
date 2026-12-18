/* Scoped restyle of the existing portfolio page.
   Nothing is deleted from the repository: this file only repaints, swaps the logo,
   swaps the visible work, and removes the name, the old personal sections and the
   unconfirmed phone number from the served page.
   Rollback: remove the <script src="./pink.js"> tag from index.html. */
(function () {
  var PINK = {
    ink: '#2b0d1d',
    paper: '#fff4f9',
    acid: '#ff65c5',
    grey: '#cfa8bd',
    line: '#46203a'
  };

  var CSS = ''
    + ':root{--ink:' + PINK.ink + ';--paper:' + PINK.paper + ';--acid:' + PINK.acid + ';--grey:' + PINK.grey + ';--line:' + PINK.line + '}'
    + 'html,body{background:' + PINK.ink + '}'
    + '.identity img{height:34px;width:auto;display:block}'
    + '.identity{gap:0}'
    + '.identity .symbol{display:none}'
    + '.frame-meta{background:#1a0813;color:#e7b6d2}'
    + '.frame-meta i{border-color:#a35c85}'
    + '.visual-foot{background:#1f0a17}'
    + '.visual-foot span{color:#e7b6d2}'
    + '.canvas-number{color:#ff65c522}'
    + '.project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}'
    + '@media(max-width:820px){.project-grid{grid-template-columns:1fr}}'
    + '.project-media{height:auto;aspect-ratio:16/9;cursor:default}'
    + '.project-media img{width:100%;height:100%;max-width:100%;max-height:100%;object-fit:cover;border-radius:0;box-shadow:none}'
    + '.project-media:hover img{transform:none}'
    + '.hero-visual .canvas{background:' + PINK.ink + ' url(./work-01.jpg) center/cover no-repeat!important}'
    + '.hero-visual .hero-scr{display:none!important}'
    + '.hero-visual .canvas-number{display:none}'
    + '.pf-team{display:inline-flex;align-items:center;gap:8px;margin:0 0 18px;padding:7px 14px;border-radius:999px;border:1px solid var(--line);color:var(--acid);font-size:13px;line-height:1}'
    + '.pf-team::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--acid);display:block}';

  var S = {
    ar: {
      title: 'بورتفوليو تصميم',
      eyebrow: 'بورتفوليو تصميم',
      lede: 'تصميمات ناعمة بأفكار جريئة، بهوية وردي وموف. مختارة من أحدث شغلي.',
      team: 'من ضمن تيم مصمم يبقى مبرمج',
      work: 'الشغل',
      workSub: 'تصميمين.',
      type: 'تصميم إعلاني',
      footLabel: 'شغل مختار',
      footer: '© من ضمن تيم مصمم يبقى مبرمج'
    },
    en: {
      title: 'Design portfolio',
      eyebrow: 'DESIGN PORTFOLIO',
      lede: 'Soft design, bold ideas, in a pink and lilac identity. Selected recent work.',
      team: 'Part of the Mosamem Yeb2a Mobarmeg team',
      work: 'Work',
      workSub: 'Two designs.',
      type: 'Advertising design',
      footLabel: 'Selected work',
      footer: '© Part of the Mosamem Yeb2a Mobarmeg team'
    }
  };

  function isEn() {
    return (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
  }

  function style() {
    var s = document.createElement('style');
    s.id = 'pf-pink';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function kill(el) {
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function setOwnText(el, value) {
    if (!el) return;
    var done = false;
    Array.prototype.forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 3 && n.textContent.trim()) { n.textContent = value; done = true; }
    });
    if (!done) el.insertBefore(document.createTextNode(value), el.firstChild);
  }

  var WORKS = [
    { no: '/ 01', img: './work-01.jpg', paint: '#5c1236' },
    { no: '/ 02', img: './work-02.jpg', paint: '#3f1030' }
  ];

  function buildCards(t) {
    var grid = document.querySelector('.project-grid');
    if (!grid) return;
    var proto = grid.querySelector('article.project');
    if (!proto) return;
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    WORKS.forEach(function (w) {
      var card = proto.cloneNode(true);
      var btn = card.querySelector('.project-media');
      if (btn) {
        var box = document.createElement('div');
        box.className = btn.className;
        box.style.setProperty('--paint', w.paint);
        box.setAttribute('role', 'img');
        box.setAttribute('aria-label', t.type + ' ' + w.no.replace('/ ', ''));
        var no = btn.querySelector('.project-no');
        if (no) box.appendChild(no.cloneNode(true));
        var icon = btn.querySelector('.project-icon');
        if (icon) box.appendChild(icon.cloneNode(true));
        var img = btn.querySelector('img');
        if (img) {
          var im = document.createElement('img');
          im.src = w.img;
          im.alt = t.type;
          im.loading = 'eager';
          box.appendChild(im);
        }
        btn.parentNode.replaceChild(box, btn);
      }
      var noEl = card.querySelector('.project-no');
      if (noEl) noEl.textContent = w.no;
      var type = card.querySelector('.project-type');
      if (type) type.textContent = t.type;
      var h3btn = card.querySelector('h3 button');
      if (h3btn) {
        var span = document.createElement('span');
        span.textContent = t.type;
        h3btn.parentNode.replaceChild(span, h3btn);
      }
      kill(card.querySelector('.project-info p'));
      var tags = card.querySelector('.project-tags');
      if (tags) {
        while (tags.firstChild) tags.removeChild(tags.firstChild);
        var t1 = document.createElement('span'); t1.textContent = isEn() ? 'Graphic design' : 'Graphic design';
        var t2 = document.createElement('span'); t2.textContent = isEn() ? 'Campaign' : 'Campaign';
        tags.appendChild(t1); tags.appendChild(t2);
      }
      kill(card.querySelector('.outlink'));
      grid.appendChild(card);
    });
  }

  function run() {
    if (document.getElementById('pf-pink')) return;
    style();
    var t = isEn() ? S.en : S.ar;
    document.title = t.title;

    /* header: her logo instead of the name */
    var identity = document.querySelector('.identity');
    if (identity && !identity.querySelector('img')) {
      var spans = identity.querySelectorAll('span');
      var nameSpan = spans[spans.length - 1];
      var logo = document.createElement('img');
      logo.src = './logo.png';
      logo.alt = t.title;
      logo.width = 664; logo.height = 286;
      if (nameSpan && !nameSpan.classList.contains('symbol')) {
        nameSpan.textContent = '';
        nameSpan.appendChild(logo);
      } else {
        identity.appendChild(logo);
      }
    }

    /* nav: drop the old graphics archive, the personal bio, the certificates and contact */
    var nav = document.querySelector('nav');
    if (nav) {
      Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
        var h = a.getAttribute('href') || '';
        if (h === '#archive' || h === '#about' || h === '#certificates' || h === '#contact') kill(a);
        else if (h === '#work') a.textContent = t.work;
      });
    }
    kill(document.querySelector('.top-contact'));

    /* hero */
    var eyebrow = document.querySelector('.hero-text .eyebrow');
    if (eyebrow) setOwnText(eyebrow, t.eyebrow);
    var heroP = document.querySelector('.hero-text p');
    if (heroP) heroP.textContent = t.lede;
    kill(document.querySelector('.hero-text .btn.ghost'));
    var meta = document.querySelector('.frame-meta span:last-child');
    if (meta) meta.textContent = '/ WORK_01';
    var footSpan = document.querySelector('.visual-foot div span');
    if (footSpan) footSpan.textContent = t.footLabel;
    var footStrong = document.querySelector('.visual-foot div strong');
    if (footStrong) footStrong.textContent = t.type;
    kill(document.querySelector('.visual-foot .round'));

    /* team line under the headline */
    var heroText = document.querySelector('.hero-text');
    if (heroText && !heroText.querySelector('.pf-team')) {
      var badge = document.createElement('span');
      badge.className = 'pf-team';
      badge.textContent = t.team;
      var h1 = heroText.querySelector('h1');
      if (h1 && h1.nextSibling) heroText.insertBefore(badge, h1.nextSibling);
      else heroText.appendChild(badge);
    }

    /* stripe */
    var stripe = document.querySelector('.stripe-inner');
    if (stripe) {
      var last = stripe.lastElementChild;
      if (last && last.tagName === 'SPAN') last.textContent = 'DESIGN / 01';
    }

    /* work section */
    var work = document.querySelector('#work');
    if (work) {
      setOwnText(work.querySelector('.section-label'), t.work);
      var h2 = work.querySelector('.section-head h2');
      if (h2) h2.innerHTML = t.work + '<b>.</b>';
      var sub = work.querySelector('.section-head p');
      if (sub) sub.textContent = t.workSub;
      buildCards(t);
    }

    /* old work and old personal sections: removed from the served page */
    ['#archive', '#about', '#certificates', '#contact'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) {
        var wrap = el.parentElement && el.parentElement.parentElement === document.querySelector('#content') ? el : el;
        kill(el);
      }
    });

    /* direct #archive links land on the work */
    if ((location.hash || '').toLowerCase() === '#archive') {
      history.replaceState(null, '', location.pathname + location.search + '#work');
      var w2 = document.querySelector('#work');
      if (w2) w2.scrollIntoView();
    }

    /* renumber the remaining sections */
    var n = 0;
    Array.prototype.forEach.call(document.querySelectorAll('main section'), function (sec) {
      if (!sec.querySelector('.section-label > span')) return;
      n++;
      sec.querySelector('.section-label > span').textContent = ('0' + n).slice(-2);
    });

    /* footer */
    var foot = document.querySelector('footer .foot span');
    if (foot) foot.textContent = t.footer;
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (document.querySelector('.project-grid article.project')) {
      clearInterval(timer);
      run();
    } else if (tries > 120) {
      clearInterval(timer);
    }
  }, 60);
})();
