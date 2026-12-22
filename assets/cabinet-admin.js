/* Панель специалиста: клиенты, оплата, замеры, задачи, отчёты, переписка. Доступ по секрету ADMIN_TOKEN. */
(function () {
  'use strict';
  var RG = window.RGP, el = RG.el, root = document.getElementById('cab');
  var token = sessionStorage.getItem('rg_admin') || '';
  var PLANS = { boost: 'Аудит $249', visibility: 'AI Visibility $399', authority: 'AI Authority $899', dominate: 'AI Dominate $1799' };
  var ST = { pending: 'ждёт проверки оплаты', active: 'активен', paused: 'пауза', rejected: 'отклонён' };
  var IND = { '': 'не указана', hotel: 'отель', dental: 'стоматология', restaurant: 'ресторан', legal: 'юристы', realestate: 'недвижимость', carrental: 'прокат авто', fitness: 'фитнес', resort: 'курорт', tours: 'туры' };
  var TASK = { open: 'к работе', doing: 'в работе', done: 'готово' };
  var IMP = { '': 'по умолчанию', high: 'высокое', mid: 'среднее', low: 'низкое' };
  var RQ = { open: 'ждёт ответа', approved: 'одобрено', changes: 'просит правки', answered: 'ответил' };
  var FACT = { phone: 'Телефон', address: 'Адрес', hours: 'Часы работы', website: 'Сайт' };
  var KIND = { reviews: 'отзывы и каталоги', social: 'соцсети и форумы', reference: 'справочник', rival: 'конкурент', other: 'другой сайт', own: 'сайт клиента' };
  var PAGE = { yes: 'клиент назван', no: 'клиента нет', blocked: 'не удалось проверить', unchecked: 'проверяется' };
  var ERR = { no_ai_keys: 'Нет ключей ИИ-сервисов: замер невозможен.', no_questions: 'Укажите отрасль и город или впишите свои вопросы.', already_running: 'Замер уже идёт.', inactive: 'Сначала активируйте клиента.', admin_not_configured: 'На сервере не задан ADMIN_TOKEN (не короче 24 символов).', forbidden: 'Неверный ключ.', rate_limited: 'Слишком много попыток, подождите час.', invalid: 'Заполните заголовок; ссылка должна начинаться с https://.' };

  function api(path, body) {
    return fetch(RG.api + '/api/admin/' + path, { method: body ? 'POST' : 'GET', headers: Object.assign({ authorization: 'Bearer ' + token }, body ? { 'content-type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(ERR[j.error] || j.error || 'Ошибка'); e.code = j.error; throw e; } return j; }); });
  }
  function d(ms) { return ms ? new Date(ms).toLocaleString('ru', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'; }
  function btn(text, fn, cls) { return el('button', { class: 'btn btn-sm ' + (cls || 'btn-ghost'), type: 'button', text: text, onclick: fn }); }
  function show(n) { root.replaceChildren.apply(root, n.filter(Boolean)); }
  function field(label, input) { return el('label', { class: 'field' }, [el('span', { text: label }), input]); }
  function input(v, type) { var i = el('input', { type: type || 'text' }); i.value = v || ''; return i; }
  function select(map, v) { var s = el('select', {}, Object.keys(map).map(function (k) { return el('option', { value: k, text: map[k] }); })); s.value = v || ''; return s; }
  function area(v, rows, ph) { var a = el('textarea', { rows: String(rows || 3), placeholder: ph || '' }); a.value = v || ''; return a; }

  function login(msg) {
    var key = el('input', { type: 'password', autocomplete: 'current-password', 'aria-label': 'Ключ администратора', placeholder: 'Ключ администратора' });
    show([el('form', { class: 'cab-login', onsubmit: function (e) { e.preventDefault(); token = key.value.trim(); list(); } }, [
      el('h1', { text: 'Панель специалиста' }), el('div', { class: 'form-row' }, [key, el('button', { class: 'btn btn-primary', type: 'submit', text: 'Войти' })]),
      el('p', { class: 'form-status err', role: 'status', text: msg || '' })])]);
    key.focus();
  }

  function row(c) {
    return el('button', { class: 'adm-row', type: 'button', onclick: function () { client(c.id); } }, [
      el('b', { text: c.name }), el('span', { text: c.host }), el('span', { text: PLANS[c.plan] }), el('span', { class: 'cab-chip ' + (c.status === 'active' ? 'yes' : c.twins ? 'no' : ''), text: ST[c.status] + (c.twins ? ' · таких сайтов ещё ' + c.twins : '') }),
      el('span', { text: c.unread ? 'новых сообщений: ' + c.unread : c.waiting ? 'ждём ответов: ' + c.waiting : c.last_seen ? 'заходил ' + d(c.last_seen) : 'ещё не заходил' })]);
  }

  function list() {
    return api('clients').then(function (r) {
      sessionStorage.setItem('rg_admin', token);
      show([
        el('div', { class: 'cab-head' }, [el('h1', { text: 'Клиенты' }), el('div', { class: 'cab-acts' }, [btn('Обновить', list), btn('Выйти', function () { sessionStorage.removeItem('rg_admin'); token = ''; login(); })])]),
        el('p', { text: 'Подключены ассистенты: ' + (r.assistants.join(', ') || 'ни одного, замеры не идут') + '. Вопросов к ИИ за сутки: ' + r.answersToday + '.' }),
        el('h2', { class: 'adm-h', text: 'Ждут проверки оплаты: ' + r.pendingTotal }),
        el('div', {}, r.pending.length ? r.pending.map(row) : [el('p', { class: 'cab-empty', text: 'Новых форм нет. Они появляются после формы оплаты.' })]),
        r.pendingTotal > r.pending.length ? el('p', { text: 'Показаны последние ' + r.pending.length + '. Отклоните лишние формы, чтобы увидеть остальные.' }) : null,
        el('h2', { class: 'adm-h', text: 'Клиенты: ' + r.clients.length }),
        el('div', {}, r.clients.length ? r.clients.map(row) : [el('p', { class: 'cab-empty', text: 'Клиентов пока нет.' })]),
        r.rejected.length ? el('details', { style: 'margin-top:26px' }, [el('summary', { text: 'Отклонённые формы' })].concat(r.rejected.map(row))) : null
      ]);
    }).catch(function (e) { login(token ? e.message : ''); });
  }

  function client(id) {
    return api('clients/' + id).then(function (r) {
      var c = r.client, x = r.data, st = el('p', { class: 'form-status', role: 'status' });
      function act(action, body, done) {
        st.className = 'form-status'; st.textContent = 'Выполняю…';
        return api('clients/' + id + '/' + action, body || {}).then(function (res) { return client(id).then(function () { flash(done ? done(res) : 'Готово.'); }); })
          .catch(function (e) { st.className = 'form-status err'; st.textContent = e.message; });
      }
      var name = input(c.name), aliases = input(c.aliases), city = input(c.city), country = input(c.country), ind = select(IND, c.industry), plan = select(PLANS, c.plan), PICK = c.status === 'rejected' ? ST : { pending: ST.pending, active: ST.active, paused: ST.paused }, status = select(PICK, c.status);
      var qs = area((c.questions.length ? c.questions : r.questions).join('\n'), 10);
      var msg = area('', 3, 'Ответ клиенту'), rt = input(''), rb = area('', 6, 'Текст отчёта'), ru = input('', 'url'), tt = input(''), tn = area('', 2);
      var runs = x.runs.slice().reverse();
      var note = area(c.note, 4, 'Что произошло, почему, что делаем дальше'), goal = input(c.goal, 'number'), goalBy = input(c.goal_by ? new Date(c.goal_by).toISOString().slice(0, 10) : '', 'date');
      goal.min = 1; goal.max = 100;
      var qk = select({ approve: 'согласовать (одобрить или правки)', info: 'ответить текстом' }, 'approve'), qt = input(''), qb = area('', 3), qu = input('', 'url');
      var facts = {}, own = {}; try { own = JSON.parse(c.facts || '{}') || {}; } catch (e) { own = {}; }
      Object.keys(FACT).forEach(function (f) { facts[f] = input(own[f]); });
      function sure(text, fn) { var b = btn(text, function () { if (b.dataset.sure) fn(); else { b.dataset.sure = '1'; b.textContent = 'Точно? Нажмите ещё раз'; } }); return b; }
      var reject = sure('Отклонить форму', function () { act('reject', {}, function () { return 'Форма отклонена, вход по её ссылке закрыт. Вернуть её можно, сменив статус.'; }); });
      var relink = sure('Создать новую ссылку клиенту', function () { act('newlink', {}, function (x) { return 'Прежние ссылки и входы отключены. Новая ссылка показана один раз, отправьте её клиенту: ' + location.origin + (c.lang === 'en' ? '' : '/' + c.lang) + '/cabinet.html#k=' + x.key; }); });
      var timp = select(IMP, ''), turl = input('', 'url');
      var lastRun = x.runs.filter(function (m) { return m.status === 'done'; }).pop();
      var pages = {}; (x.pages || []).forEach(function (p) { pages[p.host] = p; });
      show([
        el('div', { class: 'cab-head' }, [el('div', {}, [el('h1', { text: c.name }), el('p', { class: 'mono cab-sub', text: c.host + ' · ' + PLANS[c.plan] + ' · ' + ST[c.status] + ' · с ' + d(c.created_at) })]), el('div', { class: 'cab-acts' }, [btn('← Все клиенты', list)])]),
        st,
        r.questions.length ? null : el('p', { class: 'cab-note', style: 'margin-top:20px !important', text: 'Замер ИИ не начнётся, пока не указаны отрасль и город или свои вопросы.' }),
        r.twins.length ? el('div', { class: 'cab-box' }, [el('h2', { text: 'Для этого сайта есть и другие формы' }), el('p', { text: 'Не перепутайте: открывайте только ту, чья почта совпала с платежом в Stripe.' }), el('ul', { class: 'adm-list' }, r.twins.map(function (w) { return el('li', {}, [el('span', { text: d(w.created_at) + ' · ' + w.name + ' · ' + (w.email || 'без почты') + ' · ' + ST[w.status] + ' ' }), btn('Открыть', function () { client(w.id); })]); }))]) : null,
        c.status === 'pending' ? el('div', { class: 'cab-box' }, [el('h2', { text: 'Проверьте оплату' }),
          el('p', { text: 'Найдите в Stripe платёж этого клиента и сверьте тариф. ' + (c.stripe_session ? 'Номер сессии: ' + c.stripe_session : 'Номера сессии нет: форма открыта не со страницы оплаты, её мог отправить посторонний.') }),
          el('p', { text: 'Почта в форме: ' + (c.email || '—') + '. Форму может заполнить кто угодно. Если номера сессии нет в Stripe или почта не совпала с платежом, после открытия создайте новую ссылку и отправьте её на почту из Stripe.' }),
          el('p', { text: 'Город и отрасль могли прийти из бесплатной проверки другого посетителя. Сверьте их ниже: по ним идут платные замеры.' }),
          el('div', { class: 'cab-acts' }, [reject, btn('Оплата есть, открыть кабинет', function () { act('update', { status: 'active' }, function () { return 'Кабинет открыт. Сайт проверится в ближайшие 10 минут' + (r.questions.length ? ', замер ИИ начнётся, если подключены ключи.' : '. Для замера ИИ укажите отрасль и город или свои вопросы.'); }); }, 'btn-primary')])]) : null,
        el('div', { class: 'cab-cols' }, [
          el('section', {}, [el('h2', { text: 'Первый экран клиента' }), el('div', { class: 'adm-form' }, [field('Комментарий специалиста (на языке клиента)', note), field('Цель: в скольких % ответов ИИ называет клиента', goal), field('К какой дате', goalBy),
            btn('Сохранить', function () { act('overview', { note: note.value, goal: goal.value, goal_by: goalBy.value }); }, 'btn-primary')])]),
          el('section', {}, [el('h2', { text: 'Вопросы клиенту' }), el('ul', { class: 'adm-list tasks' }, (x.requests || []).map(function (q) {
            return el('li', {}, [el('span', {}, [d(q.at) + ': ' + q.title + ' · ', el('b', { text: RQ[q.status] || q.status }), q.reply ? ' «' + q.reply + '»' : '']), q.status === 'open' ? btn('Отозвать', function () { act('unrequest', { id: q.id }); }) : null]);
          })), el('div', { class: 'adm-form' }, [field('Что нужно от клиента (на его языке)', qt), field('Пояснение', qb), field('Ссылка на черновик (https)', qu), field('Тип', qk), btn('Показать клиенту', function () { act('request', { title: qt.value, body: qb.value, url: qu.value, kind: qk.value }, function () { return 'Клиент увидит вопрос на первом экране. Письмо ему не уходит.'; }); }, 'btn-primary')])]),
          el('section', {}, [el('h2', { text: 'Источники ИИ' }), lastRun && lastRun.sources && lastRun.sources.length ? el('ul', { class: 'adm-list tasks' }, lastRun.sources.map(function (s) {
            var p = pages[s.host] || s.pages[0], who = pages[s.host] ? PAGE[pages[s.host].status] : KIND[s.type];
            return el('li', {}, [el('span', {}, [/^https?:/.test(p.url) ? el('a', { href: p.url, target: '_blank', rel: 'noopener nofollow', text: s.host }) : s.host, ' · ' + KIND[s.type] + ' · в ' + s.n + ' ответах']), el('span', { class: 'cab-chip ' + (who === PAGE.no ? 'lost' : ''), text: who })]);
          })) : el('p', { text: 'Появятся после первого замера.' })]),
          el('section', {}, [el('h2', { text: 'Что ИИ говорит о клиенте' }), el('div', { class: 'adm-form' }, Object.keys(FACT).map(function (f) { return field(FACT[f] + ' (верные данные)', facts[f]); }).concat([btn('Сохранить верные данные', function () { var b = {}; Object.keys(FACT).forEach(function (f) { b[f] = facts[f].value; }); act('facts', b); }, 'btn-primary')])),
            x.about ? el('ul', { class: 'adm-list', style: 'margin-top:22px' }, x.about.by.reduce(function (l, a) {
              Object.keys(FACT).forEach(function (f) {
                if (!a.said[f]) return;
                var set = function (ok) { return function () { act('verdict', { answer: a.id, field: f, ok: ok }); }; };
                l.push(el('li', {}, [a.assistant + ', ' + FACT[f].toLowerCase() + ': ' + a.said[f] + ' · ', el('b', { text: a.ok[f] === true ? 'верно' : a.ok[f] === false ? 'неверно' : 'решите сами' }), el('span', { class: 'cab-acts', style: 'margin-top:6px' }, [a.ok[f] === true ? null : btn('Верно', set(true)), a.ok[f] === false ? null : btn('Неверно', set(false))])]));
              });
              return l;
            }, [])) : null]),
          el('section', {}, [el('h2', { text: 'Данные' }), el('div', { class: 'adm-form' }, [field('Название', name), field('Другие написания через | (как бизнес называет ИИ)', aliases), field('Город', city), field('Страна, 2 буквы', country), field('Отрасль', ind), field('Тариф', plan), field('Статус', status),
            field('Вопросы для замера, по одному в строке', qs), btn('Сохранить', function () {
              var lines = qs.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
              // Unchanged automatic questions stay automatic, so they follow the city and industry.
              var auto = !c.questions.length && lines.join('\n') === r.questions.join('\n');
              act('update', { name: name.value, aliases: aliases.value, city: city.value, country: country.value, industry: ind.value, plan: plan.value, status: status.value, questions: auto ? [] : lines });
            }, 'btn-primary')])]),
          el('section', {}, [
            el('h2', { text: 'Сайт и замеры' }),
            el('p', { text: x.snapshots.length ? 'Оценка сайта: ' + x.snapshots[x.snapshots.length - 1].score + ' (' + d(x.snapshots[x.snapshots.length - 1].at) + ')' : 'Сайт ещё не проверялся.' }),
            el('div', { class: 'cab-acts', style: 'margin:12px 0' }, [btn('Проверить сайт', function () { act('snapshot', {}, function (s) { return s.unreadable ? 'Сайт не читается: ' + s.reason : 'Оценка: ' + s.score; }); }), btn('Запустить замер ИИ', function () { act('measure', {}, function (m) { return 'Замер начат, вопросов: ' + m.total; }); })]),
            el('ul', { class: 'adm-list' }, runs.map(function (m) { return el('li', { text: d(m.at) + ': ' + (m.status === 'done' ? 'готов' : 'идёт') + ', ответов ' + m.answered + ' из ' + m.total + ', ошибок ' + m.failed + ', называют в ' + (m.rate == null ? '—' : m.rate + '%') }); })),
            r.errors.length ? el('details', {}, [el('summary', { text: 'Ошибки ИИ-сервисов' }), el('ul', { class: 'adm-list' }, r.errors.map(function (e) { return el('li', { text: e.assistant + ' × ' + e.n + ': ' + e.error }); }))]) : null,
            r.tokens.length ? el('details', {}, [el('summary', { text: 'Расход токенов' }), el('ul', { class: 'adm-list' }, r.tokens.map(function (k) { return el('li', { text: k.assistant + ' (' + k.model + '): ответов ' + k.n + ', вход ' + (k.tin || 0).toLocaleString('ru') + ', выход ' + (k.tout || 0).toLocaleString('ru') }); }))]) : null,
            c.status === 'rejected' ? null : el('h2', { style: 'margin-top:34px', text: 'Доступ клиента' }), c.status === 'rejected' ? null : el('p', { text: 'Если ссылка утекла или форму отправил посторонний, создайте новую: старая ссылка, ссылка для просмотра и все входы перестанут работать.' }), c.status === 'rejected' ? null : relink,
            el('h2', { style: 'margin-top:34px', text: 'Переписка' }),
            el('div', { class: 'cab-msgs', style: 'margin-top:14px' }, x.messages.map(function (m) { return el('div', { class: 'cab-m ' + (m.sender === 'client' ? 'specialist' : 'client') }, [el('small', { class: 'mono', text: (m.sender === 'client' ? 'Клиент' : 'Вы') + ' · ' + d(m.at) }), el('p', { text: m.body })]); })),
            el('div', { class: 'cab-send' }, [msg, btn('Отправить', function () { if (msg.value.trim()) act('message', { text: msg.value }, function () { return 'Отправлено. Клиент увидит ответ в кабинете, письмо ему не уходит.'; }); }, 'btn-primary')])
          ]),
          el('section', {}, [el('h2', { text: 'Задачи' }), el('ul', { class: 'adm-list tasks' }, x.tasks.map(function (k) {
            var s = select(TASK, k.status); s.setAttribute('aria-label', 'Статус');
            var im = select({ high: 'влияние высокое', mid: 'влияние среднее', low: 'влияние низкое' }, k.impact || 'mid'), lk = input(k.url, 'url'), nt = input(k.note);
            im.setAttribute('aria-label', 'Влияние'); s.onchange = function () { act('task', { id: k.id, status: s.value }); };
            return el('li', {}, [el('details', {}, [el('summary', { text: (k.signal ? RG.t('sig.' + k.signal) : k.title) + (k.verified ? ' ✓ подтверждено проверкой' : '') }), el('div', { class: 'adm-form' }, [field('Пояснение клиенту', nt), field('Ссылка на результат (https)', lk), im, btn('Сохранить', function () { act('task', { id: k.id, status: s.value, note: nt.value, url: lk.value, impact: im.value }); })])]), s]);
          })), el('div', { class: 'adm-form' }, [field('Новая задача (на языке клиента)', tt), field('Пояснение', tn), field('Ссылка (https)', turl), field('Влияние', timp), btn('Добавить', function () { act('task', { title: tt.value, note: tn.value, status: 'doing', url: turl.value, impact: timp.value }); })])]),
          el('section', {}, [el('h2', { text: 'Отчёты' }), el('ul', { class: 'adm-list tasks' }, x.reports.map(function (p) {
            var del = btn('Удалить', function () { if (del.dataset.sure) act('unreport', { id: p.id }); else { del.dataset.sure = '1'; del.textContent = 'Точно удалить?'; } });
            return el('li', {}, [el('span', { text: d(p.at) + ': ' + p.title }), del]);
          })), el('div', { class: 'adm-form' }, [field('Заголовок', rt), field('Текст', rb), field('Ссылка на документ (https)', ru), btn('Опубликовать в кабинете', function () { act('report', { title: rt.value, body: rb.value, url: ru.value }); }, 'btn-primary')])])
        ])
      ]);
      function flash(t) { var s = root.querySelector('.form-status'); s.className = 'form-status ok'; s.textContent = t; s.scrollIntoView({ block: 'center' }); }
    }).catch(function (e) { if (e.code === 'forbidden') login(e.message); else { show([el('p', { text: e.message }), btn('← Все клиенты', list)]); } });
  }

  if (token) list(); else login();
})();
