// ==UserScript==
// @name         תורגיל לטלפון
// @namespace    https://github.com/chapnick-sudo/keshel-updates
// @version      0.5.0
// @description  יומן אודורו 360 במסכים שמתאימים לטלפון: יומן, סטטוס, תזכורות וואטסאפ. לשימוש אישי.
// @match        https://360.odoro.co.il/*
// @run-at       document-start
// @grant        none
// @noframes
// @updateURL    https://raw.githubusercontent.com/chapnick-sudo/keshel-updates/main/odoro-helper/torgil.user.js
// @downloadURL  https://raw.githubusercontent.com/chapnick-sudo/keshel-updates/main/odoro-helper/torgil.user.js
// ==/UserScript==
// לא מכיל מידע על מטופלים. פונה רק לשרת של אודורו, בחיבור של המשתמש. לא שומר בטלפון שמות, ת"ז או טלפונים.
(() => {
  'use strict';
  if (window.__torgil) return; window.__torgil = 1;
  const VERSION = '0.5.0';
  if (Math.min(screen.width, screen.height) > 620) return; // טלפון בלבד

  const ROOT = 'https://360api.odoro.co.il/api', API = ROOT + '/calendar';
  const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('torgil-' + k)) ?? d; } catch (_) { return d; } }, set: (k, v) => { try { localStorage.setItem('torgil-' + k, JSON.stringify(v)); } catch (_) {} } };
  const pad = n => String(n).padStart(2, '0'), hhmm = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60);
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const today = () => iso(new Date()), nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const dayName = s => { const d = new Date(s + 'T12:00:00'); return DAYS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1); };
  const CF = { SENT: '12', OK: '13' };

  // ---------- זיהוי היומן: לפי הבקשות שאודורו עצמה שולחת ----------
  let cals = LS.get('cals', []);
  const learn = u => { u = String(u); if (!/daily-view/i.test(u)) return; const m = u.match(/[?&]calIds=([^&]+)/i); if (!m) return; const ids = decodeURIComponent(m[1]).split(',').filter(x => /^[\w.-]{1,80}$/.test(x)); if (ids.length && ids.join() !== cals.join()) { cals = ids; LS.set('cals', cals); kick(); } };
  let sentWatch = null; // בזמן שליחת הודעה: האם הפנייה של אודורו לשרת הצליחה
  const of = window.fetch; window.fetch = function (i) { try { learn(i && i.url || i); } catch (_) {} const pr = of.apply(this, arguments); try { const m = String((arguments[1] && arguments[1].method) || (i && i.method) || 'GET').toUpperCase(); if (sentWatch && m !== 'GET' && /360api/.test(String(i && i.url || i))) { const f = sentWatch; pr.then(r => f(r.ok), () => f(false)); } } catch (_) {} return pr; };
  const oo = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (m, u) { try { learn(u); if (sentWatch && !/^(GET|OPTIONS)$/i.test(m) && /360api/.test(String(u))) { const f = sentWatch; this.addEventListener('loadend', () => f(this.status >= 200 && this.status < 300)); } } catch (_) {} return oo.apply(this, arguments); };
  function learnFromPage() { // גיבוי: מתוך התורים שכבר מוצגים באתר
    if (cals.length) return; const s = new Set();
    document.querySelectorAll('.appointment-container').forEach(e => { const k = Object.keys(e).find(k => k.startsWith('__reactFiber')); for (let f = k && e[k], i = 0; f && i < 8; f = f.return, i++) { const a = f.memoizedProps && f.memoizedProps.appointment; if (a && a.calId) { s.add(String(a.calId)); break; } } });
    if (s.size) { cals = [...s]; LS.set('cals', cals); kick(); }
  }

  // ---------- שרת ----------
  const token = () => localStorage.getItem('accessToken');
  async function call(url, body) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await of.call(window, url, { method: body ? 'POST' : 'GET', signal: ctl.signal, headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), Authorization: 'Bearer ' + token() }, body: body ? JSON.stringify(body) : undefined });
      if (r.status === 401) throw new Error('ההתחברות פגה. יש להתחבר מחדש באתר הרגיל.');
      if (!r.ok) throw new Error('השרת החזיר שגיאה ' + r.status);
      return await r.json().catch(() => ({}));
    } catch (e) { throw e.name === 'AbortError' || e instanceof TypeError ? new Error('אין תקשורת עם אודורו.') : e; } finally { clearTimeout(t); }
  }
  const ms = s => { let m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/); if (m) return +new Date(+m[3], m[2] - 1, +m[1], +m[4], +m[5], +m[6] || 0); m = String(s || '').match(/^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?/); return m ? +new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6] || 0) : 0; };
  const own = {}; // סטטוס שנלחץ כאן, עד שהשרת מדווח אותו דבר
  function model(a) {
    const p = (a.patients && a.patients[0]) || {}, dt = String(a.displayDateTime || a.dateTime || ''), id = String(a.id), o = own[id];
    let st = String(a.status ?? 0); if (o) { if (o.st === st || Date.now() - o.t > 120000) delete own[id]; else st = o.st; }
    const phone = String(p.phone || p.additionalPhone || ''), gov = String(p.govId || p.passportNumber || '');
    return { id, cal: String(a.calId || cals[0]), st, cf: String(a.confirmationStatus ?? ''), tel: String(a.appointmentTypeId) === '1', date: dt.slice(0, 10), time: dt.slice(11, 16), start: +dt.slice(11, 13) * 60 + +dt.slice(14, 16),
      name: [p.firstName, p.lastName].filter(Boolean).join(' ') || 'ללא שם', last: p.lastName || '', gov, phone, upd: a.lastUpdated || '', note: String(a.comments || a.comment || ''), real: !!(gov || phone) };
  }
  async function getDay(d) {
    const out = {}, free = new Set();
    for (const c of cals) {
      const j = await call(`${API}/get-calendars-daily-view?calIds=${encodeURIComponent(c)}&date=${encodeURIComponent(d + 'T00:00:00')}`); if (!j || !j.calendarData) throw new Error('תשובה לא צפויה מאודורו.');
      Object.values(j.calendarData).forEach(x => {
        const mn = s => +String(s).slice(11, 13) * 60 + +String(s).slice(14, 16), A = (x.appointments || []).filter(a => String(a.dateTime || '').slice(0, 10) === d);
        A.forEach(a => { out[a.id] = model({ calId: c, ...a }); });
        // זמן פנוי = חלון קבלה שאף תור לא חופף אותו (אותה ספירה כמו "פנויים" של אודורו)
        (x.freeSlots || []).forEach(f => { const s = mn(f.dateTime), e = s + (f.duration || 5); if (String(f.dateTime).slice(0, 10) === d && !A.some(a => mn(a.dateTime) < e && mn(a.dateTime) + (a.duration || 5) > s)) free.add(s); });
      });
    }
    const rs = Object.values(out).filter(r => r.date === d && r.time).sort((a, b) => a.start - b.start); rs.free = [...free].sort((a, b) => a - b); return rs;
  }

  // ---------- שעות הגעה וכניסה, מתוך ההיסטוריה של אודורו ----------
  const hist = {};
  async function loadHist(r) {
    const key = r.st + r.upd, h = hist[r.id]; if (h && h.key === key) return; hist[r.id] = { key, t: 0 };
    try {
      const j = await call(`${ROOT}/history/?calendarID=${encodeURIComponent(r.cal)}&recType=3&recId=${encodeURIComponent(r.id)}&page=1&count=10`);
      const ch = []; (j.data || []).forEach(x => (x.changes || []).forEach(k => { if (k.fieldName === 'Status') ch.push({ t: ms(x.timestamp), v: k.valueAfterChange || '' }); })); ch.sort((a, b) => b.t - a.t);
      const w = ch[0] && /ממתין/.test(ch[0].v); if (ch[0] && (r.st === '1' ? w : !w && !/מוזמן|לא הגיע/.test(ch[0].v))) { hist[r.id].t = ch[0].t; render(); }
    } catch (_) { setTimeout(() => { if (hist[r.id] && hist[r.id].key === key) delete hist[r.id]; }, 60000); }
  }
  const since = r => { const o = own[r.id]; const t = o ? o.t : (hist[r.id] && hist[r.id].t) || ms(r.upd); return t && new Date(t).toDateString() === new Date().toDateString() ? t : 0; };
  const mins = t => Math.max(0, Math.floor((Date.now() - t) / 60000)), minOf = t => { const d = new Date(t); return d.getHours() * 60 + d.getMinutes(); };

  // ---------- הבא בתור (אותם כללים כמו במחשב: 4 דקות חסד, בלי טלפוניים) ----------
  function queue(rs) {
    const day = rs.filter(r => r.real && !r.tel), n = nowMin();
    const wait = day.filter(r => r.st === '1').map(r => { const t = since(r), late = t ? Math.max(0, minOf(t) - r.start) : 0; return { r, late: late > 4 ? late : 0, eff: late > 4 ? r.start + late : r.start }; }).sort((a, b) => a.eff - b.eff || !!a.late - !!b.late || a.r.start - b.r.start);
    const inn = day.filter(r => r.st === '2').map(r => ({ r, t: since(r) })).filter(x => x.t && mins(x.t) <= 60).sort((a, b) => b.t - a.t);
    inn.slice(0, 2).forEach(x => { if (!own[x.r.id]) loadHist(x.r); }); day.filter(r => r.st === '1' && !own[r.id]).forEach(loadHist);
    const cur = inn.length ? inn.filter((x, i) => !i || (inn[0].t - x.t < 60000 && ((x.r.phone && x.r.phone === inn[0].r.phone) || (x.r.last && x.r.last === inn[0].r.last)))) : [];
    const head = wait[0], open = day.find(r => r.st === '0' && r.start <= n && r.start >= n - 180), late = head ? n - head.eff : open ? n - open.start : 0;
    return { wait, cur, late: Math.max(0, late) };
  }

  // ---------- פעולות ----------
  const chain = {}, last = {};
  async function setStatus(r, s, quiet) {
    s = String(s); if (r.st === s || Date.now() - (last[r.id] || 0) < 600) return; last[r.id] = Date.now();
    const prev = r.st; own[r.id] = { st: s, t: Date.now() }; r.st = s; closeSheet(); render();
    try {
      await (chain[r.id] = (chain[r.id] || Promise.resolve()).catch(() => {}).then(() => call(API + '/update-appointment-status', { AppointmentId: r.id, AppointmentStatus: +s, CalendarId: r.cal })));
      if (!quiet) toast(r.name + ': ' + word({ ...r, st: s }), 'ביטול', () => { last[r.id] = 0; const live = S.rows.find(x => x.id === r.id) || r; setStatus(live, prev, true); });
    } catch (e) { if (own[r.id] && own[r.id].st === s) { delete own[r.id]; const live = S.rows.find(x => x.id === r.id); if (live) live.st = prev; } render(); ask('השינוי לא נשמר', r.name + ': ' + e.message, 'סגירה'); }
  }
  const word = r => r.tel ? ({ 0: 'שיחה לביצוע', 1: 'שיחה לביצוע', 2: 'השיחה בוצעה', 3: 'לא זמין' }[r.st] || 'סטטוס אחר') : ({ 0: 'מוזמן', 1: 'ממתין', 2: 'התקבל', 3: 'לא הגיע' }[r.st] || 'סטטוס אחר');
  const next = r => r.tel ? (r.st === '2' || r.st === '3' ? 0 : 2) : ({ 0: 1, 1: 2, 2: 0, 3: 0 }[r.st] ?? 2);
  const sentKey = d => 'sent-' + d, sentN = r => LS.get(sentKey(r.date), {})[r.id] || 0; // כמה פעמים נשלח מהטלפון הזה
  const canSend = r => (r.cf === CF.SENT || r.cf === CF.OK) && r.st !== '2' && r.st !== '3';
  async function resend(list) {
    if (S.sending || !list.length) return;
    if (!await ask('לשלוח תזכורת חוזרת?', list.length === 1 ? 'וואטסאפ יישלח ל' + list[0].name + '.' : 'וואטסאפ יישלח ל-' + list.length + ' מטופלים.', 'שליחה', 'ביטול')) return;
    S.sending = true; closeSheet(); render(); const bad = []; let ok = 0, stop = '';
    for (const r of list) {
      if (stop) { bad.push(r.name); continue; }
      try { await call(API + '/update-appointment-confirmation-active', { CalendarId: r.cal, AppointmentId: r.id, IsConfirmationActive: true }); ok++; const o = LS.get(sentKey(r.date), {}); o[r.id] = (o[r.id] || 0) + 1; LS.set(sentKey(r.date), o); S.pick[r.id] = false; }
      catch (e) { bad.push(r.name); if (/התחברות|תקשורת/.test(e.message)) stop = e.message; }
      await new Promise(z => setTimeout(z, 300));
    }
    S.sending = false; render();
    if (bad.length) ask('נשלחו ' + ok + ' מתוך ' + list.length, (stop ? stop + ' ' : '') + 'לא נשלח ל: ' + bad.join(', '), 'סגירה'); else toast(ok === 1 ? 'התזכורת נשלחה' : ok + ' תזכורות נשלחו');
  }

  // ---------- מצב ----------
  const S = { tab: 'cal', day: today(), rdKind: 'tomorrow', rday: addDays(today(), 1), rows: [], loadedDay: '', err: '', at: 0, pick: {}, ns: {}, sheet: null, tpl: 'late', lateMin: 20, span: 60, text: null, to: {}, on: true, scroll: true };
  const activeDay = () => S.tab === 'rem' ? S.rday : S.day;
  let seq = 0, busy = false;
  const typing = () => !!(host && host.shadowRoot.activeElement && host.shadowRoot.activeElement.tagName === 'TEXTAREA');
  async function load(force) {
    if (!token() || !cals.length || !S.on || document.visibilityState !== 'visible' || (busy && !force)) return;
    const d = activeDay(), my = ++seq; busy = true; if (S.loadedDay !== d) { S.rows = []; S.err = ''; render(); }
    try { const rs = await getDay(d); if (my !== seq) return; S.rows = rs; S.loadedDay = d; S.err = ''; S.at = Date.now(); if (S.tab === 'rem') stats(); }
    catch (e) { if (my === seq) S.err = e.message; } finally { if (my === seq) busy = false; }
    if (my === seq && !typing()) render();
  }
  async function stats() { // אי-הגעות ברבעון, רק למי שעוד לא אישר
    const todo = S.rows.filter(r => r.gov && r.cf !== CF.OK && !(r.gov in S.ns)).slice(0, 40); let ch = false;
    for (const r of todo) { S.ns[r.gov] = 0; try { const j = await call(ROOT + '/patients/GetPatientStatistics', { calendarId: r.cal, patientId: r.gov, periodType: 'currentQtr' }), d = (j && (j.data || j)) || {}; S.ns[r.gov] = +d['3'] || 0; if (S.ns[r.gov]) ch = true; } catch (_) { delete S.ns[r.gov]; break; } }
    if (ch) render();
  }
  function kick() { if (host) { boot(); load(true); } }

  // ---------- הטפסים של אודורו עצמה (תור חדש, עריכה, כרטיס). השמירה והבדיקות נשארות שלה ----------
  const native = (w => {
    const D = () => w.document, wait = z => new Promise(r => setTimeout(r, z)), tx = e => (e && e.textContent || '').replace(/\s+/g, ' ').trim(), vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const until = async (f, t = 5000) => { const e = Date.now() + t; for (;;) { const v = f(); if (v) return v; if (Date.now() > e) return null; await wait(80); } };
    const byText = (t, s = 'p,button,li,span,div') => [...D().querySelectorAll(s)].filter(e => tx(e) === t && vis(e) && !e.closest('.rbc-event')).pop();
    const timeIn = () => [...D().querySelectorAll('input')].find(e => e.placeholder === 'שעה' && vis(e));
    const form = () => { const t = timeIn(); if (!t) return null; let p = t; while (p && ![...p.querySelectorAll('button')].some(b => tx(b) === 'ביטול')) p = p.parentElement; const i = [...(p || D()).querySelectorAll('input')]; return { root: p, time: t, date: (i.find(x => /^\d\d\/\d\d\/\d{4}$/.test(x.value)) || {}).value || '' }; };
    const card = () => byText('פרטי התור', 'button'), dialog = () => [...D().querySelectorAll('[role=dialog]')].some(vis);
    const plus = () => [...D().querySelectorAll('button')].find(b => !tx(b) && b.querySelector('svg') && vis(b) && b.offsetWidth > 40 && b.offsetWidth < 70 && w.getComputedStyle(b).position === 'fixed');
    const arrow = s => D().querySelector('[class*="svgArrow' + s + '"]');
    const shown = () => { const a = arrow('Left'), m = a && tx(a.parentElement).match(/(\d\d)\/(\d\d)\/(\d{4})/); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
    const he = d => d.split('-').reverse().join('/');
    async function goDay(d) {
      if (!await until(shown, 8000)) return false;
      for (let i = 0; i < 62 && shown() !== d; i++) { const was = shown(), b = arrow(was < d ? 'Left' : 'Right'); if (!b) return false; b.click(); if (!await until(() => shown() !== was, 3000)) return false; }
      return shown() === d;
    }
    const put = (i, v) => { Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new w.Event('input', { bubbles: true })); };
    async function setDate(d) {
      const f = form(); if (!f) return false; if (f.date === he(d)) return true;
      const i = [...f.root.querySelectorAll('input')].find(x => /^\d\d\/\d\d\/\d{4}$/.test(x.value)); if (!i) return false;
      i.focus(); put(i, he(d)); i.dispatchEvent(new w.Event('change', { bubbles: true })); await wait(120); i.blur(); await wait(500);
      const g = form(); return !!g && g.date === he(d);
    }
    async function setTime(t) {
      const f = form(); if (!f) return false; const i = f.time; i.focus(); i.dispatchEvent(new w.MouseEvent('mousedown', { bubbles: true }));
      put(i, t);
      const o = await until(() => [...D().querySelectorAll('[role=option]')].find(e => tx(e) === t), 1500); if (o) o.click(); await wait(150);
      const g = form(); if (g) g.time.blur(); return !!g && g.time.value === t;
    }
    let guardId = 0;
    const byCard = async id => { w.location.hash = '#view=day'; await wait(80); w.location.hash = '#view=day&appointmentId=' + encodeURIComponent(id); return until(card, 5000); };
    async function closeCard() { const c = card(); if (!c) return true; const b = [...D().querySelectorAll('button')].filter(vis).filter(x => x.compareDocumentPosition(c) & 4).pop(); if (b) b.click(); await until(() => !card(), 1500); await wait(150); return !card(); }
    // חזרה ליומן של אודורו. אחרי ביטול עריכה היא נשארת לפעמים עם מסך ריק ברוחב טלפון, ופתיחה וסגירה של כרטיס מחזירה אותה
    async function home(id) {
      if (smsBox()) { closeSms(); await until(() => !smsBox(), 1500); await wait(200); }
      const f = form(); if (f) { guardId++; const b = [...f.root.querySelectorAll('button')].find(x => tx(x) === 'ביטול'); if (b) b.click(); await until(() => !form(), 2000); await wait(300); }
      if (card()) await closeCard(); if (await until(plus, 700)) return true;
      if (!id || !await byCard(id)) return false; await wait(300); await closeCard(); return !!await until(plus, 1500);
    }
    async function openNew(d, t, warn, id) {
      if (!await home(id)) return 'stuck';
      if (!await goDay(d)) return 'day'; await wait(300);
      const b = await until(plus, 4000); if (!b) return 'stuck'; b.click();
      const m = await until(() => byText('יצירת תור חדש'), 2500); if (!m) return 'stuck'; m.click();
      if (!await until(form, 5000)) return 'stuck';
      // אודורו זוכרת את המועד מהטופס הקודם, או ממלאת "תור פנוי הבא", ועלולה לדרוס באיחור: שומרים על המועד עד 20 שניות, אלא אם המשתמש משנה בעצמו
      const my = ++guardId, end = Date.now() + 20000; let tries = 0, stop = false;
      const user = e => { const f = e.isTrusted && form(); if (f && (e.target === f.time || (e.target.tagName === 'INPUT' && e.target.value === f.date) || (e.target.closest && e.target.closest('[role=option],[role=listbox],[role=dialog],[aria-label*="date" i],[aria-label*="תאריך"]')))) stop = true; };
      for (const n of ['pointerdown', 'keydown']) D().addEventListener(n, user, true);
      const good = () => { const f = form(); return f && f.date === he(d) && (!t || f.time.value === t); };
      await wait(250); await setDate(d); if (t) await setTime(t);
      (async () => {
        while (Date.now() < end && my === guardId && !stop && form()) { if (!good() && tries++ < 5) { await setDate(d); if (t && !stop) await setTime(t); } await wait(150); }
        for (const n of ['pointerdown', 'keydown']) D().removeEventListener(n, user, true);
        if (form() && !stop && my === guardId && !good()) warn('המועד ' + he(d) + (t ? ' ' + t : '') + ' לא נקלט. יש לבחור אותו ידנית.');
      })();
      return 'ok';
    }
    async function openCard(id, d, edit) {
      if (!await goDay(d)) return 'day'; await wait(300);
      if (card()) await closeCard();
      if (!await byCard(id)) return 'stuck'; await wait(250);
      if (edit) { const b = await until(() => byText('עריכת תור'), 3000); if (!b) return 'stuck'; b.click(); if (!await until(form, 5000)) return 'stuck'; }
      return 'ok';
    }
    // טופס ההודעה של אודורו: כרטיס התור ← האייקון ליד מספר הטלפון
    const smsBox = () => [...D().querySelectorAll('textarea')].find(t => vis(t) && !t.readOnly && t.getAttribute('aria-hidden') !== 'true' && (() => { let p = t; for (let i = 0; p && i < 8; i++, p = p.parentElement) if ([...p.querySelectorAll('button')].some(b => tx(b) === 'שליחה')) return true; return false; })());
    async function openSms(id, d, phone, text) {
      const dg = s => String(s || '').replace(/\D/g, ''), tail = dg(phone).slice(-7); if (tail.length < 7) return 'nophone';
      const open = smsBox(); if (open) closeSms();
      const r = await openCard(id, d, false); if (r !== 'ok') return r;
      const icon = await until(() => { const p = [...D().querySelectorAll('p')].find(e => vis(e) && !e.closest('.rbc-event') && dg(tx(e)).endsWith(tail)); const k = p && [...p.parentElement.children].find(x => x !== p && x.tagName === 'DIV' && x.querySelector('svg')); return k && k.querySelector('svg'); }, 4000);
      if (!icon) return 'stuck'; icon.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
      const t = await until(smsBox, 4000); if (!t) return 'stuck';
      if (text != null) { await wait(200); for (let i = 0; i < 3; i++) { const b = smsBox(); if (!b) return 'stuck'; if (b.value === text) break; Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype, 'value').set.call(b, text); b.dispatchEvent(new w.Event('input', { bubbles: true })); await wait(250); } const b = smsBox(); if (!b || b.value !== text) return 'text'; }
      return 'ok';
    }
    function closeSms() { const t = smsBox(); if (!t) return; let p = t; while (p && ![...p.querySelectorAll('button')].some(b => tx(b) === 'שליחה')) p = p.parentElement; const b = p && [...p.querySelectorAll('button')].find(x => tx(x) === 'ביטול'); if (b) b.click(); }
    return { openSms, smsBox, closeSms, openNew, openCard, home, closeCard, goDay, shown, form, card, dialog, plus, busy: () => !!(form() || card() || dialog() || smsBox()), stop: () => { guardId++; } };
  })(window);

  const FORM_CSS = "[data-tf-ready]{position:fixed!important;inset:0!important;z-index:1200!important;width:100vw!important;max-width:100vw!important;height:100%!important;display:flex!important;flex-direction:column;background:#fff!important;color:#1b2a3a;font-family:Heebo,Roboto,Arial,sans-serif;direction:rtl;margin:0!important;padding:0!important}[data-tf-ready] *,[data-tf-ready] *::before{box-sizing:border-box}[data-tf-ready] [data-tf=hd]{position:static!important;background:#1d4f8c!important;height:48px!important;min-height:48px!important;width:100%!important;padding:0 8px 0 0!important;margin:0!important;display:flex!important;align-items:center;justify-content:space-between;border:0!important;box-shadow:none!important}[data-tf-ready] [data-tf=hd]>:not([data-tf=x]){display:none!important}[data-tf-ready] [data-tf=hd]{font-size:0!important}[data-tf-ready] [data-tf=hd]::before{content:'תור חדש';color:#fff;font:700 17px Heebo,Roboto,Arial,sans-serif;padding-right:8px}[data-tf-ready][data-tf-edit] [data-tf=hd]::before{content:'עריכת תור'}[data-tf=x]{width:46px;height:46px;border:0;background:none;color:#fff;font:20px Arial,sans-serif}[data-tf-ready] [data-tf=main]{flex:1 1 0;min-height:0;height:auto!important;width:100%!important;max-width:none!important;padding:0!important;margin:0!important;overflow:hidden!important;display:flex!important;flex-direction:column}[data-tf-ready] [data-tf=bd]{flex:1 1 0;min-height:0;height:auto!important;width:100%!important;max-width:none!important;overflow:hidden auto!important;padding:12px 14px 0!important;margin:0!important;display:flex!important;flex-direction:column}[data-tf-ready] [data-tf=sec]{flex:none;display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 8px!important;align-items:start;width:100%!important;height:auto!important;margin:0 0 14px!important;padding:0!important;border:0!important}[data-tf-ready] [data-tf=sec]+[data-tf=sec]{border-top:1px solid #dfe5ec!important;padding-top:12px!important}[data-tf-ready] [data-tf=contents]{display:contents!important}[data-tf-ready] :is([data-tf=sec],[data-tf=contents])>*{grid-column:1/-1;width:auto!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:0!important;order:30}[data-tf-ready] [data-tf=contents]>*:empty,[data-tf-ready] [data-tf=gone]{display:none!important}[data-tf-ready] [data-tf=more]{display:none!important}[data-tf-ready][data-tf-more] [data-tf=more]{display:block!important;order:60!important;height:auto!important}[data-tf-ready] :is([data-tf=first],[data-tf=last],[data-tf=phone],[data-tf=date],[data-tf=time],[data-tf=dur],[data-tf=type],[data-tf=idg],[data-tf-l])::before{display:block;font:700 13px/16px Heebo,Roboto,Arial,sans-serif;color:#43566b;margin-bottom:4px;text-align:right;content:var(--l,'')}[data-tf-ready] [data-tf-l]{--l:attr(data-tf-l)}[data-tf-ready] [data-tf=idg]{--l:'מטופל'}[data-tf-ready] [data-tf=first]{--l:'שם פרטי *'}[data-tf-ready] [data-tf=last]{--l:'שם משפחה'}[data-tf-ready] [data-tf=phone]{--l:'טלפון'}[data-tf-ready] [data-tf=date]{--l:'תאריך'}[data-tf-ready] [data-tf=time]{--l:'שעה'}[data-tf-ready] [data-tf=dur]{--l:'משך בדקות'}[data-tf-ready] [data-tf=type]{--l:'סוג תור'}[data-tf-ready] :is([data-tf=phone],[data-tf=idg]) label,[data-tf-ready] :is([data-tf=first],[data-tf=last]) [id$=\"-placeholder\"],[data-tf-ready] :is([data-tf=phone],[data-tf=idg]) legend{display:none!important}[data-tf-ready] :is([data-tf=first],[data-tf=last]) *::before,[data-tf-ready] :is([data-tf=first],[data-tf=last]) *::after{content:none!important}[data-tf-ready] fieldset{top:0!important;border-radius:8px!important}[data-tf-ready] :is([data-tf=first],[data-tf=last],[data-tf=date],[data-tf=time],[data-tf=dur],[data-tf=type]){grid-column:auto!important;height:auto!important}[data-tf-ready] :is([data-tf=phone],[data-tf=idg]){height:auto!important}[data-tf-ready] :is([data-tf=first],[data-tf=last],[data-tf=phone],[data-tf=date],[data-tf=time])>*{width:100%!important;max-width:100%!important;margin:0!important;padding:0!important}[data-tf-ready] :is([data-tf=first],[data-tf=last],[data-tf=phone],[data-tf=date],[data-tf=time],[data-tf=dur]) .MuiInputBase-root:not(.MuiInputBase-multiline){height:42px!important;border-radius:8px!important;width:100%!important}[data-tf-ready] :is([data-tf=first],[data-tf=last]) [class*=\"-control\"]{min-height:42px!important;border-radius:8px!important;border-color:#9fb0c3!important}[data-tf-ready] .MuiInputBase-root:not(:has([aria-invalid=true])) fieldset{border-color:#9fb0c3!important}[data-tf-ready] input{font-size:16px!important;color:#1b2a3a!important}[data-tf-ready][data-tf=root] [data-tf=idg] .MuiInputBase-root input.MuiInputBase-input::placeholder{opacity:1!important;color:#6b7b8c!important}[data-tf-ready] [data-tf=idg]{display:grid!important;grid-template-columns:1fr 1fr;gap:6px 0;order:1!important;box-shadow:none!important;position:relative;width:100%!important}[data-tf-ready] [data-tf=idg]::before{grid-column:1/-1;margin-bottom:-2px}[data-tf-ready] [data-tf=idg]>button:not(:last-child){width:auto!important;height:36px!important;min-width:0!important;margin:0!important;border:1px solid #9fb0c3!important;font:700 14px Heebo,Roboto,Arial,sans-serif!important}[data-tf-ready] [data-tf=idg]>div{grid-row:3;grid-column:1/-1;width:100%!important;max-width:100%!important;margin:0!important}[data-tf-ready] [data-tf=idg]>div .MuiInputBase-root{height:46px!important;border-radius:8px!important;width:100%!important}[data-tf-ready] [data-tf=idg]>div input{padding-left:62px!important;font-size:18px!important}[data-tf-ready] [data-tf=idg]>button:last-child{grid-row:3;grid-column:2;justify-self:end;align-self:start;margin:0!important;width:54px!important;min-width:54px!important;height:46px!important;border-radius:8px 0 0 8px!important;background:#2c63a6!important;z-index:2}[data-tf-ready] [data-tf=card]{display:none;order:1!important;background:#eaf6ee;border:1px solid #a9d6b7;border-radius:8px;padding:8px 12px!important;align-items:center;justify-content:space-between}[data-tf=cardt]{display:flex;flex-direction:column;min-width:0;font-size:14px}[data-tf=cardn]{font-size:18px}[data-tf=cardx]{border:1px solid #6fae87;border-radius:8px;background:#fff;color:#1b6a3c;font:700 14px Heebo,Roboto,Arial,sans-serif;height:38px;padding:0 12px}[data-tf-ready][data-tf-picked] [data-tf=card]{display:flex}[data-tf-ready][data-tf-picked] [data-tf=idg]{display:none!important}[data-tf-ready][data-tf-picked]:not([data-tf-more]) :is([data-tf=first],[data-tf=last]){display:none!important}[data-tf-ready][data-tf-edit] [data-tf=cardx]{display:none}[data-tf-ready] :is([data-tf=first],[data-tf=last]){order:3!important}[data-tf-ready] [data-tf=phone]{order:5!important}[data-tf-ready] [data-tf=date]{order:2!important}[data-tf-ready] [data-tf=time]{order:3!important}[data-tf-ready] [data-tf=dur]{order:4!important;display:block!important;box-shadow:none!important}[data-tf-ready] [data-tf=type]{order:5!important;position:relative}[data-tf-ready] [data-tf=dur]>div,[data-tf-ready] [data-tf=dur] [role=group]{width:100%!important;display:flex!important;height:42px!important;margin:0!important}[data-tf-ready] [data-tf=dur] button{flex:0 0 42px;width:42px!important;min-width:42px!important;height:42px!important}[data-tf-ready] [data-tf=dur] .MuiInputAdornment-root{display:none!important}[data-tf-ready] [data-tf=dur] input{text-align:center!important;font-weight:700;padding:0!important}[data-tf-ready] [data-tf=type]>:not([data-tf=seg]){position:absolute!important;bottom:0;width:100%!important;height:42px;opacity:0;pointer-events:none}[data-tf=seg]{display:flex;height:42px;border:1px solid #9fb0c3;border-radius:8px;overflow:hidden}[data-tf=segb]{flex:1;border:0;background:#fff;color:#1b2a3a;font:700 14px Heebo,Roboto,Arial,sans-serif}[data-tf=segb][aria-pressed=true]{background:#1d4f8c;color:#fff}[data-tf-ready] [data-tf=ml]{order:50!important;border:0;background:none;color:#1d4f8c;font:14px Heebo,Roboto,Arial,sans-serif;text-decoration:underline;text-align:right;min-height:40px}[data-tf-ready] [data-tf=ft]{position:sticky!important;bottom:0;margin-top:auto!important;flex:none;width:calc(100% + 28px)!important;margin-inline:-14px!important;height:auto!important;padding:9px 14px calc(9px + env(safe-area-inset-bottom))!important;background:#f6f8fb!important;border-top:1px solid #dfe5ec!important;box-shadow:none!important;z-index:3;left:auto!important;right:auto!important}[data-tf-ready] [data-tf=ft]>*{display:block!important;position:static!important;width:100%!important;height:auto!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important}[data-tf-ready] [data-tf=ft] [data-tf=btns]{display:flex!important;justify-content:flex-start!important;gap:10px!important;height:48px!important;width:100%!important;padding:0!important;margin:0!important}[data-tf-ready] [data-tf=save]{position:relative!important;order:1;flex:1 1 0!important;width:auto!important;max-width:none!important;height:48px!important;margin:0!important;border-radius:9px!important;background:#23804a!important;font-size:0!important;line-height:0!important;padding:0!important}[data-tf-ready] [data-tf=save]::after{position:absolute;inset:0;display:grid;place-items:center;content:attr(data-tf-t);color:#fff;font:700 17px Heebo,Roboto,Arial,sans-serif}[data-tf-ready] [data-tf=save]:disabled{background:#dde3ea!important}[data-tf-ready] [data-tf=save]:disabled::after{color:#51606f}[data-tf-ready] [data-tf=cancel]{order:2;flex:0 0 92px!important;width:92px!important;min-width:92px!important;max-width:none!important;height:48px!important;padding:0!important;margin:0!important;border-radius:9px!important;border:1.5px solid #7d8fa3!important;background:#fff!important;color:#2b3c4e!important;font:700 15px Heebo,Roboto,Arial,sans-serif!important}[data-tf-ready] [data-tf=phone]{display:block!important}[data-tf-ready] [data-tf=phone]>div{display:block!important}[data-tf-ready] [data-tf=phone]>div>div:not([data-tf]){width:100%!important;display:block!important}[data-tf-ready] [data-tf=phone] .MuiFormControl-root{width:100%!important}[data-tf-ready] [data-tf=phone] input{padding:0 12px!important;height:42px!important}[data-tf-ready] [data-tf=date]>div:has(>svg){display:none!important}[data-tf-ready] :is([data-tf=date],[data-tf=time]) input{height:42px!important;padding-top:0!important;padding-bottom:0!important}[data-tf-ready] [data-tf=idg]>div input{height:46px!important}[data-tf-ready] :is([data-tf=time],[data-tf=dur]) .MuiInputBase-root{height:42px!important;min-height:42px!important;max-height:none!important}";
  // ---------- עיצוב הטופס של אודורו לטלפון. השדות, הבדיקות והשמירה נשארים שלה: רק מסמנים אותם לעיצוב ----------
  const dress = (w => {
    const D = () => w.document, wait = z => new Promise(r => setTimeout(r, z)), tx = e => (e ? e.textContent : '').trim();
    const tag = (e, v) => { if (e && e.getAttribute('data-tf') !== v) e.setAttribute('data-tf', v); };
    const attr = (e, k, v) => { if (!e) return; if (v == null || v === false) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
    const mk = (t, k, s) => { const e = D().createElement(t); if (t === 'button') e.type = 'button'; e.setAttribute('data-tf', k); if (s) e.textContent = s; return e; };
    const leaf = (r, s) => [...r.querySelectorAll('div,h6,button,p')].find(e => !e.querySelector('div,h6,button,p') && tx(e) === s);
    const cellIn = (e, row) => { while (e && e.parentElement !== row) e = e.parentElement; return e; };
    const common = (a, b) => { while (a && !a.contains(b)) a = a.parentElement; return a; };
    const typeText = i => { const c = i.closest('[class*="-control"]'); return i.value.trim() || tx(c); };
    const st = { mode: 'new', more: false, picked: '', prev: '', at: 0 };
    function find() {
      const time = [...D().querySelectorAll('input[placeholder="שעה"]')].find(e => e.getClientRects().length); if (!time) return null;
      let body = time; while (body && ![...body.querySelectorAll('button')].some(b => tx(b) === 'ביטול')) body = body.parentElement;
      if (!body || body.children.length !== 3) return null;
      const main = body.parentElement, root = main && main.parentElement; if (!root || root.children.length !== 2 || root.children[1] !== main) return null;
      const [s1, s2, foot] = body.children, bs = [...foot.querySelectorAll('button')], cancel = bs.find(b => tx(b) === 'ביטול'), save = bs.find(b => b !== cancel), idGroup = s1.querySelector('[role=group]');
      const sel = [...body.querySelectorAll('input[role=combobox][id^="react-select"]')], type = sel.find(i => s2.contains(i) && /^(פיזי|טלפוני)$/.test(typeText(i))), names = sel.filter(i => s1.contains(i));
      if (!cancel || !save || !idGroup || !idGroup.querySelector('input') || names.length < 3 || !s2.contains(time)) return null;
      return { root, head: root.children[0], main, body, s1, s2, foot, time, cancel, save, idGroup, id: idGroup.querySelector('input'), first: names[0], last: names[1], city: names[2], type };
    }
    async function pickType(t) {
      const f = find(); if (!f || !f.type || typeText(f.type) === t) return;
      f.type.closest('[class*="-control"]').dispatchEvent(new w.MouseEvent('mousedown', { bubbles: true, button: 0 }));
      for (let i = 0; i < 25; i++) { const o = [...D().querySelectorAll('[id*="-option-"],[role=option]')].find(e => tx(e) === t); if (o) { o.click(); break; } await wait(60); }
      await wait(80); const g = find(); if (g && D().activeElement) D().activeElement.blur(); tick();
    }
    function apply(f) {
      const { root, s1, s2, body } = f;
      tag(root, 'root'); tag(f.head, 'hd'); tag(f.main, 'main'); tag(body, 'bd'); tag(s1, 'sec'); tag(s2, 'sec'); tag(f.foot, 'ft'); attr(root, 'data-tf-edit', st.mode === 'edit' ? '1' : null);
      const wrap1 = f.idGroup.parentElement; if (wrap1 !== s1) tag(wrap1, 'contents'); tag(f.idGroup, 'idg');
      const pass = /דרכון/.test(tx(f.idGroup.querySelector('label'))); attr(f.id, 'placeholder', pass ? 'מספר דרכון' : 'מספר תעודת זהות'); attr(f.id, 'inputmode', pass ? 'text' : 'numeric'); attr(f.id, 'enterkeyhint', 'search');
      const clear = leaf(s1, 'נקה פרטי מטופל'); tag(cellIn(clear, s1), 'gone');
      const nameRow = common(f.first, f.last); tag(nameRow, 'contents'); tag(cellIn(f.first, nameRow), 'first'); tag(cellIn(f.last, nameRow), 'last');
      const label = re => [...s1.querySelectorAll('label')].find(l => re.test(tx(l)));
      const phone = label(/^טלפון/), addr = label(/^כתובת/), info = label(/^מידע נוסף/);
      [...wrap1.children].forEach(c => { if (c.dataset.tf && c.dataset.tf !== 'more' && c.dataset.tf !== 'phone') return; if (c.contains(nameRow)) { if (c !== nameRow) tag(c, 'contents'); return; } if (phone && c.contains(phone)) { tag(c, 'phone'); const i = c.querySelector('input'); attr(i, 'inputmode', 'tel'); [...c.querySelectorAll('div')].filter(e => tx(e) === 'מספר נוסף').forEach(e => { let q = e; while (q.parentElement && !q.parentElement.querySelector('input')) q = q.parentElement; tag(q, 'more'); }); return; } tag(c, 'more'); });
      if (f.city && addr) attr(cellIn(common(f.city, addr), wrap1), 'data-tf-l', 'עיר וכתובת'); if (info) attr(cellIn(info, wrap1), 'data-tf-l', 'מידע נוסף על המטופל');
      [...s1.children].forEach(c => { if (c !== wrap1 && !c.dataset.tf) tag(c, 'more'); });
      // מועד
      const wrap2 = [...s2.children].find(c => c.contains(f.time)); tag(wrap2, 'contents'); [...s2.children].forEach(c => { if (c !== wrap2 && !c.dataset.tf) tag(c, 'gone'); });
      const jump = leaf(s2, 'קפיצה לתור הבא הפנוי'), jc = jump && cellIn(jump, wrap2); if (jc) tag(jc, 'more');
      const dt = [...wrap2.children].find(c => c.contains(f.time)); tag(dt, 'contents');
      const di = [...dt.querySelectorAll('input')].find(i => /^\d\d\/\d\d\/\d{4}$/.test(i.value)); if (di) tag(cellIn(di, dt), 'date'); tag(cellIn(f.time, dt), 'time');
      [...wrap2.children].forEach(c => {
        if (c === dt || c === jc) return; const plus = [...c.querySelectorAll('input')].find(i => i.closest('[role=group]') || /^\d{1,3}$/.test(i.value));
        if (f.type && c.contains(f.type)) { tag(c, 'contents'); const t = cellIn(f.type, c); tag(t, 'type'); let g = t.querySelector('[data-tf=seg]'); if (!g) { g = mk('div', 'seg'); for (const k of ['פיזי', 'טלפוני']) { const b = mk('button', 'segb', k); b.onclick = () => pickType(k); g.append(b); } t.append(g); } const cur = typeText(f.type); [...g.children].forEach(b => attr(b, 'aria-pressed', String(tx(b) === cur))); return; }
        if (plus) { tag(c, 'contents'); const t = cellIn(plus, c); tag(t, 'dur'); [...c.children].forEach(x => { if (x !== t) tag(x, 'more'); }); return; }
        tag(c, 'more');
      });
      // כותרת, עוד פרטים, כרטיס מטופל
      if (!f.head.querySelector('[data-tf=x]')) { const x = mk('button', 'x', '✕'); x.setAttribute('aria-label', 'סגירה בלי לשמור'); x.onclick = () => { const g = find(); if (g) g.cancel.click(); }; f.head.append(x); }
      let ml = s2.querySelector('[data-tf=ml]'); if (!ml) { ml = mk('button', 'ml'); ml.onclick = () => { st.more = !st.more; tick(); }; s2.append(ml); }
      const mt = st.more ? 'הסתרת פרטים נוספים' : 'פרטים נוספים: מגדר, כתובת, הערות, תור מחזורי'; if (tx(ml) !== mt) ml.textContent = mt; attr(root, 'data-tf-more', st.more ? '1' : null);
      const nm = [f.first, f.last].map(i => i.value.trim() || (i.closest('[class*="-control"]') && [...i.closest('[class*="-control"]').querySelectorAll('[class*="singleValue"]')].map(tx).join(' ')) || '').filter(Boolean).join(' '), act = D().activeElement;
      if (nm !== st.prev) { if (!nm) st.picked = ''; else if (!st.prev && act !== f.first && act !== f.last && f.id.value) st.picked = f.id.value; st.prev = nm; } if (st.picked && st.picked !== f.id.value) st.picked = '';
      let card = s1.querySelector('[data-tf=card]'); if (!card) { card = mk('div', 'card'); const t = mk('div', 'cardt'); t.append(mk('b', 'cardn'), mk('span', 'cardi')); const ch = mk('button', 'cardx', 'החלפה'); ch.onclick = () => { const g = find(), c = g && leaf(g.s1, 'נקה פרטי מטופל'); if (c) c.click(); st.picked = ''; tick(); }; card.append(t, ch); s1.append(card); }
      attr(root, 'data-tf-picked', st.picked ? '1' : null); const cn = card.querySelector('b'), ci = card.querySelector('span'), it = st.picked ? (pass ? 'דרכון ' : 'ת"ז ') + st.picked : ''; if (tx(cn) !== nm) cn.textContent = nm; if (tx(ci) !== it) ci.textContent = it;
      // שמירה
      let bt = f.save.parentElement; while (bt && !bt.contains(f.cancel)) bt = bt.parentElement; tag(bt, 'btns'); tag(f.save, 'save'); tag(f.cancel, 'cancel');
      const day = di ? di.value.slice(0, 5) : '', miss = !f.id.value.trim() ? 'חסר ' + (pass ? 'מספר דרכון' : 'מספר ת"ז') : !nm ? 'חסר שם פרטי' : 'חסרים פרטים', lbl = f.save.disabled ? miss : (st.mode === 'edit' ? 'שמירה · ' : 'קביעה · ') + day + ' ' + f.time.value; attr(f.save, 'data-tf-t', lbl); attr(f.save, 'aria-label', lbl);
      attr(root, 'data-tf-ready', '1');
    }
    function tick() {
      let f = null; try { f = find(); if (f) { if (!st.at) { st.at = Date.now(); css(); } apply(f); } else if (st.at) { st.at = 0; st.more = false; st.picked = ''; st.prev = ''; } } catch (_) { if (f) attr(f.root, 'data-tf-ready', null); } // משהו השתנה אצל אודורו: נשארים עם הטופס המקורי
      return !!(f && f.root.hasAttribute('data-tf-ready'));
    }
    function css() { if (D().getElementById('torgil-form')) return; const s = D().createElement('style'); s.id = 'torgil-form'; s.textContent = FORM_CSS; D().head.append(s); }
    let q = 0; const run = () => { if (q) return; q = setTimeout(() => { q = 0; tick(); }, 60); };
    const start = () => { new w.MutationObserver(run).observe(D().documentElement, { childList: true, subtree: true }); D().addEventListener('input', run, true); D().addEventListener('click', run, true); setInterval(tick, 700); };
    return { start, tick, ready: () => !!D().querySelector('[data-tf-ready]') && !!find(), mode: m => { st.mode = m; } };
  })(window);

  // פותחים את הטופס של אודורו מאחורי המסך שלנו, מציגים אותו כשהוא מוכן, וחוזרים לבד כשהוא נסגר
  let watchT = 0;
  async function openNative(job) {
    if (S.opening) return; S.opening = true; closeSheet(); cover('open'); render(); dress.mode(job.kind === 'edit' ? 'edit' : 'new'); let r = 'stuck';
    try { r = job.kind === 'new' ? await native.openNew(job.date, job.time, notice, job.id) : job.kind === 'sms' ? await native.openSms(job.id, job.date, job.phone, null) : await native.openCard(job.id, job.date, job.kind === 'edit'); } catch (_) {}
    S.opening = false;
    if (r !== 'ok') { // ניסיון שני אחרי טעינה מחדש של האתר
      if (!job.again) { try { sessionStorage.setItem('torgil-job', JSON.stringify({ ...job, again: 1 })); } catch (_) {} location.hash = '#view=day'; location.reload(); return; }
      cover(true); render(); ask('הטופס של אודורו לא נפתח', 'אפשר לנסות שוב, או לפתוח אותו באתר הרגיל.', 'סגירה'); return;
    }
    // לטופס המעוצב יש ✕ ו"ביטול" משלו, ולכן הכפתור הצף מוסתר מעליו
    const fabFor = () => { fab.style.display = dress.ready() ? 'none' : ''; };
    dress.tick(); show(false, true); fabFor(); clearInterval(watchT); let idle = 0;
    watchT = setInterval(() => { if (S.on) { clearInterval(watchT); return; } fabFor(); idle = native.busy() ? 0 : idle + 1; if (idle >= 4) { clearInterval(watchT); show(true); } }, 300);
  }
  // ---------- הודעה מהירה: הטופס של אודורו נפתח לכל נמען עם הטקסט מוכן, והמשתמש לוחץ "שליחה" ----------
  const DR = 'ד"ר צ\'פניק';
  const TPL = { late: () => 'המרפאה של ' + DR + ' מאחרת היום בכ-' + S.lateMin + ' דקות. תודה על הסבלנות', early: () => 'התפנה זמן מוקדם יותר אצל ' + DR + '. אפשר להגיע עכשיו. תודה', call: () => 'נא ליצור קשר עם המרפאה של ' + DR + '. תודה', free: () => '' };
  const msgKey = d => 'msg-' + d, msgAt = r => LS.get(msgKey(r.date), {})[r.id] || 0;
  let smsRun = null;
  async function sendAll(list, text) {
    if (smsRun || !list.length || !text.trim()) return; text = text.trim();
    if (!await ask('להכין הודעה ל' + (list.length === 1 ? list[0].name : '-' + list.length + ' מטופלים') + '?', 'הטופס של אודורו ייפתח לכל אחד עם הטקסט מוכן. לכל נמען יש ללחוץ "שליחה".', 'המשך', 'ביטול')) return;
    const run = smsRun = { stop: false }; let ok = 0; const no = [];
    for (let i = 0; i < list.length && !run.stop; i++) {
      const r = list[i]; S.opening = true; show(true, false, true); cover('open'); render(); let res = 'stuck';
      try { res = await native.openSms(r.id, r.date, r.phone, text); } catch (_) {}
      S.opening = false; if (run.stop) break;
      if (res !== 'ok') { no.push(r.name + (res === 'nophone' ? ' (אין טלפון)' : ' (הטופס לא נפתח)')); continue; }
      let good = null; sentWatch = v => { if (good !== true) good = v; };
      show(false, true); notice((list.length > 1 ? (i + 1) + ' מתוך ' + list.length + ' · ' : '') + r.name + '. לחץ "שליחה" כדי לשלוח, או "ביטול" כדי לדלג.');
      let gone = 0; while (!run.stop && gone < 3) { await new Promise(z => setTimeout(z, 200)); gone = native.smsBox() ? 0 : gone + 1; }
      for (let k = 0; k < 15 && good === null && !run.stop; k++) await new Promise(z => setTimeout(z, 100));
      sentWatch = null;
      if (good) { ok++; const o = LS.get(msgKey(r.date), {}); o[r.id] = Date.now(); LS.set(msgKey(r.date), o); S.to[r.id] = false; } else if (!run.stop) no.push(r.name + (good === false ? ' (השליחה נכשלה)' : ''));
    }
    const stopped = run.stop; smsRun = null; S.opening = false; show(true);
    if (no.length || stopped) ask('נשלחו ' + ok + ' מתוך ' + list.length, (stopped ? 'השליחה נעצרה. ' : '') + (no.length ? 'לא נשלח ל: ' + no.join(', ') : ''), 'סגירה'); else toast(ok === 1 ? 'ההודעה נשלחה' : ok + ' הודעות נשלחו');
  }
  const smsParts = t => !t.length ? 0 : t.length <= 70 ? 1 : Math.ceil(t.length / 67);
  function msgView() {
    const n = nowMin(), rs = S.loadedDay === S.day && S.day === today() ? S.rows.filter(r => r.real && r.st === '0' && r.start >= n - 15) : [];
    if (S.text === null) S.text = TPL[S.tpl]();
    const on = r => !!r.phone && (S.to[r.id] ?? (!r.tel && !msgAt(r) && r.start <= n + S.span)), sel = rs.filter(on);
    const ta = h('textarea', { rows: 2, 'aria-label': 'תוכן ההודעה', maxlength: 300 }), cnt = h('p', { class: 'cnt' }), go = h('button', { class: 'btn go', on: () => sendAll(sel, S.text) });
    const upd = () => { const k = smsParts(S.text.trim()); cnt.textContent = S.text.length + ' תווים' + (k > 1 ? ' · יישלח כ-' + k + ' הודעות SMS לכל נמען' : ''); go.disabled = !sel.length || !k; go.textContent = sel.length ? 'הכנת הודעה ל-' + sel.length : 'לא נבחרו מטופלים'; };
    ta.value = S.text; ta.addEventListener('input', () => { S.text = ta.value; upd(); }); upd();
    const pick = k => { S.tpl = k; S.text = null; render(); };
    const body = h('div', { class: 'mv' }, seg([['late', 'מאחר'], ['early', 'להקדים'], ['call', 'לחזור'], ['free', 'חופשי']], S.tpl, pick),
      S.tpl === 'late' ? h('div', { class: 'ln' }, h('span', {}, 'דקות'), h('div', { style: 'flex:1' }, seg([15, 20, 30, 45, 60].map(m => [m, String(m)]), S.lateMin, m => { S.lateMin = m; S.text = null; render(); }))) : '', ta, cnt,
      h('div', { class: 'ln' }, h('span', {}, 'למי'), h('div', { style: 'flex:1' }, seg([[60, 'שעה קרובה'], [120, 'שעתיים'], [1440, 'כל היום']], S.span, m => { S.span = m; S.to = {}; render(); }))));
    return { body: [body, S.day !== today() ? h('div', { class: 'msg' }, 'הודעות נשלחות לתורים של היום.') : S.loadedDay !== S.day ? h('div', { class: 'msg' }, 'טוען…') : rs.length ? rs.map(r => h('button', { class: 'row ck', 'data-id': r.id, disabled: !r.phone, 'aria-pressed': String(on(r)), on: () => { S.to[r.id] = !on(r); render(); } }, h('span', { class: 'bx' }, on(r) ? ico(I.ok, 13) : ''), h('span', { class: 't' }, r.time), h('b', {}, r.name), r.tel ? h('span', { class: 'pill tx' }, 'טל׳') : '', msgAt(r) ? h('span', { class: 'pill gr' }, 'נשלחה ' + hhmm(minOf(msgAt(r)))) : !r.phone ? h('span', { class: 'pill pk' }, 'אין טלפון') : '')) : h('div', { class: 'msg' }, 'אין עוד תורים היום.')], foot: h('div', { class: 'foot' }, go) };
  }
  function resumeJob() { let j = null; try { j = JSON.parse(sessionStorage.getItem('torgil-job')); sessionStorage.removeItem('torgil-job'); } catch (_) {} if (j) { S.day = j.date; openNative(j); } }
  const anyId = () => (S.rows.find(r => r.real) || {}).id;

  // ---------- תצוגה ----------
  const h = (t, a, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a || {})) { if (v == null || v === false) continue; if (n === 'on') e.addEventListener('click', v); else if (n === 'class') e.className = v; else e.setAttribute(n, v === true ? '' : v); } k.flat(9).forEach(x => x != null && x !== false && x !== '' && e.append(x)); if (t === 'button') e.type = 'button'; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const ico = (d, w = 20) => { const s = document.createElementNS(NS, 'svg'); [['viewBox', '0 0 24 24'], ['width', w], ['height', w], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', 2], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true']].forEach(([k, v]) => s.setAttribute(k, v)); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.append(p); return s; };
  const I = { cal: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M9 3v4M15 3v4', bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', more: 'M5 12h.01M12 12h.01M19 12h.01', right: 'M9 5l7 7-7 7', left: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', ok: 'M5 12l5 5 9-10', clock: 'M12 4v8l5 3', re: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', out: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6' };
  const CSS = `:host{all:initial}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.app{position:fixed;inset:0;z-index:2147483000;background:#eef3f8;color:#1b2a3a;-moz-text-size-adjust:none;-webkit-text-size-adjust:none;text-size-adjust:none;font:14px/1.35 Heebo,Roboto,Arial,sans-serif;display:flex;flex-direction:column;direction:rtl}
button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}button:focus-visible,input:focus-visible{outline:3px solid #7fb2ea;outline-offset:1px}
.top{background:#1d4f8c;color:#fff;padding:calc(4px + env(safe-area-inset-top)) 8px 4px;display:flex;align-items:center;gap:8px;min-height:46px}.top h1{margin:0;font-size:16px;line-height:22px;font-weight:700;flex:1;text-align:center}
.ib{width:44px;height:38px;border:0;border-radius:10px;background:#2c63a6;color:#fff;display:grid;place-items:center;padding:0;flex:none}
.main{flex:1;overflow-y:auto;overscroll-behavior:contain}
.strip{display:flex;align-items:center;gap:10px;padding:5px 10px;background:#fff;font-size:12px;white-space:nowrap}.seg{flex:1;display:flex;gap:2px;height:8px;min-width:0}.seg i{flex:1;border-radius:2px;background:#d5dfe9}.seg .s1{background:#f0a81c}.seg .s2{background:#2f9e5b}.seg .s3{background:#d9837d}.seg .tl{background:#ffc58a}
.late{color:#8a4b00;font-weight:700}.ontime{color:#1b6a3c;font-weight:700}
.q{display:flex;align-items:center;gap:10px;padding:5px 10px;background:#e3effb;border-block:1px solid #b9d6f0}.q>div{flex:1;min-width:0}.q small{display:block;font-size:12px;color:#3b4e62}.q b{display:block;font-size:15px;line-height:20px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.btn{min-height:40px;border-radius:8px;border:1.5px solid #9fb0c3;background:#fff;font-weight:700;padding:0 16px}.go{background:#23804a;border-color:#23804a;color:#fff}.btn:disabled{opacity:.5}
.row{display:flex;align-items:center;min-height:38px;background:#fff;border-bottom:1px solid #e3e9f0;padding-inline-start:8px}.row.s1{background:#fff8e8}.row.s2{background:#eaf6ee}.row.s3{background:#fdeeee}.row.tl{background:#ffe6c7}.row.tl.s2{background:#eaf6ee}
.t{width:36px;color:#52667b;font-size:12.5px;flex:none}.dotb{width:40px;height:38px;border:0;background:none;display:grid;place-items:center;padding:0;flex:none}
.dot{width:21px;height:21px;border-radius:50%;border:2px solid #8a98a9;background:#fff;display:grid;place-items:center;color:#fff}.s1>.dotb .dot{background:#f0a81c;border-color:#f0a81c;color:#3d2a00}.s2>.dotb .dot{background:#2f9e5b;border-color:#2f9e5b}.s3>.dotb .dot{background:#c93a31;border-color:#c93a31}
.nm{flex:1;min-width:0;min-height:38px;border:0;background:none;display:flex;align-items:center;gap:6px;text-align:right;padding:0 2px 0 8px}.nm b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.s3 .nm b{text-decoration:line-through;color:#8f3a35}
.pill{border-radius:9px;padding:0 6px;font-size:12px;font-weight:700;white-space:nowrap;flex:none}.w{border:1.5px solid #f0a81c;color:#7a5200;background:#fff}.hot{background:#c93a31;color:#fff}.pk{background:#fdeeee;color:#a3231c}.tx{color:#8a4b00;padding:0}.bl{background:#e3effb;color:#1d4f8c}.gr{background:#dfe6ee;color:#3b4e62}.ord{width:18px;height:18px;border-radius:5px;background:#d5e0ec;font-size:12px;font-weight:700;display:grid;place-items:center;flex:none}
.now{height:3px;background:#e8590c;margin-top:-2px;position:relative}
.gapr{padding:2px 10px;font-size:12px;color:#52667b;background:#e6edf4;text-align:center}
.tabs{background:#fff;border-top:1px solid #d5dee9;display:grid;grid-template-columns:repeat(4,1fr);padding-bottom:env(safe-area-inset-bottom)}.tabs button{border:0;background:none;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:12px;color:#52667b}.tabs .on{color:#1d4f8c;font-weight:700}
.sg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid #9fb0c3;border-radius:10px;overflow:hidden}.sg button{min-height:38px;border:0;background:#fff;font-weight:700;font-size:13.5px;padding:0}.sg [aria-pressed=true]{background:#1d4f8c;color:#fff}
.nums{display:grid;grid-template-columns:repeat(3,1fr);background:#fff;text-align:center;padding:2px 0 6px;border-bottom:1px solid #d5dee9;font-size:12.5px;color:#52667b}.nums b{display:block;font-size:19px;line-height:23px;font-weight:800;color:#1b2a3a}
.hd{display:flex;align-items:center;padding:0 10px;font-weight:700;font-size:13.5px;min-height:38px}.hd span{flex:1}.lnk{border:0;background:none;color:#1d4f8c;font-weight:700;min-height:38px;padding:0 4px}
.ck{width:100%;border:0;border-bottom:1px solid #e3e9f0;text-align:right;gap:8px;padding:0 10px}.ck .bx{width:20px;height:20px;border-radius:6px;border:2px solid #8a98a9;display:grid;place-items:center;color:#fff;flex:none}.ck[aria-pressed=true] .bx{background:#1d4f8c;border-color:#1d4f8c}.ck:disabled{opacity:1}.ck:disabled .bx{visibility:hidden}.ck b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.foot{padding:7px 10px;background:#eef3f8;display:grid}.msg{padding:28px 22px;text-align:center;color:#3b4e62}.msg .btn{margin-top:14px}
.err{background:#fdeeee;color:#8f1f19;padding:6px 10px;font-size:12.5px;font-weight:700}
.back{position:absolute;inset:0;background:rgba(15,30,48,.45);display:flex;flex-direction:column;justify-content:flex-end}.sheet{background:#eef3f8;border-radius:16px 16px 0 0;padding:12px 12px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:9px;max-height:88%;overflow:auto}.sheet h2{margin:0;font-size:18px;line-height:24px}.sheet p{margin:0;font-size:13.5px;color:#3b4e62}.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.sel{user-select:all;-webkit-user-select:all}
.mv{background:#fff;padding:8px 10px 6px;display:flex;flex-direction:column;gap:7px;border-bottom:1px solid #d5dee9}.mv textarea{font:inherit;font-size:14px;border:1px solid #9fb0c3;border-radius:8px;padding:7px 9px;width:100%;resize:none;color:inherit;background:#fff}.mv textarea:focus{outline:2px solid #1d4f8c}.cnt{margin:-3px 2px 0;font-size:12px;color:#52667b}.ln{display:flex;align-items:center;gap:8px}.ln>span{width:32px;font-size:13px;color:#3b4e62}.ln .sg button{min-height:34px;font-size:13px}
.free{background:#eaf3fc;padding:3px 8px;gap:8px}.fl{width:28px;font-size:12px;color:#1f5f96;font-weight:700;flex:none}.chips{display:flex;flex-wrap:wrap;gap:5px;flex:1}.chip{border:1px solid #9cc3e6;background:#fff;color:#1f5f96;border-radius:7px;min-height:32px;min-width:52px;padding:0 6px;font-size:13px;font-weight:700}
.plus{position:absolute;left:14px;bottom:calc(60px + env(safe-area-inset-bottom));width:52px;height:52px;border-radius:50%;border:0;background:#1d4f8c;color:#fff;display:grid;place-items:center;padding:0;box-shadow:0 2px 8px rgba(0,0,0,.3)}.main{padding-bottom:0}.main::after{content:"";display:block;height:62px}
.toast{position:absolute;inset-inline:12px;bottom:calc(54px + env(safe-area-inset-bottom));background:#1b2a3a;color:#fff;border-radius:10px;padding:6px 14px;display:flex;align-items:center;gap:10px;min-height:42px}.toast span{flex:1}.toast button{border:0;background:none;color:#ffc451;font-weight:700;min-height:40px;padding:0 6px}
.menu{padding:14px;display:grid;gap:10px}.menu .btn{display:flex;align-items:center;gap:10px;min-height:44px;text-align:right}.menu p{margin:4px 2px;font-size:13px;color:#52667b}
input[type=date]{font:inherit;min-height:40px;border:1px solid #9fb0c3;border-radius:10px;padding:0 12px;background:#fff;width:100%;color:inherit;margin-top:10px}`;
  // גודל התצוגה: כל המידות מוכפלות באותו יחס
  const SIZES = [['0.88', 'קטן מאוד'], ['1', 'קטן'], ['1.15', 'בינוני'], ['1.32', 'גדול']];
  const sized = () => { const k = +LS.get('size', '1') || 1; return CSS.replace(/(\d+(?:\.\d+)?)px/g, (m, n) => +n <= 3 ? m : Math.round(n * k * 10) / 10 + 'px'); };
  let styleEl = null;
  let host = null, app = null, fab = null, dlg = null, vp0 = null;

  const seg = (list, on, f) => h('div', { class: 'sg' }, list.map(([k, t]) => h('button', { 'aria-pressed': String(k === on), on: () => f(k) }, t)));
  const waitText = r => { const t = since(r); return t ? mins(t) : null; };
  function calView() {
    const d = S.day, isT = d === today(), rs = S.rows, real = rs.filter(r => r.real), q = isT ? queue(rs) : null, out = [];
    const ord = {}; if (q) q.wait.forEach((x, i) => { ord[x.r.id] = i + 1; });
    if (real.length) {
      const done = real.filter(r => r.st === '2' || r.st === '3').length, over = nowMin() > real[real.length - 1].start + 60;
      out.push(h('div', { class: 'strip' }, h('b', {}, isT ? done + ' מתוך ' + real.length : real.length + ' תורים'), h('div', { class: 'seg' }, real.map(r => h('i', { class: 's' + r.st + (r.tel && r.st < 2 ? ' tl' : '') }))), isT && !over ? (q.late >= 10 ? h('span', { class: 'late' }, 'מאחר ' + q.late + " דק'") : h('span', { class: 'ontime' }, 'בזמן')) : ''));
      if (isT && (q.wait.length || q.cur.length)) { const x = q.wait[0];
        out.push(h('div', { class: 'q' }, h('div', {}, q.cur.length ? h('small', {}, 'בחדר: ' + q.cur.map(c => c.r.name).join(' + ') + ' · ' + mins(Math.min(...q.cur.map(c => c.t))) + " דק'") : '', h('b', {}, x ? 'הבא: ' + x.r.name : 'אין ממתינים')), x ? h('button', { class: 'btn go', on: () => { if (Date.now() - lastGo < 700) return; lastGo = Date.now(); setStatus(x.r, 2); } }, 'נכנס') : '')); }
    }
    const list = [], n = nowMin(), fr = (rs.free || []).filter(f => d > today() || (isT && f >= n - 5)); let fi = 0;
    const putFree = lim => { let run = []; while (fi < fr.length && fr[fi] < lim) run.push(fr[fi++]); if (run.length) list.push(h('div', { class: 'row free' }, h('span', { class: 'fl' }, 'פנוי'), h('div', { class: 'chips' }, run.map(f => h('button', { class: 'chip', 'aria-label': 'תור חדש ב-' + hhmm(f), on: () => openNative({ kind: 'new', date: d, time: hhmm(f), id: anyId() }) }, hhmm(f)))))); };
    let line = !isT || !rs.length || n < rs[0].start - 60 || n > rs[rs.length - 1].start + 30;
    rs.forEach((r, i) => {
      putFree(r.start);
      if (!line && r.start > n) { list.push(h('div', { class: 'now' })); line = true; }
      if (i && r.start - rs[i - 1].start >= 60 && !fr.some(f => f > rs[i - 1].start && f < r.start)) list.push(h('div', { class: 'gapr' }, 'הפסקה'));
      if (!r.real) { list.push(h('div', { class: 'row' }, h('span', { class: 't' }, r.time), h('span', { style: 'color:#52667b' }, 'חסום'))); return; }
      const w = isT && r.st === '1' && !r.tel ? waitText(r) : null, late = isT && r.st === '0' && !r.tel && n - r.start > 4 && n - r.start <= 180 ? n - r.start : 0;
      list.push(h('div', { class: 'row s' + r.st + (r.tel ? ' tl' : ''), 'data-id': r.id }, h('span', { class: 't' }, r.time),
        h('button', { class: 'dotb', 'aria-label': r.name + ', ' + word(r) + '. לחיצה: ' + word({ ...r, st: String(next(r)) }), on: () => setStatus(r, next(r)) }, h('span', { class: 'dot' }, r.st === '1' ? ico(I.clock, 15) : r.st === '2' ? ico(I.ok, 13) : r.st === '3' ? ico(I.x, 13) : r.st > 3 ? '⋯' : '')),
        h('button', { class: 'nm', on: () => { S.sheet = r.id; drawSheet(); } }, ord[r.id] ? h('span', { class: 'ord' }, String(ord[r.id])) : '', h('b', {}, r.name),
          w != null ? h('span', { class: 'pill ' + (w >= 20 ? 'hot' : 'w') }, w + "'") : '', late ? h('span', { class: 'pill tx', style: 'color:#a3231c' }, 'מאחר ' + late + "'") : '', r.tel ? h('span', { class: 'pill tx' }, 'טל׳') : '')));
    });
    putFree(1e9);
    return [out, list];
  }
  let lastGo = 0;
  function remView() {
    const rs = S.rows.filter(r => r.real && r.st !== '2' && r.st !== '3'), ok = rs.filter(r => r.cf === CF.OK), no = rs.filter(r => r.cf === CF.SENT), none = rs.filter(r => r.cf !== CF.OK && r.cf !== CF.SENT);
    const ns = r => S.ns[r.gov] || 0, sort = l => [...l].sort((a, b) => ns(b) - ns(a) || a.start - b.start), all = [...sort(no), ...sort(none)];
    const on = r => canSend(r) && (S.pick[r.id] ?? !sentN(r)), sel = no.filter(on), allOn = no.length && no.every(on);
    const body = [h('div', { style: 'padding:7px 10px;background:#fff' }, seg([['today', 'היום'], ['tomorrow', 'מחר'], ['other', 'יום אחר']], S.rdKind, k => { S.rdKind = k; if (k !== 'other') S.rday = k === 'today' ? today() : addDays(today(), 1); S.pick = {}; load(true); render(); }),
      S.rdKind === 'other' ? (() => { const i = h('input', { type: 'date', value: S.rday, 'aria-label': 'תאריך' }); i.addEventListener('change', () => { if (i.value) { S.rday = i.value; S.pick = {}; load(true); } }); return i; })() : '')];
    if (S.loadedDay === S.rday && S.rows.length) {
      body.push(h('div', { class: 'nums' }, [[ok.length, 'אישרו'], [no.length, 'לא אישרו'], [none.length, 'לא נשלחה']].map(([v, t]) => h('div', {}, h('b', {}, String(v)), t))));
      if (all.length) body.push(h('div', { class: 'hd' }, h('span', {}, 'עוד לא אישרו'), no.length ? h('button', { class: 'lnk', on: () => { no.forEach(r => { S.pick[r.id] = !allOn; }); render(); } }, allOn ? 'ניקוי הבחירה' : 'בחירת הכול') : ''),
        all.map(r => h('button', { class: 'row ck', 'data-id': r.id, disabled: !canSend(r), 'aria-pressed': String(on(r)), on: () => { S.pick[r.id] = !on(r); render(); } }, h('span', { class: 'bx' }, on(r) ? ico(I.ok, 13) : ''), h('span', { class: 't' }, r.time), h('b', {}, r.name), ns(r) ? h('span', { class: 'pill pk' }, ns(r) === 1 ? 'אי-הגעה אחת' : ns(r) + ' אי-הגעות') : '', h('span', { class: 'pill ' + (r.cf !== CF.SENT ? 'pk' : sentN(r) ? 'gr' : 'bl') }, r.cf !== CF.SENT ? 'לא נשלחה' : sentN(r) ? 'נשלחה שוב' : 'נשלחה'))));
      else body.push(h('div', { class: 'msg' }, 'כולם אישרו.'));
    }
    return { body, foot: no.length && S.loadedDay === S.rday ? h('div', { class: 'foot' }, h('button', { class: 'btn go', disabled: !sel.length || S.sending, on: () => resend(sel) }, S.sending ? 'שולח…' : sel.length ? 'וואטסאפ חוזר ל-' + sel.length : 'לא נבחרו מטופלים')) : '' };
  }
  const moreView = () => h('div', { class: 'menu' }, h('button', { class: 'btn', on: () => show(false) }, ico(I.out), 'מעבר לאתר הרגיל של אודורו'), h('button', { class: 'btn', on: () => { S.tab = 'cal'; load(true); render(); } }, ico(I.re), 'רענון היומן'), h('b', {}, 'גודל התצוגה'), seg(SIZES, String(LS.get('size', '1')), k => { LS.set('size', k); styleEl.textContent = sized(); render(); }), h('p', {}, 'תור חדש ועריכה נפתחים בטופס של אודורו, וחוזרים לכאן כשהוא נסגר. גם הודעות SMS נשלחות דרך אודורו, ונרשמות שם.'), h('p', {}, 'גרסת ניסיון ' + VERSION));

  function render() {
    if (!app || !S.on) return;
    const mainOld = app.querySelector('.main'), y = mainOld ? mainOld.scrollTop : 0, key = S.tab + activeDay(), same = app.dataset.key === key; app.dataset.key = key;
    const d = S.day, rem = S.tab === 'rem' ? remView() : S.tab === 'msg' ? msgView() : null, ready = S.loadedDay === activeDay();
    const top = S.tab === 'cal' ? h('div', { class: 'top' }, h('button', { class: 'ib', 'aria-label': 'יום קודם', on: () => go(-1) }, ico(I.right)), h('h1', {}, h('button', { class: 'lnk', style: 'color:#fff;font-size:inherit', on: () => { S.day = today(); S.scroll = true; load(true); render(); } }, dayName(d) + (d === today() ? ' · היום' : ''))), h('button', { class: 'ib', 'aria-label': 'יום הבא', on: () => go(1) }, ico(I.left)))
      : h('div', { class: 'top' }, h('h1', {}, S.tab === 'rem' ? 'תזכורות · ' + dayName(S.rday) : S.tab === 'msg' ? 'הודעה מהירה · SMS' : 'עוד'));
    let head = '', body;
    if (S.tab === 'more') body = moreView();
    else if (S.tab === 'msg' && cals.length && !(S.err && !ready)) body = rem.body;
    else if (!cals.length) body = h('div', { class: 'msg' }, waited ? 'לא זיהיתי את היומן. פתח פעם אחת את היומן באתר הרגיל, ואז חזור לכאן.' : 'מזהה את היומן…', waited ? h('div', {}, h('button', { class: 'btn', on: () => show(false) }, 'לאתר הרגיל')) : '');
    else if (!ready && S.err) body = h('div', { class: 'msg' }, S.err, h('div', {}, h('button', { class: 'btn', on: () => load(true) }, 'לנסות שוב'), ' ', h('button', { class: 'btn', on: () => show(false) }, 'לאתר הרגיל')));
    else if (S.tab === 'cal') { if (!ready) body = h('div', { class: 'msg' }, 'טוען…'); else if (!S.rows.length && !(S.rows.free || []).length) body = h('div', { class: 'msg' }, 'אין תורים ביום הזה.'); else [head, body] = calView(); }
    else body = [rem.body, ready ? (S.rows.length ? '' : h('div', { class: 'msg' }, 'אין תורים ביום הזה.')) : h('div', { class: 'msg' }, 'טוען…')];
    const stale = ready && S.err && S.tab !== 'more' ? h('div', { class: 'err', role: 'status' }, S.err + ' מוצג מצב מ-' + hhmm(minOf(S.at)) + '.') : '';
    const main = h('div', { class: 'main' }, body);
    const tab = (k, t, i) => h('button', { class: S.tab === k ? 'on' : '', 'aria-current': S.tab === k ? 'page' : null, on: () => { if (S.tab === k) return; S.tab = k; S.scroll = k === 'cal'; if (k === 'msg') S.day = today(); if (k !== 'more') load(true); render(); } }, ico(i), t);
    app.replaceChildren(...[top, stale, head, main, rem ? rem.foot : '', h('div', { class: 'tabs' }, tab('cal', 'יומן', I.cal), tab('msg', 'הודעה', 'M4 5h16v11H11l-5 4v-4H4z'), tab('rem', 'תזכורות', I.bell), tab('more', 'עוד', I.more))].flat(9).filter(Boolean));
    if (same) main.scrollTop = y;
    if (S.tab === 'cal' && ready && S.scroll && S.rows.length) { S.scroll = false; const x = main.querySelector('.now'); if (x) main.scrollTop = Math.max(0, x.offsetTop - main.offsetTop - main.clientHeight / 2); }
    if (S.tab === 'cal' && ready && S.day >= today() && !S.opening) app.append(h('button', { class: 'plus', 'aria-label': 'תור חדש', on: () => openNative({ kind: 'new', date: S.day, time: null, id: anyId() }) }, ico('M12 5v14M5 12h14', 26)));
    if (S.opening) app.append(h('div', { class: 'back', 'data-dlg': true, style: 'align-items:center;justify-content:center' }, h('div', { class: 'sheet', role: 'status', style: 'border-radius:14px' }, 'פותח את הטופס של אודורו…')));
    if (toastEl) app.append(toastEl); if (S.sheet) drawSheet(); if (dlg) app.append(dlg);
  }
  const go = n => { S.day = addDays(S.day, n); S.scroll = true; load(true); render(); };
  function closeSheet() { S.sheet = null; const e = app && app.querySelector('.back:not([data-dlg])'); if (e) e.remove(); }
  function drawSheet() {
    const old = app.querySelector('.back:not([data-dlg])'); const r = S.rows.find(x => x.id === S.sheet); if (!r) { closeSheet(); return; }
    const st = r.tel ? [['0', 'לביצוע'], ['2', 'בוצעה'], ['3', 'לא זמין']] : [['0', 'מוזמן'], ['1', 'ממתין'], ['2', 'התקבל'], ['3', 'לא הגיע']];
    const e = h('div', { class: 'back', on: ev => { if (ev.target === e) closeSheet(); } }, h('div', { class: 'sheet', role: 'dialog', 'aria-label': r.name }, h('h2', {}, r.name), h('p', {}, r.time + ' · ' + dayName(r.date) + ' · ' + (r.tel ? 'טלפוני' : 'פיזי')),
      h('p', {}, r.gov ? ['ת"ז ', h('span', { class: 'sel', dir: 'ltr' }, r.gov)] : 'ללא ת"ז', r.phone ? [' · ', h('span', { class: 'sel', dir: 'ltr' }, r.phone)] : ''), r.note ? h('p', {}, 'הערה: ' + r.note) : '',
      seg(st, r.st, k => setStatus(r, k)), h('p', {}, 'תזכורת: ' + (r.cf === CF.OK ? 'המטופל אישר' : r.cf === CF.SENT ? 'נשלחה, עוד לא אישר' : 'לא נשלחה') + (sentN(r) ? ' · נשלחה שוב מהטלפון' : '')),
      h('div', { class: 'two' }, h('button', { class: 'btn', disabled: !canSend(r) || S.sending, on: () => resend([r]) }, 'תזכורת חוזרת'), h('button', { class: 'btn go', on: () => openNative({ kind: 'edit', id: r.id, date: r.date }) }, 'עריכת תור')), h('button', { class: 'btn', on: () => openNative({ kind: 'card', id: r.id, date: r.date }) }, 'כרטיס מלא: ביטול תור, היסטוריה, פרטי מטופל'), r.phone ? h('button', { class: 'btn', on: () => openNative({ kind: 'sms', id: r.id, date: r.date, phone: r.phone }) }, 'שליחת SMS') : '', h('button', { class: 'btn', on: closeSheet }, 'סגירה')));
    old ? old.replaceWith(e) : app.append(e);
  }
  let toastEl = null, toastT = 0;
  function toast(t, act, f) { clearTimeout(toastT); if (toastEl) toastEl.remove(); toastEl = h('div', { class: 'toast', role: 'status' }, h('span', {}, t), act ? h('button', { on: () => { toastEl && toastEl.remove(); toastEl = null; f(); } }, act) : ''); app.append(toastEl); toastT = setTimeout(() => { if (toastEl) toastEl.remove(); toastEl = null; }, act ? 7000 : 3500); }
  function ask(t, p, yes, no) { return new Promise(z => { if (dlg) dlg.remove(); const end = v => { dlg.remove(); dlg = null; z(v); }; dlg = h('div', { class: 'back', 'data-dlg': true, style: 'justify-content:center;padding:20px' }, h('div', { class: 'sheet', role: 'alertdialog', 'aria-label': t, style: 'border-radius:16px' }, h('h2', {}, t), h('p', {}, p), h('div', { class: no ? 'two' : '' , style: no ? '' : 'display:grid' }, h('button', { class: 'btn go', on: () => end(true) }, yes), no ? h('button', { class: 'btn', on: () => end(false) }, no) : ''))); app.append(dlg); }); }

  // ---------- הצגה והסתרה ----------
  function viewport(on) { let m = document.querySelector('meta[name=viewport]'); if (!m) { m = document.createElement('meta'); m.name = 'viewport'; document.head.append(m); } if (vp0 === null) vp0 = m.content; m.content = on ? 'width=device-width, initial-scale=1, minimum-scale=1, viewport-fit=cover' : vp0; }
  // האתר ממשיך לפעול מתחת, אבל מוסתר ולא יכול להרחיב את המסך
  const COVER = 'html,body{-moz-text-size-adjust:none!important;text-size-adjust:none!important;overflow:hidden!important;width:100vw!important;min-width:0!important;max-width:100vw!important;margin:0!important}body>*:not([data-torgil]){max-width:100vw!important;overflow:hidden!important;min-width:0!important}';
  function cover(on) { let s = document.getElementById('torgil-cover'); if (!on) { if (s) s.remove(); return; } if (!s) { s = document.createElement('style'); s.id = 'torgil-cover'; document.head.append(s); } s.textContent = COVER + (on === 'open' ? '' : 'body>*:not([data-torgil]){visibility:hidden!important}'); }
  let noteEl = null; // הודעה מעל הטופס של אודורו
  function notice(t) { if (noteEl) noteEl.remove(); if (!host) return; noteEl = h('button', { style: 'position:fixed;top:60px;right:10px;left:10px;z-index:2147483000;background:#8a4b00;color:#fff;border:0;border-radius:10px;padding:12px;font:700 15px Heebo,Roboto,Arial,sans-serif;direction:rtl', on: () => { noteEl.remove(); noteEl = null; } }, t); host.shadowRoot.append(noteEl); }
  function show(on, form, quiet) { S.on = on; if (!host) return; fab.textContent = form ? 'ליומן' : 'תורגיל'; if (on && noteEl) { noteEl.remove(); noteEl = null; } app.style.display = on ? '' : 'none'; fab.style.display = on ? 'none' : ''; viewport(on); cover(on); if (on) { if (!quiet) load(true); render(); } }
  const allowed = () => !!token() && !/^\/(signin|login|forgot|reset)/i.test(location.pathname);
  let waited = false;
  function boot() {
    if (!document.body || !document.head) return;
    if (!allowed()) { if (host) { host.remove(); host = app = fab = null; dlg = toastEl = null; S.sheet = null; S.rows = []; S.loadedDay = ''; cover(false); viewport(false); } return; }
    if (host) { if (!host.isConnected) document.body.append(host); return; }
    host = document.createElement('div'); host.setAttribute('data-torgil', ''); const sh = host.attachShadow({ mode: 'open' }); app = h('div', { class: 'app' });
    fab = h('button', { style: 'position:fixed;top:8px;left:196px;z-index:2147483000;background:#1d4f8c;color:#fff;border:2px solid #fff;border-radius:20px;height:40px;padding:0 13px;font:700 14px Heebo,Roboto,Arial,sans-serif', on: () => { native.stop(); if (smsRun) { smsRun.stop = true; native.closeSms(); } else show(true); } }, 'תורגיל');
    styleEl = h('style', {}, sized()); sh.append(styleEl, app, fab); document.body.append(host); show(S.on); if (sessionStorage.getItem('torgil-job')) setTimeout(resumeJob, 1500); setTimeout(() => { waited = true; learnFromPage(); render(); }, 8000);
  }
  const start = () => { dress.start(); boot(); setInterval(() => { boot(); if (!cals.length) learnFromPage(); }, 1000); setInterval(() => load(), 15000); setInterval(() => { if (!dlg && !typing()) render(); }, 30000); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (S.day < today() && Date.now() - S.at > 3600000) S.day = today(); load(true); } }); };
  try { const lim = addDays(today(), -14); Object.keys(localStorage).forEach(k => { const m = k.match(/^torgil-(?:sent|msg)-(.+)$/); if (m && m[1] < lim) localStorage.removeItem(k); }); } catch (_) {}
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
