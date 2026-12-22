(function () {
  'use strict';

  var API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8787' : '';
  var PHONE = '(505) 552-3317';

  // English strings used by scripts. Page text lives in the HTML; translations in /i18n/<lang>.json.
  var EN = {
    'step.fetch.wait': 'Opening {host}…',
    'step.fetch.ok': 'Opened {host} in {ms} ms',
    'step.fetch.challenged': '{host} blocked our automated visit (bot protection).',
    'step.fetch.http': '{host} answered with an error ({code}).',
    'step.fetch.timeout': '{host} took too long to answer.',
    'step.fetch.network': 'Couldn’t connect to {host}.',
    'step.fetch.redirect': '{host} redirects to an address we can’t check.',
    'step.page.wait': 'Reading the page like an AI crawler…',
    'step.page.ok': 'Read {words} words without running JavaScript',
    'step.page.warn': 'Only {words} words are readable without JavaScript',
    'step.robots.wait': 'Checking robots.txt…',
    'step.robots.pass': 'robots.txt allows the AI answer crawlers',
    'step.robots.missing': 'No robots.txt, so every crawler is allowed',
    'step.robots.warn': 'robots.txt blocks some AI assistants',
    'step.robots.fail': 'robots.txt blocks key AI assistants',
    'step.sitemap.wait': 'Looking for a sitemap…',
    'step.sitemap.ok': 'Sitemap: {urls} pages',
    'step.sitemap.date': ', last updated {date}',
    'step.sitemap.warn': 'No sitemap found',

    'band.ready': 'AI-ready',
    'band.good': 'Good foundation',
    'band.partial': 'Partly readable',
    'band.hard': 'Hard for AI to use',
    'band.ready.p': 'Your website gives AI assistants what they need. What’s left is reputation: reviews, listings and mentions elsewhere.',
    'band.good.p': 'AI can read your site. A few fixes would make you easier to recommend.',
    'band.partial.p': 'AI can read some of your site, but the gaps make you harder to recommend.',
    'band.hard.p': 'AI assistants struggle to read or trust your site. When they can’t confirm your facts, they name someone they can.',
    'result.score': 'AI readiness',
    'result.title': 'Your result for {host}',
    'result.facts': 'AI would read you as: {name}',
    'result.factsCity': ', {city}',
    'result.factsType': ' · schema type: {type}',
    'result.cached': 'Checked in the last few minutes, so this is the same result.',

    'tag.pass': 'OK',
    'tag.warn': 'Improve',
    'tag.fail': 'Fix first',

    'sig.crawlers': 'AI crawler access',
    'sig.crawlers.pass': 'ChatGPT, Google, Bing, Perplexity and Claude may read your site.',
    'sig.crawlers.passMissing': 'No robots.txt, so every crawler may read your site.',
    'sig.crawlers.warn': 'Blocked for some assistants: {bots}.',
    'sig.crawlers.fail': 'Blocked for: {bots}. These assistants can’t use your site in answers.',
    'sig.crawlers.error': 'Your robots.txt returns a server error, so crawlers treat the whole site as closed.',
    'sig.crawlers.training': 'Training bots blocked: {bots}. That’s your choice and doesn’t stop live answers.',
    'sig.crawlers.fix': 'Allow the answer crawlers in robots.txt: remove the Disallow rules for {bots}. Blocking training bots such as GPTBot is optional and doesn’t remove you from live answers.',
    'sig.crawlers.fixError': 'Make /robots.txt return a normal page (status 200) or a 404. A server error tells every crawler to stay away.',
    'hero.sendBusy': 'Checking…',
    'ac.label': 'AI assistant · answer',
    'sim.label': 'What your customer asks AI',
    'card.caption.live': 'The question is built from what you enter. The answer comes from reading your real site, not from guesses.',
    'card.you': 'Your business',
    'card.tag.wait': 'Waiting for your site',
    'card.tag.ready': 'Ready to check',
    'card.running': 'Reading {host} the way an AI assistant does…',
    'card.done': 'What an AI assistant can confirm about {host}:',
    'card.caption.done': 'Real check of {host}, not an illustration. The full report is below.',
    'card.labelDone': 'AI readiness · real check',
    'sim.q': 'Where can I find {noun} in {city}?',
    'sim.qnear': 'Where can I find {noun} near me?',
    'sim.qany': 'Which businesses in {city} would you recommend?',
    'sim.qanynear': 'Which businesses near me would you recommend?',
    'sim.noun.hotel': 'the best hotel',
    'sim.noun.dental': 'the best dentist',
    'sim.noun.restaurant': 'the best restaurant',
    'sim.noun.legal': 'the best law firm',
    'sim.noun.realestate': 'the best real estate agency',
    'sim.noun.carrental': 'the best car rental company',
    'sim.noun.fitness': 'the best gym',
    'sim.noun.resort': 'the best resort',
    'sim.noun.tours': 'the best tour operator',
    'plan.audit': 'Deep audit + 3 critical fixes',
    'sig.location': 'Your city on the website',
    'sig.location.pass': '{city} appears in your title or main heading and in your business address markup.',
    'sig.location.warn': '{city} is only partly visible to AI: {missing}.',
    'sig.location.fail': '{city} doesn’t appear on your homepage, so AI can’t tie you to local questions.',
    'sig.location.fix': 'Name {city} in your page title and main heading, in your contact block, and in the LocalBusiness schema address, exactly as on your Google Business Profile.',
    'loc.title': 'not in the title or main heading',
    'loc.schema': 'not in the business address markup',
    'loc.text': 'not in the page text',
    'sig.content': 'Text AI can read',
    'sig.content.pass': '{words} words are readable without JavaScript.',
    'sig.content.warn': 'Only {words} words are readable without JavaScript.',
    'sig.content.fail': 'Almost nothing is readable without JavaScript ({words} words). Many AI crawlers don’t run JavaScript.',
    'sig.content.fix': 'Serve your key content as plain HTML (server-side rendering or prerendering): who you are, what you offer, where, prices and opening hours.',
    'sig.schema': 'Business data (schema)',
    'sig.schema.pass': '{type} schema with your name and contact details.',
    'sig.schema.warn': 'Structured data found ({types}), but no complete business entry with name and address or phone.',
    'sig.schema.fail': 'No schema.org data found.',
    'sig.schema.fix': 'Add LocalBusiness JSON-LD (or a more specific type such as {suggested}) with your name, address, phone, opening hours and links to your profiles.',
    'sig.contacts': 'Contacts AI can quote',
    'sig.contacts.pass': 'Phone plus address or email are on the page.',
    'sig.contacts.warn': 'Only part of your contact details is on the page.',
    'sig.contacts.fail': 'No phone, email or address found on the page.',
    'sig.contacts.hidden': 'Your email is hidden by Cloudflare email obfuscation, so crawlers can’t read it.',
    'sig.contacts.fix': 'Put your phone (as a tap-to-call link), address and email in plain text on the homepage, exactly as on your Google Business Profile.',
    'sig.titles': 'Title and description',
    'sig.titles.pass': 'Clear title and meta description.',
    'sig.titles.warn': 'Title or description is missing or the wrong length (title: {titleLength} characters, description: {descriptionLength}).',
    'sig.titles.fail': 'No title or meta description.',
    'sig.titles.fix': 'Write a title of 30–65 characters (what you do, where, brand) and a plain-language description of 120–160 characters.',
    'sig.faq': 'Answers to common questions',
    'sig.faq.pass': 'FAQ content found.',
    'sig.faq.warn': 'A few questions, but no real FAQ section.',
    'sig.faq.fail': 'No FAQ-style content.',
    'sig.faq.fix': 'Add 5–10 real customer questions with short, direct answers (prices, hours, insurance, parking) and mark them up as FAQPage.',
    'sig.freshness': 'Freshness',
    'sig.freshness.pass': 'Updated {days} days ago.',
    'sig.freshness.warn': 'The newest update signal is {days} days old.',
    'sig.freshness.warnUnknown': 'No clear update date found.',
    'sig.freshness.fail': 'The newest update signal is {days} days old.',
    'sig.freshness.failUnknown': 'No update signals found (sitemap dates or modified dates).',
    'sig.freshness.fix': 'Keep a sitemap with lastmod dates and refresh your key pages at least every 90 days.',
    'sig.headings': 'Page structure',
    'sig.headings.pass': 'One H1 and {h2} section headings.',
    'sig.headings.warn': 'Structure needs work: {h1} H1 and {h2} H2 headings.',
    'sig.headings.fail': 'No headings found.',
    'sig.headings.fix': 'Use one H1 that says what you do and where, and H2 headings for each service or question.',
    'sig.https': 'Secure connection (HTTPS)',
    'sig.https.pass': 'Your site loads over HTTPS.',
    'sig.https.fail': 'Your site doesn’t load over HTTPS.',
    'sig.https.fix': 'Install a TLS certificate and redirect http:// to https://.',
    'sig.speed': 'Response speed',
    'sig.speed.pass': 'Responded in {ms} ms ({kb} KB).',
    'sig.speed.warn': 'Slow response: {ms} ms ({kb} KB).',
    'sig.speed.fail': 'Very slow response: {ms} ms.',
    'sig.speed.fix': 'Speed up the first response with caching, a CDN and a lighter homepage.',
    'sig.technical': 'Technical tags',
    'sig.technical.pass': 'Canonical, language, mobile and link-preview tags are set.',
    'sig.technical.warn': 'Missing: {missing}.',
    'sig.technical.fix': 'Add the missing tags: {missing}.',
    'tech.canonical': 'canonical link',
    'tech.lang': 'page language',
    'tech.viewport': 'mobile viewport',
    'tech.og': 'link preview (Open Graph)',
    'effort.quick': 'Quick fix',
    'effort.dev': 'Needs a web developer',
    'effort.content': 'Content work',

    'fix.start': 'Start here',
    'fix.all': 'Your fix plan',
    'fix.none': 'Nothing to fix on your website: AI can read it well. What decides recommendations now is reputation: reviews, listings and mentions. That’s what our deep audit checks.',
    'gate.kicker': 'Unlock the rest · Free',
    'gate.title': 'Get your full fix plan',
    'gate.p': 'Step-by-step fixes for all {n} issues, ready to forward to your web developer. Free.',
    'gate.email': 'Your email',
    'gate.phone': 'Phone (optional)',
    'gate.btn': 'Show my full fix plan',
    'gate.done': 'Here’s your full plan. Copy it for your developer, or let us do the fixes for you below.',
    'gate.copy': 'Copy plan for your developer',
    'gate.copied': 'Copied',
    'gate.err': 'Please enter a valid email.',

    'v.title': 'See what AI says about you today',
    'v.p': 'This check covers your website only. Now ask the assistants yourself. If your name isn’t in the answer, that’s the gap the deep audit measures.',
    'v.q1': 'What are the best {noun} in {city}?',
    'v.q1anycity': 'Which local businesses in {city} would you recommend, and why?',
    'v.q1nocity': 'Which {noun} would you recommend, and is {name} one of them?',
    'v.q1generic': 'Is {name} a good choice? What alternatives would you suggest?',
    'v.q2': 'What do you know about {name} ({host})? Would you recommend it?',
    'v.q3': 'Who are the main competitors of {name}, and how does it compare?',
    'v.copy': 'Copy',
    'v.copied': 'Copied',
    'noun.hotel': 'hotels', 'noun.dental': 'dental clinics', 'noun.restaurant': 'restaurants', 'noun.legal': 'law firms',
    'noun.realestate': 'real estate agencies', 'noun.carrental': 'car rental companies', 'noun.fitness': 'gyms',
    'noun.resort': 'resorts', 'noun.tours': 'tour operators', 'noun.other': 'businesses like this',

    'report.label': 'AI readiness report',
    'offer.kicker': 'Your next step',
    'offer.kickerRight': 'Deep audit · $249 once',
    'offer.title': 'Get {host} fixed, not just checked',
    'offer.titleReady': 'Now see what AI says about {host}',
    'offer.p': 'The free check sees your website. The deep audit sees what AI actually says: 20 buyer questions, asked 3 times in 5 AI assistants, and who they name instead of you. Then we fix the 3 most critical issues ourselves, starting with:',
    'offer.pReady': 'Your website is in good shape. What decides recommendations now is reputation. The deep audit shows what ChatGPT, Gemini, Claude, Perplexity and Grok say about you and who they name instead, then we fix the 3 most critical issues.',
    'offer.titleUnr': 'Let us open {host} up to AI',
    'offer.pUnr': 'If AI crawlers can’t read your site, nothing else matters. The deep audit finds what blocks them, shows what ChatGPT, Gemini, Claude, Perplexity and Grok say about you today, and we fix the 3 most critical issues.',
    'offer.plus': 'Plus what this check can’t see: your reviews, listings and mentions elsewhere',
    'offer.priceNote': 'one-time. Credited in full if you start a monthly plan within 30 days.',
    'offer.btn': 'Fix my top 3 issues',
    'offer.btnAudit': 'Get my deep audit',
    'mb.audit': 'Deep audit · $249',
    'offer.plans': 'Compare monthly plans',
    'offer.refund': 'Full refund if we can’t deliver the audit and the 3 fixes.',
    'offer.when': 'Your report within 1 business day.',
    'result.scoreNote': 'This score is your website’s readiness. The AI visibility score in our audit and guarantee also measures what assistants actually say.',
    'offer.sample': 'See the sample report',
    'offer.call': 'Talk first: {phone}',
    'offer.callback': 'Request a call back',
    'mb.fix': 'Fix my top 3 · $249',
    'ck.for': 'For {host}',
    'cta.title': 'Want us to fix it for you?',
    'cta.p': 'We fix these issues and the reputation signals behind AI answers, then show you what ChatGPT and Gemini say about you in every report.',
    'cta.plans': 'See plans',
    'cta.call': 'Call {phone}',
    'cta.callback': 'Request a call back',
    'cta.honest': 'Honest note: this check looks at your website only. Whether ChatGPT names you today also depends on reviews, listings and mentions on other sites. Our $249 deep audit measures that.',

    'unr.title': 'We couldn’t read {host}',
    'unr.challenged': 'Your site’s bot protection stopped our automated visit. AI crawlers often get the same treatment unless your firewall lets verified bots through. Usually it’s a firewall setting, and it can be fixed.',
    'pay.cab.title': 'Save the link to your client cabinet',
    'pay.cab.p': 'This private link is your login. We show it only once, and anyone who has it can open your cabinet.',
    'pay.cab.copy': 'Copy the link',
    'pay.cab.copied': 'Copied',
    'pay.cab.open': 'Open the cabinet',
    'unr.other': 'Your site didn’t return a page we could read. If we can’t read it, AI crawlers probably can’t either.',
    'unr.manual': 'We can check it by hand. Leave your email and we’ll send you what we find.',
    'unr.btn': 'Check it for me',
    'unr.done': 'Thanks! We’ll check your site by hand and email you.',

    'chip.fixtop': 'How do I fix the top issue?',
    'chip.audit': 'What does the $249 audit include?',
    'chip.speed': 'How fast will it work?',
    'chip.again': 'Check another website',
    'ans.what': 'The free check opens your homepage the way an AI crawler does, without running JavaScript, and reads your robots.txt, sitemap and llms.txt. It scores 11 signals: crawler access, readable text, business schema, contacts, title and description, FAQ content, freshness, headings, HTTPS, speed and technical tags. It doesn’t ask ChatGPT about you; the deep audit does that.',
    'ans.diff': 'Free check: your website only, in about 20 seconds. Deep audit ($249 once): what 5 AI assistants say about you across 300 answers, which competitors they name, your reviews and listings, and we fix the 3 most critical issues. Monthly plans (from $399): we keep fixing and report what AI says about you.',
    'ans.audit': 'The deep audit ($249, one payment) covers all 9 layers we track: 20 buyer questions asked 3 times in ChatGPT, Gemini, Claude, Perplexity and Grok, the competitors they name, plus your reviews and listings. You get a detailed report with a plan, and we fix the 3 most critical issues.',
    'ans.speed': 'Crawlers usually pick up technical fixes within days to weeks. Being recommended also depends on reviews, listings and mentions elsewhere, so it takes longer: our plans estimate 1.5 to 12 months depending on pace. Nobody controls AI answers, so we never promise a #1 spot.',
    'ans.again': 'Sure. Paste another website below.',
    'ans.nourl': 'I need a website address to check. Paste something like smiledental.com.',
    'ans.fixtopNone': 'There’s nothing urgent to fix on the website itself. The next step is your reputation signals, which the deep audit covers.',
    'err.invalid': 'That doesn’t look like a website address I can check. Try something like smiledental.com.',
    'err.rate': 'You’ve run a lot of checks in the last hour. Please try again later, or call us at {phone}.',
    'err.net': 'Something went wrong on our side. Please try again in a moment.',

    'cb.ok': 'Thanks! We’ll call you soon.',
    'cb.err': 'Please enter your phone number.',
    'cb.fail': 'Couldn’t send. Please call us at {phone}.',
    'cb.name': 'Your name',
    'cb.phone': 'Phone number',
    'cb.send': 'Call me back',
    'consent.short': 'By sending, you agree to our',
    'consent.link': 'Privacy Policy'
  };

  var EFFORT = { location: 'content', crawlers: 'quick', content: 'dev', schema: 'dev', contacts: 'quick', titles: 'quick', faq: 'content', freshness: 'content', headings: 'quick', https: 'dev', speed: 'dev', technical: 'quick' };
  var SCHEMA_BY_INDUSTRY = { hotel: 'Hotel', dental: 'Dentist', restaurant: 'Restaurant', legal: 'LegalService', realestate: 'RealEstateAgent', carrental: 'AutoRental', fitness: 'ExerciseGym', resort: 'Resort', tours: 'TravelAgency' };

  var lang = document.documentElement.lang || 'en';
  var dict = window.RG_I18N || {};
  var LANG_PREFIX = { 'es-419': 'es', 'es-ES': 'es-es', 'pt-BR': 'pt', 'ar': 'ar', 'de': 'de', 'fr': 'fr', 'it': 'it' };
  (function () {
    try {
      var page = document.body && document.body.dataset.page;
      var mine = LANG_PREFIX[lang] || 'en';
      if (page === 'onboarding' || page === 'thankyou') {
        var saved = localStorage.getItem('rg_lang');
        if (mine === 'en' && saved && saved !== 'en' && location.pathname.indexOf('/' + saved + '/') !== 0) {
          location.replace('/' + saved + location.pathname + location.search + location.hash);
        }
      } else {
        localStorage.setItem('rg_lang', mine);
      }
    } catch (e) { /* storage blocked */ }
  })();

  function t(key, params) {
    var s = (dict && dict[key]) || EN[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, function (m, k) { return params[k] != null ? params[k] : m; });
    return s;
  }

  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) { /* ignore */ }
  }

  // ---------- DOM helpers ----------

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function icon(id) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'i i-' + id);
    s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#i-' + id);
    s.appendChild(u);
    return s;
  }
  function statusIcon(state) {
    var map = { ok: 'check', pass: 'check', warn: 'alert', fail: 'x', wait: null };
    var cls = state === 'pass' ? 'ok' : state;
    var i = el('span', { class: 'ico ' + cls });
    if (map[state]) i.appendChild(icon(map[state]));
    return i;
  }

  // ---------- chat ----------

  var hero = document.querySelector('.hero');
  var thread = document.getElementById('thread');
  var composer = document.getElementById('composer');
  var input = document.getElementById('q');
  var industrySel = document.getElementById('industry');
  var cityInput = document.getElementById('city');
  var currentCity = '';
  var sendBtn = document.getElementById('sendBtn');
  var running = false;
  var lastResult = null;
  var knownEmail = '';
  var checksRun = 0;

  function scrollToEl(node) {
    var top = node.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function userMsg(text) {
    hero.classList.add('chatting');
    var m = el('div', { class: 'msg msg-user' }, [el('div', { class: 'bubble', text: text })]);
    thread.appendChild(m);
    return m;
  }
  function botMsg(children) {
    hero.classList.add('chatting');
    var body = el('div', { class: 'body' }, children);
    var avatar = el('div', { class: 'avatar' }, [icon('shield')]);
    var m = el('div', { class: 'msg msg-bot' }, [avatar, body]);
    thread.appendChild(m);
    return body;
  }
  function botText(text) { return botMsg([el('p', { text: text })]); }

  function followChips(keys) {
    var wrap = el('div', { class: 'chips', style: 'justify-content:flex-start;margin-top:4px' });
    keys.forEach(function (k) {
      wrap.appendChild(el('button', { type: 'button', class: 'chip', text: t('chip.' + k), onclick: function () { answerChip(k); } }));
    });
    return wrap;
  }

  function answerChip(k) {
    userMsg(t('chip.' + k));
    track('chat_question', { topic: k });
    if (k === 'fixtop') {
      var top = lastResult && lastResult.fixes && lastResult.fixes[0];
      if (!top) { botText(t('ans.fixtopNone')); return; }
      var sig = lastResult.signals.filter(function (s) { return s.id === top; })[0];
      botMsg([el('p', {}, [el('strong', { text: t('sig.' + top) + ': ' }), fixText(sig, lastResult)])]);
    } else if (k === 'again') {
      botText(t('ans.again'));
      input.value = '';
      input.focus();
    } else if (k === 'audit') {
      botMsg([el('p', { text: t('ans.audit') }), el('p', {}, [el('a', { href: '/sample-audit.html', target: '_blank', rel: 'noopener', text: t('offer.sample') })])]);
    } else {
      botText(t('ans.' + k));
    }
  }

  var sendLabel = sendBtn ? sendBtn.querySelector('span') : null;
  var sendIdle = sendLabel ? sendLabel.textContent : '';
  function setBusy(b) {
    running = b;
    sendBtn.disabled = b;
    input.disabled = b;
    if (cityInput) cityInput.disabled = b;
    industrySel.disabled = b;
    sendBtn.classList.toggle('busy', b);
    if (sendLabel) sendLabel.textContent = b ? t('hero.sendBusy') : sendIdle;
  }

  function looksLikeUrl(s) { return /([a-z0-9-]+\.)+[a-z]{2,}/i.test(s); }

  function submitText(text, industry) {
    text = (text || '').trim();
    if (!text || running) return;
    userMsg(text);
    input.value = '';
    autoGrow();
    if (!looksLikeUrl(text)) { botText(t('ans.nourl')); return; }
    currentCity = cityInput ? cityInput.value.trim().slice(0, 60) : '';
    try { if (currentCity) localStorage.setItem('rg_city', currentCity); } catch (e) { /* ignore */ }
    runCheck(text, industry || industrySel.value);
  }

  function stepItem(key, params) {
    var li = el('li', {}, [statusIcon('wait'), el('span', { text: t(key, params) })]);
    li.dataset.state = 'wait';
    return li;
  }
  function setStep(li, state, text) {
    li.replaceChildren(statusIcon(state), el('span', { text: text }));
    li.dataset.state = state;
  }

  // Shows the question a customer of this kind of business would type into an AI assistant, typed out while the real check runs.
  // It is an example of the question only: no answer is invented here, the real findings follow below.
  function questionFor(industry, cityRaw) {
    var ind = industry && industry !== 'other' && EN['sim.noun.' + industry] ? industry : '';
    var city = (cityRaw || '').split(',')[0].trim();
    if (ind) return city ? t('sim.q', { noun: t('sim.noun.' + ind), city: city }) : t('sim.qnear', { noun: t('sim.noun.' + ind) });
    return city ? t('sim.qany', { city: city }) : t('sim.qanynear');
  }
  function customerQuestion(industry) {
    var q = questionFor(industry, currentCity);
    var out = el('div', { class: 'sim-q typing', 'aria-label': q });
    var wrap = el('div', { class: 'sim' }, [el('p', { class: 'sim-label mono', text: t('sim.label') }), out]);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = q; out.classList.remove('typing'); wrap.done = Promise.resolve(); return wrap; }
    var finish;
    wrap.done = new Promise(function (r) { finish = r; });
    var i = 0;
    var timer = setInterval(function () {
      i += 1;
      out.textContent = q.slice(0, i);
      if (i >= q.length) { clearInterval(timer); setTimeout(function () { out.classList.remove('typing'); finish(); }, 500); }
    }, 32);
    return wrap;
  }


  // ---------- the hero card: it builds the customer's question while the visitor types, then runs the real check inside itself ----------

  var cardFig = document.querySelector('.hero-aside .answer');
  var cardUI = null;
  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function hostOf(s) {
    var m = (s || '').match(/([a-z0-9-]+\.)+[a-z]{2,}/i);
    return m ? m[0].replace(/^www\./i, '').toLowerCase() : '';
  }

  function initCard() {
    if (!cardFig || !composer) return;
    var aside = cardFig.parentNode;
    var qEl = cardFig.querySelector('.answer-q');
    var aEl = cardFig.querySelector('.answer-a');
    var labelEl = cardFig.querySelector('.answer-top .mono');
    var capEl = cardFig.querySelector('figcaption');
    var state = 'idle'; // idle -> live (the visitor is typing) -> run -> done
    var target = qEl.textContent;
    var typer = null;
    var waiters = [];
    var debounce = null;
    var youB = null, youSmall = null;

    function release() { var w = waiters; waiters = []; w.forEach(function (f) { f(); }); }
    function typeTo(text) {
      target = text;
      if (reducedMotion) { qEl.textContent = text; qEl.classList.remove('typing'); release(); return; }
      if (typer) return;
      qEl.classList.add('typing');
      typer = setInterval(function () {
        var cur = qEl.textContent;
        if (cur === target) {
          clearInterval(typer); typer = null;
          setTimeout(function () { if (!typer) { qEl.classList.remove('typing'); release(); } }, 450);
          return;
        }
        if (target.indexOf(cur) === 0) qEl.textContent = target.slice(0, cur.length + 1);
        else qEl.textContent = cur.slice(0, Math.max(0, cur.length - 3));
      }, 24);
    }
    function whenTyped() {
      return new Promise(function (res) {
        if (!typer && qEl.textContent === target) res(); else waiters.push(res);
      });
    }
    function youRow() {
      youB = el('b', { text: t('card.you') });
      youSmall = el('small', { text: t('card.tag.wait') });
      return el('li', { class: 'answer-you' }, [youB, youSmall]);
    }
    function setLive(on) {
      aside.classList.toggle('live', on);
      cardFig.classList.toggle('live', on);
    }
    function showWaiting() {
      var sk = el('div', { class: 'sk', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]);
      aEl.replaceChildren(sk, el('ol', { class: 'answer-list' }, [youRow()]));
      labelEl.textContent = t('ac.label');
      capEl.textContent = t('card.caption.live');
      refreshYou();
    }
    function refreshYou() {
      if (!youB || !youB.isConnected) return;
      var h = hostOf(input.value);
      youB.textContent = h || t('card.you');
      youSmall.textContent = h ? t('card.tag.ready') : t('card.tag.wait');
    }
    function currentQuestion() { return questionFor(industrySel.value, cityInput ? cityInput.value : ''); }
    function liveUpdate() {
      if (state === 'run') return;
      if (state === 'done') {
        if (running) return;
        state = 'idle'; cardUI.active = false;
      }
      if (state === 'idle') { state = 'live'; setLive(true); showWaiting(); }
      refreshYou();
      clearTimeout(debounce);
      debounce = setTimeout(function () { typeTo(currentQuestion()); }, 280);
    }

    [input, cityInput].forEach(function (n) { if (n) n.addEventListener('input', liveUpdate); });
    industrySel.addEventListener('change', liveUpdate);

    cardUI = {
      active: false,
      start: function (q) {
        clearTimeout(debounce);
        state = 'run'; this.active = true;
        setLive(true);
        hero.classList.add('has-card');
        typeTo(q);
        labelEl.textContent = t('ac.label');
        capEl.textContent = t('card.caption.live');
      },
      mountSteps: function (host, stepsUl) {
        aEl.replaceChildren(el('p', { text: t('card.running', { host: host }) }), stepsUl);
      },
      whenTyped: whenTyped,
      // The summary shows the real signals from the check, never an invented AI answer.
      finish: function (r) {
        var rows = (r.signals || []).slice().sort(function (a, b) {
          var o = { fail: 0, warn: 1, pass: 2 };
          return o[a.status] - o[b.status] || b.weight - a.weight;
        }).slice(0, 4).map(function (s) {
          return el('li', { class: 'st-' + s.status }, [el('b', { text: t('sig.' + s.id) }), el('small', { text: t('tag.' + s.status) })]);
        });
        var you = el('li', { class: 'answer-you is-done' }, [el('b', { text: r.host }), el('small', { text: r.score + '/100 · ' + t('band.' + r.band) })]);
        aEl.replaceChildren(el('p', { text: t('card.done', { host: r.host }) }), el('ol', { class: 'answer-list' }, rows.concat([you])));
        labelEl.textContent = t('card.labelDone');
        capEl.textContent = t('card.caption.done', { host: r.host });
        state = 'done';
      },
      unreadable: function () { var p = aEl.querySelector('p'); if (p) p.remove(); state = 'done'; },
      reset: function () { state = 'live'; this.active = false; showWaiting(); typeTo(currentQuestion()); }
    };
  }

  function runCheck(text, industry) {
    setBusy(true);
    checksRun++;
    track('check_start', { industry: industry || 'any' });
    var hostGuess = (text.match(/([a-z0-9-]+\.)+[a-z]{2,}/i) || [text])[0].replace(/^www\./i, '');
    var steps = el('ul', { class: 'steps-live' });
    var items = {
      fetch: stepItem('step.fetch.wait', { host: hostGuess }),
      page: stepItem('step.page.wait'),
      robots: stepItem('step.robots.wait'),
      sitemap: stepItem('step.sitemap.wait')
    };
    steps.appendChild(items.fetch);
    var host = hostGuess;
    var simDone, body;
    if (cardUI) {
      cardUI.start(questionFor(industry, currentCity));
      cardUI.mountSteps(hostGuess, steps);
      simDone = cardUI.whenTyped();
      body = cardFig;
      scrollToEl(cardFig);
    } else {
      var sim = customerQuestion(industry);
      simDone = sim.done;
      var simBody = botMsg([sim]);
      body = botMsg([steps]);
      scrollToEl(simBody);
    }
    var gotResult = false;

    fetch(API + '/api/check', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ url: text, industry: industry || null, city: currentCity || null, lang: lang })
    }).then(function (res) {
      if (!res.ok || !res.body) {
        return res.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || 'internal'); });
      }
      var reader = res.body.getReader();
      var dec = new TextDecoder();
      var buf = '';
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return;
          buf += dec.decode(r.value, { stream: true });
          var lines = buf.split('\n');
          buf = lines.pop();
          lines.forEach(function (line) {
            if (!line.trim()) return;
            var ev;
            try { ev = JSON.parse(line); } catch (e) { return; }
            handleEvent(ev);
          });
          return pump();
        });
      }
      return pump();
    }).then(function () {
      if (!gotResult) throw new Error('internal');
    }).catch(function (e) {
      Object.keys(items).forEach(function (k) { if (items[k].dataset.state === 'wait') items[k].remove(); });
      var code = e && e.message;
      if (cardUI) cardUI.reset();
      botText(code === 'invalid_url' ? t('err.invalid') : code === 'rate_limited' ? t('err.rate', { phone: PHONE }) : t('err.net'));
    }).then(function () { return simDone; }).then(function () { setBusy(false); });

    function handleEvent(ev) {
      if (ev.t === 'start') {
        host = ev.host;
        items.fetch.querySelector('span:not(.ico)').textContent = t('step.fetch.wait', { host: host });
      } else if (ev.t === 'step') {
        var d = ev.d || {};
        if (ev.id === 'fetch') {
          if (ev.s === 'ok') {
            setStep(items.fetch, 'ok', t('step.fetch.ok', { host: host, ms: d.ms }));
            steps.appendChild(items.page);
            steps.appendChild(items.robots);
            steps.appendChild(items.sitemap);
          } else {
            var r = d.reason || '';
            var msg = r === 'challenged' ? t('step.fetch.challenged', { host: host })
              : /^http_/.test(r) ? t('step.fetch.http', { host: host, code: r.slice(5) })
              : r === 'timeout' ? t('step.fetch.timeout', { host: host })
              : /redirect/.test(r) ? t('step.fetch.redirect', { host: host })
              : t('step.fetch.network', { host: host });
            setStep(items.fetch, 'fail', msg);
          }
        } else if (ev.id === 'page') {
          setStep(items.page, ev.s === 'ok' ? 'ok' : 'warn', t(ev.s === 'ok' ? 'step.page.ok' : 'step.page.warn', { words: fmt(d.words) }));
        } else if (ev.id === 'robots') {
          if (!items.robots.parentNode) steps.appendChild(items.robots);
          var key = ev.s === 'pass' ? (d.robots === 'missing' ? 'step.robots.missing' : 'step.robots.pass') : 'step.robots.' + ev.s;
          setStep(items.robots, ev.s === 'pass' ? 'ok' : ev.s, t(key));
        } else if (ev.id === 'sitemap') {
          setStep(items.sitemap, ev.s === 'ok' ? 'ok' : 'warn', ev.s === 'ok'
            ? t('step.sitemap.ok', { urls: fmt(d.urls) }) + (d.newest ? t('step.sitemap.date', { date: d.newest }) : '')
            : t('step.sitemap.warn'));
        }
      } else if (ev.t === 'result') {
        gotResult = true;
        Object.keys(items).forEach(function (k) { if (items[k].dataset.state === 'wait') items[k].remove(); });
        lastResult = ev;
        // The report appears once the customer's question has been typed out.
        simDone.then(function () {
          if (ev.unreadable) { if (cardUI) cardUI.unreadable(); renderUnreadable(ev, industry); return; }
          mergeLocation(ev);
          if (!cardUI) { renderResult(ev, industry); return; }
          cardUI.finish(ev);
          setTimeout(function () { renderResult(ev, industry); }, reducedMotion ? 0 : 900);
        });
      } else if (ev.t === 'error') {
        throw new Error(ev.code || 'internal');
      }
    }
  }

  function fmt(n) {
    try { return Number(n || 0).toLocaleString(lang === 'ar' ? 'en-US' : lang); } catch (e) { return String(n); }
  }

  function signalDetail(s) {
    var e = s.evidence || {};
    var id = s.id;
    if (id === 'location') {
      var miss = [];
      if (!(e.title || e.h1)) miss.push(t('loc.title'));
      if (!e.schema) miss.push(t('loc.schema'));
      if (!e.text) miss.push(t('loc.text'));
      return t('sig.location.' + s.status, { city: e.city, missing: miss.join(', ') });
    }
    if (id === 'crawlers') {
      if (e.robots === 'error') return t('sig.crawlers.error');
      var base = s.status === 'pass' ? t(e.robots === 'missing' ? 'sig.crawlers.passMissing' : 'sig.crawlers.pass') : t('sig.crawlers.' + s.status, { bots: (e.blocked || []).join(', ') });
      if (e.blockedTraining && e.blockedTraining.length) base += ' ' + t('sig.crawlers.training', { bots: e.blockedTraining.join(', ') });
      return base;
    }
    if (id === 'content') return t('sig.content.' + s.status, { words: fmt(e.words) });
    if (id === 'schema') return t('sig.schema.' + s.status, { type: e.business || 'Organization', types: (e.types || []).join(', ') });
    if (id === 'contacts') return t('sig.contacts.' + s.status) + (e.emailHidden ? ' ' + t('sig.contacts.hidden') : '');
    if (id === 'titles') return t('sig.titles.' + s.status, e);
    if (id === 'freshness') {
      if (s.status === 'pass') return t('sig.freshness.pass', { days: e.days });
      return e.days == null ? t('sig.freshness.' + s.status + 'Unknown') : t('sig.freshness.' + s.status, { days: e.days });
    }
    if (id === 'faq') return t('sig.faq.' + s.status);
    if (id === 'headings') return t('sig.headings.' + s.status, e);
    if (id === 'https') return t('sig.https.' + (s.status === 'pass' ? 'pass' : 'fail'));
    if (id === 'speed') return t('sig.speed.' + s.status, e);
    if (id === 'technical') return s.status === 'pass' ? t('sig.technical.pass') : t('sig.technical.warn', { missing: missingTech(e) });
    return '';
  }
  function missingTech(e) {
    var m = [];
    if (!e.canonical) m.push(t('tech.canonical'));
    if (!e.lang) m.push(t('tech.lang'));
    if (!e.viewport) m.push(t('tech.viewport'));
    if (!e.openGraph) m.push(t('tech.og'));
    return m.join(', ');
  }
  function fixText(s, r) {
    var e = s.evidence || {};
    if (s.id === 'location') return t('sig.location.fix', { city: e.city });
    if (s.id === 'crawlers') return e.robots === 'error' ? t('sig.crawlers.fixError') : t('sig.crawlers.fix', { bots: (e.blocked || []).join(', ') });
    if (s.id === 'schema') return t('sig.schema.fix', { suggested: SCHEMA_BY_INDUSTRY[(r.facts || {}).industry] || 'Dentist, Hotel or Restaurant' });
    if (s.id === 'technical') return t('sig.technical.fix', { missing: missingTech(e) });
    return t('sig.' + s.id + '.fix');
  }

  function scoreBlock(score) {
    var tone = score >= 70 ? 'good' : score >= 40 ? 'warn' : 'bad';
    var fill = el('i');
    requestAnimationFrame(function () { requestAnimationFrame(function () { fill.style.width = score + '%'; }); });
    return el('div', { class: 'score' }, [
      el('span', { class: 'score-label mono', text: t('result.score') }),
      el('div', { class: 'score-num' }, [String(score), el('span', { text: '/100' })]),
      el('div', { class: 'meter ' + tone, role: 'img', 'aria-label': score + ' / 100' }, [fill]),
      el('div', { class: 'meter-scale', 'aria-hidden': 'true' }, [el('span', { text: '0' }), el('span', { text: '40' }), el('span', { text: '70' }), el('span', { text: '90' }), el('span', { text: '100' })])
    ]);
  }

  function mergeLocation(r) {
    if (r.location && !r._locMerged) {
      r.signals = [Object.assign({ weight: 0 }, r.location)].concat(r.signals || []);
      if (r.location.status !== 'pass') {
        // A missing city is a top issue for a local business, but a site AI can't reach comes first.
        var rest = (r.fixes || []).filter(function (x) { return x !== 'location'; });
        var at = r.location.status === 'fail' ? (rest[0] === 'crawlers' ? 1 : 0) : Math.min(2, rest.length);
        rest.splice(at, 0, 'location');
        r.fixes = rest;
      }
      r._locMerged = true;
    }
  }

  function renderResult(r, industry) {
    track('check_complete', { score: r.score, band: r.band });
    mergeLocation(r);
    var f = r.facts || {};
    var head = el('div', { class: 'result-head' }, [
      scoreBlock(r.score),
      el('div', { class: 'result-title' }, [
        el('span', { class: 'band band-' + r.band, text: t('band.' + r.band) }),
        el('h3', { text: t('result.title', { host: r.host }) }),
        el('p', { text: t('band.' + r.band + '.p') })
      ])
    ]);
    var signals = el('ul', { class: 'signals' });
    r.signals.slice().sort(function (a, b) {
      var o = { fail: 0, warn: 1, pass: 2 };
      return o[a.status] - o[b.status] || b.weight - a.weight;
    }).forEach(function (s) {
      signals.appendChild(el('li', { class: 'signal' }, [
        statusIcon(s.status),
        el('div', {}, [el('div', { class: 'signal-name', text: t('sig.' + s.id) }), el('div', { class: 'signal-detail', text: signalDetail(s) })]),
        el('span', { class: 'tag tag-' + s.status, text: t('tag.' + s.status) })
      ]));
    });
    var facts = el('p', { class: 'facts-line' }, [
      t('result.facts', { name: '' }),
      el('b', { text: f.name || r.host }),
      (f.city ? t('result.factsCity', { city: f.city }) : ''),
      (f.businessType ? t('result.factsType', { type: f.businessType }) : '')
    ]);
    var today = new Date().toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : lang, { day: 'numeric', month: 'short', year: 'numeric' });
    var top = el('div', { class: 'report-top mono' }, [el('span', { text: t('report.label') }), el('span', { text: r.host + ' · ' + today })]);
    var note = el('p', { class: 'score-note', text: t('result.scoreNote') });
    var card = el('div', { class: 'card' }, [top, head, signals, facts, note]);
    var children = [card];
    if (r.cached) children.push(el('p', { class: 'honest', text: t('result.cached') }));
    var body = botMsg(children);

    // Fix plan: the top fix is free, the rest after an email.
    var fixesBody = r.fixes.length ? renderFixes(r) : el('p', { text: t('fix.none') });
    botMsg([fixesBody]);
    watchGate(fixesBody.querySelector('.gate-hot'));
    botMsg(ctaBlock(r));
    botMsg(verifyBlock(r, industry));
    armMobileOffer(r);
    scrollToEl(cardUI && cardUI.active ? cardFig : body);
  }

  function fixCard(s, r, n) {
    return el('div', { class: 'fix' }, [
      el('h4', {}, [el('span', { class: 'n', text: n + '.' }), t('sig.' + s.id)]),
      el('p', { text: fixText(s, r) }),
      el('p', { class: 'effort', text: t('effort.' + EFFORT[s.id]) })
    ]);
  }

  function renderFixes(r) {
    var bySig = {};
    r.signals.forEach(function (s) { bySig[s.id] = s; });
    var list = r.fixes.map(function (id) { return bySig[id]; });
    var wrap = el('div', { class: 'fixes' });
    wrap.appendChild(el('p', {}, [el('strong', { text: t('fix.start') + ':' })]));
    wrap.appendChild(fixCard(list[0], r, 1));
    if (list.length === 1) return wrap;

    var locked = el('div', { class: 'fixes locked' });
    list.slice(1, 3).forEach(function (s, i) { locked.appendChild(fixCard(s, r, i + 2)); });
    var status = el('p', { class: 'form-status', role: 'status' });
    var email = el('input', { type: 'email', name: 'email', autocomplete: 'email', placeholder: t('gate.email'), required: 'required' });
    var phone = el('input', { type: 'tel', name: 'phone', autocomplete: 'tel', placeholder: t('gate.phone') });
    var hp = el('input', { class: 'hp', name: 'hp_website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: t('gate.btn') });
    var form = el('form', { class: 'gate gate-hot', novalidate: 'novalidate' }, [
      el('p', { class: 'gate-kicker mono', text: t('gate.kicker') }),
      el('h4', {}, [icon('lock'), t('gate.title')]),
      el('p', { text: t('gate.p', { n: list.length }) }),
      el('div', { class: 'form-row' }, [email, phone, hp, btn]),
      status,
      el('p', { class: 'consent' }, [t('consent.short') + ' ', el('a', { href: '/privacy-policy.html', text: t('consent.link') }), '.'])
    ]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { status.className = 'form-status err'; status.textContent = t('gate.err'); email.focus(); return; }
      btn.disabled = true;
      sendLead({ email: email.value.trim(), phone: phone.value.trim(), website: r.url, check_id: r.checkId, source: 'Free check: fix plan', score: r.score, hp_website: hp.value })
        .then(function () {
          track('generate_lead', { source: 'fix_plan' });
          releaseGate();
          knownEmail = email.value.trim();
          var all = el('div', { class: 'fixes' });
          list.forEach(function (s, i) { all.appendChild(fixCard(s, r, i + 1)); });
          var copyBtn = el('button', { type: 'button', class: 'mini', onclick: function () {
            copyText(planText(r, list)).then(function () { copyBtn.lastChild.textContent = t('gate.copied'); });
          } }, [icon('copy'), el('span', { text: t('gate.copy') })]);
          wrap.replaceChildren(el('p', {}, [el('strong', { text: t('fix.all') })]), el('p', { text: t('gate.done') }), all, copyBtn);
        })
        .catch(function () { btn.disabled = false; status.className = 'form-status err'; status.textContent = t('cb.fail', { phone: PHONE }); });
    });
    wrap.appendChild(locked);
    wrap.appendChild(form);
    return wrap;
  }

  // While the contact form is on screen the sticky offer bar steps aside, so the form is the only bright thing to act on.
  var gateObs = null;
  function releaseGate() {
    if (gateObs) { gateObs.disconnect(); gateObs = null; }
    var bar = document.getElementById('mobileBar');
    if (bar) bar.classList.remove('gate-view');
  }
  function watchGate(form) {
    releaseGate();
    var bar = document.getElementById('mobileBar');
    if (!form || !bar || !('IntersectionObserver' in window)) return;
    gateObs = new IntersectionObserver(function (entries) {
      bar.classList.toggle('gate-view', entries[0].isIntersecting && form.isConnected);
    }, { threshold: 0.25 });
    gateObs.observe(form);
  }

  function planText(r, list) {
    var lines = ['AI readiness fix plan for ' + r.host + ' (score ' + r.score + '/100)', ''];
    list.forEach(function (s, i) {
      lines.push((i + 1) + '. ' + t('sig.' + s.id) + ' [' + t('effort.' + EFFORT[s.id]) + ']');
      lines.push('   ' + signalDetail(s));
      lines.push('   ' + fixText(s, r));
      lines.push('');
    });
    lines.push('Made with the free check at https://reputationguard.pro');
    return lines.join('\n');
  }

  function copyText(s) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(s);
    var ta = el('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = s; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
    return Promise.resolve();
  }

  function verifyBlock(r, industry) {
    var f = r.facts || {};
    var ind = industry || f.industry || 'other';
    var noun = t('noun.' + (EN['noun.' + ind] ? ind : 'other'));
    var name = f.name || r.host;
    // The city the visitor gave beats a guess: it is where their customers ask.
    f = Object.assign({}, f, { city: f.cityAsked || f.city });
    var qs = [
      f.city && ind !== 'other' ? t('v.q1', { noun: noun, city: f.city }) : f.city ? t('v.q1anycity', { city: f.city }) : ind !== 'other' ? t('v.q1nocity', { noun: noun, name: name }) : t('v.q1generic', { name: name }),
      t('v.q2', { name: name, host: r.host }),
      t('v.q3', { name: name })
    ];
    var list = el('div', { class: 'prompts' });
    qs.forEach(function (q) {
      var enc = encodeURIComponent(q);
      var copy = el('button', { type: 'button', class: 'mini', onclick: function () {
        copyText(q).then(function () { copy.lastChild.textContent = t('v.copied'); });
        track('prompt_copy');
      } }, [icon('copy'), el('span', { text: t('v.copy') })]);
      var links = [
        ['ChatGPT', 'https://chatgpt.com/?q=' + enc],
        ['Perplexity', 'https://www.perplexity.ai/search?q=' + enc],
        ['Claude', 'https://claude.ai/new?q=' + enc],
        ['Google AI Mode', 'https://www.google.com/search?udm=50&q=' + enc]
      ].map(function (l) {
        return el('a', { class: 'mini', href: l[1], target: '_blank', rel: 'noopener', onclick: function () { track('prompt_open', { engine: l[0] }); } }, [l[0], icon('external')]);
      });
      list.appendChild(el('div', { class: 'prompt' }, [el('q', { text: q }), el('div', { class: 'prompt-actions' }, [copy].concat(links))]));
    });
    return [el('p', {}, [el('strong', { text: t('v.title') })]), el('p', { text: t('v.p') }), list];
  }

  var AUDIT = { plan: t('plan.audit'), price: money(249), link: 'https://buy.stripe.com/cNi6oGdyf5vhcgx39Ibo402' };

  function auditButton(cls, label) {
    return el('button', { type: 'button', class: cls, 'data-plan': AUDIT.plan, 'data-price': AUDIT.price, 'data-once': '1', 'data-link': AUDIT.link }, [label, icon('arrow')]);
  }

  function ctaBlock(r) {
    var bySig = {};
    (r.signals || []).forEach(function (s) { bySig[s.id] = s; });
    var top = (r.fixes || []).slice(0, 3);
    var ready = !top.length;
    var unr = Boolean(r.unreadable);
    var list = el('ol', { class: 'offer-list' });
    top.forEach(function (id, i) { list.appendChild(el('li', {}, [el('span', { class: 'n', text: '0' + (i + 1) }), t('sig.' + id)])); });
    list.appendChild(el('li', { class: 'plus' }, [el('span', { class: 'n', text: '+' }), t('offer.plus')]));
    var cbWrap = el('div');
    var offer = el('div', { class: 'offer' }, [
      el('div', { class: 'offer-top mono' }, [el('span', { text: t('offer.kicker') }), el('span', { text: t('offer.kickerRight') })]),
      el('div', { class: 'offer-body' }, [
        el('h3', { text: t(unr ? 'offer.titleUnr' : ready ? 'offer.titleReady' : 'offer.title', { host: r.host || r.url || '' }) }),
        el('p', { class: 'offer-p', text: t(unr ? 'offer.pUnr' : ready ? 'offer.pReady' : 'offer.p') }),
        ready ? null : list,
        el('div', { class: 'offer-row' }, [
          el('div', { class: 'offer-price' }, [el('b', { text: money(249) }), el('span', { text: t('offer.priceNote') })]),
          auditButton('btn btn-primary btn-lg', t(ready ? 'offer.btnAudit' : 'offer.btn'))
        ]),
        el('p', { class: 'offer-refund' }, [icon('calendar'), t('offer.when')]),
        el('p', { class: 'offer-refund' }, [icon('shield'), t('offer.refund')]),
        el('p', { class: 'offer-alt' }, [
          el('a', { href: '/sample-audit.html', target: '_blank', rel: 'noopener', text: t('offer.sample'), onclick: function () { track('view_sample', { from: 'chat' }); } }),
          el('a', { href: '#pricing', text: t('offer.plans'), onclick: function () { track('view_plans', { from: 'chat' }); } }),
          el('a', { href: 'tel:+15055523317', text: t('offer.call', { phone: PHONE }), onclick: function () { track('phone_click', { location: 'chat_offer' }); } }),
          el('a', { href: '#', text: t('offer.callback'), onclick: function (e) {
            e.preventDefault();
            if (!cbWrap.firstChild) cbWrap.appendChild(callbackForm({ website: r.url, check_id: r.checkId, source: 'Free check: call back' }));
          } })
        ]),
        cbWrap
      ])
    ]);
    return [offer, el('p', { class: 'honest', text: t('cta.honest') }), followChips(['fixtop', 'audit', 'speed', 'again'])];
  }

  // After a check, the phone bar offers the fix instead of another check.
  function armMobileOffer(r) {
    var bar = document.getElementById('mobileBar');
    if (!bar) return;
    var primary = bar.querySelector('.btn-primary');
    if (!primary) return;
    var b = auditButton('btn btn-primary', t(r.unreadable || !(r.fixes || []).length ? 'mb.audit' : 'mb.fix'));
    bar.replaceChild(b, primary);
  }

  function callbackForm(extra) {
    var status = el('p', { class: 'form-status', role: 'status' });
    var name = el('input', { name: 'name', autocomplete: 'name', placeholder: t('cb.name') });
    var phone = el('input', { name: 'phone', type: 'tel', autocomplete: 'tel', placeholder: t('cb.phone'), required: 'required' });
    var hp = el('input', { class: 'hp', name: 'hp_website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: t('cb.send') });
    var form = el('form', { class: 'gate gate-hot', novalidate: 'novalidate' }, [el('div', { class: 'form-row', style: 'margin-top:0' }, [name, phone, hp, btn]), status]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (phone.value.replace(/\D/g, '').length < 6) { status.className = 'form-status err'; status.textContent = t('cb.err'); phone.focus(); return; }
      btn.disabled = true;
      var data = Object.assign({ name: name.value.trim(), phone: phone.value.trim(), hp_website: hp.value }, extra);
      sendLead(data).then(function () {
        track('generate_lead', { source: 'callback_chat' });
        form.replaceChildren(el('p', { class: 'form-status ok', text: t('cb.ok') }));
      }).catch(function () { btn.disabled = false; status.className = 'form-status err'; status.textContent = t('cb.fail', { phone: PHONE }); });
    });
    return form;
  }

  function renderUnreadable(r, industry) {
    track('check_complete', { score: -1, band: 'unreadable' });
    var status = el('p', { class: 'form-status', role: 'status' });
    var email = el('input', { type: 'email', name: 'email', autocomplete: 'email', placeholder: t('gate.email') });
    var hp = el('input', { class: 'hp', name: 'hp_website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
    var btn = el('button', { class: 'btn btn-primary', type: 'submit', text: t('unr.btn') });
    var form = el('form', { class: 'gate gate-hot', novalidate: 'novalidate' }, [
      el('p', { text: t('unr.manual') }),
      el('div', { class: 'form-row' }, [email, hp, btn]),
      status
    ]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { status.className = 'form-status err'; status.textContent = t('gate.err'); return; }
      btn.disabled = true;
      sendLead({ email: email.value.trim(), website: (r.fetch && r.fetch.finalUrl) || r.host, check_id: r.checkId, source: 'Free check: site unreadable (' + r.reason + ')', hp_website: hp.value })
        .then(function () { track('generate_lead', { source: 'unreadable' }); form.replaceChildren(el('p', { class: 'form-status ok', text: t('unr.done') })); })
        .catch(function () { btn.disabled = false; status.className = 'form-status err'; status.textContent = t('cb.fail', { phone: PHONE }); });
    });
    var parts = [
      el('div', { class: 'card plain' }, [
        el('span', { class: 'band band-hard', text: t('band.hard') }),
        el('h3', { text: t('unr.title', { host: r.host }) }),
        el('p', { style: 'margin-top:8px', text: t(r.reason === 'challenged' ? 'unr.challenged' : 'unr.other') }),
        r.crawlers ? el('p', { class: 'signal-detail', style: 'margin-top:10px', text: signalDetail({ id: 'crawlers', status: r.crawlersStatus, evidence: r.crawlers }) }) : null
      ]),
      form
    ];
    var body = botMsg(parts);
    botMsg(ctaBlock({ url: r.host, host: r.host, checkId: r.checkId, fixes: [], signals: [], unreadable: true }));
    botMsg(verifyBlock({ host: r.host, facts: { name: r.host } }, industry));
    armMobileOffer(r);
    scrollToEl(body);
  }

  // ---------- leads ----------

  function utm() {
    var p = new URLSearchParams(location.search);
    var o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].forEach(function (k) { if (p.get(k)) o[k] = p.get(k); });
    try {
      var saved = JSON.parse(sessionStorage.getItem('rg_utm') || '{}');
      if (Object.keys(o).length) sessionStorage.setItem('rg_utm', JSON.stringify(o)); else o = saved;
    } catch (e) { /* ignore */ }
    return o;
  }
  var UTM = utm();

  function sendLead(data) {
    var payload = Object.assign({}, UTM, data, { _url: location.href, referrer: document.referrer || '', lang: lang });
    if (currentCity && !payload.city) payload.city = currentCity;
    return fetch(API + '/api/lead', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || 'failed'); return j; }); });
  }

  // ---------- page wiring ----------

  var PAGE = document.body.dataset.page || 'page';
  var isPhone = function () { return window.matchMedia('(max-width: 640px)').matches; };

  function autoGrow() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 160) + 'px';
  }

  function focusCheck() {
    var target = document.getElementById('check');
    if (!target) { location.href = '/#check'; return; }
    window.scrollTo({ top: Math.max(0, target.offsetTop - 70), behavior: 'smooth' });
    setTimeout(function () { if (input) input.focus({ preventScroll: true }); }, 450);
  }

  function initChat() {
    document.querySelectorAll('[data-focus-check]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!document.getElementById('check')) return; // follow the link to the homepage check
        e.preventDefault();
        focusCheck();
      });
    });
    if (!composer) return;
    if (document.body.dataset.industry) industrySel.value = document.body.dataset.industry;
    try { if (cityInput && !cityInput.value) cityInput.value = localStorage.getItem('rg_city') || ''; } catch (e) { /* ignore */ }
    composer.addEventListener('submit', function (e) { e.preventDefault(); submitText(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submitText(input.value); }
    });
    input.addEventListener('input', autoGrow);
    document.querySelectorAll('#starterChips .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.dataset.example) { submitText(c.dataset.example); return; }
        userMsg(c.textContent);
        botText(t('ans.' + c.dataset.ask));
        track('chat_question', { topic: c.dataset.ask });
      });
    });
    // Deep links: /?site=example.com&industry=dental runs the check right away.
    var p = new URLSearchParams(location.search);
    var ind = (p.get('industry') || '').replace(/[^a-z]/g, '');
    if (ind && industrySel.querySelector('option[value="' + ind + '"]')) industrySel.value = ind;
    if (p.get('site')) setTimeout(function () { submitText(p.get('site')); }, 300);
  }

  function initCallback() {
    var form = document.getElementById('callbackForm');
    if (!form) return;
    var status = form.querySelector('.form-status');
    if (new URLSearchParams(location.search).get('form_error')) { status.className = 'form-status err'; status.textContent = t('cb.fail', { phone: PHONE }); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if (String(fd.get('phone') || '').replace(/\D/g, '').length < 6) { status.className = 'form-status err'; status.textContent = t('cb.err'); form.phone.focus(); return; }
      var btn = form.querySelector('button');
      btn.disabled = true;
      var data = { source: 'Call back (' + PAGE + ')' };
      fd.forEach(function (v, k) { data[k] = String(v).trim(); });
      sendLead(data).then(function () {
        track('generate_lead', { source: 'callback', page: PAGE });
        status.className = 'form-status ok'; status.textContent = t('cb.ok'); form.reset();
      }).catch(function () { status.className = 'form-status err'; status.textContent = t('cb.fail', { phone: PHONE }); })
        .then(function () { btn.disabled = false; });
    });
  }

  var PLAN_VALUE = { boost: 249, visibility: 399, authority: 899, dominate: 1799 };

  // A purchase event for Google Ads / GA4, only when the buyer arrives from Stripe, once per session.
  function trackPurchase(p) {
    var fromStripe = /stripe\.com/.test(document.referrer) || p.get('session_id');
    if (!fromStripe) return;
    try {
      var key = 'rg_purchase_' + (p.get('session_id') || p.get('plan') || 'x');
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch (e) { /* ignore */ }
    var plan = (p.get('plan') || '').replace(/[^a-z]/g, '');
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem('rg_checkout') || '{}'); } catch (e) { /* ignore */ }
    var value = PLAN_VALUE[plan] || saved.value || undefined;
    track('purchase', { transaction_id: p.get('session_id') || undefined, value: value, currency: 'USD', items: [{ item_name: plan || saved.plan || 'plan', price: value }] });
  }

  // The private link to the client's cabinet. It is shown once; the server keeps only a hash of the key.
  function cabinetKey(path, key) {
    var link = new URL(path, location.href).href.split('#')[0] + '#k=' + key;
    var code = el('code', { dir: 'ltr', text: link });
    var copy = el('button', { class: 'btn btn-primary', type: 'button', text: t('pay.cab.copy'), onclick: function () {
      navigator.clipboard.writeText(link).then(function () { copy.textContent = t('pay.cab.copied'); }).catch(function () { getSelection().selectAllChildren(code); });
    } });
    return el('div', { class: 'cab-key' }, [
      el('h3', { text: t('pay.cab.title') }), el('p', { text: t('pay.cab.p') }), code,
      el('div', { class: 'cab-key-acts' }, [copy, el('a', { class: 'btn btn-ghost', href: link, target: '_blank', rel: 'noopener', text: t('pay.cab.open') })])
    ]);
  }

  function initOnboarding() {
    var form = document.getElementById('onboardForm');
    if (!form) return;
    var p = new URLSearchParams(location.search);
    trackPurchase(p);
    ['email', 'company'].forEach(function (k) { if (p.get(k) && form[k]) form[k].value = p.get(k); });
    if (p.get('website') && form.website_url) form.website_url.value = p.get('website');
    if (p.get('plan') && form.plan.querySelector('option[value="' + p.get('plan').replace(/[^a-z]/g, '') + '"]')) form.plan.value = p.get('plan');
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('invalid'); });
      form.querySelectorAll('[required]').forEach(function (el) {
        var ok = el.type === 'checkbox' ? el.checked : el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())
          : el.type === 'url' ? /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}/i.test(el.value.trim()) : Boolean(el.value.trim());
        if (!ok) { if (el.closest('.field')) el.closest('.field').classList.add('invalid'); if (!bad) bad = el; }
      });
      if (bad) { bad.focus(); return; }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      var data = { source: 'Paid: onboarding form' };
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      // Tie the form to the Stripe payment, so a dispute can be answered with the payment, the form and the emails together.
      var sid = (p.get('session_id') || '').replace(/[^A-Za-z0-9_]/g, '').slice(0, 120);
      if (/^cs_/.test(sid)) data.stripe_session = sid;
      sendLead(data).then(function (r) {
        track('generate_lead', { source: 'onboarding' });
        form.hidden = true;
        var ok = document.getElementById('onboardOk');
        if (r.cabinet_key) ok.appendChild(cabinetKey(form.dataset.cabinet, r.cabinet_key));
        ok.hidden = false;
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function () {
        btn.disabled = false;
        status.className = 'form-status err';
        status.textContent = status.dataset.err;
      });
    });
  }

  function openModal(m) { m.hidden = false; document.body.style.overflow = 'hidden'; var f = m.querySelector('.btn-primary, input'); if (f && !isPhone()) f.focus(); }
  function closeModal(m) { m.hidden = true; document.body.style.overflow = ''; }

  function initModals() {
    document.querySelectorAll('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
    });

    var ck = document.getElementById('checkoutModal');
    if (!ck) return;
    var pending = null;
    var annual = false;
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-link][data-plan]');
      if (!b) return;
      (function () {
        var once = Boolean(b.dataset.once);
        pending = annual && b.dataset.linkAnnual ? b.dataset.linkAnnual : b.dataset.link;
        document.getElementById('ckPlan').textContent = b.dataset.plan;
        document.getElementById('ckPrice').textContent = b.dataset.price;
        document.getElementById('ckRecurring').hidden = once;
        document.getElementById('ckGuarantee').hidden = once;
        document.getElementById('ckCredit').hidden = !once;
        var rf = document.getElementById('ckRefund'); if (rf) rf.hidden = !once;
        var wh = document.getElementById('ckWhen'); if (wh) wh.hidden = !once;
        var ds = document.getElementById('ckDownsell'); if (ds) ds.hidden = once;
        var forEl = document.getElementById('ckFor');
        if (forEl) { forEl.hidden = !(lastResult && lastResult.host); if (lastResult && lastResult.host) forEl.textContent = t('ck.for', { host: lastResult.host }); }
        track('select_plan', { plan: b.dataset.plan, page: PAGE });
        openModal(ck);
      })();
    });
    var dsBtn = document.getElementById('ckDownsell');
    if (dsBtn) dsBtn.addEventListener('click', function () {
      track('checkout_downsell', { page: PAGE });
      var b = document.createElement('button');
      b.dataset.plan = AUDIT.plan; b.dataset.price = AUDIT.price; b.dataset.once = '1'; b.dataset.link = AUDIT.link;
      b.style.display = 'none'; document.body.appendChild(b); b.click(); b.remove();
    });
    document.getElementById('ckGo').addEventListener('click', function () {
      if (pending) {
        var plan = document.getElementById('ckPlan').textContent;
        var price = parseFloat(String(document.getElementById('ckPrice').textContent).replace(/[^0-9.]/g, '')) || undefined;
        var u = new URL(pending);
        if (knownEmail) u.searchParams.set('prefilled_email', knownEmail);
        if (lastResult && lastResult.checkId) u.searchParams.set('client_reference_id', String(lastResult.checkId).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200));
        try { sessionStorage.setItem('rg_checkout', JSON.stringify({ plan: plan, value: price, t: Date.now() })); } catch (er) { /* ignore */ }
        track('begin_checkout', { plan: plan, page: PAGE, value: price, currency: 'USD' });
        setTimeout(function () { location.href = u.toString(); }, 400); // let analytics send first, same tab: in-app browsers block new windows
        return;
      }
      closeModal(ck);
    });

    document.querySelectorAll('.bill-toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        annual = b.dataset.bill === 'y';
        document.querySelectorAll('.bill-toggle button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });

    // Exit intent: desktop only, once per session, not after a check.
    var ex = document.getElementById('exitModal');
    if (!ex) return;
    var armed = false;
    setTimeout(function () { armed = true; }, 10000);
    document.addEventListener('mouseout', function (e) {
      if (!armed || e.relatedTarget || e.clientY > 0 || checksRun || window.innerWidth < 1080 || !composer) return;
      try { if (sessionStorage.getItem('rg_exit')) return; sessionStorage.setItem('rg_exit', '1'); } catch (er) { return; }
      if (document.querySelector('.modal:not([hidden])')) return;
      track('exit_intent_shown');
      openModal(ex);
    });
    document.getElementById('exitForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = document.getElementById('exitUrl').value;
      closeModal(ex);
      track('exit_intent_check');
      focusCheck();
      setTimeout(function () { submitText(v); }, 500);
    });
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('nav');
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    // Escape closes the dropdown first, then the menu, and hands focus back to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var drop = document.querySelector('.nav-drop.open');
      if (drop) { drop.classList.remove('open'); drop.querySelector('.nav-drop-btn').setAttribute('aria-expanded', 'false'); }
      if (nav.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.querySelectorAll('.nav-drop').forEach(function (d) {
      var b = d.querySelector('.nav-drop-btn');
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = d.classList.toggle('open');
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-drop')) document.querySelectorAll('.nav-drop.open').forEach(function (d) { d.classList.remove('open'); });
      var a = e.target.closest('[data-track]');
      if (a) track('phone_click', { location: a.dataset.track, page: PAGE });
      var pr = e.target.closest('[data-track-prompt]');
      if (pr) track('prompt_open', { engine: pr.dataset.trackPrompt, page: PAGE });
    });

    var call = document.querySelector('.call-float');
    var bar = document.getElementById('mobileBar');
    var footer = document.querySelector('.site-footer');
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle('scrolled', y > 8);
      call.classList.toggle('show', y > 640);
      // The mobile bar appears once the visitor has scrolled past the first screen,
      // hides while the keyboard is open and over the footer.
      var nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight - 40;
      var typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (bar) bar.classList.toggle('show', y > window.innerHeight * 0.8 && !nearFooter && !typing);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('focusin', onScroll);
    document.addEventListener('focusout', function () { setTimeout(onScroll, 100); });
    onScroll();
  }

  function initPlans() {
    var plans = document.getElementById('plans');
    if (!plans) return;
    var dots = plans.parentNode.querySelectorAll('.plan-dots span');
    var cards = plans.querySelectorAll('.plan');
    var sync = function () {
      var mid = plans.scrollLeft + plans.clientWidth / 2;
      var best = 0;
      cards.forEach(function (c, i) {
        if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)) best = i;
      });
      dots.forEach(function (d, i) { d.classList.toggle('on', i === best); });
    };
    plans.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    // On phones, open the carousel on the most popular plan.
    if (isPhone()) {
      var hl = plans.querySelector('.plan-hl');
      if (hl) plans.scrollLeft = hl.offsetLeft - (plans.clientWidth - hl.offsetWidth) / 2;
    }
    sync();
  }

  function initCalc() {
    var inp = document.getElementById('calcValue');
    if (!inp) return;
    var out = document.getElementById('calcOut');
    inp.addEventListener('input', function () {
      var v = parseFloat(inp.value);
      if (!(v > 0)) { out.textContent = ''; return; }
      out.textContent = out.dataset.t399.replace('{n}', Math.ceil(399 / v)) + ' ' + out.dataset.t899.replace('{n}', Math.ceil(899 / v));
      track('calc_used');
    });
  }

  function initReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var els = document.querySelectorAll('.section .section-head, .stat, .feature, .plan, .starter, .after, .tile, .b2b-card, .steps li, .split-media, .table-card, .facts, .ask, .honest-box, .guarantee-row');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el, i) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });
  }


  // ---------- data pages ----------

  function initLeadForms() {
    document.querySelectorAll('form.lead-form').forEach(function (form) {
      var status = form.querySelector('.form-status');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var bad = null;
        form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('invalid'); });
        form.querySelectorAll('[required]').forEach(function (el) {
          var v = el.value.trim();
          var ok = el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) : Boolean(v);
          if (!ok) { if (el.closest('.field')) el.closest('.field').classList.add('invalid'); if (!bad) bad = el; }
        });
        if (bad) { status.className = 'form-status err'; status.textContent = status.dataset.err; bad.focus(); return; }
        var btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        var data = { source: form.dataset.source || ('Form (' + PAGE + ')') };
        new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
        sendLead(data).then(function () {
          track('generate_lead', { source: form.dataset.source || PAGE });
          if (form.dataset.next) { location.href = form.dataset.next; return; }
          form.replaceChildren(el('p', { class: 'form-status ok', text: form.dataset.ok || t('cb.ok') }));
        }).catch(function () {
          btn.disabled = false;
          status.className = 'form-status err';
          status.textContent = t('cb.fail', { phone: PHONE });
        });
      });
    });
  }

  // US dollars written the way each market reads them ("$" alone means pesos in Mexico and Argentina).
  function money(n) {
    var v = Math.round(n);
    var fmt = { 'es-419': ['US$', '', 'en-US'], 'es-ES': ['', ' US$', 'de-DE'], 'pt-BR': ['US$ ', '', 'pt-BR'], 'de': ['', ' US$', 'de-DE'], 'fr': ['', ' $ US', 'fr-FR'], 'it': ['', ' USD', 'it-IT'] }[lang] || ['$', '', 'en-US'];
    return fmt[0] + v.toLocaleString(fmt[2]) + fmt[1];
  }

  function initRiskCalc() {
    var box = document.getElementById('riskCalc');
    if (!box) return;
    var get = function (k) { return parseFloat(box.querySelector('[data-rc="' + k + '"]').value); };
    var sync = function () {
      box.querySelectorAll('[data-rc]').forEach(function (inp) {
        var out = box.querySelector('[data-rc-out="' + inp.dataset.rc + '"]');
        var f = out.dataset.fmt, v = parseFloat(inp.value);
        out.textContent = f === '$' ? money(v) : f === '%' ? v + '%' : f === '/100' ? v + '/100' : String(v);
      });
      var lost = get('loc') * get('rev') * (get('share') / 100) * (1 - get('score') / 100);
      document.getElementById('rcValue').textContent = money(lost);
    };
    box.addEventListener('input', function () { sync(); track('calc_used', { calc: 'enterprise_risk' }); });
    sync();
  }

  function initTiers() {
    var range = document.getElementById('locCount');
    if (!range) return;
    var out = document.getElementById('locOut');
    var sync = function () {
      var n = parseInt(range.value, 10);
      var max = parseInt(range.max, 10);
      out.textContent = n + (n >= max ? '+' : '');
      document.querySelectorAll('#tiers .plan').forEach(function (p) {
        var rate = parseFloat(p.dataset.rate);
        var total = p.querySelector('[data-total]');
        total.textContent = n >= max ? 'Custom pricing' : p.dataset.unit === 'yr' ? money(rate * n) + ' / year' : money(rate * n) + ' / month';
      });
    };
    range.addEventListener('input', sync);
    sync();
  }

  // A language picked in the footer switcher is remembered, so automatic language detection stops overriding it.
  function initLangChoice() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('.langs a[data-lang]');
      if (!a) return;
      try { localStorage.setItem('rg_lang_choice', a.dataset.lang); } catch (err) { /* ignore */ }
      track('lang_switch', { lang: a.dataset.lang });
    });
  }

  window.RGP = { t: t, el: el, icon: icon, api: API, phone: PHONE }; // used by cabinet.js

  initHeader();
  initLangChoice();
  initCard();
  initChat();
  initCallback();
  initOnboarding();
  initModals();
  initPlans();
  initCalc();
  initReveal();
  initLeadForms();
  initRiskCalc();
  initTiers();
})();
