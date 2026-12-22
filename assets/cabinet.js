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
    'cab.loading': 'Opening your portal…',
    'cab.offline': 'We couldn’t reach the server. Check your connection and try again.',
    'cab.retry': 'Try again',
    'cab.login.title': 'Client portal',
    'cab.login.lead': 'Open the private link you received after payment. There is no password to remember.',
    'cab.login.paste': 'Or paste the link here',
    'cab.login.open': 'Open',
    'cab.login.bad': 'This link doesn’t work. It may have been replaced by a newer one.',
    'cab.login.many': 'Too many attempts. Please wait an hour or call us at {phone}.',
    'cab.try.t': 'Not a client yet?',
    'cab.try.p': 'Look around a sample portal with fictional data. No payment or sign-up.',
    'cab.try.b': 'See a sample portal',
    'cab.demo.plans': 'See plans',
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
    'cab.rec.none': 'The website is yours, but it has no portal yet. It opens after payment. Questions? {phone}',
    'cab.rec.expired': 'This code has expired. Get a new one.',
    'cab.copy': 'Copy',
    'cab.copied': 'Copied',
    'cab.plan.boost': 'Deep audit + 3 critical fixes',
    'cab.out': 'Sign out',
    'cab.link': 'Access and plan',
    'cab.link.p': 'A new link replaces the current one, switches off the viewing link and signs out your other devices. Anyone with the link can open the portal, so share it only with people you trust.',
    'cab.link.make': 'Create a new link',
    'cab.link.done': 'Your new link. Save it now, we don’t show it again.',
    'cab.paused': 'Your plan is paused, so checks and measurements have stopped. Your history stays here.',
    'cab.pend.title': 'Your portal is almost ready',
    'cab.pend.p': 'We’re matching your payment with your details. A specialist opens the portal within 24 hours, and the first website check and AI measurement start right after that.',
    'cab.pend.msg': 'You can already write to your specialist here.',
    'cab.demo.note': 'Sample portal. The business, competitors, answers and numbers are fictional.',
    'cab.demo.cta': 'Check my website free',
    'cab.tab.over': 'Overview',
    'cab.tab.ai': 'AI answers',
    'cab.tab.src': 'Sources',
    'cab.tab.about': 'About you',
    'cab.tab.fixes': 'Fixes',
    'cab.tab.docs': 'Reports',
    'cab.tab.msg': 'Messages',
    'cab.k.ai': 'AI names you',
    'cab.k.aiP': 'in {n} of {of} answers',
    'cab.k.site': 'Website score',
    'cab.k.siteP': 'how ready your site is for AI, out of 100',
    'cab.k.fixes': 'Fixes done',
    'cab.k.fixesP': 'confirmed by our checks or your specialist',
    'cab.k.next': 'Next measurement',
    'cab.k.nextOnce': 'The audit includes one measurement',
    'cab.k.soon': 'Soon',
    'cab.k.none': 'No data yet',
    'cab.delta': '{n} since the last one',
    'cab.delta0': '{n} since the start',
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
    'cab.fx.wait': 'Done. Our next check will confirm it.',
    'cab.fx.see': 'See the result',
    'cab.fx.high': 'High impact',
    'cab.fx.mid': 'Medium impact',
    'cab.fx.low': 'Low impact',
    'cab.why.crawlers': 'If assistants can’t open the site, they can’t use it in answers.',
    'cab.why.content': 'Many assistants read only plain text, so the rest stays invisible to them.',
    'cab.why.schema': 'It tells assistants exactly who you are, where you are and how to reach you.',
    'cab.why.contacts': 'Assistants quote the phone and address they can find.',
    'cab.why.titles': 'It’s the first thing assistants read about a page.',
    'cab.why.faq': 'Short, direct answers are the easiest thing for AI to quote.',
    'cab.why.freshness': 'Assistants trust pages that are clearly kept up to date.',
    'cab.why.headings': 'Clear headings help assistants find the right part of the page.',
    'cab.why.https': 'Browsers and assistants avoid sites without a secure connection.',
    'cab.why.speed': 'Slow pages are often skipped.',
    'cab.why.technical': 'Small technical errors make a page harder to read correctly.',
    'cab.why.location': 'Without the city, AI can’t tie you to questions from people nearby.',
    'cab.view': 'View only. Messages, approvals and settings are hidden.',
    'cab.v.now': 'AI assistants named you in {n} of {of} answers.',
    'cab.v.up': 'That’s {n} points more than last time.',
    'cab.v.down': 'That’s {n} points less than last time. AI answers change from day to day, so we look at several measurements before drawing conclusions.',
    'cab.v.same': 'That’s about the same as last time.',
    'cab.v.first': 'This is your starting point. The next measurement will show the change.',
    'cab.v.base': 'At the start it was {rate}.',
    'cab.v.range': 'Most often: {a}, {x}. Least often: {b}, {y}.',
    'cab.v.note': 'From your specialist',
    'cab.v.print': 'Print or save as PDF',
    'cab.goal': 'Goal: AI names you in {rate} of answers',
    'cab.goal.by': 'by {date}',
    'cab.goal.now': 'now {rate}',
    'cab.req.title': 'We need your answer',
    'cab.req.open': 'Take a look',
    'cab.req.approve': 'Approve',
    'cab.req.changes': 'Ask for changes',
    'cab.req.what': 'What should we change?',
    'cab.req.your': 'Your answer',
    'cab.req.thanks': 'Thank you. Your specialist has your answer.',
    'cab.req.fail': 'Your answer wasn’t saved. Please try again.',
    'cab.req.demo': 'This is a sample, so nothing is sent.',
    'cab.st.title': 'Getting started',
    'cab.st.form': 'Business details received',
    'cab.st.pay': 'Payment matched',
    'cab.st.facts': 'Your phone, address and hours',
    'cab.st.site': 'First website check',
    'cab.st.ai': 'First AI measurement',
    'cab.st.report': 'First report',
    'cab.st.add': 'Add',
    'cab.log.title': 'What we’ve done',
    'cab.log.new': 'New',
    'cab.log.fix': 'Fixed: {x}',
    'cab.log.run': 'AI measurement: named in {n} of {of} answers',
    'cab.log.report': 'Report: {x}',
    'cab.log.ok': 'You approved: {x}',
    'cab.ch.marks': 'Diamonds mark completed fixes. They show timing, not proof of cause.',
    'cab.ch.fixes': 'Fixes since the previous one: {n}',
    'cab.how.title': 'How we count',
    'cab.how.p': 'The questions never mention your name. We divide the answers that name you by all the answers we received; technical failures don’t count. A change of a few points is normal.',
    'cab.f.all': 'All',
    'cab.f.lost': 'Others named, not you',
    'cab.f.yes': 'Names you',
    'cab.f.none': 'Nothing here in this measurement.',
    'cab.ai.lost': 'Named instead of you',
    'cab.ai.own': 'your site',
    'cab.src.p': 'The sites AI cited while answering your customers’ questions. Pages that don’t name you are our work list.',
    'cab.src.n': 'in {n} of {of} answers',
    'cab.src.own': 'Your site',
    'cab.src.reviews': 'Reviews and listings',
    'cab.src.social': 'Social and forums',
    'cab.src.reference': 'Reference',
    'cab.src.rival': 'Competitor',
    'cab.src.other': 'Other site',
    'cab.src.yes': 'Names you',
    'cab.src.no': 'Doesn’t name you',
    'cab.src.blocked': 'Couldn’t check',
    'cab.src.unchecked': 'Checking',
    'cab.src.none': 'Sources appear after the first measurement.',
    'cab.src.note': 'We read the most cited page of each site automatically. Some sites block such visits, so we can’t always tell.',
    'cab.ab.p': 'We ask each assistant what it knows about your business and compare the reply with your details.',
    'cab.ab.phone': 'Phone',
    'cab.ab.address': 'Address',
    'cab.ab.hours': 'Opening hours',
    'cab.ab.website': 'Website',
    'cab.ab.true': 'Your details',
    'cab.ab.ok': 'Correct',
    'cab.ab.bad': 'Wrong',
    'cab.ab.look': 'Being reviewed',
    'cab.ab.unk': 'didn’t say',
    'cab.ab.empty': 'not filled in',
    'cab.ab.edit': 'Edit your details',
    'cab.ab.save': 'Save',
    'cab.ab.wait': 'Replies appear after the first measurement.',
    'cab.ab.good': 'What AI praises',
    'cab.ab.weak': 'What AI criticises',
    'cab.ab.none': 'Nothing yet.',
    'cab.ab.note': 'These are the assistants’ own words, based on reviews and pages they found. They can be wrong.',
    'cab.plan.title': 'Your plan',
    'cab.plan.q': 'Questions',
    'cab.plan.a': 'Assistants',
    'cab.plan.r': 'Times each',
    'cab.plan.month': 'Every month',
    'cab.plan.week': 'Every week',
    'cab.plan.once': 'One time',
    'cab.plan.manage': 'Manage subscription',
    'cab.link.title': 'Your private link',
    'cab.share.title': 'Link for viewing only',
    'cab.share.p': 'For a partner or an accountant. They see the results, but not your messages, and can’t change anything.',
    'cab.share.make': 'Create a viewing link',
    'cab.share.off': 'Switch it off',
    'cab.share.on': 'A viewing link is active. A new one replaces it.',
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
    'cab.d.note': 'Claude still names you least often, because the city guides it reads don’t list you yet. This month we work on two of them.',
    'cab.d.q': 'Implant page: is the text ready to publish?',
    'cab.d.qp': 'Please check the prices and the names of the doctors.',
    'cab.d.g1': 'gentle with nervous patients',
    'cab.d.g2': 'clear prices before treatment',
    'cab.d.w1': 'hard to park nearby',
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
      var m = link.value.trim().match(/(?:#[kv]=|^)([\w-]{20,80})$/);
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
        form,
        el('section', { class: 'cab-box cab-try' }, [el('div', {}, [el('h2', { text: t('cab.try.t') }), el('p', { text: t('cab.try.p') })]), el('a', { class: 'btn btn-ghost', href: root.dataset.demo, text: t('cab.try.b') })]),
        rec, steps
      ])
    ]);
  }

  function proofSteps(p) {
    var st = status();
    var btn = el('button', { class: 'btn btn-primary', type: 'button', text: t('cab.rec.check'), onclick: function () {
      btn.disabled = true; say(st, t('cab.rec.checking'));
      api('proof/check', { id: p.id }).then(function (r) {
        // The proof gives a new private link and stops the earlier ones.
        show([el('div', { class: 'cab-login' }, [el('h1', { text: t('cab.link.title') }), el('div', { class: 'cab-box' }, [el('p', { text: t('cab.link.done') }), copyRow(here() + '#k=' + r.key), el('button', { class: 'btn btn-primary', type: 'button', text: t('cab.login.open'), onclick: load })])])]);
      }).catch(function (e) { btn.disabled = false; say(st, errorText(e), true); });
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
  function lineChart(points, format, name, marks) {
    marks = (marks || []).filter(function (m) { return points.length > 1 && m >= points[0].at && m <= points[points.length - 1].at; });
    if (points.length < 2) return el('p', { class: 'cab-empty', text: points.length ? format(points[0].v) + ' · ' + date(points[0].at) + '. ' + t('cab.ch.one') : t('cab.ch.wait') });
    var H = 210, P = { l: 40, r: 48, t: 14, b: 30 };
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
      s.appendChild(svg('text', { x: P.l, y: H - 2 }, date(x0)));
      s.appendChild(svg('text', { x: W - P.r, y: H - 2, 'text-anchor': 'end' }, date(x1)));
      s.appendChild(svg('path', { class: 'line', d: points.map(function (p, i) { return (i ? 'L' : 'M') + X(p.at).toFixed(1) + ' ' + Y(p.v).toFixed(1); }).join('') }));
      marks.forEach(function (m) { var x = X(m), y = H - P.b; s.appendChild(svg('path', { class: 'work', d: 'M' + x + ' ' + (y - 6) + 'l6 6l-6 6l-6 -6z' })); });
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
        var n = i ? marks.filter(function (m) { return m > points[i - 1].at && m <= p.at; }).length : 0;
        if (n) tip.appendChild(el('span', { text: t('cab.ch.fixes', { n: n }) }));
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
    return el('div', {}, [box, marks.length ? el('p', { class: 'cab-key-note', text: t('cab.ch.marks') }) : null, el('details', { class: 'cab-table' }, [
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
  function delta(a, b, format, key) {
    if (a == null || b == null || a === b) return null;
    var up = a > b;
    return el('span', { class: 'cab-delta ' + (up ? 'up' : 'down') }, [el('i', { 'aria-hidden': 'true', text: up ? '▲' : '▼' }), ' ' + t(key || 'cab.delta', { n: '\u2066' + (up ? '+' : '−') + format(Math.abs(a - b)) + '\u2069' })]);
  }

  function render() {
    redraw = [];
    var pending = D.status === 'pending';
    var linkBox = el('div', { class: 'cab-box', hidden: '' });
    var head = el('div', { class: 'cab-head' }, [
      el('div', {}, [
        el('h1', { text: D.name }),
        el('p', { class: 'mono cab-sub' }, [el('bdi', { text: D.host }), ' · ' + planName()])
      ]),
      DEMO ? el('div', { class: 'cab-acts' }, [el('a', { class: 'btn btn-ghost btn-sm', href: root.dataset.check.replace('#check', '#pricing'), text: t('cab.demo.plans') }), el('a', { class: 'btn btn-primary btn-sm', href: root.dataset.check, text: t('cab.demo.cta') })])
        : el('div', { class: 'cab-acts' }, [
          D.readonly ? null : el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.link'), onclick: function () { linkBox.hidden = !linkBox.hidden; } }),
          el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.out'), onclick: function () { api('logout', {}).catch(function () {}).then(function () { D = null; loginView(); }); } })
        ])
    ]);
    if (!D.readonly && !DEMO) accessBox(linkBox);
    if (pending) {
      show([head, linkBox, el('div', { class: 'cab-box cab-pend' }, [el('h2', { text: t('cab.pend.title') }), el('p', { text: t('cab.pend.p') }), D.readonly ? null : el('p', { text: t('cab.pend.msg') })]), startList(), D.readonly ? null : messagesView()]);
      markRead();
      return;
    }
    var views = { over: overview, ai: answersView, src: sourcesView, about: aboutView, fixes: fixesView, docs: docsView, msg: messagesView };
    if (D.readonly) { delete views.msg; if (tab === 'msg') tab = 'over'; }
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
    go = open;
    function open(id) {
      tab = id; redraw = [];
      tabs.querySelectorAll('button').forEach(function (b) { var on = b.dataset.tab === id; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
      panel.setAttribute('aria-labelledby', 'tab-' + id);
      panel.replaceChildren(views[id]());
      if (id === 'msg') { markRead(); var bd = tabs.querySelector('.cab-badge'); if (bd) bd.remove(); }
    }
    show([
      DEMO ? el('p', { class: 'cab-note', text: t('cab.demo.note') }) : null,
      D.readonly ? el('p', { class: 'cab-note', text: t('cab.view') }) : null,
      head, linkBox,
      D.status === 'paused' ? el('p', { class: 'cab-note', text: t('cab.paused') }) : null,
      tabs, panel
    ]);
    open(tab);
  }

  var go = null; // opens a tab
  function planName() { return PLAN[D.plan] || t('cab.plan.boost'); }
  function taskName(x) { return x.signal ? t('sig.' + x.signal) : x.title; }

  // Plan, private link and the link for viewing only.
  function accessBox(box) {
    var P = D.planned;
    var made = el('div'), shared = el('div');
    var make = el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.link.make'), onclick: function () {
      make.disabled = true;
      api('key', {}).then(function (r) { made.replaceChildren(el('p', { text: t('cab.link.done') }), copyRow(here() + '#k=' + r.key)); D.shared = false; drawShare(); }).catch(function () { make.disabled = false; });
    } });
    function drawShare(key) {
      var set = function (on) { return function (e) { e.target.disabled = true; api('share', { on: on }).then(function (r) { D.shared = on; drawShare(r.key); }).catch(function () { e.target.disabled = false; }); }; };
      shared.replaceChildren.apply(shared, [
        key ? el('div', {}, [el('p', { text: t('cab.link.done') }), copyRow(here() + '#v=' + key)]) : D.shared ? el('p', { text: t('cab.share.on') }) : null,
        el('div', { class: 'cab-acts' }, [key ? null : el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.share.make'), onclick: set(true) }), D.shared ? el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.share.off'), onclick: set(false) }) : null])
      ].filter(Boolean));
    }
    drawShare();
    box.appendChild(el('div', { class: 'cab-access' }, [
      P ? el('section', {}, [el('h2', { text: t('cab.plan.title') }), el('p', { text: planName() }),
        el('ul', { class: 'cab-plan' }, [[t('cab.plan.q'), P.questions.length || '—'], [t('cab.plan.a'), P.assistants.map(function (a) { return AI[a]; }).join(', ') || '—'], [t('cab.plan.r'), P.reps]].map(function (x) { return el('li', {}, [el('span', { text: x[0] }), el('b', { text: String(x[1]) })]); })),
        el('p', { text: t(!P.every ? 'cab.plan.once' : P.every > 10 * 86400000 ? 'cab.plan.month' : 'cab.plan.week') }),
        P.every ? el('a', { class: 'btn btn-ghost btn-sm', href: root.dataset.portal, target: '_blank', rel: 'noopener', text: t('cab.plan.manage') }) : null]) : null,
      el('section', {}, [el('h2', { text: t('cab.link.title') }), el('p', { text: t('cab.link.p') }), make, made]),
      el('section', {}, [el('h2', { text: t('cab.share.title') }), el('p', { text: t('cab.share.p') }), shared])
    ]));
  }

  // The first steps, shown until all of them are done.
  function startList() {
    var T = D.truth || {}, runs = D.runs || [];
    var steps = [['form', true], ['pay', D.started], ['facts', Boolean(T.phone && T.address && T.hours)], ['site', (D.snapshots || []).length > 0], ['ai', runs.some(function (r) { return r.status === 'done'; })], ['report', (D.reports || []).length > 0]];
    if (steps.every(function (x) { return x[1]; })) return null;
    return el('section', { class: 'cab-start' }, [el('h2', { text: t('cab.st.title') }), el('ol', {}, steps.map(function (x) {
      return el('li', { class: x[1] ? 'ok' : '' }, [el('i', { 'aria-hidden': 'true' }, [x[1] ? icon('check') : null]), el('span', { text: t('cab.st.' + x[0]) }),
        x[0] === 'facts' && !x[1] && go && !D.readonly && D.status !== 'pending' ? el('button', { class: 'cab-linkbtn', type: 'button', text: t('cab.st.add'), onclick: function () { go('about'); } }) : null]);
    }))]);
  }

  // Everything that waits for the client, with one decision per card.
  function needsYou() {
    var open = (D.requests || []).filter(function (q) { return q.status === 'open'; });
    if (!open.length) return null;
    return el('section', { class: 'cab-need' }, [el('h2', {}, [t('cab.req.title'), el('span', { class: 'cab-count', text: String(open.length) })])].concat(open.map(function (q) {
      var st = status(), card, form;
      var text = el('textarea', { rows: '3', maxlength: '4000', 'aria-label': t(q.kind === 'approve' ? 'cab.req.what' : 'cab.req.your'), placeholder: t(q.kind === 'approve' ? 'cab.req.what' : 'cab.req.your') });
      function send(approve) {
        if (!approve && !text.value.trim()) { text.focus(); return; }
        if (DEMO) { say(st, t('cab.req.demo')); return; }
        card.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        api('answer', { id: q.id, approve: approve, text: text.value.trim() }).then(function () {
          q.status = approve ? 'approved' : q.kind === 'approve' ? 'changes' : 'answered'; q.replied = Date.now();
          card.replaceChildren(el('p', { role: 'status' }, [icon('check'), ' ' + t('cab.req.thanks')]));
        }).catch(function () { card.querySelectorAll('button').forEach(function (b) { b.disabled = false; }); say(st, t('cab.req.fail'), true); });
      }
      form = el('div', { class: 'cab-send' }, [text, el('button', { class: 'btn btn-primary btn-sm', type: 'button', text: t('cab.msg.send'), onclick: function () { send(false); } })]);
      form.hidden = q.kind === 'approve';
      card = el('article', { class: 'cab-ask' }, [
        el('h3', { dir: dirOf(q.title), text: q.title }), q.body ? el('p', { class: 'cab-pre', dir: dirOf(q.body), text: q.body }) : null,
        el('div', { class: 'cab-acts' }, [
          q.url ? el('a', { class: 'btn btn-ghost btn-sm', href: q.url, target: '_blank', rel: 'noopener', text: t('cab.req.open') }) : null,
          q.kind === 'approve' ? el('button', { class: 'btn btn-primary btn-sm', type: 'button', text: t('cab.req.approve'), onclick: function () { send(true); } }) : null,
          q.kind === 'approve' ? el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.req.changes'), onclick: function () { form.hidden = !form.hidden; if (!form.hidden) text.focus(); } }) : null
        ]), form, st]);
      return card;
    })));
  }

  // Names and numbers keep their own direction inside Arabic sentences.
  function iso(v) { return '\u2066' + v + '\u2069'; }

  // One paragraph a busy owner can read instead of the charts.
  function verdict(last, prev) {
    var lines = [];
    if (last) {
      lines.push(t('cab.v.now', { n: last.mentioned, of: last.answered }));
      var d = prev ? last.rate - prev.rate : null;
      lines.push(d == null ? t('cab.v.first') : Math.abs(d) < 5 ? t('cab.v.same') : t(d > 0 ? 'cab.v.up' : 'cab.v.down', { n: Math.abs(d) }));
      if (prev && D.baseline && D.baseline.at < prev.at) lines.push(t('cab.v.base', { rate: iso(pct(D.baseline.rate)) }));
      var by = last.assistants.filter(function (a) { return a.rate != null; }).sort(function (a, b) { return b.rate - a.rate; }), hi = by[0], lo = by[by.length - 1];
      if (by.length > 1 && hi.rate !== lo.rate) lines.push(t('cab.v.range', { a: iso(AI[hi.id]), x: iso(pct(hi.rate)), b: iso(AI[lo.id]), y: iso(pct(lo.rate)) }));
    }
    if (!lines.length && !D.note) return null;
    return el('section', { class: 'cab-verdict' }, [
      lines.length ? el('p', { class: 'cab-say' }, [el('strong', { text: lines[0] }), ' ' + lines.slice(1).join(' ')]) : null,
      D.note ? el('blockquote', {}, [el('p', { class: 'cab-pre', dir: dirOf(D.note.text), text: D.note.text }), el('footer', { class: 'mono', text: t('cab.v.note') + ' · ' + date(D.note.at) })]) : null
    ]);
  }

  function goalBar(last) {
    if (!D.goal || !last) return null;
    var fill = el('i'), aim = el('u'); fill.style.width = last.rate + '%'; aim.style.insetInlineStart = D.goal.rate + '%';
    return el('section', { class: 'cab-goal' }, [el('div', {}, [el('b', { text: t('cab.goal', { rate: iso(pct(D.goal.rate)) }) + (D.goal.by ? ' ' + t('cab.goal.by', { date: date(D.goal.by, true) }) : '') }), el('span', { class: 'mono', text: t('cab.goal.now', { rate: iso(pct(last.rate)) }) })]), el('span', { class: 'cab-bar', 'aria-hidden': 'true' }, [fill, aim])]);
  }

  // Finished work, newest first, with a mark on what appeared since the last visit.
  function activity() {
    var list = [];
    D.tasks.forEach(function (x) { if (x.status === 'done') list.push({ at: x.done || x.updated, text: t('cab.log.fix', { x: taskName(x) }), url: x.url, tab: 'fixes' }); });
    doneRuns().forEach(function (r) { list.push({ at: r.at, text: t('cab.log.run', { n: r.mentioned, of: r.answered }), tab: 'ai' }); });
    D.reports.forEach(function (r) { list.push({ at: r.at, text: t('cab.log.report', { x: r.title }), tab: 'docs' }); });
    (D.requests || []).forEach(function (q) { if (q.status === 'approved') list.push({ at: q.replied, text: t('cab.log.ok', { x: q.title }) }); });
    if (!list.length) return null;
    list.sort(function (a, b) { return b.at - a.at; });
    return el('section', { class: 'cab-log' }, [el('h2', { text: t('cab.log.title') }), el('ul', {}, list.slice(0, 7).map(function (x) {
      return el('li', {}, [el('span', { class: 'mono', text: date(x.at) }), el('span', {}, [x.tab ? el('button', { class: 'cab-linkbtn', type: 'button', text: x.text, onclick: function () { go(x.tab); } }) : x.text, D.prevSeen && x.at > D.prevSeen ? el('em', { class: 'cab-new', text: t('cab.log.new') }) : null])]);
    }))]);
  }

  function overview() {
    var runs = doneRuns(), last = runs[runs.length - 1], prev = runs[runs.length - 2];
    var snaps = D.snapshots, s1 = snaps[snaps.length - 1], s0 = snaps[snaps.length - 2];
    var done = D.tasks.filter(function (x) { return x.status === 'done'; });
    function tile(label, big, note, d) { return el('div', { class: 'cab-tile' }, [el('span', { class: 'mono', text: label }), el('strong', { text: big }), d, el('small', { text: note })]); }
    var next = D.next ? date(Math.max(D.next, Date.now())) : last && !D.planned.every ? '—' : t('cab.k.soon');
    var st = status();
    var again = DEMO || D.readonly || D.status !== 'active' ? null : el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.recheck'), onclick: function () {
      if (D.canRecheckAt > Date.now()) { say(st, t('cab.recheck.soon'), true); return; }
      again.disabled = true; say(st, t('cab.rechecking'));
      api('recheck', {}).then(load).catch(function (e) { again.disabled = false; say(st, t(e.code === 'too_soon' ? 'cab.recheck.soon' : e.code === 'unreadable' ? 'cab.recheck.fail' : 'cab.offline'), true); });
    } });
    var marks = done.map(function (x) { return x.done || x.updated; });
    var far = last && D.baseline && D.baseline.at < last.at ? delta(last.rate, D.baseline.rate, String, prev && D.baseline.at < prev.at ? 'cab.delta0' : 'cab.delta') : null;
    return el('div', {}, [
      needsYou(),
      verdict(last, prev),
      startList(),
      el('div', { class: 'cab-tiles' }, [
        tile(t('cab.k.ai'), last ? pct(last.rate) : '—', last ? t('cab.k.aiP', { n: last.mentioned, of: last.answered }) : t('cab.k.none'), far),
        tile(t('cab.k.site'), s1 ? String(s1.score) : '—', s1 ? t('cab.k.siteP') : t('cab.k.none'), s1 && s0 ? delta(s1.score, s0.score, String) : null),
        tile(t('cab.k.fixes'), D.tasks.length ? '\u2066' + done.length + ' / ' + D.tasks.length + '\u2069' : '—', t('cab.k.fixesP')),
        tile(t('cab.k.next'), next, D.planned.every ? '' : t('cab.k.nextOnce'))
      ]),
      goalBar(last),
      el('div', { class: 'cab-cols' }, [
        el('section', {}, [el('h2', { text: t('cab.ch.ai') }), el('p', { text: t('cab.ch.aiP') }), lineChart(runs.map(function (r) { return { at: r.at, v: r.rate }; }), pct, t('cab.k.ai'), marks)]),
        activity() || el('section', {}, [el('h2', { text: t('cab.log.title') }), el('p', { class: 'cab-empty', text: t('cab.k.none') })]),
        last ? el('section', {}, [el('h2', { text: t('cab.by') }), el('ul', { class: 'cab-bars' }, last.assistants.map(function (a) {
          return bar(AI[a.id] || a.id, pct(a.rate), a.rate, a.rate == null ? t('cab.by.none') : a.position ? t('cab.by.pos', { n: '\u2066#' + Math.round(a.position) + '\u2069' }) : null);
        }))]) : null,
        last ? el('section', {}, [el('h2', { text: t('cab.riv') }), el('p', { text: t('cab.riv.p') }), rivals(last)]) : null,
        el('section', {}, [el('h2', { text: t('cab.ch.site') }), el('p', { text: t('cab.ch.siteP') }),
          snaps.length ? lineChart(snaps.map(function (s) { return { at: s.at, v: s.score }; }), String, t('cab.k.site')) : el('p', { class: 'cab-empty', text: t('cab.ch.waitSite') }), again, again ? st : null]),
        el('section', { class: 'cab-how' }, [el('h2', { text: t('cab.how.title') }), el('p', { text: t('cab.how.p') }), el('p', { text: t('cab.ai.sample') }),
          el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.v.print'), onclick: function () { window.print(); } })])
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

  function filters(list, on, pick) {
    var box = el('div', { class: 'cab-filters', role: 'group' }, list.map(function (f) {
      return el('button', { type: 'button', 'data-f': f[0], 'aria-pressed': f[0] === on ? 'true' : 'false', onclick: function (e) {
        box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b === e.currentTarget ? 'true' : 'false'); });
        pick(f[0]);
      } }, [f[1], f[2] == null ? null : el('span', { class: 'cab-count', text: String(f[2]) })]);
    }));
    return box;
  }

  function answersView() {
    var runs = D.runs.slice().reverse();
    if (!runs.length) return el('div', {}, [el('p', { class: 'cab-empty', text: t('cab.ch.wait') })]);
    var list = el('div', { class: 'cab-qs' }), bar = el('div');
    var note = el('p', { class: 'cab-fine' });
    var show = 'all', run = runs[0];
    function label(r) { return date(r.at, true) + (r.status === 'done' ? ' · ' + pct(r.rate) : ' · ' + t('cab.ai.running', { n: r.answered, of: r.total })); }
    var pick = el('select', { 'aria-label': t('cab.ai.run'), onchange: function () { run = runs[pick.selectedIndex]; head(); draw(); } }, runs.map(function (r) { return el('option', { text: label(r) }); }));
    function named(q) { return Object.keys(q.by).some(function (id) { return q.by[id] && q.by[id].n; }); }
    function isLost(q) { return q.lost && q.lost.n > 0; }
    function head() {
      bar.replaceChildren(filters([['all', t('cab.f.all'), run.questions.length], ['lost', t('cab.f.lost'), run.questions.filter(isLost).length], ['yes', t('cab.f.yes'), run.questions.filter(named).length]], show, function (f) { show = f; draw(); }));
    }
    function draw() {
      var r = run;
      note.textContent = (r.failed ? t('cab.ai.failed', { n: r.failed }) + ' ' : '') + t('cab.ai.sample');
      var qs = r.questions.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { return show === 'all' || (show === 'lost' ? isLost(x.q) : named(x.q)); });
      if (show === 'lost') qs.sort(function (a, b) { return b.q.lost.n - a.q.lost.n; });
      list.replaceChildren.apply(list, qs.length ? qs.map(function (x) {
        var q = x.q, i = x.i;
        var body = el('div', { class: 'cab-as' });
        var d = el('details', { class: 'cab-q', ontoggle: function () {
          if (!d.open || body.firstChild) return;
          var get = DEMO ? Promise.resolve({ answers: demoAnswers(r, i) }) : api('answers?run=' + r.id + '&q=' + i);
          get.then(function (x) { body.replaceChildren.apply(body, x.answers.map(answerCard)); if (!x.answers.length) body.appendChild(el('p', { text: t('cab.by.none') })); })
            .catch(function () { d.open = false; });
        } }, [
          el('summary', {}, [el('span', { class: 'cab-qt' }, [el('span', { dir: dirOf(q.q), text: q.q }), isLost(q) && q.lost.names.length ? el('small', {}, [t('cab.ai.lost') + COLON, el('bdi', { text: q.lost.names.join(', ') })]) : null]), el('span', { class: 'cab-chips' }, r.assistants.map(function (a) {
            var c = q.by[a.id];
            return el('span', { class: 'cab-chip ' + (!c ? 'na' : c.n ? 'yes' : 'no') }, [AI[a.id] + ' ', el('b', { dir: 'ltr', text: c ? c.n + '/' + c.of : '—' })]);
          }))]), body
        ]);
        return d;
      }) : [el('p', { class: 'cab-empty', text: t('cab.f.none') })]);
    }
    head(); draw();
    return el('div', {}, [el('p', { class: 'cab-lead', text: t('cab.ai.p') }), el('div', { class: 'cab-tools' }, [bar, el('label', { class: 'cab-pick' }, [el('span', { class: 'mono', text: t('cab.ai.run') }), pick])]), list, note]);
  }

  function isUs(name) {
    var n = name.toLowerCase();
    return (D.names || [D.name]).some(function (x) { x = x.toLowerCase().replace(/[,.]?\s+(llc|inc|ltd|gmbh|corp|s\.?l\.?|s\.?r\.?l\.?|sas|sarl)\.?$/, ''); return x.length > 2 && (n.indexOf(x) >= 0 || (n.length > 4 && x.indexOf(n) >= 0)); });
  }
  // The answer text with the client highlighted and the other businesses in bold.
  function marked(text, names) {
    var all = names.concat(D.names || [D.name]).filter(function (n, i, l) { return n.length > 2 && l.indexOf(n) === i; }).sort(function (a, b) { return b.length - a.length; });
    if (!all.length) return [text];
    var re = new RegExp('(' + all.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    return text.split(re).map(function (part, i) { return i % 2 ? el(isUs(part) ? 'mark' : 'b', { text: part }) : part; });
  }
  function siteOf(s) {
    var h = new URL(s.url).hostname.replace(/^www\./, '');
    return h === 'vertexaisearch.cloud.google.com' && /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(s.title || '') ? s.title.replace(/^www\./, '') : h;
  }
  function ownHost(h) { return h === D.host || h.slice(-D.host.length - 1) === '.' + D.host; }

  function answerCard(a) {
    var src = a.sources.filter(function (s) { return /^https?:\/\//.test(s.url); }).slice(0, 6);
    var text = a.text.replace(/\*\*/g, '').replace(/^#+\s*/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    var lost = !a.mentioned && a.names.length;
    return el('article', { class: 'cab-a' }, [
      el('div', { class: 'cab-a-top' }, [el('b', { text: AI[a.assistant] || a.assistant }), el('span', { class: 'cab-chip ' + (a.mentioned ? 'yes' : lost ? 'lost' : 'no') }, [icon(a.mentioned ? 'check' : 'x'), t(a.mentioned ? 'cab.ai.yes' : lost ? 'cab.f.lost' : 'cab.ai.no')])]),
      el('p', { class: 'cab-a-text', dir: dirOf(text) }, marked(text, a.names)),
      a.names.length ? el('div', {}, [el('b', { text: t('cab.ai.names') + COLON }), el('ol', { class: 'cab-order' }, a.names.slice(0, 8).map(function (n) { return el('li', { class: isUs(n) ? 'us' : '' }, [el('bdi', { text: n })]); }))]) : null,
      src.length ? el('p', { class: 'cab-src' }, [el('b', { text: t('cab.ai.src') + COLON })].concat(src.map(function (s) {
        var h = siteOf(s), own = ownHost(h);
        return el('a', { href: s.url, target: '_blank', rel: 'noopener nofollow', class: own ? 'own' : '', text: h + (own ? ' (' + t('cab.ai.own') + ')' : '') });
      }))) : null
    ]);
  }

  // Which sites AI leans on, and which of them don't know the client yet.
  function sourcesView() {
    var runs = doneRuns(), last = runs[runs.length - 1];
    var table = last && last.sources || [];
    if (!table.length) return el('p', { class: 'cab-empty', text: t('cab.src.none') });
    var by = {};
    (D.pages || []).forEach(function (p) { by[p.host] = p; });
    var list = el('ul', { class: 'cab-sites' });
    function state(s) { return s.type === 'own' ? 'yes' : by[s.host] ? by[s.host].status : null; }
    function draw(f) {
      var rows = table.filter(function (s) { return f === 'all' || state(s) === 'no'; });
      list.replaceChildren.apply(list, rows.length ? rows.map(function (s) {
        var st = s.type === 'own' ? null : state(s), page = by[s.host] || s.pages[0], fill = el('i');
        fill.style.width = 100 * s.n / last.answered + '%';
        return el('li', { class: s.type }, [
          el('span', { class: 'cab-site' }, [el('a', { href: page.url, target: '_blank', rel: 'noopener nofollow' }, [el('bdi', { text: s.host })]), el('small', { text: t('cab.src.' + s.type) })]),
          el('span', { class: 'cab-site-n' }, [el('span', { text: t('cab.src.n', { n: s.n, of: last.answered }) }), el('span', { class: 'cab-bar', 'aria-hidden': 'true' }, [fill])]),
          st ? el('span', { class: 'cab-chip ' + (st === 'yes' ? 'yes' : st === 'no' ? 'lost' : 'na') }, [t('cab.src.' + st)]) : el('span')
        ]);
      }) : [el('li', { class: 'cab-empty', text: t('cab.f.none') })]);
    }
    draw('all');
    return el('div', {}, [el('p', { class: 'cab-lead', text: t('cab.src.p') }),
      filters([['all', t('cab.f.all'), table.length], ['no', t('cab.src.no'), table.filter(function (s) { return state(s) === 'no'; }).length]], 'all', draw),
      list, el('p', { class: 'cab-fine', text: t('cab.src.note') })]);
  }

  var FACTS = ['phone', 'address', 'hours', 'website'];
  // What each assistant says about the business, next to the true details.
  function aboutView() {
    var A = D.about, T = D.truth || {}, st = status();
    var inputs = {};
    var form = el('form', { class: 'cab-box cab-facts', novalidate: 'novalidate', onsubmit: function (e) {
      e.preventDefault();
      if (DEMO) { say(st, t('cab.req.demo')); return; }
      var body = {}; FACTS.forEach(function (f) { body[f] = inputs[f].value.trim(); });
      api('facts', body).then(load).catch(function () { say(st, t('cab.req.fail'), true); });
    } }, FACTS.map(function (f) {
      inputs[f] = el('input', { type: 'text', maxlength: '300', dir: f === 'phone' || f === 'website' ? 'ltr' : 'auto' }); inputs[f].value = T[f] || '';
      return el('label', { class: 'field' }, [el('span', { text: t('cab.ab.' + f) }), inputs[f]]);
    }).concat([el('button', { class: 'btn btn-primary btn-sm', type: 'submit', text: t('cab.ab.save') }), st]));
    form.hidden = Boolean(DEMO || D.readonly || (T.phone && T.address && T.hours));
    function points(key) {
      var l = A ? A[key] : [];
      return l.length ? el('ul', { class: 'cab-points' }, l.map(function (p) { return el('li', {}, [el('span', { dir: dirOf(p.text), text: p.text }), el('small', { text: AI[p.by] || p.by })]); })) : el('p', { class: 'cab-empty', text: t('cab.ab.none') });
    }
    return el('div', {}, [el('p', { class: 'cab-lead', text: t('cab.ab.p') }),
      el('div', { class: 'cab-known' }, FACTS.map(function (f) {
        return el('section', {}, [el('h3', { text: t('cab.ab.' + f) }),
          el('p', { class: 'cab-true' }, [el('small', { text: t('cab.ab.true') }), el('bdi', { class: T[f] ? '' : 'cab-empty', text: T[f] || t('cab.ab.empty') })]),
          A ? el('ul', {}, A.by.map(function (r) {
            var v = r.said[f], ok = r.ok[f];
            return el('li', {}, [el('b', { text: AI[r.assistant] || r.assistant }), el('bdi', { class: v ? '' : 'cab-empty', text: v || t('cab.ab.unk') }),
              v ? el('span', { class: 'cab-chip ' + (ok === true ? 'yes' : ok === false ? 'lost' : 'na') }, [ok == null ? null : icon(ok ? 'check' : 'x'), t(ok === true ? 'cab.ab.ok' : ok === false ? 'cab.ab.bad' : 'cab.ab.look')]) : null]);
          })) : null]);
      })),
      A ? null : el('p', { class: 'cab-empty', text: t('cab.ab.wait') }),
      DEMO || D.readonly || !form.hidden ? null : el('button', { class: 'btn btn-ghost btn-sm', type: 'button', text: t('cab.ab.edit'), onclick: function () { form.hidden = !form.hidden; } }), form,
      A ? el('div', { class: 'cab-cols' }, [el('section', {}, [el('h2', { text: t('cab.ab.good') }), points('praise')]), el('section', {}, [el('h2', { text: t('cab.ab.weak') }), points('criticism')])]) : null,
      A ? el('p', { class: 'cab-fine', text: t('cab.ab.note') }) : null]);
  }

  function fixesView() {
    var rank = { high: 0, mid: 1, low: 2 };
    var out = [el('p', { class: 'cab-lead', text: t('cab.fx.p') })];
    var cols = ['doing', 'open', 'done'].map(function (st) {
      var items = D.tasks.filter(function (x) { return x.status === st; });
      items.sort(st === 'done' ? function (a, b) { return (b.done || b.updated) - (a.done || a.updated); } : function (a, b) { return (a.impact ? rank[a.impact] : 3) - (b.impact ? rank[b.impact] : 3); });
      return el('section', { class: 'cab-fx ' + st }, [el('h2', {}, [t('cab.fx.' + st), el('span', { class: 'cab-count', text: String(items.length) })]),
        items.length ? el('ul', {}, items.map(function (x) {
          return el('li', {}, [
            el('b', { text: taskName(x) }),
            x.signal ? el('p', { text: t('cab.why.' + x.signal) }) : null,
            x.note ? el('p', { dir: dirOf(x.note), text: x.note }) : null,
            x.impact && st !== 'done' ? el('span', { class: 'cab-impact ' + x.impact }, [el('i', { 'aria-hidden': 'true' }), t('cab.fx.' + x.impact)]) : null,
            x.verified ? el('small', {}, [icon('check'), t('cab.fx.seen', { date: date(x.verified, true) })]) : st === 'done' ? el('small', { text: x.signal ? t('cab.fx.wait') : date(x.done || x.updated, true) }) : null,
            x.url ? el('a', { class: 'cab-more-a', href: x.url, target: '_blank', rel: 'noopener', text: t('cab.fx.see') }) : null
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

  var A = 'Harbor Point Dental', B = 'Point Loma Family Dental', C = 'Mission Hills Smiles';
  var DEMO_SITES = [['yelp.com', 'reviews'], ['healthgrades.com', 'reviews'], ['sandiego-guide.example', 'other'], ['reddit.com', 'social'], ['harborpointdental.example', 'rival'], ['dentists-near-me.example', 'other']];
  function demoData() {
    var day = 86400000, now = Date.now(), qs = JSON.parse(root.dataset.questions);
    var ids = ['chatgpt', 'gemini', 'perplexity', 'claude'];
    var table = [[1, 0, 1, 0], [1, 1, 1, 1], [1, 1, 2, 1], [2, 1, 2, 1], [2, 2, 2, 1]]; // how many of 2 runs name the business in a typical question
    var runs = table.map(function (row, m) {
      var questions = qs.map(function (q, i) {
        var by = {}, miss = 0;
        // Two questions the business already owns, one it hasn't won yet, the rest in between.
        ids.forEach(function (id, k) { by[id] = { n: i === 6 ? 0 : m && i < 2 ? 2 : Math.max(0, Math.min(2, row[k] - ((i * 3 + k + m) % 4 === 0 ? 1 : 0))), of: 2 }; miss += 2 - by[id].n; });
        return { q: q, by: by, lost: { n: miss, names: [] } };
      });
      var sum = function (id) { return questions.reduce(function (s, q) { return s + q.by[id].n; }, 0); };
      var total = qs.length * 2, named = ids.reduce(function (s, id) { return s + sum(id); }, 0);
      var run = {
        id: 'demo' + m, at: now - (4 - m) * 30 * day - 6 * day, status: 'done', total: total * 4, answered: total * 4, failed: 0, mentioned: named, rate: Math.round(100 * named / (total * 4)),
        assistants: ids.map(function (id, k) { return { id: id, answered: total, mentioned: sum(id), rate: Math.round(100 * sum(id) / total), position: 4 - Math.min(2, row[k]) }; }),
        questions: questions
      };
      // The totals are counted from the same sample answers the visitor can open.
      var who = {}, sites = {};
      questions.forEach(function (q, i) {
        var others = {};
        demoAnswers(run, i).forEach(function (a) {
          a.names.forEach(function (n) { if (n === 'Bayside Dental Studio') return; who[n] = (who[n] || 0) + 1; if (!a.mentioned) others[n] = 1; });
          a.sources.forEach(function (x) { var h = new URL(x.url).hostname; sites[h] = (sites[h] || 0) + 1; });
        });
        q.lost.names = Object.keys(others);
      });
      var kind = { 'baysidedental.example': 'own' }; DEMO_SITES.forEach(function (x) { kind[x[0]] = x[1]; });
      run.rivals = Object.keys(who).map(function (n) { return { name: n, count: who[n] }; }).sort(function (a, b) { return b.count - a.count; });
      run.sources = Object.keys(sites).map(function (h) { return { host: h, type: kind[h], n: sites[h], by: ids, pages: [{ url: 'https://' + h + '/', title: '', n: sites[h] }] }; }).sort(function (a, b) { return b.n - a.n; });
      return run;
    });
    var score = [41, 41, 48, 48, 55, 55, 62, 62, 62, 70, 70, 74, 74, 78, 78, 83];
    var fix = function (signal, st, ago, impact, seen) { return { signal: signal, status: st, impact: impact, updated: now - ago * day, done: st === 'done' ? now - ago * day : null, verified: seen ? now - ago * day : null }; };
    var T = { phone: '(619) 555-0142', address: '12 Bayside Ave, San Diego, CA 92101', hours: '9:00–18:00', website: 'baysidedental.example' };
    var says = function (id, change, ok) { var o = {}, s = {}; FACTS.forEach(function (f) { s[f] = f in change ? change[f] : T[f]; o[f] = s[f] ? !(f in change) : null; }); return { assistant: id, said: s, ok: o }; };
    return {
      host: 'baysidedental.example', name: 'Bayside Dental Studio', names: ['Bayside Dental Studio'], plan: 'authority', status: 'active', started: true, prevSeen: now - 10 * day,
      note: { text: t('cab.d.note'), at: now - 5 * day }, goal: { rate: 85, by: now + 70 * day }, truth: T,
      baseline: { at: runs[0].at, rate: runs[0].rate, mentioned: runs[0].mentioned, answered: runs[0].answered },
      requests: [{ id: 'r', at: now - day, kind: 'approve', title: t('cab.d.q'), body: t('cab.d.qp'), status: 'open' }],
      about: { at: now - 6 * day, by: [says('chatgpt', {}), says('gemini', {}), says('perplexity', { hours: '9:00–17:00' }), says('claude', { phone: null, hours: null })],
        praise: [{ text: t('cab.d.g1'), by: 'chatgpt' }, { text: t('cab.d.g2'), by: 'perplexity' }], criticism: [{ text: t('cab.d.w1'), by: 'gemini' }] },
      pages: [['yelp.com', 'yes'], ['healthgrades.com', 'yes'], ['reddit.com', 'blocked'], ['sandiego-guide.example', 'no'], ['dentists-near-me.example', 'no']].map(function (p) { return { host: p[0], url: 'https://' + p[0] + '/', status: p[1] }; }),
      snapshots: score.map(function (s, i) { return { at: now - (score.length - 1 - i) * 7 * day, score: s }; }),
      tasks: [fix('faq', 'doing', 3, 'mid'), { title: t('cab.d.t1'), status: 'doing', impact: 'high', updated: now - 4 * day }, fix('freshness', 'open', 9, 'mid'), fix('schema', 'done', 84, 'high', true), fix('location', 'done', 70, 'high', true), fix('titles', 'done', 42, 'mid', true), fix('contacts', 'done', 28, 'mid', true), fix('headings', 'done', 8, 'low', true)],
      reports: [{ at: now - 5 * day, title: t('cab.d.r1t'), body: t('cab.d.r1b') }, { at: now - 124 * day, title: t('cab.d.r2t'), body: t('cab.d.r2b'), url: root.dataset.sample }],
      messages: [{ at: now - 3 * day, sender: 'specialist', body: t('cab.d.m1'), read_at: 1 }, { at: now - 2 * day, sender: 'client', body: t('cab.d.m2') }, { at: now - 2 * day, sender: 'specialist', body: t('cab.d.m3') }],
      runs: runs, next: now + 24 * day, planned: { every: 30 * day, questions: qs, assistants: ids, reps: 2 }
    };
  }
  function demoAnswers(run, i) {
    var out = [];
    run.assistants.forEach(function (a, k) {
      var c = run.questions[i].by[a.id];
      for (var n = 0; n < c.of; n++) {
        var yes = n < c.n, x = i * 2 + k + n, names = yes ? [x % 3 ? A : B, 'Bayside Dental Studio'] : [x % 2 ? A : B, x % 4 === 1 ? B : C];
        var src = [DEMO_SITES[x % 3 ? 0 : 1], DEMO_SITES[2 + x % 4]].map(function (h) { return { url: 'https://' + h[0] + '/' }; });
        out.push({ assistant: a.id, mentioned: yes, names: names, sources: yes && x % 3 !== 1 ? src.concat([{ url: 'https://baysidedental.example/' }]) : src, text: t((k + n) % 2 ? 'cab.d.a2' : 'cab.d.a1', { a: names[0], b: names[1] }) });
      }
    });
    return out;
  }

  // ---------- start ----------

  var timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(function () { redraw.forEach(function (f) { f(); }); }, 120); });

  function start() {
    if (DEMO) { D = demoData(); render(); return; }
    var m = location.hash.match(/^#[kv]=([\w-]{20,80})$/);
    if (!m) { load(); return; }
    history.replaceState(null, '', location.pathname + location.search); // the key must not stay in the address bar
    login(m[1]);
  }
  window.addEventListener('hashchange', function () { if (/^#[kv]=/.test(location.hash)) start(); });
  start();
})();
