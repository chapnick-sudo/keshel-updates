(function(){var s=document.createElement('style');s.textContent="/* \u05e4\u05d0\u05e0\u05dc \"\u05e4\u05e8\u05d8\u05d9 \u05ea\u05d5\u05e8\" */\n.appointment-card-container:not([data-ohd-card]) [data-ohd-own] { display: none !important; }\n[data-ohd-card] { width: 360px !important; min-width: 360px !important; max-width: 360px !important; flex: 0 0 360px !important; height: 100% !important; overflow: hidden !important; display: flex !important; flex-direction: column !important; background: #fff !important; color: #1b2a3a; font: 14px/1.35 Heebo, Arial, sans-serif; direction: rtl; }\n[data-ohd-card] *, [data-ohd-card] *::before, [data-ohd-card] *::after { box-sizing: border-box; }\n[data-ohd-card] [data-ohd=gone], [data-ohd-card] [data-ohd-hide] { display: none !important; }\n[data-ohd-card] button { font-family: inherit; }\n/* \u05db\u05d5\u05ea\u05e8\u05ea */\n[data-ohd=head] { flex: 0 0 auto; background: #1d4f8c; color: #fff; padding: 9px 14px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }\n[data-ohd=ttl] { min-width: 0; } [data-ohd=name] { display: block; font: 700 18px/23px Heebo, Arial, sans-serif; overflow-wrap: anywhere; } [data-ohd=sub] { font-size: 13px; color: #cfe0f5; user-select: text; }\n[data-ohd=ibs] { display: flex; gap: 6px; } [data-ohd=ib] { width: 30px; height: 30px; border: 0; border-radius: 6px; background: #2c63a6; color: #fff; display: grid; place-items: center; cursor: pointer; font-size: 15px; } [data-ohd=ib]:hover { background: #3a75bd; }\n/* \u05d8\u05d0\u05d1\u05d9\u05dd */\n[data-ohd-card] > [data-ohd=tabs] { flex: 0 0 auto; width: 100% !important; height: 38px !important; min-height: 38px !important; background: #fff !important; border-bottom: 1px solid #d5dde6; padding: 0 8px !important; margin: 0 !important; overflow: hidden; }\n[data-ohd=tabs] > *, [data-ohd=tabs] > * > * { height: 38px !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; width: 100% !important; justify-content: flex-start !important; }\n[data-ohd=tabs] > * > button, [data-ohd=tabs] > * > :not(:has([role=tablist])), [data-ohd=tabs] [role=tablist] ~ span { display: none !important; }\n[data-ohd=tabs] * { min-height: 0 !important; } [data-ohd=tabs] [role=tablist] { display: flex !important; height: 38px; justify-content: flex-start !important; }\n[data-ohd-card] [data-ohd=tab] { width: auto !important; min-width: 0 !important; max-width: none !important; height: 38px !important; padding: 0 11px !important; margin: 0 !important; font-size: 0 !important; color: #43566b !important; background: none !important; opacity: 1 !important; border: 0 !important; display: inline-flex; gap: 5px; flex-direction: row !important; }\n[data-ohd-card] [data-ohd=tab] > * { display: none !important; }\n[data-ohd=tab]::before { content: attr(data-ohd-t); font: 400 14px Heebo, Arial, sans-serif; }\n[data-ohd-card] [data-ohd=tab][aria-selected=true] { color: #1d4f8c !important; box-shadow: inset 0 -3px #2c63a6 !important; } [data-ohd=tab][aria-selected=true]::before { font-weight: 700; }\n[data-ohd=tab][data-ohd-n]::after { content: attr(data-ohd-n); font: 700 11px/17px Heebo, Arial, sans-serif; min-width: 17px; border-radius: 9px; background: #c22f27; color: #fff; text-align: center; padding: 0 4px; }\n/* \u05e4\u05e8\u05d8\u05d9\u05dd */\n[data-ohd-card] [data-ohd=main] { flex: 0 0 auto; width: 100% !important; height: auto !important; min-height: 0 !important; background: #fff !important; color: #1b2a3a !important; padding: 14px 14px 0 !important; margin: 0 !important; display: flex !important; flex-direction: column !important; gap: 12px; }\n[data-ohd-card] [data-ohd=flat], [data-ohd-card] [data-ohd=main] > div:not([data-ohd]) { display: contents !important; }\n[data-ohd=when] { display: flex; align-items: baseline; gap: 9px; order: 1; } [data-ohd=hour] { font: 700 25px/1 Heebo, Arial, sans-serif; } [data-ohd=date] { color: #43566b; }\n[data-ohd=type] { margin-inline-start: auto; background: #e9eef3; color: #43566b; border-radius: 5px; padding: 2px 9px; font-weight: 700; font-size: 13px; } [data-ohd=type]:empty { display: none; } [data-ohd=type][data-ohd-phone] { background: #ffe6c7; color: #8a4b00; }\n[data-ohd=seg] { order: 2; display: flex; border: 1px solid #9fb0c3; border-radius: 6px; overflow: hidden; }\n[data-ohd=sb] { flex: 1 1 auto; height: 34px; border: 0; border-right: 1px solid #cfd9e3; background: #fff; color: #1b2a3a; font-size: 13.5px; cursor: pointer; padding: 0 4px; } [data-ohd=sb]:first-child { border-right: 0; } [data-ohd=sb]:last-child { flex: 0 1 auto; min-width: 30px; } [data-ohd=sb]:hover { background: #eef3f8; }\n[data-ohd=sb][aria-pressed=true] { color: #fff; font-weight: 700; background: #5b6f85; } [data-ohd=sb][aria-pressed=true]:nth-child(2) { background: #a86400; } [data-ohd=sb][aria-pressed=true]:nth-child(3) { background: #23804a; } [data-ohd=sb][aria-pressed=true]:nth-child(4) { background: #c22f27; }\n[data-ohd-card] [data-ohd=proxy] { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden; opacity: 0; pointer-events: none; left: 90px; top: 180px; }\n[data-ohd-card] [data-ohd=info] { order: 3; width: 100% !important; height: auto !important; margin: 0 !important; padding: 0 !important; display: flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 5px !important; }\n[data-ohd=info] * { color: #1b2a3a !important; font-size: 14px !important; } [data-ohd=info] > * { width: 100%; margin: 0 !important; justify-content: flex-start !important; }\n[data-ohd-card] [data-ohd=note] { order: 4; width: 100% !important; max-width: 100% !important; height: auto !important; margin: 0 !important; border: 1px dashed #9fb0c3; border-radius: 6px; padding: 7px 10px !important; } [data-ohd=note] * { color: #1d4f8c !important; font-size: 14px !important; max-width: 100%; border: 0 !important; white-space: normal !important; }\n[data-ohd-card] [data-ohd=body] { flex: 1 1 0; min-height: 0; width: 100% !important; height: auto !important; overflow: hidden auto !important; padding: 10px 14px 14px !important; margin: 0 !important; background: #fff !important; display: block !important; }\n[data-ohd=body] > div:not([data-ohd]), [data-ohd-card] [data-ohd=stack] { width: 100% !important; height: auto !important; min-height: 0 !important; padding: 0 !important; margin: 0 !important; display: block !important; }\n[data-ohd=stack] > div:not([data-ohd]):empty { display: none !important; }\n[data-ohd-card] [data-ohd=phones] { width: 100% !important; height: auto !important; margin: 0 !important; display: flex !important; flex-direction: row !important; flex-wrap: wrap; gap: 6px 18px !important; } [data-ohd=phones] p { font-size: 14px !important; }\n[data-ohd=sh] { display: flex; justify-content: space-between; align-items: baseline; margin: 14px 0 5px; }\n[data-ohd=lnk] { border: 0; background: none; padding: 0; color: #1d4f8c; text-decoration: underline; font-size: 13px; cursor: pointer; }\n[data-ohd=nums] { display: flex; background: #f1f5f9; border-radius: 6px; } [data-ohd=num], [data-ohd=numr] { flex: 1; text-align: center; padding: 6px 2px; font-size: 13px; color: #43566b; } [data-ohd=nums] b { display: block; font-size: 18px; line-height: 1.2; color: #1b2a3a; } [data-ohd=numr], [data-ohd=numr] b { color: #b8322a !important; }\n[data-ohd=ri] { display: grid; grid-template-columns: auto 10px 1fr; gap: 8px; padding: 6px 2px; border-bottom: 1px solid #eef1f5; align-items: baseline; } [data-ohd=ri] time { color: #566a7f; font-size: 13px; } [data-ohd=ri] small { display: block; font-size: 12.5px; color: #566a7f; } [data-ohd=ri] > div { overflow-wrap: anywhere; }\n[data-ohd=dot] { width: 10px; height: 10px; border-radius: 3px; background: var(--k, #6b7d90); }\n[data-k=ok], [data-ohd-k=ok] { --k: #23804a; } [data-k=wait], [data-ohd-k=wait] { --k: #c98209; } [data-k=no], [data-ohd-k=no] { --k: #c22f27; } [data-k=msg], [data-ohd-k=msg] { --k: #2463b8; } [data-k=time], [data-ohd-k=time] { --k: #7446b5; } [data-ohd-k=gr] { --k: #6b7d90; }\n/* \u05e4\u05e2\u05d5\u05dc\u05d5\u05ea */\n[data-ohd=foot] { flex: 0 0 auto; border-top: 1px solid #dfe5ec; background: #f6f8fb; padding: 10px 14px; } [data-ohd-card]:not([data-ohd-card=details]) > [data-ohd=foot] { display: none !important; }\n[data-ohd=fr] { display: flex; gap: 8px; } [data-ohd=fl] { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; margin-top: 9px; }\n[data-ohd=fr] button { flex: 1; height: 36px; border-radius: 6px; border: 1.5px solid #7d8fa3; background: #fff; color: #1b2a3a; font-weight: 700; font-size: 14px; cursor: pointer; } [data-ohd=fr] button:hover { background: #eef2f6; }\n[data-ohd=fr] [data-ohd=pri] { background: #2c63a6; border-color: #2c63a6; color: #fff; } [data-ohd=fr] [data-ohd=pri]:hover { background: #24548e; } [data-ohd=fr] [data-ohd=del] { flex: 0 0 94px; color: #b8322a; border-color: #d98b85; } [data-ohd=fr] [data-ohd=del]:hover { background: #fdeceb; }\n[data-ohd-card] button:focus-visible { outline: 3px solid #7fb2ea; outline-offset: 1px; }\n/* \u05d4\u05d9\u05e1\u05d8\u05d5\u05e8\u05d9\u05d4 \u05d5\u05d4\u05d5\u05d3\u05e2\u05d5\u05ea */\n[data-ohd-card=history] > :not([data-ohd]), [data-ohd-card=msg] > :not([data-ohd]) { flex: 1 1 0; min-height: 0 !important; width: 100% !important; height: auto !important; overflow: hidden auto !important; margin: 0 !important; padding: 10px 14px !important; }\n[data-ohd-card=history] #history-events-container-appointment, [data-ohd-card=history] .history-change-item-container, [data-ohd-card=history] .changes-container { width: 100% !important; height: auto !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; display: block !important; position: static !important; }\n[data-ohd-card=history] .connecting-line-container { display: none !important; }\n[data-ohd-card=history] .date-container-wrapper { width: 100% !important; height: auto !important; margin: 6px 0 2px !important; padding: 0 !important; display: block !important; position: static !important; }\n[data-ohd-card=history] .date-container { width: 100% !important; height: auto !important; border: 0 !important; border-radius: 5px !important; background: #f1f5f9 !important; padding: 4px 10px !important; justify-content: flex-start !important; } [data-ohd-card=history] .date-container p { font: 700 13px/18px Heebo, Arial, sans-serif !important; color: #43566b !important; margin: 0 !important; }\n[data-ohd-card=history] .change-container { width: 100% !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 7px 2px !important; border-bottom: 1px solid #eef1f5; position: static !important; }\n[data-ohd-card=history] .changes-wrapper { width: 100% !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; display: grid !important; grid-template-columns: 38px 10px 1fr; gap: 0 8px !important; align-items: baseline; align-content: start; position: static !important; }\n[data-ohd-card=history] .changes-wrapper > * { position: static !important; margin: 0 !important; padding: 0 !important; width: auto !important; min-width: 0 !important; max-width: none !important; height: auto !important; border: 0 !important; transform: none !important; }\n[data-ohd-card=history] .time-text-absolute-container { grid-column: 1; grid-row: 1; } [data-ohd-card=history] .time-text-absolute-container p { font-size: 13px !important; color: #566a7f !important; margin: 0 !important; }\n[data-ohd-card=history] .color-action-container { grid-column: 2; grid-row: 1; width: 10px !important; height: 10px !important; border-radius: 3px; background: var(--k) !important; } [data-ohd-card=history] .color-action-container * { display: none !important; }\n[data-ohd-card=history] .changes-list { grid-column: 3; grid-row: 1; display: block !important; font: 400 14px/19px Heebo, Arial, sans-serif !important; color: #1b2a3a !important; text-align: right; } [data-ohd-card=history] .changes-list, [data-ohd-card=history] .changes-list * { white-space: normal !important; word-break: normal !important; overflow-wrap: break-word !important; min-height: 0 !important; height: auto !important; line-height: 19px !important; }\n[data-ohd-card=history] .changes-list * { font: inherit !important; padding: 0 !important; margin: 0 !important; width: auto !important; border: 0 !important; }\n[data-ohd-card=history] .changes-list[data-ohd-x]::after { content: ' ' attr(data-ohd-x); color: #566a7f; }\n[data-ohd-card=history] .username-container { grid-column: 3; grid-row: 2; } [data-ohd-card=history] .username-container p { font-size: 12.5px !important; color: #566a7f !important; margin: 0 !important; text-align: right; }\nhtml.ohd-silent .MuiMenu-root { opacity: 0 !important; }\n[data-ohd-card] [data-ohd=note][data-ohd-has] { border: 1px solid #ecd08f; background: #fff8e6; } [data-ohd=note][data-ohd-has] p { color: #1b2a3a !important; }\n[data-ohd-card]:not([data-ohd-card=details]) [data-ohd-print] { display: none !important; }\n[data-ohd=note][data-ohd-empty] { position: relative; min-height: 34px !important; } [data-ohd=note][data-ohd-empty]::before { content: '\u05d4\u05e2\u05e8\u05d4 \u05dc\u05ea\u05d5\u05e8'; color: #1d4f8c; } [data-ohd=note][data-ohd-empty] p { display: none !important; }\n/* \u05e4\u05d9\u05e8\u05d5\u05d8 \u05ea\u05d5\u05e8\u05d9\u05dd: \u05d4\u05e8\u05e9\u05d9\u05de\u05d4 \u05d4\u05de\u05e7\u05d5\u05e8\u05d9\u05ea */\n[data-ohd-card] [data-ohd=list] { width: 100% !important; height: auto !important; margin: 14px 0 0 !important; padding: 0 !important; display: block !important; }\n[data-ohd=list] > div { width: 100% !important; } [data-ohd=list] p { font-size: 13px !important; }\n[data-ohd=lhead] { display: flex !important; justify-content: space-between; margin-bottom: 7px !important; } [data-ohd=lhead] p { font-size: 0 !important; } [data-ohd=lhead] p:first-child::before { content: '\u05ea\u05d5\u05e8\u05d9 \u05d4\u05de\u05d8\u05d5\u05e4\u05dc'; font: 700 14px Heebo, Arial, sans-serif; color: #1b2a3a; } [data-ohd=lhead] p:last-child::before { content: '\u05e1\u05d2\u05d9\u05e8\u05ea \u05d4\u05e4\u05d9\u05e8\u05d5\u05d8'; font: 400 13px Heebo, Arial, sans-serif; color: #1d4f8c; text-decoration: underline; }\n";document.head.appendChild(s)})();
// פאנל "פרטי תור" צר. הנתונים והפעולות הם של אודורו: הכפתורים כאן לוחצים על הכפתורים המקוריים שלהם.
(() => {
  if (window.__ohDetails) return; window.__ohDetails = 1;
  const API = 'https://360api.odoro.co.il/api';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tx = e => (e ? e.textContent : '').trim();
  const attr = (e, k, v) => { if (!e) return; if (v == null || v === false) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const tag = (e, v) => attr(e, 'data-ohd', v);
  const mk = (t, k, s) => { const e = document.createElement(t); if (t === 'button') e.type = 'button'; if (k) e.setAttribute('data-ohd', k); if (s != null) e.textContent = s; return e; };
  const set = (e, s) => { if (e && e.textContent !== s) e.textContent = s; };
  const shown = e => !!e && e.getClientRects().length > 0;
  const card = () => document.querySelector('.appointment-card-container');
  // כפתור מקורי לפי הטקסט שלו. אודורו מחזיקה כפילות מוסתרת לנייד, ולכן קודם כזה שאינו בתוך display:none
  const hiddenByThem = e => { for (let x = e; x && !x.classList.contains('appointment-card-container'); x = x.parentElement) if (!x.hasAttribute('data-ohd') && getComputedStyle(x).display === 'none') return true; return false; };
  const native = (c, s) => { const l = [...c.querySelectorAll('p')].filter(p => tx(p) === s && !p.closest('[data-ohd-own]')); return l.find(p => !hiddenByThem(p)) || null; };
  const act = s => { const c = card(), n = c && native(c, s); if (n) n.click(); };
  const apptId = () => (location.hash.match(/appointmentId=(\d+)/) || [])[1] || '';
  const evOf = id => id && document.querySelector('.rbc-event[data-oh-id="' + id + '"]');

  const ST = [['מוזמן', /^(ללא|מוזמן|סטטוס תור|)$/], ['ממתין', /ממתין/], ['התקבל', /^(הגיע|התקבל)$/], ['לא הגיע', /^לא הגיע$/]];
  const stIndex = s => ST.findIndex(([, re]) => re.test(s));
  let busy = false;
  async function pickStatus(i) {
    const c = card(), b = c && c.querySelector('button.appointment-card-statuses'); if (!b || busy || stIndex(tx(b)) === i) return;
    busy = true; document.documentElement.classList.add('ohd-silent');
    try {
      b.click(); let o = null;
      for (let t = 0; t < 25 && !o; t++) { await wait(40); o = [...document.querySelectorAll('[role=menuitem]')].find(e => stIndex(tx(e)) === i); }
      if (o) o.click(); else { const k = document.querySelector('.appointment-card-statuses .MuiBackdrop-root, .MuiMenu-root .MuiBackdrop-root'); if (k) k.click(); }
      await wait(300);
    } finally { document.documentElement.classList.remove('ohd-silent'); busy = false; hist = { id: '' }; tick(); }
  }

  // ---------- שינויים אחרונים ----------
  let hist = { id: '' };
  async function loadHist(id, cal) {
    if (!id || !cal || hist.id === id) return; const mine = hist = { id, items: null };
    try {
      const r = await fetch(`${API}/history/?calendarID=${encodeURIComponent(cal)}&recType=3&recId=${encodeURIComponent(id)}&page=1&count=10`, { headers: { Authorization: 'Bearer ' + localStorage.getItem('accessToken') } });
      const j = await r.json(); mine.items = Array.isArray(j.data) ? merge(j.data.map(line)) : [];
    } catch (_) { mine.items = []; }
    if (hist === mine) tick();
  }
  const hm = s => { const m = String(s || '').match(/(\d{1,2}):(\d\d)/); return m ? m[1].padStart(2, '0') + ':' + m[2] : s; };
  const day = s => { const m = String(s || '').match(/^(\d{4})-(\d\d)-(\d\d)/); return m ? m[3] + '/' + m[2] : ''; };
  function line(x) {
    let kind = 'gr', text = 'עדכון תור';
    const cs = x.changes || [], st = cs.find(c => c.fieldName === 'Status');
    if (x.opType === 7) { kind = 'msg'; text = 'הודעה נשלחה'; }
    else if (x.opType === 4) { kind = 'ok'; text = 'המטופל אישר'; }
    else if (x.opType === 1) { kind = 'gr'; text = 'התור נוצר'; }
    else if (cs.length) {
      const parts = cs.map(c => { const a = c.valueBeforeChange, b = c.valueAfterChange;
        if (c.fieldName === 'Status') return (a || 'ריק') + ' ← ' + (b || 'ריק');
        if (c.fieldName === 'Time') return 'שעה: ' + hm(a) + ' ← ' + hm(b);
        if (c.fieldName === 'DateTime') return 'תאריך: ' + a + ' ← ' + b;
        if (c.fieldName === 'Comments') return b ? 'הערה: ' + b : 'ההערה נמחקה';
        if (c.fieldName === 'Appointment_type') return 'סוג התור שונה';
        if (c.fieldName === 'AdditionalPhone') return 'טלפון נוסף עודכן';
        return 'עדכון פרטים'; });
      text = parts.join(' · '); kind = st ? kindOf(st.valueAfterChange || '') : cs.some(c => /Time/.test(c.fieldName)) ? 'time' : 'gr';
    }
    return { t: hm(String(x.timestamp).slice(11)), d: day(x.timestamp), text, kind, who: x.userName || '', n: 1 };
  }
  const kindOf = s => /לא הגיע/.test(s) ? 'no' : /התקבל|^הגיע/.test(s) ? 'ok' : /ממתין/.test(s) ? 'wait' : 'gr';
  const merge = l => l.reduce((o, x) => { const p = o[o.length - 1]; if (p && p.t === x.t && p.d === x.d && p.text === x.text && p.who === x.who) p.n++; else o.push(x); return o; }, []);

  // ---------- הפאנל ----------
  let names = { id: '' };
  const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function own(c, k, build, before) { let e = c.querySelector(':scope > [data-ohd="' + k + '"]'); if (!e) { e = build(); e.setAttribute('data-ohd-own', ''); c.insertBefore(e, before || null); } return e; }

  function header(c, id, ev, d) {
    const bar = c.querySelector(':scope > .dark-bg:not(.details-container)'); tag(bar, 'tabs');
    const h = own(c, 'head', () => {
      const e = mk('div', 'head'), t = mk('div', 'ttl'); t.append(mk('b', 'name'), mk('small', 'sub'));
      const x = mk('button', 'ib', '✕'); x.title = 'סגירה'; x.onclick = () => { const b = card() && card().querySelector('[data-ohd=tabs] button:not([role=tab])'); if (b) b.click(); };
      const p = mk('button', 'ib'); p.title = 'הדפסה'; p.setAttribute('data-ohd-print', ''); p.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 1h8v3H4zM2.5 5h11A1.5 1.5 0 0 1 15 6.5V11h-2.5V9h-9v2H1V6.5A1.5 1.5 0 0 1 2.5 5zM5 10.5h6V15H5z"/></svg>';
      p.onclick = () => { const l = card() ? [...card().querySelectorAll('[data-ohd=tabs] button:not([role=tab])')] : []; if (l.length > 1) l[l.length - 1].click(); };
      const r = mk('div', 'ibs'); r.append(p, x); e.append(t, r); return e;
    }, c.firstChild);
    if (names.id !== id) names = { id, name: ev ? ev.dataset.ohName : '', gov: ev ? ev.dataset.ohGovid : '', hmo: '' };
    if (d) { const ps = [...d.name.querySelectorAll('p')]; if (ps[0] && tx(ps[0])) names.name = tx(ps[0]).replace(/\s+/g, ' '); if (ps[1] && /\d{5,}/.test(tx(ps[1]))) names.gov = tx(ps[1]); const k = ps.map(tx).filter(s => s && !/\d/.test(s)); const rest = [...d.name.children].slice(1).flatMap(x => [...x.querySelectorAll('p')]).filter(p => !hiddenByThem(p)).map(tx).filter(s => s && s.length < 25); names.hmo = rest.filter(s => !/^(פיזי|טלפוני)$/.test(s)).join(' '); names.type = rest.find(s => /^(פיזי|טלפוני)$/.test(s)) || ''; }
    set(h.querySelector('[data-ohd=name]'), names.name || 'פרטי תור'); set(h.querySelector('[data-ohd=sub]'), [names.gov, names.hmo].filter(Boolean).join(' · '));
    // טאבים: "הודעות" רק כשיש
    const tabs = [...c.querySelectorAll('[role=tab]')];
    tabs.forEach((t, i) => { const s = tx(t); tag(t, 'tab'); if (/^הודעות/.test(s)) { const n = +(s.match(/\d+/) || [0])[0]; attr(t, 'data-ohd-hide', !n && t.getAttribute('aria-selected') !== 'true' ? '1' : null); attr(t, 'data-ohd-n', n || null); } attr(t, 'data-ohd-t', /^פרטי/.test(s) ? 'פרטים' : /^הודעות/.test(s) ? 'הודעות' : 'היסטוריה'); });
    const btns = bar ? [...bar.querySelectorAll('button:not([role=tab])')] : [];
    attr(h.querySelector('[data-ohd-print]'), 'data-ohd-hide', btns.length > 1 ? null : '1');
  }

  function details(c, d, id, ev) {
    const { root } = d; tag(root, 'main');
    tag(d.name, 'gone'); tag(d.when, 'gone'); tag(d.status.parentElement, 'proxy'); if (d.acts) tag(d.acts, 'gone');
    [d.right, d.left, d.leftIn, d.inner].forEach(e => { if (e && !e.hasAttribute('data-ohd')) tag(e, 'flat'); });
    if (d.note) { tag(d.note, 'note'); const s = tx(d.note); attr(d.note, 'data-ohd-has', !s || /^הוספת/.test(s) ? null : '1'); attr(d.note, 'data-ohd-empty', s ? null : '1'); } if (d.info) tag(d.info, 'info');
    // מתי + סטטוס
    const w = own(root, 'when', () => { const e = mk('div', 'when'); e.append(mk('b', 'hour'), mk('span', 'date'), mk('span', 'type')); return e; }, root.firstChild);
    const n = d.when.textContent.match(/(\d\d)\/(\d\d)\/(\d\d)/), ps = [...d.when.querySelectorAll('p')].map(tx).filter(s => /^\d\d$/.test(s));
    if (ps.length > 1) set(w.children[0], ev ? ev.dataset.ohTime : ps[0] + ':' + ps[1]);
    if (n) set(w.children[1], 'יום ' + DAYS[new Date(2000 + +n[3], n[2] - 1, +n[1]).getDay()] + ', ' + n[1] + '/' + n[2] + '/20' + n[3]);
    set(w.children[2], names.type || ''); attr(w.children[2], 'data-ohd-phone', names.type === 'טלפוני' ? '1' : null);
    const s = own(root, 'seg', () => { const e = mk('div', 'seg'); ST.forEach(([t], i) => { const b = mk('button', 'sb', t); b.onclick = () => pickStatus(i); e.append(b); }); const m = mk('button', 'sb', '⋯'); m.title = 'סטטוסים נוספים'; m.onclick = () => { const b = card() && card().querySelector('button.appointment-card-statuses'); if (b) b.click(); }; e.append(m); return e; }, w.nextSibling);
    const cur = stIndex(tx(d.status)); [...s.children].forEach((b, i) => attr(b, 'aria-pressed', String(i < 4 ? i === cur : cur < 0)));
    const other = s.children[4]; set(other, cur < 0 && tx(d.status) ? tx(d.status) : '⋯');
  }

  function body(c, b, id) {
    tag(b, 'body');
    const box = [...b.querySelectorAll('p')].find(p => /^תורים למטופל/.test(tx(p))); const sec = box && box.parentElement.parentElement; const open = sec && [...sec.querySelectorAll('p')].some(p => tx(p) === 'תאריך'); if (sec) { tag(sec, open ? 'list' : 'gone'); if (open) { tag(sec.firstElementChild, 'lhead'); } else if (sec.firstElementChild) attr(sec.firstElementChild, 'data-ohd', null); }
    const ph = [...b.querySelectorAll('p')].find(p => /^פרטי המטופל/.test(tx(p))); if (ph) { tag(ph, 'gone'); tag(ph.parentElement, 'phones'); }
    if (sec) { let e = sec.parentElement; while (e && e !== b) { if (!e.hasAttribute('data-ohd')) tag(e, 'stack'); e = e.parentElement; } }
    const o = own(b, 'extra', () => {
      const e = mk('div', 'extra'), h1 = mk('div', 'sh'); h1.append(mk('b', '', 'תורי המטופל')); const l = mk('button', 'lnk', 'פירוט'); l.onclick = () => act('פירוט תורים'); h1.append(l);
      const h2 = mk('div', 'sh'); h2.append(mk('b', '', 'שינויים אחרונים')); const a = mk('button', 'lnk'); a.setAttribute('data-ohd-all', ''); a.onclick = () => { const t = card() && [...card().querySelectorAll('[role=tab]')].pop(); if (t) t.click(); }; h2.append(a);
      e.append(h1, mk('div', 'nums'), h2, mk('div', 'rec')); return e;
    });
    attr(o.children[0], 'data-ohd-hide', open ? '1' : null); attr(o.children[1], 'data-ohd-hide', open ? '1' : null);
    if (sec && !open) {
      const ps = [...sec.querySelectorAll('p')], val = re => { const p = ps.find(p => re.test(p.textContent.replace(/\s+/g, ''))); return p ? tx(p.parentElement.querySelector('p')) : null; };
      const sub = re => { const p = ps.find(p => re.test(tx(p))); return p ? tx(p.previousElementSibling || p.parentElement.querySelector('p')) : null; };
      const q = val(/^תוריםרבעוןנוכחי$/), f = val(/^תוריםעתידיים$/), past = val(/^תוריםבעבר$/), came = sub(/^הגיע$/), no = sub(/^לא הגיע$/);
      const list = [[q, 'ברבעון'], [f, 'עתידיים'], came != null ? [came, 'הגיע בעבר'] : [past, 'בעבר']]; if (no != null) list.push([no, 'לא הגיע', +no > 0]);
      const sig = JSON.stringify(list), nums = o.children[1]; if (nums.dataset.sig !== sig) { nums.dataset.sig = sig; nums.replaceChildren(...list.filter(x => x[0] != null).map(([v, t, red]) => { const e = mk('div', red ? 'numr' : 'num'); e.append(mk('b', '', v), t); return e; })); }
    }
    const it = hist.id === id ? hist.items : null, rec = o.children[3], sig = it ? JSON.stringify(it.slice(0, 3)) : it === null ? '…' : '';
    attr(o.children[2], 'data-ohd-hide', it && !it.length ? '1' : null); set(o.querySelector('[data-ohd-all]'), it && it.length > 3 ? 'כל ההיסטוריה (' + it.length + ')' : 'כל ההיסטוריה');
    if (rec.dataset.sig !== sig) { rec.dataset.sig = sig; const today = new Date(), td = String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0');
      rec.replaceChildren(...(it || []).slice(0, 3).map(x => { const e = mk('div', 'ri'); e.dataset.k = x.kind; const v = mk('div'); v.append(x.text + (x.n > 1 ? ` (×${x.n})` : ''), mk('small', '', x.who)); e.append(mk('time', '', x.d === td ? x.t : x.d + ' ' + x.t), mk('i', 'dot'), v); return e; })); }
  }

  function footer(c, ftNative) {
    tag(ftNative, 'gone');
    const F = [['pri', 'עריכת תור', 'עריכת תור'], ['sec', 'קביעת תור', 'תור נוסף'], ['del', 'ביטול תור', 'ביטול תור'], ['lnk', 'עריכת פרטי מטופל', 'עריכת פרטי מטופל'], ['lnk', 'הוספה לרשימת המתנה', 'לרשימת המתנה'], ['lnk', 'חסימת מטופל', 'חסימת מטופל']];
    const o = own(c, 'foot', () => { const e = mk('div', 'foot'), a = mk('div', 'fr'), b = mk('div', 'fl'); F.forEach(([k, n, t]) => { const x = mk('button', k, t); x.setAttribute('data-ohd-for', n); x.onclick = () => act(x.getAttribute('data-ohd-for')); (k === 'lnk' ? b : a).append(x); }); e.append(a, b); return e; });
    o.querySelectorAll('[data-ohd-for]').forEach(b => { let n = b.getAttribute('data-ohd-for'); if (!native(c, n) && /^חסימת|^ביטול חסימת/.test(n)) { const alt = n === 'חסימת מטופל' ? 'ביטול חסימת מטופל' : 'חסימת מטופל'; if (native(c, alt)) { b.setAttribute('data-ohd-for', alt); set(b, alt); n = alt; } } attr(b, 'data-ohd-hide', native(c, n) ? null : '1'); });
  }

  function history(c) {
    const root = c.querySelector('#history-events-container-appointment'); if (!root) return; let prev = null;
    root.querySelectorAll('.change-container').forEach(r => {
      const l = tx(r.querySelector('.changes-list')), t = tx(r.querySelector('.time-text-absolute-container')), u = tx(r.querySelector('.username-container')), key = [r.parentElement === (prev && prev.e.parentElement), t, l, u].join('|');
      attr(r, 'data-ohd-k', /שעת התור|תאריך התור/.test(l) ? 'time' : /נשלחה/.test(l) ? 'msg' : /אושר/.test(l) ? 'ok' : /סטטוס שונה/.test(l) ? kindOf((l.match(/ל(לא הגיע|התקבל|הגיע|ממתין)\s*$/) || [])[1] || '') : /שעת|תאריך/.test(l) ? 'time' : 'gr');
      if (prev && prev.key.slice(5) === key.slice(5) && prev.e.parentElement === r.parentElement) { prev.n++; attr(r, 'data-ohd-hide', '1'); attr(prev.e.querySelector('.changes-list'), 'data-ohd-x', '(×' + prev.n + ')'); }
      else { attr(r, 'data-ohd-hide', null); attr(r.querySelector('.changes-list'), 'data-ohd-x', null); prev = { e: r, key, n: 1 }; }
    });
  }

  // מזהה את חלקי המסך. אם משהו לא תואם, לא נוגעים והתצוגה המקורית נשארת.
  function parts(c) {
    const root = c.querySelector(':scope > .details-container'); if (!root) return null;
    const inner = root.querySelector('.patient-details-container') || root.firstElementChild, status = root.querySelector('button.appointment-card-statuses'); if (!status || !inner) return null;
    const kids = [...inner.children].filter(e => !e.hasAttribute('data-ohd-own')), right = kids.find(e => !e.contains(status)), left = kids.find(e => e.contains(status)); if (!right || !left) return null;
    const when = [...right.children].find(e => /\d\d\/\d\d\/\d\d/.test(tx(e)) && /:/.test(tx(e))), name = right.children[0]; if (!when || when === name) return null;
    const note = [...right.children].filter(e => e !== when && e !== name).pop();
    let leftIn = status.parentElement.parentElement; const rows = [...leftIn.children].filter(e => !e.contains(status));
    const acts = rows.find(e => /עריכת תור|ביטול תור/.test(tx(e))), info = rows.find(e => e !== acts);
    return { root, inner, right, left, leftIn, status, name, when, note, acts, info };
  }

  function tick() {
    const c = card(); if (!c) { hist = { id: '' }; return; }
    try {
      const sel = c.querySelector('[role=tab][aria-selected=true]'), id = apptId(), ev = evOf(id); if (!sel) return;
      const mode = /^פרטי/.test(tx(sel)) ? 'details' : /^הודעות/.test(tx(sel)) ? 'msg' : 'history';
      const d = mode === 'details' ? parts(c) : null, rest = [...c.children].filter(e => !e.hasAttribute('data-ohd-own') && !e.classList.contains('dark-bg'));
      if (mode === 'details' && (!d || rest.length < 2)) { attr(c, 'data-ohd-card', null); return; }
      header(c, id, ev, d);
      if (d) { details(c, d, id, ev); if (ev) loadHist(id, ev.dataset.ohCal); body(c, rest[0], id); footer(c, rest[1]); }
      if (!d) { rest.forEach(e => { if (/^(body|gone)$/.test(e.getAttribute('data-ohd') || '')) e.removeAttribute('data-ohd'); }); c.querySelectorAll('[data-ohd=extra]').forEach(e => e.remove()); }
      if (mode === 'history') history(c);
      attr(c, 'data-ohd-card', mode);
    } catch (e) { attr(c, 'data-ohd-card', null); }
  }
  let q = 0; new MutationObserver(() => { if (!q) q = setTimeout(() => { q = 0; tick(); }, 50); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-selected', 'data-oh-st'] });
  setInterval(tick, 800); tick();
})();
