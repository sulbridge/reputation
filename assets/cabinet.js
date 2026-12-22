/* Client cabinet: private link login, AI visibility, fixes, reports and messages.
   The same code draws the public sample cabinet from built-in fictional data. */
(function () {
  'use strict';
  var RG = window.RGP;
  var root = document.getElementById('cab');
  if (!RG || !root) return;
  var el = RG.el;
  var icon = RG.icon;
  var DEMO = root.dataset.mode === 'demo';

  var EN = {
    'cab.loading': 'Opening your cabinet…',
    'cab.offline': 'We couldn’t reach the server. Check your connection and try again.',
    'cab.retry': 'Try again',
    'cab.login.title': 'Client cabinet',
    'cab.login.lead': 'Open the private link you received after payment. There is no password to remember.',
    'cab.login.paste': 'Or paste the link here',
    'cab.login.open': 'Open',
    'cab.login.bad': 'This link doesn’t work. It may have been replaced by a newer one.',
    'cab.login.many': 'Too many attempts. Please wait an hour or call us at {phone}.',
    'cab.login.demo': 'Not a client yet? See a sample cabinet',
    'cab.rec.title': 'Lost the link, or on another device?',
    'cab.rec.p': 'Prove that the website is yours and you’re in. We’ll give you a short code to place on it.',
    'cab.rec.site': 'Your website',
    'cab.rec.get': 'Get a code',
    'cab.rec.badSite': 'Enter your website address, for example yourbusiness.com.',
    'cab.rec.how': 'Place the code on {host} in any one of these ways. It works for 24 hours, and you can remove it afterwards.',
    'cab.rec.m1': 'A tag in the head of the home page',
    'cab.rec.m2': 'A text file at {path} with this content',
    'cab.rec.m3': 'A TXT record in your domain’s DNS',
    'cab.rec.check': 'Check and sign in',
    'cab.rec.checking': 'Looking for the code…',
    'cab.rec.notFound': 'The code isn’t visible yet. Save the change, clear your site’s cache and try again. DNS records can take up to an hour.',
    'cab.rec.none': 'The website is yours, but it has no cabinet yet. It opens after payment. Questions? {phone}',
    'cab.rec.expired': 'This code has expired. Get a new one.',
    'cab.copy': 'Copy',
    'cab.copied': 'Copied',
    'cab.plan.boost': 'Deep audit + 3 critical fixes',
    'cab.out': 'Sign out',
    'cab.link': 'Access link',
    'cab.link.p': 'A new link replaces the current one and signs out your other devices. Anyone with the link can open the cabinet, so share it only with people you trust.',
    'cab.link.make': 'Create a new link',
    'cab.link.done': 'Your new link. Save it now, we don’t show it again.',
    'cab.paused': 'Your plan is paused, so checks and measurements have stopped. Your history stays here.',
    'cab.pend.title': 'Your cabinet is almost ready',
    'cab.pend.p': 'We’re matching your payment with your details. A specialist opens the cabinet within 24 hours, and the first website check and AI measurement start right after that.',
    'cab.pend.msg': 'You can already write to your specialist here.',
    'cab.demo.note': 'Sample cabinet. The business, competitors, answers and numbers are fictional.',
    'cab.demo.cta': 'Check my website free',
    'cab.tab.over': 'Overview',
    'cab.tab.ai': 'AI answers',
    'cab.tab.fixes': 'Fixes',
    'cab.tab.docs': 'Reports',
    'cab.tab.msg': 'Messages',
    'cab.k.ai': 'AI names you',
    'cab.k.aiP': 'of AI answers in the latest measurement',
    'cab.k.site': 'Website score',
    'cab.k.siteP': 'how ready your site is for AI, out of 100',
    'cab.k.fixes': 'Fixes done',
    'cab.k.fixesP': 'confirmed by our checks or your specialist',
    'cab.k.next': 'Next measurement',
    'cab.k.nextOnce': 'The audit includes one measurement',
    'cab.k.soon': 'Soon',
    'cab.k.none': 'No data yet',
    'cab.delta': '{n} since the last one',
    'cab.ch.ai': 'How often AI names your business',
    'cab.ch.aiP': 'Share of answers where an assistant names you, by measurement.',
    'cab.ch.site': 'Website score by week',
    'cab.ch.siteP': 'We re-read your home page every week with the same free check you saw on our site.',
    'cab.ch.table': 'Show as a table',
    'cab.ch.date': 'Date',
    'cab.ch.one': 'The line appears after the second measurement.',
    'cab.ch.wait': 'The first measurement hasn’t finished yet. Nothing is shown until there are real answers.',
    'cab.ch.waitSite': 'The first website check hasn’t run yet.',
    'cab.recheck': 'Check the site now',
    'cab.rechecking': 'Reading your website…',
    'cab.recheck.soon': 'The site was just checked. You can run it again in an hour.',
    'cab.recheck.fail': 'We couldn’t read your website right now. Your specialist will look into it.',
    'cab.by': 'By assistant',
    'cab.by.pos': 'usual spot: {n}',
    'cab.by.none': 'no answers',
    'cab.riv': 'Who AI recommends',
    'cab.riv.p': 'Businesses named most often across all answers, next to yours.',
    'cab.riv.you': 'You',
    'cab.riv.n': '{n} of {of}',
    'cab.ai.p': 'We ask the questions your customers ask, several times each, because AI answers change. Open a question to read the answers.',
    'cab.ai.run': 'Measurement',
    'cab.ai.running': 'in progress, {n} of {of}',
    'cab.ai.failed': '{n} answers failed technically and aren’t counted.',
    'cab.ai.names': 'Recommended',
    'cab.ai.src': 'Sources',
    'cab.ai.yes': 'Names you',
    'cab.ai.no': 'Doesn’t name you',
    'cab.ai.sample': 'The answers are asked through each assistant’s official API with web search on. What a person sees in the app can differ.',
    'cab.fx.p': 'Every problem our check finds becomes a task. It closes when a later check sees it fixed.',
    'cab.fx.open': 'To do',
    'cab.fx.doing': 'In progress',
    'cab.fx.done': 'Done',
    'cab.fx.seen': 'Confirmed by our check on {date}',
    'cab.fx.none': 'Nothing here.',
    'cab.docs.p': 'Audits, monthly reports and other documents from your specialist.',
    'cab.docs.none': 'Your first report will appear here.',
    'cab.docs.open': 'Open the document',
    'cab.msg.p': 'Write in any language. A specialist answers here within one business day.',
    'cab.msg.none': 'No messages yet.',
    'cab.msg.ph': 'Your message',
    'cab.msg.send': 'Send',
    'cab.msg.you': 'You',
    'cab.msg.we': 'Your specialist',
    'cab.msg.fail': 'The message wasn’t sent. Please try again.',
    'cab.msg.demo': 'This is a sample, so messages aren’t sent.',
    'cab.d.m1': 'Hi! The business data on the home page is live, and we corrected the opening hours on two listings.',
    'cab.d.m2': 'Great. Can you also add the page about implants?',
    'cab.d.m3': 'Yes, the draft will be ready on Thursday. We’ll show it to you before anything goes live.',
    'cab.d.r1t': 'Monthly report',
    'cab.d.r1b': 'Assistants name the practice more often than a month ago. The main reason is the new service pages, which Perplexity and Gemini now cite. Next month we work on the implant page and on replies to new reviews.',
    'cab.d.r2t': 'Deep audit',
    'cab.d.r2b': 'The full audit with 20 buyer questions, competitors, sources and the action plan.',
    'cab.d.t1': 'Page about dental implants',
    'cab.d.a1': 'For a check-up or cosmetic work I would look at {a} first, then {b}. Both have many recent reviews and clear prices.',
    'cab.d.a2': '{a} is a solid choice with same-week appointments. {b} is also well reviewed.'
  };
  var dict = window.RG_CAB_I18N || {};
  function t(k, p) {
    var s = dict[k] || EN[k];
    if (!s) return RG.t(k, p);
    return p ? s.replace(/\{(\w+)\}/g, function (m, x) { return p[x] != null ? p[x] : m; }) : s;
  }

  var LOCALE = document.documentElement.lang || 'en';
  if (/^ar/.test(LOCALE)) LOCALE = 'ar-u-nu-latn';
  var AI = { chatgpt: 'ChatGPT', gemini: 'Gemini', perplexity: 'Perplexity', claude: 'Claude', grok: 'Grok' };
  var PLAN = { visibility: 'AI Visibility', authority: 'AI Authority', dominate: 'AI Dominate' };
  function date(ms, long) { return new Date(ms).toLocaleDateString(LOCALE, long ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: 'short' }); }
  var COLON = /^fr/.test(LOCALE) ? '\u00a0: ' : ': ';
  function pct(n) { return n == null ? '—' : (n / 100).toLocaleString(LOCALE, { style: 'percent', maximumFractionDigits: 0 }); }

  // Answers and messages can be in any language, whatever the page language is.
  function dirOf(s) { var rtl = (s.match(/[\u0590-\u08ff]/g) || []).length; return rtl * 3 > s.length ? 'rtl' : 'ltr'; }

  function api(path, body) {
    return fetch(RG.api + '/api/cabinet/' + path, {
      method: body ? 'POST' : 'GET',
      credentials: 'include',
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok) return j;
        var e = new Error(j.error || 'failed'); e.code = j.error || 'failed'; throw e;
      });
    });
  }
  function show(nodes) { root.replaceChildren.apply(root, nodes.filter(Boolean)); }
  function status() { return el('p', { class: 'form-status', role: 'status' }); }
  function say(s, text, bad) { s.className = 'form-status' + (bad ? ' err' : ' ok'); s.textContent = text; }
  function here() { return location.origin + location.pathname; }

  function copyRow(value) {
    var btn = el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.copy'), onclick: function () {
      navigator.clipboard.writeText(value).then(function () { btn.textContent = t('cab.copied'); setTimeout(function () { btn.textContent = t('cab.copy'); }, 1800); }).catch(function () { getSelection().selectAllChildren(code); });
    } });
    var code = el('code', { dir: 'ltr', text: value });
    return el('div', { class: 'cab-copy' }, [code, btn]);
  }

  // ---------- login ----------

  function errorText(e) {
    if (e.code === 'rate_limited') return t('cab.login.many', { phone: RG.phone });
    if (e.code === 'bad_key') return t('cab.login.bad');
    if (e.code === 'invalid_url') return t('cab.rec.badSite');
    if (e.code === 'expired') return t('cab.rec.expired');
    if (e.code === 'not_found_on_site') return t('cab.rec.notFound');
    if (e.code === 'no_cabinet') return t('cab.rec.none', { phone: RG.phone });
    return t('cab.offline');
  }

  function loginView(problem) {
    var st = status();
    if (problem) say(st, problem, true);
    var link = el('input', { type: 'text', name: 'link', autocomplete: 'off', spellcheck: 'false', dir: 'ltr', 'aria-label': t('cab.login.paste'), placeholder: t('cab.login.paste') });
    var form = el('form', { class: 'cab-box', novalidate: 'novalidate', onsubmit: function (e) {
      e.preventDefault();
      var m = link.value.trim().match(/(?:#k=|^)([\w-]{20,80})$/);
      if (!m) { say(st, t('cab.login.bad'), true); return; }
      login(m[1]);
    } }, [el('div', { class: 'form-row' }, [link, el('button', { class: 'btn btn-primary', type: 'submit', text: t('cab.login.open') })]), st]);

    var rs = status();
    var site = el('input', { type: 'text', name: 'site', autocomplete: 'url', inputmode: 'url', dir: 'ltr', 'aria-label': t('cab.rec.site'), placeholder: 'yourbusiness.com' });
    var steps = el('div');
    var getBtn = el('button', { class: 'btn btn-ghost', type: 'submit', text: t('cab.rec.get') });
    var rec = el('form', { class: 'cab-box', novalidate: 'novalidate', onsubmit: function (e) {
      e.preventDefault();
      getBtn.disabled = true;
      api('proof', { host: site.value.trim() }).then(function (p) {
        getBtn.disabled = false; say(rs, ''); steps.replaceChildren(proofSteps(p));
      }).catch(function (err) { getBtn.disabled = false; say(rs, errorText(err), true); });
    } }, [
      el('h2', { text: t('cab.rec.title') }), el('p', { text: t('cab.rec.p') }),
      el('div', { class: 'form-row' }, [site, getBtn]), rs
    ]);
    show([
      el('div', { class: 'cab-login' }, [
        el('h1', { text: t('cab.login.title') }), el('p', { class: 'lead', text: t('cab.login.lead') }),
        form, rec, steps,
        el('p', { class: 'cab-more' }, [el('a', { href: root.dataset.demo, text: t('cab.login.demo') })])
      ])
    ]);
  }

  function proofSteps(p) {
    var st = status();
    var btn = el('button', { class: 'btn btn-primary', type: 'button', text: t('cab.rec.check'), onclick: function () {
      btn.disabled = true; say(st, t('cab.rec.checking'));
      api('proof/check', { id: p.id }).then(load).catch(function (e) { btn.disabled = false; say(st, errorText(e), true); });
    } });
    return el('div', { class: 'cab-box' }, [
      el('p', { text: t('cab.rec.how', { host: p.host }) }),
      el('ol', { class: 'cab-ways' }, [
        el('li', {}, [t('cab.rec.m1'), copyRow('<meta name="reputationguard" content="' + p.code + '">')]),
        el('li', {}, [t('cab.rec.m2', { path: '\u2066' + p.host + '/reputationguard-' + p.code + '.txt\u2069' }), copyRow(p.code)]),
        el('li', {}, [t('cab.rec.m3'), copyRow('reputationguard=' + p.code)])
      ]),
      btn, st
    ]);
  }

  function login(key) {
    show([el('p', { class: 'cab-wait', role: 'status', text: t('cab.loading') })]);
    return api('login', { key: key }).then(load).catch(function (e) { loginView(errorText(e)); });
  }

  function load() {
    return api('me').then(function (d) { D = d; render(); }).catch(function (e) {
      if (e.code === 'signed_out') { loginView(); return; }
      show([el('p', { class: 'cab-wait', text: t('cab.offline') }), el('button', { class: 'btn btn-ghost', type: 'button', text: t('cab.retry'), onclick: load })]);
    });
  }

  // ---------- charts ----------

  var NS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  var redraw = [];

  // One series over time, 0 to 100, with a crosshair tooltip and a table for screen readers and print.
  function lineChart(points, format, name) {
    if (points.length < 2) return el('p', { class: 'cab-empty', text: points.length ? format(points[0].v) + ' · ' + date(points[0].at) + '. ' + t('cab.ch.one') : t('cab.ch.wait') });
    var H = 210, P = { l: 40, r: 48, t: 14, b: 26 };
    var box = el('div', { class: 'cab-chart', dir: 'ltr', tabindex: '0', role: 'img', 'aria-label': name + ': ' + points.map(function (p) { return date(p.at) + ' ' + format(p.v); }).join(', ') });
    var tip = el('div', { class: 'cab-tip', hidden: '' });
    function draw() {
      var W = box.clientWidth || 600;
      var x0 = points[0].at, x1 = points[points.length - 1].at;
      var X = function (at) { return P.l + (W - P.l - P.r) * (at - x0) / (x1 - x0 || 1); };
      var Y = function (v) { return P.t + (H - P.t - P.b) * (1 - v / 100); };
      var s = svg('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true' });
      [0, 50, 100].forEach(function (v) {
        s.appendChild(svg('line', { x1: P.l, x2: W - P.r, y1: Y(v), y2: Y(v), class: 'grid' }));
        s.appendChild(svg('text', { x: P.l - 8, y: Y(v) + 4, 'text-anchor': 'end' }, format(v)));
      });
      s.appendChild(svg('text', { x: P.l, y: H - 6 }, date(x0)));
      s.appendChild(svg('text', { x: W - P.r, y: H - 6, 'text-anchor': 'end' }, date(x1)));
      s.appendChild(svg('path', { class: 'line', d: points.map(function (p, i) { return (i ? 'L' : 'M') + X(p.at).toFixed(1) + ' ' + Y(p.v).toFixed(1); }).join('') }));
      var last = points[points.length - 1];
      if (points.length <= 14) points.forEach(function (p) { s.appendChild(svg('circle', { cx: X(p.at), cy: Y(p.v), r: 4, class: 'dot' })); });
      s.appendChild(svg('text', { x: X(last.at) + 9, y: Y(last.v) + 4, class: 'end' }, format(last.v)));
      var hair = svg('line', { y1: P.t, y2: H - P.b, class: 'hair', visibility: 'hidden' });
      var mark = svg('circle', { r: 6, class: 'dot on', visibility: 'hidden' });
      s.appendChild(hair); s.appendChild(mark);
      var at = -1;
      function focus(i) {
        at = i; var p = points[i], x = X(p.at);
        hair.setAttribute('x1', x); hair.setAttribute('x2', x); hair.setAttribute('visibility', 'visible');
        mark.setAttribute('cx', x); mark.setAttribute('cy', Y(p.v)); mark.setAttribute('visibility', 'visible');
        tip.replaceChildren(el('b', { text: format(p.v) }), el('span', { text: date(p.at, true) }));
        tip.hidden = false;
        tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px';
        tip.style.top = Math.max(0, Y(p.v) - tip.offsetHeight - 14) + 'px';
      }
      function blur() { at = -1; tip.hidden = true; hair.setAttribute('visibility', 'hidden'); mark.setAttribute('visibility', 'hidden'); }
      box.onpointermove = function (e) {
        var mx = e.clientX - box.getBoundingClientRect().left, best = 0;
        points.forEach(function (p, i) { if (Math.abs(X(p.at) - mx) < Math.abs(X(points[best].at) - mx)) best = i; });
        focus(best);
      };
      box.onpointerleave = blur; box.onblur = blur;
      box.onkeydown = function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        focus(Math.max(0, Math.min(points.length - 1, at < 0 ? points.length - 1 : at + (e.key === 'ArrowRight' ? 1 : -1))));
      };
      box.replaceChildren(s, tip);
    }
    redraw.push(draw);
    requestAnimationFrame(draw);
    return el('div', {}, [box, el('details', { class: 'cab-table' }, [
      el('summary', { text: t('cab.ch.table') }),
      el('table', {}, [
        el('thead', {}, [el('tr', {}, [el('th', { text: t('cab.ch.date') }), el('th', { text: name })])]),
        el('tbody', {}, points.slice().reverse().map(function (p) { return el('tr', {}, [el('td', { text: date(p.at, true) }), el('td', { text: format(p.v) })]); }))
      ])
    ])]);
  }

  function bar(label, value, share, note, cls) {
    var fill = el('i'); fill.style.width = Math.max(0, Math.min(100, share || 0)) + '%';
    return el('li', { class: cls || '' }, [el('span', { class: 'cab-bar-l' }, [el('b', { text: label }), note ? el('small', { text: note }) : null]), el('span', { class: 'cab-bar-v', text: value }), el('span', { class: 'cab-bar', 'aria-hidden': 'true' }, [fill])]);
  }

  // ---------- cabinet ----------

  var D = null;
  var tab = 'over';

  function doneRuns() { return D.runs.filter(function (r) { return r.status === 'done' && r.rate != null; }); }
  function unread() { return D.messages.filter(function (m) { return m.sender === 'specialist' && !m.read_at; }).length; }
  function delta(a, b, format) {
    if (a == null || b == null || a === b) return null;
    var up = a > b;
    return el('span', { class: 'cab-delta ' + (up ? 'up' : 'down') }, [el('i', { 'aria-hidden': 'true', text: up ? '▲' : '▼' }), ' ' + t('cab.delta', { n: '\u2066' + (up ? '+' : '−') + format(Math.abs(a - b)) + '\u2069' })]);
  }

  function render() {
    redraw = [];
    var pending = D.status === 'pending';
    var linkBox = el('div', { class: 'cab-box', hidden: '' });
    var head = el('div', { class: 'cab-head' }, [
      el('div', {}, [
        el('h1', { text: D.name }),
        el('p', { class: 'mono cab-sub' }, [el('bdi', { text: D.host }), ' · ' + (PLAN[D.plan] || t('cab.plan.boost'))])
      ]),
      DEMO ? el('div', { class: 'cab-acts' }, [el('a', { class: 'btn btn-primary btn-sm', href: root.dataset.check, text: t('cab.demo.cta') })])
        : el('div', { class: 'cab-acts' }, [
          el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.link'), onclick: function () { linkBox.hidden = !linkBox.hidden; } }),
          el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.out'), onclick: function () { api('logout', {}).catch(function () {}).then(function () { D = null; loginView(); }); } })
        ])
    ]);
    linkBox.appendChild(el('p', { text: t('cab.link.p') }));
    var make = el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.link.make'), onclick: function () {
      make.disabled = true;
      api('key', {}).then(function (r) { linkBox.replaceChildren(el('p', { text: t('cab.link.done') }), copyRow(here() + '#k=' + r.key)); })
        .catch(function () { make.disabled = false; });
    } });
    linkBox.appendChild(make);
    if (pending) {
      show([head, linkBox, el('div', { class: 'cab-box cab-pend' }, [el('h2', { text: t('cab.pend.title') }), el('p', { text: t('cab.pend.p') }), el('p', { text: t('cab.pend.msg') })]), messagesView()]);
      markRead();
      return;
    }
    var views = { over: overview, ai: answersView, fixes: fixesView, docs: docsView, msg: messagesView };
    var panel = el('div', { class: 'cab-panel', role: 'tabpanel', id: 'cabPanel', tabindex: '-1' });
    var tabs = el('div', { class: 'cab-tabs', role: 'tablist' }, Object.keys(views).map(function (id) {
      var n = id === 'msg' ? unread() : 0;
      return el('button', { type: 'button', role: 'tab', id: 'tab-' + id, 'aria-controls': 'cabPanel', 'data-tab': id, onclick: function () { open(id); }, onkeydown: function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        if (document.dir === 'rtl') step = -step;
        var ids = Object.keys(views), to = ids[(ids.indexOf(id) + step + ids.length) % ids.length];
        open(to); document.getElementById('tab-' + to).focus();
      } }, [t('cab.tab.' + id), n ? el('span', { class: 'cab-badge', text: String(n) }) : null]);
    }));
    function open(id) {
      tab = id; redraw = [];
      tabs.querySelectorAll('button').forEach(function (b) { var on = b.dataset.tab === id; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      panel.setAttribute('aria-labelledby', 'tab-' + id);
      panel.replaceChildren(views[id]());
      if (id === 'msg') { markRead(); var bd = tabs.querySelector('.cab-badge'); if (bd) bd.remove(); }
    }
    show([
      DEMO ? el('p', { class: 'cab-note', text: t('cab.demo.note') }) : null,
      head, linkBox,
      D.status === 'paused' ? el('p', { class: 'cab-note', text: t('cab.paused') }) : null,
      tabs, panel
    ]);
    open(tab);
  }

  function overview() {
    var runs = doneRuns(), last = runs[runs.length - 1], prev = runs[runs.length - 2];
    var snaps = D.snapshots, s1 = snaps[snaps.length - 1], s0 = snaps[snaps.length - 2];
    var done = D.tasks.filter(function (x) { return x.status === 'done'; }).length;
    function tile(label, big, note, d) { return el('div', { class: 'cab-tile' }, [el('span', { class: 'mono', text: label }), el('strong', { text: big }), d, el('small', { text: note })]); }
    var next = D.next ? date(Math.max(D.next, Date.now())) : last && !D.planned.every ? '—' : t('cab.k.soon');
    var st = status();
    var again = DEMO || D.status !== 'active' ? null : el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.recheck'), onclick: function () {
      if (D.canRecheckAt > Date.now()) { say(st, t('cab.recheck.soon'), true); return; }
      again.disabled = true; say(st, t('cab.rechecking'));
      api('recheck', {}).then(load).catch(function (e) { again.disabled = false; say(st, t(e.code === 'too_soon' ? 'cab.recheck.soon' : e.code === 'unreadable' ? 'cab.recheck.fail' : 'cab.offline'), true); });
    } });
    return el('div', {}, [
      el('div', { class: 'cab-tiles' }, [
        tile(t('cab.k.ai'), last ? pct(last.rate) : '—', last ? t('cab.k.aiP') : t('cab.k.none'), last && prev ? delta(last.rate, prev.rate, String) : null),
        tile(t('cab.k.site'), s1 ? String(s1.score) : '—', s1 ? t('cab.k.siteP') : t('cab.k.none'), s1 && s0 ? delta(s1.score, s0.score, String) : null),
        tile(t('cab.k.fixes'), D.tasks.length ? '\u2066' + done + ' / ' + D.tasks.length + '\u2069' : '—', t('cab.k.fixesP')),
        tile(t('cab.k.next'), next, D.planned.every ? '' : t('cab.k.nextOnce'))
      ]),
      el('div', { class: 'cab-cols' }, [
        el('section', {}, [el('h2', { text: t('cab.ch.ai') }), el('p', { text: t('cab.ch.aiP') }), lineChart(runs.map(function (r) { return { at: r.at, v: r.rate }; }), pct, t('cab.k.ai'))]),
        el('section', {}, [el('h2', { text: t('cab.ch.site') }), el('p', { text: t('cab.ch.siteP') }),
          snaps.length ? lineChart(snaps.map(function (s) { return { at: s.at, v: s.score }; }), String, t('cab.k.site')) : el('p', { class: 'cab-empty', text: t('cab.ch.waitSite') }), again, again ? st : null]),
        last ? el('section', {}, [el('h2', { text: t('cab.by') }), el('ul', { class: 'cab-bars' }, last.assistants.map(function (a) {
          return bar(AI[a.id] || a.id, pct(a.rate), a.rate, a.rate == null ? t('cab.by.none') : a.position ? t('cab.by.pos', { n: '\u2066#' + Math.round(a.position) + '\u2069' }) : null);
        }))]) : null,
        last ? el('section', {}, [el('h2', { text: t('cab.riv') }), el('p', { text: t('cab.riv.p') }), rivals(last)]) : null
      ])
    ]);
  }

  function rivals(run) {
    var list = run.rivals.slice(0, 5).map(function (r) { return { name: r.name, count: r.count }; });
    list.push({ name: D.name, count: run.mentioned, you: true });
    list.sort(function (a, b) { return b.count - a.count; });
    return el('ul', { class: 'cab-bars' }, list.map(function (r) {
      return bar(r.name, t('cab.riv.n', { n: r.count, of: run.answered }), 100 * r.count / run.answered, r.you ? t('cab.riv.you') : null, r.you ? 'you' : 'them');
    }));
  }

  function answersView() {
    var runs = D.runs.slice().reverse();
    if (!runs.length) return el('div', {}, [el('p', { class: 'cab-empty', text: t('cab.ch.wait') })]);
    var list = el('div', { class: 'cab-qs' });
    var note = el('p', { class: 'cab-fine' });
    function label(r) { return date(r.at, true) + (r.status === 'done' ? ' · ' + pct(r.rate) : ' · ' + t('cab.ai.running', { n: r.answered, of: r.total })); }
    var pick = el('select', { 'aria-label': t('cab.ai.run'), onchange: function () { draw(runs[pick.selectedIndex]); } }, runs.map(function (r) { return el('option', { text: label(r) }); }));
    function draw(r) {
      note.textContent = (r.failed ? t('cab.ai.failed', { n: r.failed }) + ' ' : '') + t('cab.ai.sample');
      list.replaceChildren.apply(list, r.questions.map(function (q, i) {
        var body = el('div', { class: 'cab-as' });
        var d = el('details', { class: 'cab-q', ontoggle: function () {
          if (!d.open || body.firstChild) return;
          var get = DEMO ? Promise.resolve({ answers: demoAnswers(r, i) }) : api('answers?run=' + r.id + '&q=' + i);
          get.then(function (x) { body.replaceChildren.apply(body, x.answers.map(answerCard)); if (!x.answers.length) body.appendChild(el('p', { text: t('cab.by.none') })); })
            .catch(function () { d.open = false; });
        } }, [
          el('summary', {}, [el('span', { class: 'cab-qt', dir: dirOf(q.q), text: q.q }), el('span', { class: 'cab-chips' }, r.assistants.map(function (a) {
            var c = q.by[a.id];
            return el('span', { class: 'cab-chip ' + (!c ? 'na' : c.n ? 'yes' : 'no') }, [AI[a.id] + ' ', el('b', { dir: 'ltr', text: c ? c.n + '/' + c.of : '—' })]);
          }))]), body
        ]);
        return d;
      }));
    }
    draw(runs[0]);
    return el('div', {}, [el('p', { class: 'cab-lead', text: t('cab.ai.p') }), el('label', { class: 'cab-pick' }, [el('span', { class: 'mono', text: t('cab.ai.run') }), pick]), list, note]);
  }

  function answerCard(a) {
    var src = a.sources.filter(function (s) { return /^https?:\/\//.test(s.url); }).slice(0, 6);
    return el('article', { class: 'cab-a' }, [
      el('div', { class: 'cab-a-top' }, [el('b', { text: AI[a.assistant] || a.assistant }), el('span', { class: 'cab-chip ' + (a.mentioned ? 'yes' : 'no') }, [icon(a.mentioned ? 'check' : 'x'), t(a.mentioned ? 'cab.ai.yes' : 'cab.ai.no')])]),
      el('p', { class: 'cab-a-text', dir: dirOf(a.text), text: a.text.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }),
      a.names.length ? el('p', {}, [el('b', { text: t('cab.ai.names') + COLON }), el('bdi', { text: a.names.join(', ') })]) : null,
      src.length ? el('p', { class: 'cab-src' }, [el('b', { text: t('cab.ai.src') + COLON })].concat(src.map(function (s) {
        return el('a', { href: s.url, target: '_blank', rel: 'noopener nofollow', text: new URL(s.url).hostname.replace(/^www\./, '') });
      }))) : null
    ]);
  }

  function fixesView() {
    var out = [el('p', { class: 'cab-lead', text: t('cab.fx.p') })];
    var cols = ['doing', 'open', 'done'].map(function (st) {
      var items = D.tasks.filter(function (x) { return x.status === st; });
      return el('section', { class: 'cab-fx ' + st }, [el('h2', {}, [t('cab.fx.' + st), el('span', { class: 'cab-count', text: String(items.length) })]),
        items.length ? el('ul', {}, items.map(function (x) {
          return el('li', {}, [
            el('b', { text: x.signal ? t('sig.' + x.signal) : x.title }),
            x.note ? el('p', { text: x.note }) : null,
            x.verified ? el('small', {}, [icon('check'), t('cab.fx.seen', { date: date(x.verified, true) })]) : st === 'done' ? el('small', { text: date(x.updated, true) }) : null
          ]);
        })) : el('p', { class: 'cab-empty', text: t('cab.fx.none') })]);
    });
    return el('div', {}, out.concat([el('div', { class: 'cab-board' }, cols)]));
  }

  function docsView() {
    return el('div', {}, [el('p', { class: 'cab-lead', text: t('cab.docs.p') })].concat(D.reports.length ? D.reports.map(function (r, i) {
      var d = el('details', { class: 'cab-q' }, [
        el('summary', {}, [el('span', { class: 'cab-qt', text: r.title }), el('span', { class: 'mono cab-when', text: date(r.at, true) })]),
        el('div', { class: 'cab-doc' }, [r.body ? el('p', { class: 'cab-a-text', dir: dirOf(r.body), text: r.body }) : null, r.url ? el('a', { class: 'btn btn-ghost btn-sm', href: r.url, target: '_blank', rel: 'noopener', text: t('cab.docs.open') }) : null])
      ]);
      if (!i) d.open = true;
      return d;
    }) : [el('p', { class: 'cab-empty', text: t('cab.docs.none') })]));
  }

  function messagesView() {
    var st = status();
    var text = el('textarea', { rows: '3', maxlength: '4000', placeholder: t('cab.msg.ph'), 'aria-label': t('cab.msg.ph') });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: t('cab.msg.send') });
    var list = el('div', { class: 'cab-msgs', 'aria-live': 'polite' });
    function draw() {
      list.replaceChildren.apply(list, D.messages.length ? D.messages.map(function (m) {
        return el('div', { class: 'cab-m ' + m.sender }, [el('small', { class: 'mono', text: t(m.sender === 'client' ? 'cab.msg.you' : 'cab.msg.we') + ' · ' + date(m.at) }), el('p', { dir: dirOf(m.body), text: m.body })]);
      }) : [el('p', { class: 'cab-empty', text: t('cab.msg.none') })]);
    }
    draw();
    return el('div', { class: 'cab-chat' }, [el('p', { class: 'cab-lead', text: t('cab.msg.p') }), list, el('form', { class: 'cab-send', novalidate: 'novalidate', onsubmit: function (e) {
      e.preventDefault();
      var v = text.value.trim();
      if (!v) { text.focus(); return; }
      if (DEMO) { say(st, t('cab.msg.demo')); return; }
      btn.disabled = true;
      api('message', { text: v }).then(function () { return api('me'); }).then(function (d) { D = d; text.value = ''; say(st, ''); draw(); })
        .catch(function () { say(st, t('cab.msg.fail'), true); }).then(function () { btn.disabled = false; });
    } }, [text, btn]), st]);
  }
  function markRead() {
    if (DEMO || !unread()) return;
    api('read', {}).then(function () { D.messages.forEach(function (m) { if (m.sender === 'specialist') m.read_at = m.read_at || Date.now(); }); }).catch(function () {});
  }

  // ---------- sample data (fictional, labelled as a sample on the page) ----------

  var A = 'Harbor Point Dental', B = 'Point Loma Family Dental';
  function demoData() {
    var day = 86400000, now = Date.now(), qs = JSON.parse(root.dataset.questions);
    var ids = ['chatgpt', 'gemini', 'perplexity', 'claude'];
    var table = [[1, 0, 1, 0], [1, 1, 1, 1], [1, 1, 2, 1], [2, 1, 2, 1], [2, 2, 2, 1]]; // how many of 2 runs name the business in a typical question
    var runs = table.map(function (row, m) {
      var questions = qs.map(function (q, i) {
        var by = {};
        ids.forEach(function (id, k) { by[id] = { n: Math.max(0, Math.min(2, row[k] - ((i * 3 + k + m) % 4 === 0 ? 1 : 0))), of: 2 }; });
        return { q: q, by: by };
      });
      var sum = function (id) { return questions.reduce(function (s, q) { return s + q.by[id].n; }, 0); };
      var total = qs.length * 2, named = ids.reduce(function (s, id) { return s + sum(id); }, 0);
      return {
        id: 'demo' + m, at: now - (4 - m) * 30 * day - 6 * day, status: 'done', total: total * 4, answered: total * 4, failed: 0, mentioned: named, rate: Math.round(100 * named / (total * 4)),
        assistants: ids.map(function (id, k) { return { id: id, answered: total, mentioned: sum(id), rate: Math.round(100 * sum(id) / total), position: 4 - Math.min(2, row[k]) }; }),
        rivals: [{ name: A, count: 41 - m }, { name: B, count: 33 - m * 2 }, { name: 'Mission Hills Smiles', count: 19 }],
        questions: questions
      };
    });
    var score = [41, 41, 48, 48, 55, 55, 62, 62, 62, 70, 70, 74, 74, 78, 78, 83];
    var fix = function (signal, st, ago, seen) { return { signal: signal, status: st, updated: now - ago * day, verified: seen ? now - ago * day : null }; };
    return {
      host: 'baysidedental.example', name: 'Bayside Dental Studio', plan: 'authority', status: 'active',
      snapshots: score.map(function (s, i) { return { at: now - (score.length - 1 - i) * 7 * day, score: s }; }),
      tasks: [fix('faq', 'doing', 3), { title: t('cab.d.t1'), status: 'doing', updated: now - 4 * day }, fix('freshness', 'open', 9), fix('schema', 'done', 84, true), fix('location', 'done', 70, true), fix('titles', 'done', 42, true), fix('contacts', 'done', 28, true), fix('headings', 'done', 14, true)],
      reports: [{ at: now - 5 * day, title: t('cab.d.r1t'), body: t('cab.d.r1b') }, { at: now - 124 * day, title: t('cab.d.r2t'), body: t('cab.d.r2b'), url: root.dataset.sample }],
      messages: [{ at: now - 3 * day, sender: 'specialist', body: t('cab.d.m1'), read_at: 1 }, { at: now - 2 * day, sender: 'client', body: t('cab.d.m2') }, { at: now - 2 * day, sender: 'specialist', body: t('cab.d.m3') }],
      runs: runs, next: now + 24 * day, planned: { every: 30 * day }
    };
  }
  function demoAnswers(run, i) {
    var out = [];
    run.assistants.forEach(function (a, k) {
      var c = run.questions[i].by[a.id];
      for (var n = 0; n < c.of; n++) {
        var yes = n < c.n, names = yes ? [A, D.name] : [A, B];
        out.push({ assistant: a.id, mentioned: yes, names: names, sources: [], text: t((k + n) % 2 ? 'cab.d.a2' : 'cab.d.a1', { a: names[0], b: names[1] }) });
      }
    });
    return out;
  }

  // ---------- start ----------

  var timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { redraw.forEach(function (f) { f(); }); }, 120); });

  function start() {
    if (DEMO) { D = demoData(); render(); return; }
    var m = location.hash.match(/^#k=([\w-]{20,80})$/);
    if (!m) { load(); return; }
    history.replaceState(null, '', location.pathname + location.search); // the key must not stay in the address bar
    login(m[1]);
  }
  window.addEventListener('hashchange', function () { if (/^#k=/.test(location.hash)) start(); });
  start();
})();
